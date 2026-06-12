# martajover.com

Professional portfolio for Marta Jover — Design Engineer & Front-End Developer.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and TypeScript. Inspired by the [astro-portfolio-template](https://github.com/MaeWolff/astro-portfolio-template).

## Features

- Static site generation optimized for Vercel
- Dark mode with system preference detection
- SEO metadata, Open Graph, structured data, sitemap, and RSS
- Blog-ready content collections
- WCAG AA accessible components
- Responsive, performance-focused architecture

## Development

Site content (projects, experience, skills, images) is stored in PostgreSQL and synced to the Astro build at compile time.

### First-time setup

```bash
npm install
cp .env.example .env
npm run db:up          # start Postgres via Docker
npm run db:seed        # populate DB from seed data
npm run cms:sync       # generate src/generated/cms.json + public/media/
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

### Daily workflow

```bash
npm run db:up          # if Docker is not running
npm run cms:sync       # after editing content in the database
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

`npm run build` runs `cms:sync` first, so `DATABASE_URL` must point to a reachable Postgres instance (local Docker or a cloud provider like Neon/Supabase for Vercel).

## CMS (PostgreSQL)

| Command | Description |
|---------|-------------|
| `npm run db:up` | Start Postgres container |
| `npm run db:down` | Stop Postgres container |
| `npm run db:seed` | Reset and seed database |
| `npm run cms:sync` | Export DB → `src/generated/cms.json` + `public/media/` |

## Deploy

Deploy to [Vercel](https://vercel.com) — the project includes a `vercel.json` configured for Astro static output.

## Project Structure

```
src/
├── components/     # Reusable UI, sections, layout, SEO
├── content/        # Blog posts (content collections)
├── data/           # Site content and configuration
├── layouts/        # Page layouts
├── pages/          # Routes
└── styles/         # Global CSS and Tailwind
```

## Customization

- **Content**: Manage in PostgreSQL (`npm run db:seed` for initial data, then edit via SQL or a future admin UI). Run `npm run cms:sync` after changes.
- **Blog**: Add markdown posts to `src/content/posts/` (stays in git, not in the CMS)
- **Resume**: Replace `public/cv.pdf` with your latest resume
- **OG Image**: Replace `public/opengraph-image.jpg`
