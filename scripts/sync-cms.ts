import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import type { CmsData, CmsMediaAsset, CmsProject } from "../src/types/cms.js";
import { getPool } from "./db-client.js";

const ROOT = join(import.meta.dirname, "..");
const GENERATED_DIR = join(ROOT, "src", "generated");
const CMS_JSON_PATH = join(GENERATED_DIR, "cms.json");
const MEDIA_DIR = join(ROOT, "public", "media");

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

async function sync() {
  const pool = getPool();

  try {
    const settingsResult = await pool.query(
      `SELECT site_url, site_name, site_description, person_name, person_title, person_subtitle, email
       FROM site_settings
       ORDER BY id
       LIMIT 1`,
    );
    if (settingsResult.rows.length === 0) {
      throw new Error("No site settings found. Run: npm run db:seed");
    }
    const settings = settingsResult.rows[0];

    const socialsResult = await pool.query(
      `SELECT label, url, aria_label, sort_order FROM social_links ORDER BY sort_order`,
    );

    const navResult = await pool.query(
      `SELECT label, href, sort_order FROM nav_items WHERE is_visible = true ORDER BY sort_order`,
    );

    const experienceResult = await pool.query(`
      SELECT c.name AS company, c.sort_order AS company_sort,
             er.title, er.period, er.description, er.sort_order AS role_sort
      FROM companies c
      JOIN experience_roles er ON er.company_id = c.id
      ORDER BY c.sort_order, er.sort_order
    `);

    const experienceMap = new Map<string, { company: string; roles: { title: string; period: string; description: string[] }[] }>();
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

    rmSync(MEDIA_DIR, { recursive: true, force: true });
    mkdirSync(MEDIA_DIR, { recursive: true });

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

    const projectsResult = await pool.query(`
      SELECT p.id, p.slug, p.title, p.subtitle, p.description, p.featured, p.external_href,
             p.sort_order, m.slug AS cover_slug
      FROM projects p
      LEFT JOIN media_assets m ON m.id = p.cover_image_id
      WHERE p.status = 'published'
      ORDER BY p.sort_order
    `);

    const projects: CmsProject[] = [];

    for (const project of projectsResult.rows) {
      const tagsResult = await pool.query(
        `SELECT tag FROM project_tags WHERE project_id = $1 ORDER BY tag`,
        [project.id],
      );

      const metricsResult = await pool.query(
        `SELECT value, label FROM project_metrics WHERE project_id = $1 ORDER BY sort_order`,
        [project.id],
      );

      const caseStudyResult = await pool.query(
        `SELECT challenge_items, goal_items, architecture_before, architecture_after, transformations, timeline_steps
         FROM case_studies WHERE project_id = $1`,
        [project.id],
      );

      const coverImage = project.cover_slug ? mediaBySlug.get(project.cover_slug) : undefined;

      const cmsProject: CmsData["projects"][number] = {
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

    const skillGroupsResult = await pool.query(`
      SELECT sg.id, sg.title, sg.sort_order,
             s.name, s.level, s.sort_order AS skill_sort
      FROM skill_groups sg
      JOIN skills s ON s.group_id = sg.id
      ORDER BY sg.sort_order, s.sort_order
    `);

    const skillGroupsMap = new Map<string, { title: string; skills: { name: string; level: number }[] }>();
    for (const row of skillGroupsResult.rows) {
      if (!skillGroupsMap.has(row.id)) {
        skillGroupsMap.set(row.id, { title: row.title, skills: [] });
      }
      skillGroupsMap.get(row.id)!.skills.push({ name: row.name, level: row.level });
    }

    const careerResult = await pool.query(
      `SELECT role, description FROM career_timeline ORDER BY sort_order`,
    );

    const readingResult = await pool.query(
      `SELECT title, author, type, url FROM reading_items ORDER BY sort_order`,
    );

    const cms: CmsData = {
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
    };

    mkdirSync(GENERATED_DIR, { recursive: true });
    writeFileSync(CMS_JSON_PATH, JSON.stringify(cms, null, 2));

    console.log(`CMS synced: ${CMS_JSON_PATH}`);
    console.log(`Media files: ${allMediaAssets.length} written to public/media/`);
  } finally {
    await pool.end();
  }
}

sync().catch((error) => {
  console.error("CMS sync failed:", error);
  process.exit(1);
});
