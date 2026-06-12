import type { CmsSkill, CmsSkillGroup } from "@/types/cms";
import { getCmsData } from "./cms";

export type Skill = CmsSkill;
export type SkillGroup = CmsSkillGroup;

export type FeaturedSkill = {
  title: string;
  description: string;
  highlights: string[];
};

export const skillGroups: SkillGroup[] = getCmsData().skillGroups;

export const featuredSkills: FeaturedSkill[] = [
  {
    title: "UX & Interface Design",
    description:
      "Research-driven interfaces, design systems, and polished UI — experiences that feel intuitive and look intentional.",
    highlights: ["UX Research", "UI Design", "Design Systems", "Figma"],
  },
  {
    title: "Front-End Engineering",
    description:
      "Fast, maintainable web experiences built with modern frameworks, accessible markup, and thoughtful component architecture.",
    highlights: ["Astro", "Tailwind", "TypeScript", "React"],
  },
  {
    title: "Workflow Modernization",
    description:
      "Streamlining how teams ship — from version control and CI/CD to automation that cuts repetitive work.",
    highlights: ["Git", "CI/CD", "Automation", "AI Tools"],
  },
];
