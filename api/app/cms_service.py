import json
from typing import Any, Literal

import asyncpg

Locale = Literal["en", "es"]


def _row_to_dict(row: asyncpg.Record) -> dict[str, Any]:
    return dict(row)


async def build_cms(pool: asyncpg.Pool, locale: Locale) -> dict[str, Any]:
    async with pool.acquire() as conn:
        settings = await conn.fetchrow(
            """
            SELECT s.site_url, s.site_name, s.person_name, s.email,
                   i.site_description, i.person_title, i.person_subtitle
            FROM site_settings s
            JOIN site_settings_i18n i ON i.site_settings_id = s.id AND i.locale = $1
            ORDER BY s.id
            LIMIT 1
            """,
            locale,
        )
        if not settings:
            raise ValueError(f"No site settings for locale '{locale}'")

        socials = await conn.fetch(
            """
            SELECT i.label, s.url, i.aria_label
            FROM social_links s
            JOIN social_links_i18n i ON i.social_link_id = s.id AND i.locale = $1
            ORDER BY s.sort_order
            """,
            locale,
        )

        nav = await conn.fetch(
            """
            SELECT i.label, n.href
            FROM nav_items n
            JOIN nav_items_i18n i ON i.nav_item_id = n.id AND i.locale = $1
            WHERE n.is_visible = true
            ORDER BY n.sort_order
            """,
            locale,
        )

        experience_rows = await conn.fetch(
            """
            SELECT ci.name AS company, ri.title, er.period, ri.description
            FROM companies c
            JOIN companies_i18n ci ON ci.company_id = c.id AND ci.locale = $1
            JOIN experience_roles er ON er.company_id = c.id
            JOIN experience_roles_i18n ri ON ri.role_id = er.id AND ri.locale = $1
            ORDER BY c.sort_order, er.sort_order
            """,
            locale,
        )

        experience_map: dict[str, dict[str, Any]] = {}
        for row in experience_rows:
            company = row["company"]
            if company not in experience_map:
                experience_map[company] = {"company": company, "roles": []}
            experience_map[company]["roles"].append(
                {
                    "title": row["title"],
                    "period": row["period"],
                    "description": list(row["description"]),
                }
            )

        media_rows = await conn.fetch(
            "SELECT slug, filename, mime_type, alt_text FROM media_assets ORDER BY slug"
        )
        media_assets = [
            {
                "slug": row["slug"],
                "filename": row["filename"],
                "mimeType": row["mime_type"],
                "altText": row["alt_text"],
                "publicPath": f"/media/{row['slug']}{_ext_for(row['filename'], row['mime_type'])}",
            }
            for row in media_rows
        ]
        media_by_slug = {a["slug"]: a for a in media_assets}

        project_rows = await conn.fetch(
            """
            SELECT p.id, p.slug, pi.title, pi.subtitle, pi.description,
                   p.featured, p.external_href, m.slug AS cover_slug
            FROM projects p
            JOIN projects_i18n pi ON pi.project_id = p.id AND pi.locale = $1
            LEFT JOIN media_assets m ON m.id = p.cover_image_id
            WHERE p.status = 'published'
            ORDER BY p.sort_order
            """,
            locale,
        )

        projects: list[dict[str, Any]] = []
        for project in project_rows:
            tags = await conn.fetch(
                """
                SELECT ti.tag FROM project_tags t
                JOIN project_tags_i18n ti ON ti.tag_id = t.id AND ti.locale = $1
                WHERE t.project_id = $2 ORDER BY t.sort_order
                """,
                locale,
                project["id"],
            )
            metrics = await conn.fetch(
                """
                SELECT pm.value, mi.label FROM project_metrics pm
                JOIN project_metrics_i18n mi ON mi.metric_id = pm.id AND mi.locale = $1
                WHERE pm.project_id = $2 ORDER BY pm.sort_order
                """,
                locale,
                project["id"],
            )
            case_study = await conn.fetchrow(
                """
                SELECT challenge_items, goal_items, architecture_before, architecture_after,
                       transformations, timeline_steps
                FROM case_studies_i18n WHERE project_id = $1 AND locale = $2
                """,
                project["id"],
                locale,
            )

            item: dict[str, Any] = {
                "slug": project["slug"],
                "title": project["title"],
                "subtitle": project["subtitle"],
                "description": project["description"],
                "tags": [t["tag"] for t in tags],
                "featured": project["featured"],
            }
            if project["external_href"]:
                item["href"] = project["external_href"]
            if metrics:
                item["metrics"] = [{"value": m["value"], "label": m["label"]} for m in metrics]
            if project["cover_slug"] and project["cover_slug"] in media_by_slug:
                item["coverImage"] = media_by_slug[project["cover_slug"]]
            if case_study:
                item["caseStudy"] = {
                    "challengeItems": list(case_study["challenge_items"]),
                    "goalItems": list(case_study["goal_items"]),
                    "architectureBefore": _json_value(case_study["architecture_before"]),
                    "architectureAfter": _json_value(case_study["architecture_after"]),
                    "transformations": _json_value(case_study["transformations"]),
                    "timelineSteps": _json_value(case_study["timeline_steps"]),
                }
            projects.append(item)

        skill_rows = await conn.fetch(
            """
            SELECT sg.id, gi.title, si.name, s.level
            FROM skill_groups sg
            JOIN skill_groups_i18n gi ON gi.group_id = sg.id AND gi.locale = $1
            JOIN skills s ON s.group_id = sg.id
            JOIN skills_i18n si ON si.skill_id = s.id AND si.locale = $1
            ORDER BY sg.sort_order, s.sort_order
            """,
            locale,
        )
        skill_groups_map: dict[str, dict[str, Any]] = {}
        for row in skill_rows:
            gid = str(row["id"])
            if gid not in skill_groups_map:
                skill_groups_map[gid] = {"title": row["title"], "skills": []}
            skill_groups_map[gid]["skills"].append({"name": row["name"], "level": row["level"]})

        career = await conn.fetch(
            """
            SELECT ci.role, ci.description FROM career_timeline c
            JOIN career_timeline_i18n ci ON ci.item_id = c.id AND ci.locale = $1
            ORDER BY c.sort_order
            """,
            locale,
        )

        reading = await conn.fetch(
            """
            SELECT ri.title, r.author, r.type, r.url FROM reading_items r
            JOIN reading_items_i18n ri ON ri.item_id = r.id AND ri.locale = $1
            ORDER BY r.sort_order
            """,
            locale,
        )

        return {
            "site": {
                "url": settings["site_url"],
                "name": settings["site_name"],
                "description": settings["site_description"],
            },
            "presentation": {
                "name": settings["person_name"],
                "title": settings["person_title"],
                "subtitle": settings["person_subtitle"],
                "mail": settings["email"],
                "socials": [
                    {"label": s["label"], "link": s["url"], "ariaLabel": s["aria_label"]}
                    for s in socials
                ],
            },
            "navigation": [{"label": n["label"], "href": n["href"]} for n in nav],
            "experience": list(experience_map.values()),
            "projects": projects,
            "skillGroups": list(skill_groups_map.values()),
            "careerTimeline": [{"role": c["role"], "description": c["description"]} for c in career],
            "readingNow": [
                {
                    "title": r["title"],
                    "author": r["author"],
                    "type": r["type"],
                    **({"url": r["url"]} if r["url"] else {}),
                }
                for r in reading
            ],
            "mediaAssets": media_assets,
            "ui": _load_ui_copy(
                await conn.fetchrow(
                    "SELECT content FROM ui_copy WHERE locale = $1",
                    locale,
                ),
                locale,
            ),
        }


def _load_ui_copy(row: asyncpg.Record | None, locale: Locale) -> dict[str, Any]:
    if not row:
        raise ValueError(f"No UI copy for locale '{locale}'")
    return _json_value(row["content"])


def _json_value(value: Any) -> Any:
    if isinstance(value, str):
        return json.loads(value)
    return value


def _ext_for(filename: str, mime_type: str) -> str:
    if "." in filename:
        return "." + filename.rsplit(".", 1)[-1]
    mapping = {
        "image/png": ".png",
        "image/jpeg": ".jpg",
        "image/webp": ".webp",
        "image/svg+xml": ".svg",
        "image/gif": ".gif",
    }
    return mapping.get(mime_type, ".bin")
