import { readFileSync } from "node:fs";
import { join } from "node:path";
import type pg from "pg";
import { getPool } from "./db-client.js";
import {
  CAREER_TIMELINE,
  EXPERIENCE,
  LOCALES,
  NAV_ITEMS,
  PROJECTS,
  READING_ITEMS,
  SITE,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "./seed-data.js";
import { UI_COPY } from "./seed-ui-copy.js";

const ROOT = join(import.meta.dirname, "..");

async function clearTables(client: pg.PoolClient) {
  await client.query(`
    TRUNCATE TABLE
      case_studies_i18n,
      case_studies,
      project_metrics_i18n,
      project_metrics,
      project_tags_i18n,
      project_tags,
      projects_i18n,
      projects,
      experience_roles_i18n,
      experience_roles,
      companies_i18n,
      companies,
      skills_i18n,
      skills,
      skill_groups_i18n,
      skill_groups,
      career_timeline_i18n,
      career_timeline,
      reading_items_i18n,
      reading_items,
      nav_items_i18n,
      nav_items,
      social_links_i18n,
      social_links,
      site_settings_i18n,
      site_settings,
      media_assets,
      ui_copy
    CASCADE
  `);
}

async function seed() {
  const pool = getPool();
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    await clearTables(client);

    const siteResult = await client.query(
      `INSERT INTO site_settings (site_url, site_name, person_name, email)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [SITE.site_url, SITE.site_name, SITE.person_name, SITE.email],
    );
    const siteId = siteResult.rows[0].id;

    for (const locale of LOCALES) {
      const t = SITE.i18n[locale];
      await client.query(
        `INSERT INTO site_settings_i18n (site_settings_id, locale, site_description, person_title, person_subtitle)
         VALUES ($1, $2, $3, $4, $5)`,
        [siteId, locale, t.site_description, t.person_title, t.person_subtitle],
      );
    }

    for (const social of SOCIAL_LINKS) {
      const socialResult = await client.query(
        `INSERT INTO social_links (url, sort_order) VALUES ($1, $2) RETURNING id`,
        [social.url, social.sort_order],
      );
      const socialId = socialResult.rows[0].id;
      for (const locale of LOCALES) {
        const t = social.i18n[locale];
        await client.query(
          `INSERT INTO social_links_i18n (social_link_id, locale, label, aria_label) VALUES ($1, $2, $3, $4)`,
          [socialId, locale, t.label, t.aria_label],
        );
      }
    }

    for (const nav of NAV_ITEMS) {
      const navResult = await client.query(
        `INSERT INTO nav_items (href, sort_order) VALUES ($1, $2) RETURNING id`,
        [nav.href, nav.sort_order],
      );
      const navId = navResult.rows[0].id;
      for (const locale of LOCALES) {
        await client.query(
          `INSERT INTO nav_items_i18n (nav_item_id, locale, label) VALUES ($1, $2, $3)`,
          [navId, locale, nav.i18n[locale].label],
        );
      }
    }

    const fincupPath = join(ROOT, "public", "FincUp.png");
    const fincupData = readFileSync(fincupPath);
    const mediaResult = await client.query(
      `INSERT INTO media_assets (slug, filename, mime_type, alt_text, data)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      ["fincup-cover", "FincUp.png", "image/png", "FincUp project cover image", fincupData],
    );
    const fincupMediaId = mediaResult.rows[0].id;

    for (const company of EXPERIENCE) {
      const companyResult = await client.query(
        `INSERT INTO companies (sort_order) VALUES ($1) RETURNING id`,
        [company.sort_order],
      );
      const companyId = companyResult.rows[0].id;

      for (const locale of LOCALES) {
        await client.query(
          `INSERT INTO companies_i18n (company_id, locale, name) VALUES ($1, $2, $3)`,
          [companyId, locale, company.i18n[locale].name],
        );
      }

      for (const role of company.roles) {
        const roleResult = await client.query(
          `INSERT INTO experience_roles (company_id, period, sort_order) VALUES ($1, $2, $3) RETURNING id`,
          [companyId, role.period, role.sort_order],
        );
        const roleId = roleResult.rows[0].id;

        for (const locale of LOCALES) {
          const t = role.i18n[locale];
          await client.query(
            `INSERT INTO experience_roles_i18n (role_id, locale, title, description) VALUES ($1, $2, $3, $4)`,
            [roleId, locale, t.title, t.description],
          );
        }
      }
    }

    for (const project of PROJECTS) {
      const coverImageId = project.cover_image_slug === "fincup-cover" ? fincupMediaId : null;

      const projectResult = await client.query(
        `INSERT INTO projects (slug, featured, cover_image_id, sort_order)
         VALUES ($1, $2, $3, $4)
         RETURNING id`,
        [project.slug, project.featured, coverImageId, project.sort_order],
      );
      const projectId = projectResult.rows[0].id;

      for (const locale of LOCALES) {
        const t = project.i18n[locale];
        await client.query(
          `INSERT INTO projects_i18n (project_id, locale, title, subtitle, description) VALUES ($1, $2, $3, $4, $5)`,
          [projectId, locale, t.title, t.subtitle, t.description],
        );
      }

      for (const tag of project.tags) {
        const tagResult = await client.query(
          `INSERT INTO project_tags (project_id, sort_order) VALUES ($1, $2) RETURNING id`,
          [projectId, tag.sort_order],
        );
        const tagId = tagResult.rows[0].id;
        for (const locale of LOCALES) {
          await client.query(
            `INSERT INTO project_tags_i18n (tag_id, locale, tag) VALUES ($1, $2, $3)`,
            [tagId, locale, tag.i18n[locale].tag],
          );
        }
      }

      for (const metric of project.metrics) {
        const metricResult = await client.query(
          `INSERT INTO project_metrics (project_id, value, sort_order) VALUES ($1, $2, $3) RETURNING id`,
          [projectId, metric.value, metric.sort_order],
        );
        const metricId = metricResult.rows[0].id;
        for (const locale of LOCALES) {
          await client.query(
            `INSERT INTO project_metrics_i18n (metric_id, locale, label) VALUES ($1, $2, $3)`,
            [metricId, locale, metric.i18n[locale].label],
          );
        }
      }

      if (project.case_study) {
        await client.query(`INSERT INTO case_studies (project_id) VALUES ($1)`, [projectId]);
        for (const locale of LOCALES) {
          const cs = project.case_study[locale];
          await client.query(
            `INSERT INTO case_studies_i18n (
              project_id, locale, challenge_items, goal_items,
              architecture_before, architecture_after, transformations, timeline_steps
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
              projectId,
              locale,
              cs.challenge_items,
              cs.goal_items,
              JSON.stringify(cs.architecture_before),
              JSON.stringify(cs.architecture_after),
              JSON.stringify(cs.transformations),
              JSON.stringify(cs.timeline_steps),
            ],
          );
        }
      }
    }

    for (const group of SKILL_GROUPS) {
      const groupResult = await client.query(
        `INSERT INTO skill_groups (sort_order) VALUES ($1) RETURNING id`,
        [group.sort_order],
      );
      const groupId = groupResult.rows[0].id;

      for (const locale of LOCALES) {
        await client.query(
          `INSERT INTO skill_groups_i18n (group_id, locale, title) VALUES ($1, $2, $3)`,
          [groupId, locale, group.i18n[locale].title],
        );
      }

      for (const skill of group.skills) {
        const skillResult = await client.query(
          `INSERT INTO skills (group_id, level, sort_order) VALUES ($1, $2, $3) RETURNING id`,
          [groupId, skill.level, skill.sort_order],
        );
        const skillId = skillResult.rows[0].id;

        for (const locale of LOCALES) {
          await client.query(
            `INSERT INTO skills_i18n (skill_id, locale, name) VALUES ($1, $2, $3)`,
            [skillId, locale, skill.i18n[locale].name],
          );
        }
      }
    }

    for (const item of CAREER_TIMELINE) {
      const itemResult = await client.query(
        `INSERT INTO career_timeline (sort_order) VALUES ($1) RETURNING id`,
        [item.sort_order],
      );
      const itemId = itemResult.rows[0].id;

      for (const locale of LOCALES) {
        const t = item.i18n[locale];
        await client.query(
          `INSERT INTO career_timeline_i18n (item_id, locale, role, description) VALUES ($1, $2, $3, $4)`,
          [itemId, locale, t.role, t.description],
        );
      }
    }

    for (const item of READING_ITEMS) {
      const itemResult = await client.query(
        `INSERT INTO reading_items (author, type, url, sort_order) VALUES ($1, $2, $3, $4) RETURNING id`,
        [item.author, item.type, item.url, item.sort_order],
      );
      const itemId = itemResult.rows[0].id;

      for (const locale of LOCALES) {
        await client.query(
          `INSERT INTO reading_items_i18n (item_id, locale, title) VALUES ($1, $2, $3)`,
          [itemId, locale, item.i18n[locale].title],
        );
      }
    }

    for (const locale of LOCALES) {
      await client.query(`INSERT INTO ui_copy (locale, content) VALUES ($1, $2::jsonb)`, [
        locale,
        JSON.stringify(UI_COPY[locale]),
      ]);
    }

    await client.query("COMMIT");
    console.log("Database seeded successfully (bilingual).");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
