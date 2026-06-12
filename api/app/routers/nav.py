from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/nav", tags=["nav"])


class NavI18n(BaseModel):
    label: str


class NavCreate(BaseModel):
    href: str
    sort_order: int = 0
    is_visible: bool = True
    translations: dict[Literal["en", "es"], NavI18n]


class NavUpdate(NavCreate):
    pass


@router.get("")
async def list_nav():
    pool = await get_pool()
    async with pool.acquire() as conn:
        items = await conn.fetch("SELECT * FROM nav_items ORDER BY sort_order")
        result = []
        for item in items:
            translations = await conn.fetch(
                "SELECT locale, label FROM nav_items_i18n WHERE nav_item_id = $1",
                item["id"],
            )
            result.append(
                {
                    "id": str(item["id"]),
                    "href": item["href"],
                    "sort_order": item["sort_order"],
                    "is_visible": item["is_visible"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                }
            )
        return result


@router.post("", dependencies=[Depends(verify_admin_token)])
async def create_nav(body: NavCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        item_id = await conn.fetchval(
            "INSERT INTO nav_items (href, sort_order, is_visible) VALUES ($1, $2, $3) RETURNING id",
            body.href,
            body.sort_order,
            body.is_visible,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO nav_items_i18n (nav_item_id, locale, label) VALUES ($1, $2, $3)",
                item_id,
                locale,
                t.label,
            )
    return {"id": str(item_id)}


@router.put("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def update_nav(item_id: str, body: NavUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE nav_items SET href=$1, sort_order=$2, is_visible=$3 WHERE id=$4",
            body.href,
            body.sort_order,
            body.is_visible,
            item_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO nav_items_i18n (nav_item_id, locale, label) VALUES ($1, $2, $3)
                ON CONFLICT (nav_item_id, locale) DO UPDATE SET label=EXCLUDED.label
                """,
                item_id,
                locale,
                t.label,
            )
    return {"ok": True}


@router.delete("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def delete_nav(item_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM nav_items WHERE id=$1", item_id)
    return {"ok": True}
