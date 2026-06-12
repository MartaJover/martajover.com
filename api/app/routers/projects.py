import json
from typing import Any, Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/projects", tags=["projects"])


class ProjectI18n(BaseModel):
    title: str
    subtitle: str
    description: str


class TagI18n(BaseModel):
    tag: str


class MetricI18n(BaseModel):
    label: str


class CaseStudyI18n(BaseModel):
    challenge_items: list[str] = []
    goal_items: list[str] = []
    architecture_before: dict[str, Any] = {}
    architecture_after: dict[str, Any] = {}
    transformations: list[dict[str, Any]] = []
    timeline_steps: list[dict[str, Any]] = []


class ProjectCreate(BaseModel):
    slug: str
    featured: bool = False
    external_href: str | None = None
    cover_image_id: str | None = None
    sort_order: int = 0
    status: Literal["published", "draft"] = "published"
    translations: dict[Literal["en", "es"], ProjectI18n]


class ProjectUpdate(BaseModel):
    slug: str
    featured: bool = False
    external_href: str | None = None
    cover_image_id: str | None = None
    sort_order: int = 0
    status: Literal["published", "draft"] = "published"
    translations: dict[Literal["en", "es"], ProjectI18n]


@router.get("")
async def list_projects():
    pool = await get_pool()
    async with pool.acquire() as conn:
        projects = await conn.fetch("SELECT * FROM projects ORDER BY sort_order")
        result = []
        for project in projects:
            translations = await conn.fetch(
                "SELECT locale, title, subtitle, description FROM projects_i18n WHERE project_id = $1",
                project["id"],
            )
            tags = await conn.fetch(
                "SELECT t.id, t.sort_order FROM project_tags t WHERE t.project_id = $1 ORDER BY t.sort_order",
                project["id"],
            )
            tag_list = []
            for tag in tags:
                tag_i18n = await conn.fetch(
                    "SELECT locale, tag FROM project_tags_i18n WHERE tag_id = $1",
                    tag["id"],
                )
                tag_list.append(
                    {
                        "id": str(tag["id"]),
                        "sort_order": tag["sort_order"],
                        "translations": {row["locale"]: dict(row) for row in tag_i18n},
                    }
                )
            metrics = await conn.fetch(
                "SELECT m.id, m.value, m.sort_order FROM project_metrics m WHERE m.project_id = $1 ORDER BY m.sort_order",
                project["id"],
            )
            metric_list = []
            for metric in metrics:
                metric_i18n = await conn.fetch(
                    "SELECT locale, label FROM project_metrics_i18n WHERE metric_id = $1",
                    metric["id"],
                )
                metric_list.append(
                    {
                        "id": str(metric["id"]),
                        "value": metric["value"],
                        "sort_order": metric["sort_order"],
                        "translations": {row["locale"]: dict(row) for row in metric_i18n},
                    }
                )
            case_study = await conn.fetch(
                "SELECT locale, challenge_items, goal_items, architecture_before, architecture_after, transformations, timeline_steps FROM case_studies_i18n WHERE project_id = $1",
                project["id"],
            )
            result.append(
                {
                    "id": str(project["id"]),
                    "slug": project["slug"],
                    "featured": project["featured"],
                    "external_href": project["external_href"],
                    "cover_image_id": str(project["cover_image_id"]) if project["cover_image_id"] else None,
                    "sort_order": project["sort_order"],
                    "status": project["status"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                    "tags": tag_list,
                    "metrics": metric_list,
                    "case_study": {row["locale"]: _case_study_row(row) for row in case_study},
                }
            )
        return result


def _case_study_row(row: Any) -> dict[str, Any]:
    return {
        "challenge_items": list(row["challenge_items"]),
        "goal_items": list(row["goal_items"]),
        "architecture_before": row["architecture_before"],
        "architecture_after": row["architecture_after"],
        "transformations": row["transformations"],
        "timeline_steps": row["timeline_steps"],
    }


@router.get("/{project_id}")
async def get_project(project_id: str):
    projects = await list_projects()
    for project in projects:
        if project["id"] == project_id:
            return project
    return None


@router.post("", dependencies=[Depends(verify_admin_token)])
async def create_project(body: ProjectCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        project_id = await conn.fetchval(
            """
            INSERT INTO projects (slug, featured, external_href, cover_image_id, sort_order, status)
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING id
            """,
            body.slug,
            body.featured,
            body.external_href,
            body.cover_image_id,
            body.sort_order,
            body.status,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO projects_i18n (project_id, locale, title, subtitle, description) VALUES ($1, $2, $3, $4, $5)",
                project_id,
                locale,
                t.title,
                t.subtitle,
                t.description,
            )
    return {"id": str(project_id)}


@router.put("/{project_id}", dependencies=[Depends(verify_admin_token)])
async def update_project(project_id: str, body: ProjectUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            """
            UPDATE projects SET slug=$1, featured=$2, external_href=$3, cover_image_id=$4, sort_order=$5, status=$6
            WHERE id=$7
            """,
            body.slug,
            body.featured,
            body.external_href,
            body.cover_image_id,
            body.sort_order,
            body.status,
            project_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO projects_i18n (project_id, locale, title, subtitle, description) VALUES ($1, $2, $3, $4, $5)
                ON CONFLICT (project_id, locale) DO UPDATE SET
                  title=EXCLUDED.title, subtitle=EXCLUDED.subtitle, description=EXCLUDED.description
                """,
                project_id,
                locale,
                t.title,
                t.subtitle,
                t.description,
            )
    return {"ok": True}


@router.delete("/{project_id}", dependencies=[Depends(verify_admin_token)])
async def delete_project(project_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM projects WHERE id=$1", project_id)
    return {"ok": True}


@router.put("/{project_id}/case-study", dependencies=[Depends(verify_admin_token)])
async def upsert_case_study(project_id: str, translations: dict[Literal["en", "es"], CaseStudyI18n]):
    pool = await get_pool()
    async with pool.acquire() as conn:
        exists = await conn.fetchval("SELECT 1 FROM case_studies WHERE project_id=$1", project_id)
        if not exists:
            await conn.execute("INSERT INTO case_studies (project_id) VALUES ($1)", project_id)
        for locale, cs in translations.items():
            await conn.execute(
                """
                INSERT INTO case_studies_i18n (
                  project_id, locale, challenge_items, goal_items,
                  architecture_before, architecture_after, transformations, timeline_steps
                ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                ON CONFLICT (project_id, locale) DO UPDATE SET
                  challenge_items=EXCLUDED.challenge_items,
                  goal_items=EXCLUDED.goal_items,
                  architecture_before=EXCLUDED.architecture_before,
                  architecture_after=EXCLUDED.architecture_after,
                  transformations=EXCLUDED.transformations,
                  timeline_steps=EXCLUDED.timeline_steps
                """,
                project_id,
                locale,
                cs.challenge_items,
                cs.goal_items,
                json.dumps(cs.architecture_before),
                json.dumps(cs.architecture_after),
                json.dumps(cs.transformations),
                json.dumps(cs.timeline_steps),
            )
    return {"ok": True}
