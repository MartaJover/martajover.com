export type Social = {
  label: string;
  link: string;
  ariaLabel: string;
};

export type Presentation = {
  name: string;
  title: string;
  subtitle: string;
  mail: string;
  socials: Social[];
};

const presentation: Presentation = {
  name: "Marta Jover",
  title: "Design Engineer & Front-End Developer",
  subtitle:
    "I design interfaces, build front-end systems, and modernize digital workflows.",
  mail: "martajover.dev@gmail.com",
  socials: [
    {
      label: "LinkedIn",
      link: "https://linkedin.com/in/martajoveramoros",
      ariaLabel: "Marta Jover on LinkedIn",
    },
    {
      label: "GitHub",
      link: "https://github.com/martaprecygrap",
      ariaLabel: "Marta Jover on GitHub",
    },
    {
      label: "Email",
      link: "mailto:martajover.dev@gmail.com",
      ariaLabel: "Email Marta Jover",
    },
  ],
};

export default presentation;
