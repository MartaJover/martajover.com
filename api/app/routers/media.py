from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from fastapi.responses import Response

from app.auth import verify_admin_token
from app.cms_service import _ext_for
from app.db import get_pool

router = APIRouter(prefix="/api/media", tags=["media"])


@router.get("")
async def list_media():
    pool = await get_pool()
    async with pool.acquire() as conn:
        rows = await conn.fetch(
            "SELECT id, slug, filename, mime_type, alt_text, created_at FROM media_assets ORDER BY slug"
        )
        return [
            {
                "id": str(row["id"]),
                "slug": row["slug"],
                "filename": row["filename"],
                "mime_type": row["mime_type"],
                "alt_text": row["alt_text"],
                "created_at": row["created_at"].isoformat(),
                "public_path": f"/media/{row['slug']}{_ext_for(row['filename'], row['mime_type'])}",
            }
            for row in rows
        ]


@router.get("/{slug}/file")
async def get_media_file(slug: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        row = await conn.fetchrow(
            "SELECT filename, mime_type, data FROM media_assets WHERE slug = $1",
            slug,
        )
        if not row:
            raise HTTPException(status_code=404, detail="Media not found")
        return Response(content=bytes(row["data"]), media_type=row["mime_type"])


@router.post("", dependencies=[Depends(verify_admin_token)])
async def upload_media(
    slug: str = Form(...),
    alt_text: str | None = Form(None),
    file: UploadFile = File(...),
):
    data = await file.read()
    filename = file.filename or slug
    mime_type = file.content_type or "application/octet-stream"

    pool = await get_pool()
    async with pool.acquire() as conn:
        media_id = await conn.fetchval(
            """
            INSERT INTO media_assets (slug, filename, mime_type, alt_text, data)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (slug) DO UPDATE SET
              filename=EXCLUDED.filename,
              mime_type=EXCLUDED.mime_type,
              alt_text=EXCLUDED.alt_text,
              data=EXCLUDED.data
            RETURNING id
            """,
            slug,
            filename,
            mime_type,
            alt_text,
            data,
        )
    return {"id": str(media_id), "slug": slug}


@router.delete("/{media_id}", dependencies=[Depends(verify_admin_token)])
async def delete_media(media_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM media_assets WHERE id=$1", media_id)
    return {"ok": True}
