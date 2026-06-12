from typing import Literal

from fastapi import APIRouter, HTTPException, Query

from app.cms_service import build_cms
from app.db import get_pool

router = APIRouter(prefix="/api", tags=["cms"])


@router.get("/cms")
async def get_cms(locale: Literal["en", "es"] = Query("en")):
    pool = await get_pool()
    try:
        return await build_cms(pool, locale)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
