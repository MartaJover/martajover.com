from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/career", tags=["career"])


class CareerI18n(BaseModel):
    role: str
    description: str


class CareerCreate(BaseModel):
    sort_order: int = 0
    translations: dict[Literal["en", "es"], CareerI18n]


class CareerUpdate(CareerCreate):
    pass


@router.get("")
async def list_career():
    pool = await get_pool()
    async with pool.acquire() as conn:
        items = await conn.fetch("SELECT * FROM career_timeline ORDER BY sort_order")
        result = []
        for item in items:
            translations = await conn.fetch(
                "SELECT locale, role, description FROM career_timeline_i18n WHERE item_id = $1",
                item["id"],
            )
            result.append(
                {
                    "id": str(item["id"]),
                    "sort_order": item["sort_order"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                }
            )
        return result


@router.post("", dependencies=[Depends(verify_admin_token)])
async def create_career(body: CareerCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        item_id = await conn.fetchval(
            "INSERT INTO career_timeline (sort_order) VALUES ($1) RETURNING id",
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO career_timeline_i18n (item_id, locale, role, description) VALUES ($1, $2, $3, $4)",
                item_id,
                locale,
                t.role,
                t.description,
            )
    return {"id": str(item_id)}


@router.put("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def update_career(item_id: str, body: CareerUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("UPDATE career_timeline SET sort_order=$1 WHERE id=$2", body.sort_order, item_id)
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO career_timeline_i18n (item_id, locale, role, description) VALUES ($1, $2, $3, $4)
                ON CONFLICT (item_id, locale) DO UPDATE SET role=EXCLUDED.role, description=EXCLUDED.description
                """,
                item_id,
                locale,
                t.role,
                t.description,
            )
    return {"ok": True}


@router.delete("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def delete_career(item_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM career_timeline WHERE id=$1", item_id)
    return {"ok": True}
