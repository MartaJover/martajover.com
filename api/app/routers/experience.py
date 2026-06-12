from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth import verify_admin_token
from app.db import get_pool

router = APIRouter(prefix="/api/experience", tags=["experience"])


class CompanyI18n(BaseModel):
    name: str


class RoleI18n(BaseModel):
    title: str
    description: list[str]


class RoleCreate(BaseModel):
    period: str
    sort_order: int = 0
    translations: dict[Literal["en", "es"], RoleI18n]


class RoleUpdate(RoleCreate):
    pass


class CompanyCreate(BaseModel):
    sort_order: int = 0
    translations: dict[Literal["en", "es"], CompanyI18n]
    roles: list[RoleCreate] = []


class CompanyUpdate(BaseModel):
    sort_order: int = 0
    translations: dict[Literal["en", "es"], CompanyI18n]


@router.get("")
async def list_experience():
    pool = await get_pool()
    async with pool.acquire() as conn:
        companies = await conn.fetch("SELECT * FROM companies ORDER BY sort_order")
        result = []
        for company in companies:
            translations = await conn.fetch(
                "SELECT locale, name FROM companies_i18n WHERE company_id = $1",
                company["id"],
            )
            roles = await conn.fetch(
                "SELECT * FROM experience_roles WHERE company_id = $1 ORDER BY sort_order",
                company["id"],
            )
            role_list = []
            for role in roles:
                role_i18n = await conn.fetch(
                    "SELECT locale, title, description FROM experience_roles_i18n WHERE role_id = $1",
                    role["id"],
                )
                role_list.append(
                    {
                        "id": str(role["id"]),
                        "period": role["period"],
                        "sort_order": role["sort_order"],
                        "translations": {row["locale"]: dict(row) for row in role_i18n},
                    }
                )
            result.append(
                {
                    "id": str(company["id"]),
                    "sort_order": company["sort_order"],
                    "translations": {row["locale"]: dict(row) for row in translations},
                    "roles": role_list,
                }
            )
        return result


@router.post("/companies", dependencies=[Depends(verify_admin_token)])
async def create_company(body: CompanyCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        company_id = await conn.fetchval(
            "INSERT INTO companies (sort_order) VALUES ($1) RETURNING id",
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO companies_i18n (company_id, locale, name) VALUES ($1, $2, $3)",
                company_id,
                locale,
                t.name,
            )
        for role in body.roles:
            role_id = await conn.fetchval(
                "INSERT INTO experience_roles (company_id, period, sort_order) VALUES ($1, $2, $3) RETURNING id",
                company_id,
                role.period,
                role.sort_order,
            )
            for locale, t in role.translations.items():
                await conn.execute(
                    "INSERT INTO experience_roles_i18n (role_id, locale, title, description) VALUES ($1, $2, $3, $4)",
                    role_id,
                    locale,
                    t.title,
                    t.description,
                )
    return {"id": str(company_id)}


@router.put("/companies/{company_id}", dependencies=[Depends(verify_admin_token)])
async def update_company(company_id: str, body: CompanyUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE companies SET sort_order=$1 WHERE id=$2",
            body.sort_order,
            company_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO companies_i18n (company_id, locale, name) VALUES ($1, $2, $3)
                ON CONFLICT (company_id, locale) DO UPDATE SET name=EXCLUDED.name
                """,
                company_id,
                locale,
                t.name,
            )
    return {"ok": True}


@router.delete("/companies/{company_id}", dependencies=[Depends(verify_admin_token)])
async def delete_company(company_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM companies WHERE id=$1", company_id)
    return {"ok": True}


@router.post("/companies/{company_id}/roles", dependencies=[Depends(verify_admin_token)])
async def create_role(company_id: str, body: RoleCreate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        role_id = await conn.fetchval(
            "INSERT INTO experience_roles (company_id, period, sort_order) VALUES ($1, $2, $3) RETURNING id",
            company_id,
            body.period,
            body.sort_order,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                "INSERT INTO experience_roles_i18n (role_id, locale, title, description) VALUES ($1, $2, $3, $4)",
                role_id,
                locale,
                t.title,
                t.description,
            )
    return {"id": str(role_id)}


@router.put("/roles/{role_id}", dependencies=[Depends(verify_admin_token)])
async def update_role(role_id: str, body: RoleUpdate):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            "UPDATE experience_roles SET period=$1, sort_order=$2 WHERE id=$3",
            body.period,
            body.sort_order,
            role_id,
        )
        for locale, t in body.translations.items():
            await conn.execute(
                """
                INSERT INTO experience_roles_i18n (role_id, locale, title, description) VALUES ($1, $2, $3, $4)
                ON CONFLICT (role_id, locale) DO UPDATE SET title=EXCLUDED.title, description=EXCLUDED.description
                """,
                role_id,
                locale,
                t.title,
                t.description,
            )
    return {"ok": True}


@router.delete("/roles/{role_id}", dependencies=[Depends(verify_admin_token)])
async def delete_role(role_id: str):
    pool = await get_pool()
    async with pool.acquire() as conn:
        await conn.execute("DELETE FROM experience_roles WHERE id=$1", role_id)
    return {"ok": True}
