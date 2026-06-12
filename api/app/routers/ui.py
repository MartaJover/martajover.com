import json
from typing import Any, Literal

from fastapi import APIRouter, Depends, HTTPException

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/ui", tags=["ui"])

Locale = Literal["en", "es"]


@router.get("")
async def list_ui_copy():
    pool = await get_pool()
    async with pool.acquire() as conn:
        rows = await conn.fetch("SELECT locale, content, updated_at FROM ui_copy ORDER BY locale")
        return [
            {
                "locale": row["locale"],
                "content": row["content"],
                "updated_at": row["updated_at"].isoformat(),
            }
            for row in rows
        ]


@router.get("/{locale}")
async def get_ui_copy(locale: Locale):
    pool = await get_pool()
    async with pool.acquire() as conn:
        row = await conn.fetchrow(
            "SELECT locale, content, updated_at FROM ui_copy WHERE locale = $1",
            locale,
        )
        if not row:
            raise HTTPException(status_code=404, detail=f"No UI copy for locale '{locale}'")
        return {
            "locale": row["locale"],
            "content": row["content"],
            "updated_at": row["updated_at"].isoformat(),
        }


@router.put("/{locale}", dependencies=[Depends(verify_admin_token)])
async def update_ui_copy(locale: Locale, body: dict[str, Any]):
    pool = await get_pool()
    async with pool.acquire() as conn:
        result = await conn.execute(
            """
            INSERT INTO ui_copy (locale, content, updated_at)
            VALUES ($1, $2::jsonb, now())
            ON CONFLICT (locale) DO UPDATE SET content = EXCLUDED.content, updated_at = now()
            """,
            locale,
            json.dumps(body),
        )
        if result == "INSERT 0 0":
            raise HTTPException(status_code=500, detail="Failed to save UI copy")
    return {"ok": True}
