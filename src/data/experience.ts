export type ExperienceRole = {
  title: string;
  period: string;
  description: string[];
};

export type ExperienceEntry = {
  company: string;
  roles: ExperienceRole[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Precygrap",
    roles: [
      {
        title: "Front-End Developer",
        period: "Jan 2025 – Present",
        description: [
          "Web development with modern front-end architecture",
          "Odoo integration and front-end automation workflows",
          "Leading digital modernization initiatives",
        ],
      },
      {
        title: "UX/UI Designer",
        period: "Aug 2024 – Jan 2025",
        description: [
          "Product-focused web design and SEO-optimized interfaces",
          "User research and analytics-driven design decisions",
          "Front-end development with HTML, CSS, and Bootstrap",
        ],
      },
      {
        title: "Web Designer",
        period: "Sep 2022 – Aug 2024",
        description: [
          "Complete corporate website redesign",
          "E-commerce development with WordPress and WooCommerce",
          "Brand identity and web analytics implementation",
        ],
      },
    ],
  },
  {
    company: "ZEUS by LLYC",
    roles: [
      {
        title: "UX/UI Design Internship",
        period: "May 2024 – Jul 2024",
        description: [
          "Internal sales tool design and UX research leadership",
          "Client website redesign and marketing materials",
          "Stakeholder coordination and design documentation",
        ],
      },
    ],
  },
  {
    company: "Lavernia & Cienfuegos",
    roles: [
      {
        title: "Product Design Internship",
        period: "Apr 2022 – Jun 2022",
        description: [
          "3D-printed product design and modeling",
          "Packaging design for cosmetics products",
          "Prototyping and visual presentation",
        ],
      },
    ],
  },
];
