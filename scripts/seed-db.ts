import { readFileSync } from "node:fs";
import { join } from "node:path";
import type pg from "pg";
import { getPool } from "./db-client.js";

const ROOT = join(import.meta.dirname, "..");

const SITE = {
  site_url: "https://martajover.com",
  site_name: "Marta Jover",
  site_description:
    "Design Engineer & Front-End Developer focused on UX, front-end architecture, process modernization, and AI-powered automation.",
  person_name: "Marta Jover",
  person_title: "Design Engineer & Front-End Developer",
  person_subtitle:
    "I bridge design and code — crafting interfaces people enjoy and systems teams can actually maintain.",
  email: "martajover.dev@gmail.com",
};

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/martajoveramoros",
    aria_label: "Marta Jover on LinkedIn",
    sort_order: 0,
  },
  {
    label: "GitHub",
    url: "https://github.com/martaprecygrap",
    aria_label: "Marta Jover on GitHub",
    sort_order: 1,
  },
  {
    label: "Email",
    url: "mailto:martajover.dev@gmail.com",
    aria_label: "Email Marta Jover",
    sort_order: 2,
  },
];

const NAV_ITEMS = [
  { label: "Home", href: "/", sort_order: 0 },
  { label: "About", href: "/about", sort_order: 1 },
  { label: "Experience", href: "/experience", sort_order: 2 },
  { label: "Projects", href: "/projects", sort_order: 3 },
  { label: "Resume", href: "/resume", sort_order: 4 },
  { label: "Contact", href: "/contact", sort_order: 5 },
];

const EXPERIENCE = [
  {
    company: "Precygrap",
    sort_order: 0,
    roles: [
      {
        title: "Front-End Developer",
        period: "Jan 2025 – Present",
        description: [
          "Web development with modern front-end architecture",
          "Odoo integration and front-end automation workflows",
          "Leading digital modernization initiatives",
        ],
        sort_order: 0,
      },
      {
        title: "UX/UI Designer",
        period: "Aug 2024 – Jan 2025",
        description: [
          "Product-focused web design and SEO-optimized interfaces",
          "User research and analytics-driven design decisions",
          "Front-end development with HTML, CSS, and Bootstrap",
        ],
        sort_order: 1,
      },
      {
        title: "Web Designer",
        period: "Sep 2022 – Aug 2024",
        description: [
          "Complete corporate website redesign",
          "E-commerce development with WordPress and WooCommerce",
          "Brand identity and web analytics implementation",
        ],
        sort_order: 2,
      },
    ],
  },
  {
    company: "ZEUS by LLYC",
    sort_order: 1,
    roles: [
      {
        title: "UX/UI Design Internship",
        period: "May 2024 – Jul 2024",
        description: [
          "Internal sales tool design and UX research leadership",
          "Client website redesign and marketing materials",
          "Stakeholder coordination and design documentation",
        ],
        sort_order: 0,
      },
    ],
  },
  {
    company: "Lavernia & Cienfuegos",
    sort_order: 2,
    roles: [
      {
        title: "Product Design Internship",
        period: "Apr 2022 – Jun 2022",
        description: [
          "3D-printed product design and modeling",
          "Packaging design for cosmetics products",
          "Prototyping and visual presentation",
        ],
        sort_order: 0,
      },
    ],
  },
];

