import type { CmsUi } from "../src/types/cms.js";

/** UI copy seeded into ui_copy table — no literals remain in src/i18n/*.ts */
export const UI_COPY: Record<"en" | "es", CmsUi> = {
  en: {
    header: {
      brandAria: "Marta Jover homepage",
      contactCta: "Contact",
      menuToggle: "Toggle navigation menu",
      langEn: "EN",
      langEs: "ES",
      switchToEn: "View site in English",
      switchToEs: "View site in Spanish",
    },
    footer: {
      ctaTitle: "Got something worth building? I'd love to hear about it.",
      ctaBeforeResume: "Check my",
      ctaAfterResume: "or reach out directly if something here sparked an idea.",
      resume: "resume",
      rights: "All rights reserved.",
    },
    hero: {
      eyebrow: "SEO · Modern Stack · UI · Design",
      greeting: "Hi, I'm",
      downloadCv: "Download CV",
      getInTouch: "Get in touch",
    },
    featuredSkills: [
      {
        title: "SEO & Modern Stack",
        description:
          "Keeping websites relevant and discoverable — strong technical SEO paired with a modern, maintainable front-end stack that performs.",
        highlights: ["Technical SEO", "Astro", "Performance", "Scalable Architecture"],
      },
      {
        title: "UI Design",
        description:
          "Clear, considered interfaces with strong hierarchy and flow — design that guides users and makes every interaction feel effortless.",
        highlights: ["UI Design", "Design Systems", "UX Research", "Figma"],
      },
      {
        title: "Modern Design",
        description:
          "Contemporary visual language with intentional typography, spacing, and detail — web experiences that look current, not dated.",
        highlights: ["Visual Design", "Typography", "Responsive Layout", "Accessibility"],
      },
    ],
    about: {
      metaDescription:
        "Industrial Design Engineer, UX/UI Designer, and Front-End Developer bridging design and development.",
      title: "About",
      subtitle: "Bridging design and development to build better digital experiences.",
      paragraph1:
        "I'm an Industrial Design Engineer turned UX/UI Designer and Front-End Developer, currently studying Full-Stack JavaScript. My unique background lets me move fluidly between research, visual design, and production code.",
      paragraph2:
        "I specialize in bridging the gap between design and engineering — translating user needs into scalable front-end systems, modernizing legacy workflows, and building automation that reduces repetitive work. Whether it's a design system, a component architecture, or an AI-powered content pipeline, I focus on solutions that are maintainable, accessible, and built to last.",
      badges: [
        "Industrial Design Engineer",
        "UX/UI Designer",
        "Front-End Developer",
        "Studying Full-Stack JS",
      ],
      bridgeTitle: "Design ↔ Development",
      bridgeItems: [
        { title: "User-centered design", description: "Research, prototyping, systems" },
        { title: "Production-ready code", description: "Astro, React, Tailwind, APIs" },
        { title: "Workflow automation", description: "CI/CD, Git, AI tooling" },
      ],
    },
    experience: {
      metaDescription:
        "Professional experience at Precygrap, ZEUS by LLYC, and Lavernia & Cienfuegos.",
      title: "Experience",
      subtitle:
        "A journey from product design to design engineering — building at the intersection of craft and code.",
    },
    projects: {
      metaDescription:
        "Selected projects in UX design, front-end development, and digital modernization.",
      title: "Projects",
      subtitle:
        "Case studies and selected work spanning design systems, UX research, and digital transformation.",
      allProjects: "← All Projects",
      caseStudy: "Case Study",
      project: "Project",
      challenge: "Challenge",
      legacyTitle: "Legacy Website & Workflow",
      goalsTitle: "Goals",
      architecture: "Architecture",
      actions: "Actions",
      timeline: "Timeline",
      results: "Results",
      resultsNote:
        "Measurable impact from the modernization initiative. Replace placeholder values with final metrics as they become available.",
      comingSoon: "Full case study coming soon.",
      discussProject: "Discuss this project",
      featured: "Featured",
    },
    resume: {
      metaDescription: "Resume of Marta Jover — Design Engineer & Front-End Developer.",
      title: "Resume",
      subtitle:
        "Design Engineer & Front-End Developer with experience in UX, web development, and digital modernization.",
      downloadPdf: "Download PDF",
      contactMe: "Contact me",
      experience: "Experience",
      contact: "Contact",
      skills: "Skills",
      education: "Education",
      educationDegree: "Industrial Design Engineering",
      educationCurrent: "Currently studying Full-Stack JavaScript",
    },
    contact: {
      metaDescription:
        "Get in touch with Marta Jover — available for design engineering and front-end development opportunities.",
      title: "Contact",
      subtitle: "Open to collaborations, freelance projects, and full-time opportunities.",
      linkedInHint: "Connect professionally",
      githubHint: "View my code and projects",
      emailHint: "Send me a message",
      directEmail: "Prefer a direct conversation? Email me at",
    },
    skills: {
      title: "Skills",
      subtitle: "A multidisciplinary toolkit spanning design, development, and workflow optimization.",
    },
    skipLink: "Skip to content",
  },
  es: {
    header: {
      brandAria: "Página de inicio de Marta Jover",
      contactCta: "Contacto",
      menuToggle: "Abrir menú de navegación",
      langEn: "EN",
      langEs: "ES",
      switchToEn: "Ver sitio en inglés",
      switchToEs: "Ver sitio en español",
    },
    footer: {
      ctaTitle: "¿Tienes algo que merezca construirse? Me encantaría saber de ello.",
      ctaBeforeResume: "Consulta mi",
      ctaAfterResume: "o escríbeme directamente si algo aquí te ha inspirado.",
      resume: "currículum",
      rights: "Todos los derechos reservados.",
    },
    hero: {
      eyebrow: "SEO · Stack moderno · UI · Diseño",
      greeting: "Hola, soy",
      downloadCv: "Descargar CV",
      getInTouch: "Contactar",
    },
    featuredSkills: [
      {
        title: "SEO y Stack Moderno",
        description:
          "Mantener las webs relevantes y visibles — SEO técnico sólido junto con un stack front-end moderno, mantenible y performante.",
        highlights: ["SEO técnico", "Astro", "Rendimiento", "Arquitectura escalable"],
      },
      {
        title: "Diseño UI",
        description:
          "Interfaces claras y cuidadas con jerarquía y flujo — diseño que guía al usuario y hace que cada interacción se sienta natural.",
        highlights: ["Diseño UI", "Design Systems", "UX Research", "Figma"],
      },
      {
        title: "Diseño Moderno",
        description:
          "Lenguaje visual contemporáneo con tipografía, espaciado y detalle intencional — experiencias web actuales, no anticuadas.",
        highlights: ["Diseño visual", "Tipografía", "Diseño responsive", "Accesibilidad"],
      },
    ],
    about: {
      metaDescription:
        "Ingeniera en Diseño Industrial, diseñadora UX/UI y desarrolladora Front-End que une diseño y desarrollo.",
      title: "Sobre mí",
      subtitle: "Uniendo diseño y desarrollo para crear mejores experiencias digitales.",
      paragraph1:
        "Soy Ingeniera en Diseño Industrial, diseñadora UX/UI y desarrolladora Front-End, actualmente estudiando JavaScript Full-Stack. Mi perfil me permite moverme con fluidez entre investigación, diseño visual y código de producción.",
      paragraph2:
        "Me especializo en cerrar la brecha entre diseño e ingeniería — traducir necesidades de usuario en sistemas front-end escalables, modernizar flujos legacy y automatizar trabajo repetitivo. Ya sea un design system, una arquitectura de componentes o un pipeline de contenido con IA, busco soluciones mantenibles, accesibles y duraderas.",
      badges: [
        "Ingeniera en Diseño Industrial",
        "Diseñadora UX/UI",
        "Desarrolladora Front-End",
        "Estudiando Full-Stack JS",
      ],
      bridgeTitle: "Diseño ↔ Desarrollo",
      bridgeItems: [
        { title: "Diseño centrado en el usuario", description: "Research, prototipos, sistemas" },
        { title: "Código listo para producción", description: "Astro, React, Tailwind, APIs" },
        { title: "Automatización de flujos", description: "CI/CD, Git, herramientas de IA" },
      ],
    },
    experience: {
      metaDescription:
        "Experiencia profesional en Precygrap, ZEUS by LLYC y Lavernia & Cienfuegos.",
      title: "Experiencia",
      subtitle:
        "Un recorrido del diseño de producto al design engineering — construyendo en la intersección del oficio y el código.",
    },
    projects: {
      metaDescription:
        "Proyectos seleccionados en diseño UX, desarrollo front-end y modernización digital.",
      title: "Proyectos",
      subtitle:
        "Casos de estudio y trabajo seleccionado en design systems, UX research y transformación digital.",
      allProjects: "← Todos los proyectos",
      caseStudy: "Caso de estudio",
      project: "Proyecto",
      challenge: "Reto",
      legacyTitle: "Web y flujo de trabajo legacy",
      goalsTitle: "Objetivos",
      architecture: "Arquitectura",
      actions: "Acciones",
      timeline: "Cronología",
      results: "Resultados",
      resultsNote:
        "Impacto medible de la iniciativa de modernización. Sustituir los valores provisionales por métricas finales cuando estén disponibles.",
      comingSoon: "Caso de estudio completo próximamente.",
      discussProject: "Hablar sobre este proyecto",
      featured: "Destacado",
    },
    resume: {
      metaDescription: "Currículum de Marta Jover — Design Engineer y Desarrolladora Front-End.",
      title: "Currículum",
      subtitle:
        "Design Engineer y Desarrolladora Front-End con experiencia en UX, desarrollo web y modernización digital.",
      downloadPdf: "Descargar PDF",
      contactMe: "Contactar",
      experience: "Experiencia",
      contact: "Contacto",
      skills: "Habilidades",
      education: "Formación",
      educationDegree: "Ingeniería en Diseño Industrial",
      educationCurrent: "Actualmente estudiando JavaScript Full-Stack",
    },
    contact: {
      metaDescription:
        "Contacta con Marta Jover — disponible para oportunidades en design engineering y desarrollo front-end.",
      title: "Contacto",
      subtitle: "Abierta a colaboraciones, proyectos freelance y oportunidades a tiempo completo.",
      linkedInHint: "Conectar profesionalmente",
      githubHint: "Ver mi código y proyectos",
      emailHint: "Enviarme un mensaje",
      directEmail: "¿Prefieres hablar directamente? Escríbeme a",
    },
    skills: {
      title: "Habilidades",
      subtitle: "Un toolkit multidisciplinar que abarca diseño, desarrollo y optimización de flujos.",
    },
    skipLink: "Saltar al contenido",
  },
};
