export type Locale = "en" | "es";

export type I18n<T> = Record<Locale, T>;

export const SITE = {
  site_url: "https://martajover.com",
  site_name: "Marta Jover",
  person_name: "Marta Jover",
  email: "martajover.dev@gmail.com",
  i18n: {
    en: {
      site_description:
        "Design Engineer & Front-End Developer focused on SEO, modern web stacks, polished UI, and contemporary design.",
      person_title: "Design Engineer & Front-End Developer",
      person_subtitle:
        "I keep websites relevant — sharp on SEO and tech stack, with UI and design that feel modern and intentional.",
    },
    es: {
      site_description:
        "Design Engineer y Desarrolladora Front-End especializada en SEO, stacks web modernos, UI cuidada y diseño contemporáneo.",
      person_title: "Design Engineer y Desarrolladora Front-End",
      person_subtitle:
        "Mantengo las webs relevantes — con SEO y stack al día, UI cuidada y un diseño que se siente moderno e intencional.",
    },
  } satisfies I18n<{
    site_description: string;
    person_title: string;
    person_subtitle: string;
  }>,
};

export const SOCIAL_LINKS = [
  {
    url: "https://linkedin.com/in/martajoveramoros",
    sort_order: 0,
    i18n: {
      en: { label: "LinkedIn", aria_label: "Marta Jover on LinkedIn" },
      es: { label: "LinkedIn", aria_label: "Marta Jover en LinkedIn" },
    },
  },
  {
    url: "https://github.com/martaprecygrap",
    sort_order: 1,
    i18n: {
      en: { label: "GitHub", aria_label: "Marta Jover on GitHub" },
      es: { label: "GitHub", aria_label: "Marta Jover en GitHub" },
    },
  },
  {
    url: "mailto:martajover.dev@gmail.com",
    sort_order: 2,
    i18n: {
      en: { label: "Email", aria_label: "Email Marta Jover" },
      es: { label: "Email", aria_label: "Enviar email a Marta Jover" },
    },
  },
];

export const NAV_ITEMS = [
  {
    href: "/",
    sort_order: 0,
    i18n: { en: { label: "Home" }, es: { label: "Inicio" } },
  },
  {
    href: "/about",
    sort_order: 1,
    i18n: { en: { label: "About" }, es: { label: "Sobre mí" } },
  },
  {
    href: "/experience",
    sort_order: 2,
    i18n: { en: { label: "Experience" }, es: { label: "Experiencia" } },
  },
  {
    href: "/projects",
    sort_order: 3,
    i18n: { en: { label: "Projects" }, es: { label: "Proyectos" } },
  },
  {
    href: "/resume",
    sort_order: 4,
    i18n: { en: { label: "Resume" }, es: { label: "Currículum" } },
  },
  {
    href: "/contact",
    sort_order: 5,
    i18n: { en: { label: "Contact" }, es: { label: "Contacto" } },
  },
];

