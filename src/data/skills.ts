export type Skill = {
  name: string;
  level: number;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Design",
    skills: [
      { name: "UX Research", level: 85 },
      { name: "UI Design", level: 90 },
      { name: "Design Systems", level: 80 },
      { name: "Figma", level: 92 },
    ],
  },
  {
    title: "Front-End",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "JavaScript", level: 85 },
      { name: "Astro", level: 88 },
      { name: "Tailwind", level: 90 },
      { name: "React", level: 78 },
    ],
  },
  {
    title: "Development Workflow",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "CI/CD", level: 75 },
      { name: "Automation", level: 82 },
    ],
  },
];

export const careerTimeline = [
  {
    role: "UX/UI Designer",
    description: "Research-driven interface design and design systems.",
  },
  {
    role: "Front-End Developer",
    description: "Building responsive, accessible web experiences.",
  },
  {
    role: "Design Engineer",
    description: "Bridging design and engineering to modernize workflows.",
  },
];
