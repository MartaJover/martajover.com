from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/site", tags=["site"])


class SiteI18n(BaseModel):
    site_description: str
    person_title: str
    person_subtitle: str


class SiteUpdate(BaseModel):
    site_url: str
    site_name: str
    person_name: str
    email: str
    translations: dict[Literal["en", "es"], SiteI18n]


class SocialLinkI18n(BaseModel):
    label: str
    aria_label: str


class SocialLinkCreate(BaseModel):
    url: str
    sort_order: int = 0
    translations: dict[Literal["en", "es"], SocialLinkI18n]


class SocialLinkUpdate(SocialLinkCreate):
    pass


@router.get("")
async def get_site():
    pool = await get_pool()
    async with pool.acquire() as conn:
        site = await conn.fetchrow("SELECT * FROM site_settings ORDER BY id LIMIT 1")
        if not site:
            return None
        translations = await conn.fetch(
            "SELECT locale, site_description, person_title, person_subtitle FROM site_settings_i18n WHERE site_settings_id = $1",
            site["id"],
        )
        return {
            "id": site["id"],
            "site_url": site["site_url"],
            "site_name": site["site_name"],
            "person_name": site["person_name"],
            "email": site["email"],
            "translations": {row["locale"]: dict(row) for row in translations},
        }


@router.put("", dependencies=[Depends(verify_admin_token)])
async def update_site(body: SiteUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        site = await conn.fetchrow("SELECT id FROM site_settings ORDER BY id LIMIT 1")
        if not site:
            raise ValueError("No site settings")
        await conn.execute(
            "UPDATE site_settings SET site_url=$1, site_name=$2, person_name=$3, email=$4, updated_at=now() WHERE id=$5",
            body.site_url,
            body.site_name,
            body.person_name,
            body.email,
            site["id"],
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO site_settings_i18n (site_settings_id, locale, site_description, person_title, person_subtitle)
                VALUES ($1, $2, $3, $4, $5)
                ON CONFLICT (site_settings_id, locale) DO UPDATE SET
                  site_description=EXCLUDED.site_description,
                  person_title=EXCLUDED.person_title,
                  person_subtitle=EXCLUDED.person_subtitle
                """,
                site["id"],
                locale,
                t.site_description,
                t.person_title,
                t.person_subtitle,
            )
    return {"ok": True}


@router.get("/social-links")
async def list_social_links():
    pool = await get_pool()
    async with pool.acquire() as conn:
        links = await conn.fetch("SELECT * FROM social_links ORDER BY sort_order")
        result = []
        for link in links:
            translations = await conn.fetch(
                "SELECT locale, label, aria_label FROM social_links_i18n WHERE social_link_id = $1",
                link["id"],
            )
            result.append(
                {
                    "id": str(link["id"]),
                    "url": link["url"],
                    "sort_order": link["sort_order"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                }
            )
        return result


@router.post("/social-links", dependencies=[Depends(verify_admin_token)])
async def create_social_link(body: SocialLinkCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        link_id = await conn.fetchval(
            "INSERT INTO social_links (url, sort_order) VALUES ($1, $2) RETURNING id",
            body.url,
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO social_links_i18n (social_link_id, locale, label, aria_label) VALUES ($1, $2, $3, $4)",
                link_id,
                locale,
                t.label,
                t.aria_label,
            )
    return {"id": str(link_id)}


@router.put("/social-links/{link_id}", dependencies=[Depends(verify_admin_token)])
async def update_social_link(link_id: str, body: SocialLinkUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE social_links SET url=$1, sort_order=$2 WHERE id=$3",
            body.url,
            body.sort_order,
            link_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO social_links_i18n (social_link_id, locale, label, aria_label) VALUES ($1, $2, $3, $4)
                ON CONFLICT (social_link_id, locale) DO UPDATE SET label=EXCLUDED.label, aria_label=EXCLUDED.aria_label
                """,
                link_id,
                locale,
                t.label,
                t.aria_label,
            )
    return {"ok": True}


@router.delete("/social-links/{link_id}", dependencies=[Depends(verify_admin_token)])
async def delete_social_link(link_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM social_links WHERE id=$1", link_id)
    return {"ok": True}
