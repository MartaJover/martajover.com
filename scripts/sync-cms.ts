import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import type { CmsData, CmsMediaAsset, CmsProject, CmsUi } from "../src/types/cms.js";
import { getPool } from "./db-client.js";

const ROOT = join(import.meta.dirname, "..");
const GENERATED_DIR = join(ROOT, "src", "generated");
const CMS_JSON_PATH = join(GENERATED_DIR, "cms.json");
const MEDIA_DIR = join(ROOT, "public", "media");

type Locale = "en" | "es";
const LOCALES: Locale[] = ["en", "es"];

function mimeToExtension(mimeType: string): string {
  const map: Record<string, string> = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp",
    "image/svg+xml": ".svg",
    "image/gif": ".gif",
  };
  return map[mimeType] ?? extname("file.png");
}

function writeMediaFile(asset: {
  slug: string;
  filename: string;
  mime_type: string;
  alt_text: string | null;
  data: Buffer;
}): CmsMediaAsset {
  const ext = extname(asset.filename) || mimeToExtension(asset.mime_type);
  const outputFilename = `${asset.slug}${ext}`;
  const outputPath = join(MEDIA_DIR, outputFilename);
  writeFileSync(outputPath, asset.data);

  return {
    slug: asset.slug,
    filename: asset.filename,
    mimeType: asset.mime_type,
    altText: asset.alt_text,
    publicPath: `/media/${outputFilename}`,
  };
}