const PROJECTS = [
  {
    slug: "precygrap-digital-modernization",
    title: "Precygrap Digital Modernization",
    subtitle: "Legacy stack migration & workflow transformation",
    description:
      "End-to-end modernization of a legacy corporate website — from Dreamweaver templates and FTP to Astro, Git, and automated deployment pipelines.",
    tags: ["Astro", "Tailwind", "Git", "CI/CD", "Automation"],
    featured: true,
    sort_order: 0,
    metrics: [
      { value: "XX%", label: "faster updates", sort_order: 0 },
      { value: "XX%", label: "fewer manual steps", sort_order: 1 },
      { value: "XX", label: "Lighthouse score", sort_order: 2 },
      { value: "XXh", label: "saved per month", sort_order: 3 },
    ],
    case_study: {
      challenge_items: [
        "HTML + CSS + Bootstrap",
        "Dreamweaver templates",
        "FTP deployment",
        "Manual processes",
        "No version control",
      ],
      goal_items: [
        "Modernize the stack",
        "Improve maintainability",
        "Improve scalability",
        "Reduce repetitive work",
        "Create a future-proof workflow",
      ],
      architecture_before: {
        title: "Before — Legacy Stack",
        layers: [
          { label: "Deployment", items: ["Dreamweaver", "FTP"] },
          { label: "Templates", items: ["DWT files", "Manual includes"] },
          { label: "Frontend", items: ["HTML", "CSS", "Bootstrap"] },
        ],
      },
      architecture_after: {
        title: "After — Modern Stack",
        layers: [
          { label: "Deployment", items: ["GitHub Actions", "Vercel"] },
          { label: "Components", items: ["Astro components", "Content collections"] },
          { label: "Frontend", items: ["Astro", "Tailwind CSS", "TypeScript"] },
        ],
      },
      transformations: [
        {
          number: 1,
          title: "Website Migration",
          from: { label: "From", items: ["HTML", "CSS", "Bootstrap"] },
          to: { label: "To", items: ["Astro", "Tailwind CSS"] },
          benefits: ["Better performance", "Better developer experience", "Reusable architecture"],
        },
        {
          number: 2,
          title: "Version Control Transformation",
          from: { label: "From", items: ["Finder folders", "Manual copies", "File duplication"] },
          to: { label: "To", items: ["Git", "GitHub workflow"] },
          benefits: ["Traceability", "Collaboration", "Safer deployments"],
        },
        {
          number: 3,
          title: "Planned CI/CD Implementation",
          from: { label: "From", items: ["Dreamweaver", "FTP deployment"] },
          to: { label: "To", items: ["GitHub Actions", "Automated deployments", "Vercel pipeline"] },
          benefits: ["Faster releases", "Reduced human error"],
        },
        {
          number: 4,
          title: "Component Architecture",
          from: { label: "From", items: ["Dreamweaver templates"] },
          to: { label: "To", items: ["Astro components"] },
          benefits: ["Reusability", "Consistency", "Easier maintenance"],
        },
        {
          number: 5,
          title: "AI Automation",
          from: {
            label: "Examples",
            items: ["Manual content updates", "Repetitive admin tasks", "Data entry"],
          },
          to: { label: "To", items: ["Content workflows", "Productivity tools", "Data transformation"] },
          benefits: ["Time savings", "Fewer errors", "Scalable processes"],
        },
      ],
      timeline_steps: [
        {
          phase: "Q3 2024",
          title: "Audit & Planning",
          description: "Mapped legacy stack, identified pain points, defined modernization goals.",
        },
        {
          phase: "Q4 2024",
          title: "Stack Migration",
          description: "Migrated from HTML/CSS/Bootstrap to Astro and Tailwind CSS.",
        },
        {
          phase: "Q1 2025",
          title: "Git & Workflow",
          description: "Introduced version control, GitHub workflows, and component architecture.",
        },
        {
          phase: "Q2 2025",
          title: "CI/CD & Automation",
          description: "Planned automated deployments and AI-powered content workflows.",
        },
      ],
    },
    cover_image_slug: null,
  },
  {
    slug: "design-system-foundation",
    title: "Design System Foundation",
    subtitle: "Component library & design tokens",
    description:
      "Building a scalable design system with reusable components, consistent tokens, and documentation for cross-functional teams.",
    tags: ["Figma", "Design Systems", "UI Design"],
    featured: false,
    sort_order: 1,
    metrics: [],
    case_study: null,
    cover_image_slug: null,
  },
  {
    slug: "ux-research-toolkit",
    title: "UX Research Toolkit",
    subtitle: "Internal research workflow",
    description:
      "Structured UX research templates and workflows to streamline user interviews, usability testing, and insight synthesis.",
    tags: ["UX Research", "Figma", "Process"],
    featured: false,
    sort_order: 2,
    metrics: [],
    case_study: null,
    cover_image_slug: null,
  },
];

const SKILL_GROUPS = [
  {
    title: "Design",
    sort_order: 0,
    skills: [
      { name: "UX Research", level: 85, sort_order: 0 },
      { name: "UI Design", level: 90, sort_order: 1 },
      { name: "Design Systems", level: 80, sort_order: 2 },
      { name: "Figma", level: 92, sort_order: 3 },
    ],
  },
  {
    title: "Front-End",
    sort_order: 1,
    skills: [
      { name: "HTML", level: 95, sort_order: 0 },
      { name: "CSS", level: 92, sort_order: 1 },
      { name: "JavaScript", level: 85, sort_order: 2 },
      { name: "Astro", level: 88, sort_order: 3 },
      { name: "Tailwind", level: 90, sort_order: 4 },
      { name: "React", level: 78, sort_order: 5 },
    ],
  },
  {
    title: "Development Workflow",
    sort_order: 2,
    skills: [
      { name: "Git", level: 88, sort_order: 0 },
      { name: "GitHub", level: 90, sort_order: 1 },
      { name: "CI/CD", level: 75, sort_order: 2 },
      { name: "Automation", level: 82, sort_order: 3 },
    ],
  },
];

const CAREER_TIMELINE = [
  {
    role: "UX/UI Designer",
    description: "Research-driven interface design and design systems.",
    sort_order: 0,
  },
  {
    role: "Front-End Developer",
    description: "Building responsive, accessible web experiences.",
    sort_order: 1,
  },
  {
    role: "Design Engineer",
    description: "Bridging design and engineering to modernize workflows.",
    sort_order: 2,
  },
];

const READING_ITEMS = [
  { title: "Refactoring UI", author: "Adam Wathan & Steve Schoger", type: "book", url: null, sort_order: 0 },
  { title: "The Design of Everyday Things", author: "Don Norman", type: "book", url: null, sort_order: 1 },
  {
    title: "JavaScript.info",
    author: "javascript.info",
    type: "course",
    url: "https://javascript.info",
    sort_order: 2,
  },
];

