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

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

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

- **Content**: Edit files in `src/data/` for experience, projects, skills, and presentation info
- **Blog**: Add markdown posts to `src/content/posts/`
- **Resume**: Replace `public/cv.pdf` with your latest resume
- **OG Image**: Replace `public/opengraph-image.jpg`