export const EXPERIENCE = [
  {
    sort_order: 0,
    i18n: { en: { name: "Precygrap" }, es: { name: "Precygrap" } },
    roles: [
      {
        period: "Jan 2025 – Present",
        sort_order: 0,
        i18n: {
          en: {
            title: "Front-End Developer",
            description: [
              "Web development with modern front-end architecture",
              "Odoo integration and front-end automation workflows",
              "Leading digital modernization initiatives",
            ],
          },
          es: {
            title: "Desarrolladora Front-End",
            description: [
              "Desarrollo web con arquitectura front-end moderna",
              "Integración con Odoo y automatizaciones front-end",
              "Liderazgo de iniciativas de modernización digital",
            ],
          },
        },
      },
      {
        period: "Aug 2024 – Jan 2025",
        sort_order: 1,
        i18n: {
          en: {
            title: "UX/UI Designer",
            description: [
              "Product-focused web design and SEO-optimized interfaces",
              "User research and analytics-driven design decisions",
              "Front-end development with HTML, CSS, and Bootstrap",
            ],
          },
          es: {
            title: "Diseñadora UX/UI",
            description: [
              "Diseño web orientado a producto e interfaces optimizadas para SEO",
              "Investigación de usuarios y decisiones de diseño basadas en analítica",
              "Desarrollo front-end con HTML, CSS y Bootstrap",
            ],
          },
        },
      },
      {
        period: "Sep 2022 – Aug 2024",
        sort_order: 2,
        i18n: {
          en: {
            title: "Web Designer",
            description: [
              "Complete corporate website redesign",
              "E-commerce development with WordPress and WooCommerce",
              "Brand identity and web analytics implementation",
            ],
          },
          es: {
            title: "Diseñadora Web",
            description: [
              "Rediseño completo de la web corporativa",
              "Desarrollo de e-commerce con WordPress y WooCommerce",
              "Identidad de marca e implementación de analítica web",
            ],
          },
        },
      },
    ],
  },
  {
    sort_order: 1,
    i18n: { en: { name: "ZEUS by LLYC" }, es: { name: "ZEUS by LLYC" } },
    roles: [
      {
        period: "May 2024 – Jul 2024",
        sort_order: 0,
        i18n: {
          en: {
            title: "UX/UI Design Internship",
            description: [
              "Internal sales tool design and UX research leadership",
              "Client website redesign and marketing materials",
              "Stakeholder coordination and design documentation",
            ],
          },
          es: {
            title: "Prácticas de Diseño UX/UI",
            description: [
              "Diseño de herramienta interna y liderazgo de UX research",
              "Rediseño web para cliente y materiales de marketing",
              "Coordinación con stakeholders y documentación de diseño",
            ],
          },
        },
      },
    ],
  },
  {
    sort_order: 2,
    i18n: { en: { name: "Lavernia & Cienfuegos" }, es: { name: "Lavernia & Cienfuegos" } },
    roles: [
      {
        period: "Apr 2022 – Jun 2022",
        sort_order: 0,
        i18n: {
          en: {
            title: "Product Design Internship",
            description: [
              "3D-printed product design and modeling",
              "Packaging design for cosmetics products",
              "Prototyping and visual presentation",
            ],
          },
          es: {
            title: "Prácticas de Diseño de Producto",
            description: [
              "Diseño de producto para fabricación en impresión 3D",
              "Diseño de packaging para productos de cosmética",
              "Prototipado y presentación visual",
            ],
          },
        },
      },
    ],
  },
];