async function buildCmsForLocale(pool: ReturnType<typeof getPool>, locale: Locale): Promise<CmsData> {
  const settingsResult = await pool.query(
    `SELECT s.site_url, s.site_name, s.person_name, s.email,
            i.site_description, i.person_title, i.person_subtitle
     FROM site_settings s
     JOIN site_settings_i18n i ON i.site_settings_id = s.id AND i.locale = $1
     ORDER BY s.id
     LIMIT 1`,
    [locale],
  );
  if (settingsResult.rows.length === 0) {
    throw new Error(`No site settings found for locale '${locale}'. Run: npm run db:seed`);
  }
  const settings = settingsResult.rows[0];

  const socialsResult = await pool.query(
    `SELECT i.label, s.url, i.aria_label, s.sort_order
     FROM social_links s
     JOIN social_links_i18n i ON i.social_link_id = s.id AND i.locale = $1
     ORDER BY s.sort_order`,
    [locale],
  );

  const navResult = await pool.query(
    `SELECT i.label, n.href, n.sort_order
     FROM nav_items n
     JOIN nav_items_i18n i ON i.nav_item_id = n.id AND i.locale = $1
     WHERE n.is_visible = true
     ORDER BY n.sort_order`,
    [locale],
  );

  const experienceResult = await pool.query(
    `
    SELECT ci.name AS company, c.sort_order AS company_sort,
           ri.title, er.period, ri.description, er.sort_order AS role_sort
    FROM companies c
    JOIN companies_i18n ci ON ci.company_id = c.id AND ci.locale = $1
    JOIN experience_roles er ON er.company_id = c.id
    JOIN experience_roles_i18n ri ON ri.role_id = er.id AND ri.locale = $1
    ORDER BY c.sort_order, er.sort_order
  `,
    [locale],
  );

  const experienceMap = new Map<
    string,
    { company: string; roles: { title: string; period: string; description: string[] }[] }
  >();
  for (const row of experienceResult.rows) {
    if (!experienceMap.has(row.company)) {
      experienceMap.set(row.company, { company: row.company, roles: [] });
    }
    experienceMap.get(row.company)!.roles.push({
      title: row.title,
      period: row.period,
      description: row.description,
    });
  }

  const mediaResult = await pool.query(
    `SELECT slug, filename, mime_type, alt_text, data FROM media_assets ORDER BY slug`,
  );

  const mediaBySlug = new Map<string, CmsMediaAsset>();
  const allMediaAssets: CmsMediaAsset[] = [];

  for (const row of mediaResult.rows) {
    const asset = writeMediaFile({
      slug: row.slug,
      filename: row.filename,
      mime_type: row.mime_type,
      alt_text: row.alt_text,
      data: row.data,
    });
    mediaBySlug.set(row.slug, asset);
    allMediaAssets.push(asset);
  }

  const projectsResult = await pool.query(
    `
    SELECT p.id, p.slug, pi.title, pi.subtitle, pi.description, p.featured, p.external_href,
           p.sort_order, m.slug AS cover_slug
    FROM projects p
    JOIN projects_i18n pi ON pi.project_id = p.id AND pi.locale = $1
    LEFT JOIN media_assets m ON m.id = p.cover_image_id
    WHERE p.status = 'published'
    ORDER BY p.sort_order
  `,
    [locale],
  );

  const projects: CmsProject[] = [];

  for (const project of projectsResult.rows) {
    const tagsResult = await pool.query(
      `SELECT ti.tag
       FROM project_tags t
       JOIN project_tags_i18n ti ON ti.tag_id = t.id AND ti.locale = $1
       WHERE t.project_id = $2
       ORDER BY t.sort_order`,
      [locale, project.id],
    );

    const metricsResult = await pool.query(
      `SELECT pm.value, mi.label
       FROM project_metrics pm
       JOIN project_metrics_i18n mi ON mi.metric_id = pm.id AND mi.locale = $1
       WHERE pm.project_id = $2
       ORDER BY pm.sort_order`,
      [locale, project.id],
    );

    const caseStudyResult = await pool.query(
      `SELECT challenge_items, goal_items, architecture_before, architecture_after, transformations, timeline_steps
       FROM case_studies_i18n WHERE project_id = $1 AND locale = $2`,
      [project.id, locale],
    );

    const coverImage = project.cover_slug ? mediaBySlug.get(project.cover_slug) : undefined;

    const cmsProject: CmsProject = {
      slug: project.slug,
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
      tags: tagsResult.rows.map((r) => r.tag),
      featured: project.featured,
      ...(project.external_href ? { href: project.external_href } : {}),
      ...(metricsResult.rows.length > 0 ? { metrics: metricsResult.rows } : {}),
      ...(coverImage ? { coverImage } : {}),
    };

    if (caseStudyResult.rows.length > 0) {
      const cs = caseStudyResult.rows[0];
      cmsProject.caseStudy = {
        challengeItems: cs.challenge_items,
        goalItems: cs.goal_items,
        architectureBefore: cs.architecture_before,
        architectureAfter: cs.architecture_after,
        transformations: cs.transformations,
        timelineSteps: cs.timeline_steps,
      };
    }

    projects.push(cmsProject);
  }

  const skillGroupsResult = await pool.query(
    `
    SELECT sg.id, gi.title, sg.sort_order, si.name, s.level, s.sort_order AS skill_sort
    FROM skill_groups sg
    JOIN skill_groups_i18n gi ON gi.group_id = sg.id AND gi.locale = $1
    JOIN skills s ON s.group_id = sg.id
    JOIN skills_i18n si ON si.skill_id = s.id AND si.locale = $1
    ORDER BY sg.sort_order, s.sort_order
  `,
    [locale],
  );

  const skillGroupsMap = new Map<string, { title: string; skills: { name: string; level: number }[] }>();
  for (const row of skillGroupsResult.rows) {
    if (!skillGroupsMap.has(row.id)) {
      skillGroupsMap.set(row.id, { title: row.title, skills: [] });
    }
    skillGroupsMap.get(row.id)!.skills.push({ name: row.name, level: row.level });
  }

  const careerResult = await pool.query(
    `SELECT ci.role, ci.description
     FROM career_timeline c
     JOIN career_timeline_i18n ci ON ci.item_id = c.id AND ci.locale = $1
     ORDER BY c.sort_order`,
    [locale],
  );

  const readingResult = await pool.query(
    `SELECT ri.title, r.author, r.type, r.url
     FROM reading_items r
     JOIN reading_items_i18n ri ON ri.item_id = r.id AND ri.locale = $1
     ORDER BY r.sort_order`,
    [locale],
  );

  return {
    site: {
      url: settings.site_url,
      name: settings.site_name,
      description: settings.site_description,
    },
    presentation: {
      name: settings.person_name,
      title: settings.person_title,
      subtitle: settings.person_subtitle,
      mail: settings.email,
      socials: socialsResult.rows.map((row) => ({
        label: row.label,
        link: row.url,
        ariaLabel: row.aria_label,
      })),
    },
    navigation: navResult.rows.map((row) => ({
      label: row.label,
      href: row.href,
    })),
    experience: Array.from(experienceMap.values()),
    projects,
    skillGroups: Array.from(skillGroupsMap.values()),
    careerTimeline: careerResult.rows,
    readingNow: readingResult.rows.map((row) => ({
      title: row.title,
      author: row.author,
      type: row.type,
      ...(row.url ? { url: row.url } : {}),
    })),
    mediaAssets: allMediaAssets,
    ui: await loadUiCopy(pool, locale),
  };
}

async function loadUiCopy(
  pool: ReturnType<typeof getPool>,
  locale: Locale,
): Promise<CmsUi> {
  const result = await pool.query(`SELECT content FROM ui_copy WHERE locale = $1`, [locale]);
  const row = result.rows[0];
  if (!row) {
    throw new Error(`No ui_copy row for locale "${locale}" — run npm run db:seed`);
  }
  return row.content as CmsUi;
}

async function sync() {
  const pool = getPool();

  try {
    rmSync(MEDIA_DIR, { recursive: true, force: true });
    mkdirSync(MEDIA_DIR, { recursive: true });

    const locales: Record<Locale, CmsData> = {} as Record<Locale, CmsData>;
    for (const locale of LOCALES) {
      locales[locale] = await buildCmsForLocale(pool, locale);
    }

    mkdirSync(GENERATED_DIR, { recursive: true });
    writeFileSync(CMS_JSON_PATH, JSON.stringify({ locales }, null, 2));

    console.log(`CMS synced: ${CMS_JSON_PATH} (en, es)`);
    console.log(`Media files: ${locales.en.mediaAssets.length} written to public/media/`);
  } finally {
    await pool.end();
  }
}

sync().catch((error) => {
  console.error("CMS sync failed:", error);
  process.exit(1);
});
