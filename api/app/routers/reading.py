from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/reading", tags=["reading"])


class ReadingI18n(BaseModel):
    title: str


class ReadingCreate(BaseModel):
    author: str
    type: Literal["book", "article", "course"]
    url: str | None = None
    sort_order: int = 0
    translations: dict[Literal["en", "es"], ReadingI18n]


class ReadingUpdate(ReadingCreate):
    pass


@router.get("")
async def list_reading():
    pool = await get_pool()
    async with pool.acquire() as conn:
        items = await conn.fetch("SELECT * FROM reading_items ORDER BY sort_order")
        result = []
        for item in items:
            translations = await conn.fetch(
                "SELECT locale, title FROM reading_items_i18n WHERE item_id = $1",
                item["id"],
            )
            result.append(
                {
                    "id": str(item["id"]),
                    "author": item["author"],
                    "type": item["type"],
                    "url": item["url"],
                    "sort_order": item["sort_order"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                }
            )
        return result


@router.post("", dependencies=[Depends(verify_admin_token)])
async def create_reading(body: ReadingCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        item_id = await conn.fetchval(
            "INSERT INTO reading_items (author, type, url, sort_order) VALUES ($1, $2, $3, $4) RETURNING id",
            body.author,
            body.type,
            body.url,
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO reading_items_i18n (item_id, locale, title) VALUES ($1, $2, $3)",
                item_id,
                locale,
                t.title,
            )
    return {"id": str(item_id)}


@router.put("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def update_reading(item_id: str, body: ReadingUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE reading_items SET author=$1, type=$2, url=$3, sort_order=$4 WHERE id=$5",
            body.author,
            body.type,
            body.url,
            body.sort_order,
            item_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO reading_items_i18n (item_id, locale, title) VALUES ($1, $2, $3)
                ON CONFLICT (item_id, locale) DO UPDATE SET title=EXCLUDED.title
                """,
                item_id,
                locale,
                t.title,
            )
    return {"ok": True}


@router.delete("/{item_id}", dependencies=[Depends(verify_admin_token)])
async def delete_reading(item_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM reading_items WHERE id=$1", item_id)
    return {"ok": True}