const PRECYGRAP_CASE_STUDY = {
  en: {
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
  es: {
    challenge_items: [
      "HTML + CSS + Bootstrap",
      "Plantillas Dreamweaver",
      "Despliegue por FTP",
      "Procesos manuales",
      "Sin control de versiones",
    ],
    goal_items: [
      "Modernizar el stack",
      "Mejorar la mantenibilidad",
      "Mejorar la escalabilidad",
      "Reducir trabajo repetitivo",
      "Crear un flujo de trabajo a prueba de futuro",
    ],
    architecture_before: {
      title: "Antes — Stack legacy",
      layers: [
        { label: "Despliegue", items: ["Dreamweaver", "FTP"] },
        { label: "Plantillas", items: ["Archivos DWT", "Includes manuales"] },
        { label: "Frontend", items: ["HTML", "CSS", "Bootstrap"] },
      ],
    },
    architecture_after: {
      title: "Después — Stack moderno",
      layers: [
        { label: "Despliegue", items: ["GitHub Actions", "Vercel"] },
        { label: "Componentes", items: ["Componentes Astro", "Content collections"] },
        { label: "Frontend", items: ["Astro", "Tailwind CSS", "TypeScript"] },
      ],
    },
    transformations: [
      {
        number: 1,
        title: "Migración de la web",
        from: { label: "De", items: ["HTML", "CSS", "Bootstrap"] },
        to: { label: "A", items: ["Astro", "Tailwind CSS"] },
        benefits: ["Mejor rendimiento", "Mejor experiencia de desarrollo", "Arquitectura reutilizable"],
      },
      {
        number: 2,
        title: "Transformación del control de versiones",
        from: { label: "De", items: ["Carpetas en Finder", "Copias manuales", "Duplicación de archivos"] },
        to: { label: "A", items: ["Git", "Flujo con GitHub"] },
        benefits: ["Trazabilidad", "Colaboración", "Despliegues más seguros"],
      },
      {
        number: 3,
        title: "Implementación planificada de CI/CD",
        from: { label: "De", items: ["Dreamweaver", "Despliegue FTP"] },
        to: { label: "A", items: ["GitHub Actions", "Despliegues automatizados", "Pipeline en Vercel"] },
        benefits: ["Releases más rápidos", "Menos error humano"],
      },
      {
        number: 4,
        title: "Arquitectura de componentes",
        from: { label: "De", items: ["Plantillas Dreamweaver"] },
        to: { label: "A", items: ["Componentes Astro"] },
        benefits: ["Reutilización", "Consistencia", "Mantenimiento más fácil"],
      },
      {
        number: 5,
        title: "Automatización con IA",
        from: {
          label: "Ejemplos",
          items: ["Actualizaciones manuales", "Tareas admin repetitivas", "Entrada de datos"],
        },
        to: { label: "A", items: ["Flujos de contenido", "Herramientas de productividad", "Transformación de datos"] },
        benefits: ["Ahorro de tiempo", "Menos errores", "Procesos escalables"],
      },
    ],
    timeline_steps: [
      {
        phase: "Q3 2024",
        title: "Auditoría y planificación",
        description: "Mapeo del stack legacy, identificación de pain points y definición de objetivos.",
      },
      {
        phase: "Q4 2024",
        title: "Migración del stack",
        description: "Migración de HTML/CSS/Bootstrap a Astro y Tailwind CSS.",
      },
      {
        phase: "Q1 2025",
        title: "Git y flujo de trabajo",
        description: "Control de versiones, flujos en GitHub y arquitectura de componentes.",
      },
      {
        phase: "Q2 2025",
        title: "CI/CD y automatización",
        description: "Despliegues automatizados y flujos de contenido con IA.",
      },
    ],
  },
};

export const PROJECTS = [
  {
    slug: "precygrap-digital-modernization",
    featured: true,
    sort_order: 0,
    cover_image_slug: null as string | null,
    i18n: {
      en: {
        title: "Precygrap Digital Modernization",
        subtitle: "Legacy stack migration & workflow transformation",
        description:
          "End-to-end modernization of a legacy corporate website — from Dreamweaver templates and FTP to Astro, Git, and automated deployment pipelines.",
      },
      es: {
        title: "Modernización Digital de Precygrap",
        subtitle: "Migración de stack legacy y transformación de flujos",
        description:
          "Modernización integral de una web corporativa legacy — de plantillas Dreamweaver y FTP a Astro, Git y pipelines de despliegue automatizado.",
      },
    },
    tags: [
      { sort_order: 0, i18n: { en: { tag: "Astro" }, es: { tag: "Astro" } } },
      { sort_order: 1, i18n: { en: { tag: "Tailwind" }, es: { tag: "Tailwind" } } },
      { sort_order: 2, i18n: { en: { tag: "Git" }, es: { tag: "Git" } } },
      { sort_order: 3, i18n: { en: { tag: "CI/CD" }, es: { tag: "CI/CD" } } },
      { sort_order: 4, i18n: { en: { tag: "Automation" }, es: { tag: "Automatización" } } },
    ],
    metrics: [
      {
        value: "XX%",
        sort_order: 0,
        i18n: { en: { label: "faster updates" }, es: { label: "actualizaciones más rápidas" } },
      },
      {
        value: "XX%",
        sort_order: 1,
        i18n: { en: { label: "fewer manual steps" }, es: { label: "menos pasos manuales" } },
      },
      {
        value: "XX",
        sort_order: 2,
        i18n: { en: { label: "Lighthouse score" }, es: { label: "puntuación Lighthouse" } },
      },
      {
        value: "XXh",
        sort_order: 3,
        i18n: { en: { label: "saved per month" }, es: { label: "ahorradas al mes" } },
      },
    ],
    case_study: PRECYGRAP_CASE_STUDY,
  },
  {
    slug: "design-system-foundation",
    featured: false,
    sort_order: 1,
    cover_image_slug: null,
    i18n: {
      en: {
        title: "Design System Foundation",
        subtitle: "Component library & design tokens",
        description:
          "Building a scalable design system with reusable components, consistent tokens, and documentation for cross-functional teams.",
      },
      es: {
        title: "Base del Design System",
        subtitle: "Librería de componentes y design tokens",
        description:
          "Construcción de un design system escalable con componentes reutilizables, tokens consistentes y documentación para equipos multidisciplinares.",
      },
    },
    tags: [
      { sort_order: 0, i18n: { en: { tag: "Figma" }, es: { tag: "Figma" } } },
      { sort_order: 1, i18n: { en: { tag: "Design Systems" }, es: { tag: "Design Systems" } } },
      { sort_order: 2, i18n: { en: { tag: "UI Design" }, es: { tag: "Diseño UI" } } },
    ],
    metrics: [],
    case_study: null,
  },
  {
    slug: "ux-research-toolkit",
    featured: false,
    sort_order: 2,
    cover_image_slug: null,
    i18n: {
      en: {
        title: "UX Research Toolkit",
        subtitle: "Internal research workflow",
        description:
          "Structured UX research templates and workflows to streamline user interviews, usability testing, and insight synthesis.",
      },
      es: {
        title: "Kit de UX Research",
        subtitle: "Flujo interno de investigación",
        description:
          "Plantillas y flujos de UX research para agilizar entrevistas, tests de usabilidad y síntesis de insights.",
      },
    },
    tags: [
      { sort_order: 0, i18n: { en: { tag: "UX Research" }, es: { tag: "UX Research" } } },
      { sort_order: 1, i18n: { en: { tag: "Figma" }, es: { tag: "Figma" } } },
      { sort_order: 2, i18n: { en: { tag: "Process" }, es: { tag: "Proceso" } } },
    ],
    metrics: [],
    case_study: null,
  },
];

export const SKILL_GROUPS = [
  {
    sort_order: 0,
    i18n: { en: { title: "Design" }, es: { title: "Diseño" } },
    skills: [
      { level: 85, sort_order: 0, i18n: { en: { name: "UX Research" }, es: { name: "UX Research" } } },
      { level: 90, sort_order: 1, i18n: { en: { name: "UI Design" }, es: { name: "Diseño UI" } } },
      { level: 80, sort_order: 2, i18n: { en: { name: "Design Systems" }, es: { name: "Design Systems" } } },
      { level: 92, sort_order: 3, i18n: { en: { name: "Figma" }, es: { name: "Figma" } } },
    ],
  },
  {
    sort_order: 1,
    i18n: { en: { title: "Front-End" }, es: { title: "Front-End" } },
    skills: [
      { level: 95, sort_order: 0, i18n: { en: { name: "HTML" }, es: { name: "HTML" } } },
      { level: 92, sort_order: 1, i18n: { en: { name: "CSS" }, es: { name: "CSS" } } },
      { level: 85, sort_order: 2, i18n: { en: { name: "JavaScript" }, es: { name: "JavaScript" } } },
      { level: 88, sort_order: 3, i18n: { en: { name: "Astro" }, es: { name: "Astro" } } },
      { level: 90, sort_order: 4, i18n: { en: { name: "Tailwind" }, es: { name: "Tailwind" } } },
      { level: 78, sort_order: 5, i18n: { en: { name: "React" }, es: { name: "React" } } },
    ],
  },
  {
    sort_order: 2,
    i18n: { en: { title: "Development Workflow" }, es: { title: "Flujo de desarrollo" } },
    skills: [
      { level: 88, sort_order: 0, i18n: { en: { name: "Git" }, es: { name: "Git" } } },
      { level: 90, sort_order: 1, i18n: { en: { name: "GitHub" }, es: { name: "GitHub" } } },
      { level: 75, sort_order: 2, i18n: { en: { name: "CI/CD" }, es: { name: "CI/CD" } } },
      { level: 82, sort_order: 3, i18n: { en: { name: "Automation" }, es: { name: "Automatización" } } },
    ],
  },
];

export const CAREER_TIMELINE = [
  {
    sort_order: 0,
    i18n: {
      en: { role: "UX/UI Designer", description: "Research-driven interface design and design systems." },
      es: { role: "Diseñadora UX/UI", description: "Diseño de interfaces basado en investigación y design systems." },
    },
  },
  {
    sort_order: 1,
    i18n: {
      en: { role: "Front-End Developer", description: "Building responsive, accessible web experiences." },
      es: { role: "Desarrolladora Front-End", description: "Construcción de experiencias web responsive y accesibles." },
    },
  },
  {
    sort_order: 2,
    i18n: {
      en: { role: "Design Engineer", description: "Bridging design and engineering to modernize workflows." },
      es: { role: "Design Engineer", description: "Unir diseño e ingeniería para modernizar flujos de trabajo." },
    },
  },
];

export const READING_ITEMS = [
  {
    author: "Adam Wathan & Steve Schoger",
    type: "book" as const,
    url: null,
    sort_order: 0,
    i18n: { en: { title: "Refactoring UI" }, es: { title: "Refactoring UI" } },
  },
  {
    author: "Don Norman",
    type: "book" as const,
    url: null,
    sort_order: 1,
    i18n: { en: { title: "The Design of Everyday Things" }, es: { title: "The Design of Everyday Things" } },
  },
  {
    author: "javascript.info",
    type: "course" as const,
    url: "https://javascript.info",
    sort_order: 2,
    i18n: { en: { title: "JavaScript.info" }, es: { title: "JavaScript.info" } },
  },
];

export const LOCALES: Locale[] = ["en", "es"];
