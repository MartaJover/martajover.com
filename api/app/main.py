import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import close_pool
from app.routers import career, cms, experience, media, nav, projects, reading, site, skills, ui

load_dotenv()

app = FastAPI(title="martajover CMS API", docs_url="/docs", redoc_url=None)

origins = os.environ.get("CORS_ORIGINS", "http://localhost:4321,http://localhost:4322").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cms.router)
app.include_router(site.router)
app.include_router(nav.router)
app.include_router(experience.router)
app.include_router(projects.router)
app.include_router(skills.router)
app.include_router(media.router)
app.include_router(career.router)
app.include_router(reading.router)
app.include_router(ui.router)


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.on_event("shutdown")
async def shutdown():
    await close_pool()
