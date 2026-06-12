export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  featured: boolean;
  href?: string;
  metrics?: ProjectMetric[];
};

export const projects: Project[] = [
  {
    slug: "precygrap-digital-modernization",
    title: "Precygrap Digital Modernization",
    subtitle: "Legacy stack migration & workflow transformation",
    description:
      "End-to-end modernization of a legacy corporate website — from Dreamweaver templates and FTP to Astro, Git, and automated deployment pipelines.",
    tags: ["Astro", "Tailwind", "Git", "CI/CD", "Automation"],
    featured: true,
    metrics: [
      { value: "XX%", label: "faster updates" },
      { value: "XX%", label: "fewer manual steps" },
      { value: "XX", label: "Lighthouse score" },
      { value: "XXh", label: "saved per month" },
    ],
  },
  {
    slug: "design-system-foundation",
    title: "Design System Foundation",
    subtitle: "Component library & design tokens",
    description:
      "Building a scalable design system with reusable components, consistent tokens, and documentation for cross-functional teams.",
    tags: ["Figma", "Design Systems", "UI Design"],
    featured: false,
  },
  {
    slug: "ux-research-toolkit",
    title: "UX Research Toolkit",
    subtitle: "Internal research workflow",
    description:
      "Structured UX research templates and workflows to streamline user interviews, usability testing, and insight synthesis.",
    tags: ["UX Research", "Figma", "Process"],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}