async function clearTables(client: pg.PoolClient) {
  await client.query(`
    TRUNCATE TABLE
      case_studies,
      project_metrics,
      project_tags,
      projects,
      experience_roles,
      companies,
      skills,
      skill_groups,
      career_timeline,
      reading_items,
      nav_items,
      social_links,
      site_settings,
      media_assets
    CASCADE
  `);
}

async function seed() {
  const pool = getPool();
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    await clearTables(client);

    // Site settings
    await client.query(
      `INSERT INTO site_settings (site_url, site_name, site_description, person_name, person_title, person_subtitle, email)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        SITE.site_url,
        SITE.site_name,
        SITE.site_description,
        SITE.person_name,
        SITE.person_title,
        SITE.person_subtitle,
        SITE.email,
      ],
    );

    // Social links
    for (const social of SOCIAL_LINKS) {
      await client.query(
        `INSERT INTO social_links (label, url, aria_label, sort_order) VALUES ($1, $2, $3, $4)`,
        [social.label, social.url, social.aria_label, social.sort_order],
      );
    }

    // Nav items
    for (const nav of NAV_ITEMS) {
      await client.query(
        `INSERT INTO nav_items (label, href, sort_order) VALUES ($1, $2, $3)`,
        [nav.label, nav.href, nav.sort_order],
      );
    }

    // Media: FincUp.png example image
    const fincupPath = join(ROOT, "public", "FincUp.png");
    const fincupData = readFileSync(fincupPath);
    const mediaResult = await client.query(
      `INSERT INTO media_assets (slug, filename, mime_type, alt_text, data)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      ["fincup-cover", "FincUp.png", "image/png", "FincUp project cover image", fincupData],
    );
    const fincupMediaId = mediaResult.rows[0].id;

    // Experience
    for (const company of EXPERIENCE) {
      const companyResult = await client.query(
        `INSERT INTO companies (name, sort_order) VALUES ($1, $2) RETURNING id`,
        [company.company, company.sort_order],
      );
      const companyId = companyResult.rows[0].id;

      for (const role of company.roles) {
        await client.query(
          `INSERT INTO experience_roles (company_id, title, period, description, sort_order)
           VALUES ($1, $2, $3, $4, $5)`,
          [companyId, role.title, role.period, role.description, role.sort_order],
        );
      }
    }

    // Projects
    for (const project of PROJECTS) {
      const coverImageId =
        project.cover_image_slug === "fincup-cover" ? fincupMediaId : null;

      const projectResult = await client.query(
        `INSERT INTO projects (slug, title, subtitle, description, featured, cover_image_id, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id`,
        [
          project.slug,
          project.title,
          project.subtitle,
          project.description,
          project.featured,
          coverImageId,
          project.sort_order,
        ],
      );
      const projectId = projectResult.rows[0].id;

      for (const tag of project.tags) {
        await client.query(`INSERT INTO project_tags (project_id, tag) VALUES ($1, $2)`, [
          projectId,
          tag,
        ]);
      }

      for (const metric of project.metrics) {
        await client.query(
          `INSERT INTO project_metrics (project_id, value, label, sort_order) VALUES ($1, $2, $3, $4)`,
          [projectId, metric.value, metric.label, metric.sort_order],
        );
      }

      if (project.case_study) {
        const cs = project.case_study;
        await client.query(
          `INSERT INTO case_studies (
            project_id, challenge_items, goal_items,
            architecture_before, architecture_after,
            transformations, timeline_steps
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            projectId,
            cs.challenge_items,
            cs.goal_items,
            JSON.stringify(cs.architecture_before),
            JSON.stringify(cs.architecture_after),
            JSON.stringify(cs.transformations),
            JSON.stringify(cs.timeline_steps),
          ],
        );
      }
    }

    // Skill groups
    for (const group of SKILL_GROUPS) {
      const groupResult = await client.query(
        `INSERT INTO skill_groups (title, sort_order) VALUES ($1, $2) RETURNING id`,
        [group.title, group.sort_order],
      );
      const groupId = groupResult.rows[0].id;

      for (const skill of group.skills) {
        await client.query(
          `INSERT INTO skills (group_id, name, level, sort_order) VALUES ($1, $2, $3, $4)`,
          [groupId, skill.name, skill.level, skill.sort_order],
        );
      }
    }

    // Career timeline
    for (const item of CAREER_TIMELINE) {
      await client.query(
        `INSERT INTO career_timeline (role, description, sort_order) VALUES ($1, $2, $3)`,
        [item.role, item.description, item.sort_order],
      );
    }

    // Reading items
    for (const item of READING_ITEMS) {
      await client.query(
        `INSERT INTO reading_items (title, author, type, url, sort_order) VALUES ($1, $2, $3, $4, $5)`,
        [item.title, item.author, item.type, item.url, item.sort_order],
      );
    }

    await client.query("COMMIT");
    console.log("Database seeded successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
