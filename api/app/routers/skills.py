from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/skills", tags=["skills"])


class GroupI18n(BaseModel):
    title: str


class SkillI18n(BaseModel):
    name: str


class SkillCreate(BaseModel):
    level: int
    sort_order: int = 0
    translations: dict[Literal["en", "es"], SkillI18n]


class GroupCreate(BaseModel):
    sort_order: int = 0
    translations: dict[Literal["en", "es"], GroupI18n]
    skills: list[SkillCreate] = []


class GroupUpdate(BaseModel):
    sort_order: int = 0
    translations: dict[Literal["en", "es"], GroupI18n]


class SkillUpdate(SkillCreate):
    pass


@router.get("")
async def list_skill_groups():
    pool = await get_pool()
    async with pool.acquire() as conn:
        groups = await conn.fetch("SELECT * FROM skill_groups ORDER BY sort_order")
        result = []
        for group in groups:
            translations = await conn.fetch(
                "SELECT locale, title FROM skill_groups_i18n WHERE group_id = $1",
                group["id"],
            )
            skills = await conn.fetch(
                "SELECT * FROM skills WHERE group_id = $1 ORDER BY sort_order",
                group["id"],
            )
            skill_list = []
            for skill in skills:
                skill_i18n = await conn.fetch(
                    "SELECT locale, name FROM skills_i18n WHERE skill_id = $1",
                    skill["id"],
                )
                skill_list.append(
                    {
                        "id": str(skill["id"]),
                        "level": skill["level"],
                        "sort_order": skill["sort_order"],
                        "translations": {row["locale"]: dict(row) for row in skill_i18n},
                    }
                )
            result.append(
                {
                    "id": str(group["id"]),
                    "sort_order": group["sort_order"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                    "skills": skill_list,
                }
            )
        return result


@router.post("/groups", dependencies=[Depends(verify_admin_token)])
async def create_group(body: GroupCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        group_id = await conn.fetchval(
            "INSERT INTO skill_groups (sort_order) VALUES ($1) RETURNING id",
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO skill_groups_i18n (group_id, locale, title) VALUES ($1, $2, $3)",
                group_id,
                locale,
                t.title,
            )
        for skill in body.skills:
            skill_id = await conn.fetchval(
                "INSERT INTO skills (group_id, level, sort_order) VALUES ($1, $2, $3) RETURNING id",
                group_id,
                skill.level,
                skill.sort_order,
            )
            for locale, t in skill.translations.items():
                await conn.execute(
                    "INSERT INTO skills_i18n (skill_id, locale, name) VALUES ($1, $2, $3)",
                    skill_id,
                    locale,
                    t.name,
                )
    return {"id": str(group_id)}


@router.put("/groups/{group_id}", dependencies=[Depends(verify_admin_token)])
async def update_group(group_id: str, body: GroupUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("UPDATE skill_groups SET sort_order=$1 WHERE id=$2", body.sort_order, group_id)
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO skill_groups_i18n (group_id, locale, title) VALUES ($1, $2, $3)
                ON CONFLICT (group_id, locale) DO UPDATE SET title=EXCLUDED.title
                """,
                group_id,
                locale,
                t.title,
            )
    return {"ok": True}


@router.delete("/groups/{group_id}", dependencies=[Depends(verify_admin_token)])
async def delete_group(group_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM skill_groups WHERE id=$1", group_id)
    return {"ok": True}


@router.post("/groups/{group_id}/skills", dependencies=[Depends(verify_admin_token)])
async def create_skill(group_id: str, body: SkillCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        skill_id = await conn.fetchval(
            "INSERT INTO skills (group_id, level, sort_order) VALUES ($1, $2, $3) RETURNING id",
            group_id,
            body.level,
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO skills_i18n (skill_id, locale, name) VALUES ($1, $2, $3)",
                skill_id,
                locale,
                t.name,
            )
    return {"id": str(skill_id)}


@router.put("/skills/{skill_id}", dependencies=[Depends(verify_admin_token)])
async def update_skill(skill_id: str, body: SkillUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE skills SET level=$1, sort_order=$2 WHERE id=$3",
            body.level,
            body.sort_order,
            skill_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO skills_i18n (skill_id, locale, name) VALUES ($1, $2, $3)
                ON CONFLICT (skill_id, locale) DO UPDATE SET name=EXCLUDED.name
                """,
                skill_id,
                locale,
                t.name,
            )
    return {"ok": True}


@router.delete("/skills/{skill_id}", dependencies=[Depends(verify_admin_token)])
async def delete_skill(skill_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM skills WHERE id=$1", skill_id)
    return {"ok": True}
