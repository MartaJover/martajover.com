# martajover.com

Professional portfolio for Marta Jover — Design Engineer & Front-End Developer.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), TypeScript, **PostgreSQL**, and **FastAPI**. Content is bilingual (EN/ES) and managed through a local admin UI.

---

## System overview

The project has **four runtime components** in local development:

```mermaid
flowchart TB
  subgraph docker [Docker Compose]
    DB[(PostgreSQL\n:5432)]
    API[FastAPI API\n:8000]
    Admin[Admin UI\n:4322]
    DB --> API
    Admin -->|CRUD + Bearer token| API
  end

  subgraph node [npm — your machine]
  Public[Public Astro site\n:4321]
  end

  Public -->|SSR fetch per request| API
  API --> DB

  subgraph files [Generated files]
    JSON[src/generated/cms.json]
    Media[public/media/]
  end

  DB -->|cms:sync| JSON
  DB -->|cms:sync| Media
  JSON -.->|fallback if API down| Public
```

| Component | URL / port | How to start | Purpose |
|-----------|------------|--------------|---------|
| **Public site** | http://localhost:4321 | `npm run dev` | Portfolio visitors see this |
| **Admin UI** | http://localhost:4322 | `docker compose up -d` | Edit CMS content (local only) |
| **FastAPI** | http://localhost:8000 | `docker compose up -d` | REST API + Swagger docs |
| **PostgreSQL** | `localhost:5432` | `docker compose up -d` | Source of truth for content |

**API docs (Swagger):** http://localhost:8000/docs  
**Health check:** http://localhost:8000/health

---

## Data flow

### Development (live updates)

```mermaid
sequenceDiagram
  participant You
  participant Admin as Admin UI :4322
  participant API as FastAPI :8000
  participant DB as PostgreSQL
  participant Site as Public site :4321

  You->>Admin: Edit project title (ES)
  Admin->>API: PUT /api/projects/{id}
  API->>DB: UPDATE projects_i18n
  You->>Site: Refresh /es/projects/...
  Site->>API: GET /api/cms?locale=es
  API->>DB: SELECT
  API-->>Site: CmsData JSON
  Site-->>You: Updated page
```

Middleware (`src/middleware.ts`) fetches from the API on **every request** during `npm run dev`, so changes appear immediately after a browser refresh.

### Production build (static, opaque HTML)

```mermaid
flowchart LR
  subgraph buildTime [Build time only]
    DB[(PostgreSQL)]
    API[FastAPI :8000]
    Sync[cms:sync]
    AstroBuild[astro build]
    DB --> Sync
    DB --> API
    API --> AstroBuild
    Sync --> AstroBuild
  end

  AstroBuild --> Dist[dist/\nstatic HTML]
  Dist --> Vercel[Vercel CDN]

  API -.->|not deployed publicly| X[blocked]
  Admin -.->|never in dist| X
```

- **Primary:** Astro fetches `GET /api/cms?locale=…` at build time (server-side).
- **Fallback:** If `CMS_API_URL` is unset, Astro uses `src/generated/cms.json` from `cms:sync`.
- **Result:** Deployed HTML has content baked in — no API URLs or backend hints (`verify-build.ts` enforces this).

---

## Quick start

### First-time setup

```bash
npm install
cp .env.example .env
docker compose up -d --build   # Postgres + API + Admin UI
npm run db:seed                # bilingual seed data
npm run cms:sync               # export fallback JSON + media
npm run dev                    # public site → http://localhost:4321
```

Admin dashboard: **http://localhost:4322** (starts with Docker Compose).

On the admin dashboard (http://localhost:4322), save the API token: **`dev-token`** (matches `ADMIN_API_TOKEN` in `.env`).

### Daily workflow

```bash
docker compose up -d       # Postgres + API + Admin (if not running)
# Edit content at http://localhost:4322
npm run dev                # preview changes on refresh
```

Shortcut: `npm run dev:full` starts Docker + public dev server.

To run the admin UI **outside** Docker (optional): `npm run admin:install && npm run admin:dev`

---

## Access guide

### Public site routes

English at `/`, Spanish at `/es/`.

| Page | English | Spanish |
|------|---------|---------|
| Home | http://localhost:4321/ | http://localhost:4321/es/ |
| About | /about | /es/about |
| Experience | /experience | /es/experience |
| Projects | /projects | /es/projects |
| Project detail | /projects/{slug} | /es/projects/{slug} |
| Resume | /resume | /es/resume |
| Contact | /contact | /es/contact |
| CV download | /cv.pdf | /cv.pdf |

After build: `npm run preview` → same paths on http://localhost:4321.

### Admin UI routes

Base URL: **http://localhost:4322**

| Screen | Path | What you edit |
|--------|------|----------------|
| Dashboard | `/` | Links, API token setup |
| Site settings | `/site` | Site metadata, social links (EN + ES tabs) |
| Projects | `/projects` | List all projects |
| Edit project | `/projects/{id}` | Title, case study JSON, status |
| New project | `/projects/new` | Create project |
| Experience | `/experience` | Companies + roles |
| Skills | `/skills` | Skill groups + levels |
| Media | `/media` | Upload images (BYTEA in DB) |
| Career timeline | `/career` | Career narrative steps |
| Reading list | `/reading` | Books / articles / courses |

### API endpoints

Base URL: **http://localhost:8000**

| Endpoint | Auth | Used by |
|----------|------|---------|
| `GET /health` | — | Docker healthcheck |
| `GET /api/cms?locale=en\|es` | — | Public site (dev + build) |
| `GET /api/ui`, `GET /api/ui/{locale}` | — | Admin |
| `PUT /api/ui/{locale}` | Bearer | Admin |
| `GET /api/site` | — | Admin |
| `PUT /api/site` | Bearer | Admin |
| `GET/POST/PUT/DELETE /api/site/social-links` | Bearer on writes | Admin |
| `GET/POST/PUT/DELETE /api/nav` | Bearer on writes | Admin |
| `GET /api/experience` | — | Admin |
| `POST/PUT/DELETE /api/experience/companies…` | Bearer | Admin |
| `GET/POST/PUT/DELETE /api/projects` | Bearer on writes | Admin |
| `PUT /api/projects/{id}/case-study` | Bearer | Admin |
| `GET/POST/PUT/DELETE /api/skills` | Bearer on writes | Admin |
| `GET/POST/DELETE /api/media` | Bearer on writes | Admin |
| `GET /api/media/{slug}/file` | — | Admin preview |
| `GET/POST/PUT/DELETE /api/career` | Bearer on writes | Admin |
| `GET/POST/PUT/DELETE /api/reading` | Bearer on writes | Admin |

Auth header for writes: `Authorization: Bearer dev-token`

Interactive docs: http://localhost:8000/docs

### Environment variables

Copy `.env.example` → `.env`:

| Variable | Example | Who reads it |
|----------|---------|--------------|
| `DATABASE_URL` | `postgresql://martajover:martajover@localhost:5432/martajover_cms` | Node scripts, local tools |
| `CMS_API_URL` | `http://localhost:8000` | Public Astro (middleware, build) |
| `ADMIN_API_TOKEN` | `dev-token` | FastAPI + Admin UI |

Admin app uses `PUBLIC_API_URL` in `admin/.env` (defaults to `http://localhost:8000`).

---

## Content model

```mermaid
erDiagram
  site_settings ||--o{ site_settings_i18n : locale
  projects ||--o{ projects_i18n : locale
  projects ||--o| case_studies : has
  case_studies ||--o{ case_studies_i18n : locale
  companies ||--o{ companies_i18n : locale
  companies ||--o{ experience_roles : has
  experience_roles ||--o{ experience_roles_i18n : locale
  skill_groups ||--o{ skill_groups_i18n : locale
  skill_groups ||--o{ skills : has
  skills ||--o{ skills_i18n : locale
  media_assets ||--o{ projects : cover_image
```

- **Database schema:** `db/init.sql`
- **Seed data (EN + ES):** `scripts/seed-data.ts` → `npm run db:seed`
- **UI chrome** (button labels, section headings, featured skills): `ui_copy` table (JSON per locale), seeded from `scripts/seed-ui-copy.ts`
- **CMS content** (projects, experience, skills, presentation): PostgreSQL, per locale
- **Blog posts:** `src/content/posts/` — git-based, outside CMS

---

## Commands reference

### Infrastructure

| Command | Description |
|---------|-------------|
| `docker compose up -d` | Start Postgres (`:5432`) + API (`:8000`) |
| `docker compose down` | Stop containers |
| `npm run api:up` | Same as `docker compose up -d db api` |
| `npm run db:up` | Alias: `docker compose up -d` |

### Database

| Command | Description |
|---------|-------------|
| `npm run db:seed` | Truncate + seed bilingual data |
| `npm run db:reset` | Wipe volume, restart Docker, seed |

### Public site

| Command | Description |
|---------|-------------|
| `npm run dev` | Sync + Astro dev server → `:4321` |
| `npm run build` | Sync + typecheck + static build + security scan |
| `npm run preview` | Serve `dist/` locally |
| `npm run cms:sync` | DB → `cms.json` + `public/media/` |
| `npm run verify:build` | Scan `dist/` for leaked API/DB strings |

### Admin

| Command | Description |
|---------|-------------|
| `docker compose up -d` | Starts Admin UI at http://localhost:4322 (with API + DB) |
| `npm run admin:install` | `npm install` inside `admin/` (only if running admin outside Docker) |
| `npm run admin:dev` | Admin UI on host → `:4322` (alternative to Docker) |

### Tests

| Command | What it runs |
|---------|----------------|
| `npm test` | Vitest: unit + site + integration (if API up) |
| `npm run test:unit` | i18n utils, merge translations, CMS JSON |
| `npm run test:site` | Built HTML: languages, CV, security |
| `npm run test:integration` | FastAPI read + CRUD (needs Docker) |
| `npm run test:e2e:install` | Install Playwright Chromium (first time) |
| `npm run test:e2e` | Browser tests via `astro preview` |
| `npm run test:all` | vitest → build → Playwright |

---

## Project structure

```
martajover.com/
├── api/                    # FastAPI backend (Docker)
│   └── app/routers/        # REST endpoints
├── admin/                  # Admin Astro app (:4322, Docker + never deployed)
│   ├── Dockerfile
│   └── src/pages/          # CMS editing screens
├── db/
│   └── init.sql            # PostgreSQL schema (bilingual)
├── scripts/
│   ├── seed-db.ts          # Populate DB from seed-data.ts
│   ├── sync-cms.ts         # DB → cms.json + media files
│   └── verify-build.ts     # Post-build security scan
├── src/                    # Public Astro site
│   ├── middleware.ts       # Fetches CMS from API per request
│   ├── i18n/               # Locale helpers + merge CMS + ui_copy
│   ├── data/               # fetch-cms.ts, cms.ts, config
│   ├── pages/              # Routes (/ and /es/)
│   ├── components/         # UI, layout, SEO
│   └── generated/cms.json  # Fallback export (gitignored)
├── tests/                  # Vitest unit + integration + site
├── e2e/                    # Playwright browser tests
├── public/                 # Static assets (cv.pdf, images)
├── docker-compose.yml      # db + api services
└── .env.example            # Environment template
```

---

## Deploy

Static output goes to `dist/` and deploys to [Vercel](https://vercel.com) (`vercel.json`).

**Build requirements:**
- `DATABASE_URL` must reach Postgres (local Docker, Neon, or Supabase).
- Optionally `CMS_API_URL` if the API is reachable during CI build.
- `cms:sync` runs automatically in `npm run build` as fallback.

**Not deployed to production:**
- Admin UI (`admin/`)
- FastAPI (local/dev only; content is baked into HTML at build time)

---

## Customization

| What | Where |
|------|-------|
| CMS content | Admin UI or API → Postgres |
| UI labels / section copy | Admin → UI Copy, or DB `ui_copy` |
| Blog posts | `src/content/posts/*.md` |
| Resume PDF | Replace `public/cv.pdf` |
| OG image | Replace `public/opengraph-image.jpg` |
| Site URL / name | Admin → Site, or DB `site_settings` |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `cms:sync` fails | `docker compose up -d` and check `DATABASE_URL` in `.env` |
| Public site shows stale content | Restart `npm run dev`; confirm API is up at `:8000` |
| Admin saves fail with 401 | Set token `dev-token` on admin dashboard |
| Admin can't reach API | Check `PUBLIC_API_URL` in `admin/.env` |
| Empty DB after first boot | `npm run db:seed` |
| Schema changed | `npm run db:reset` (wipes data) |
| E2E tests fail | `npm run build` then `npm run test:e2e:install` |
