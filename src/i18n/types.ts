import type {
  CmsExperienceEntry,
  CmsFeaturedSkill,
  CmsNavItem,
  CmsPresentation,
  CmsProject,
  CmsSkillGroup,
  CmsUi,
} from "@/types/cms";

export type Locale = "en" | "es";

export type FeaturedSkill = CmsFeaturedSkill;

export type Translations = {
  locale: Locale;
  site: {
    description: string;
  };
  presentation: CmsPresentation;
  navigation: CmsNavItem[];
} & CmsUi & {
  experience: CmsUi["experience"] & { entries: CmsExperienceEntry[] };
  projects: CmsUi["projects"] & { items: CmsProject[] };
  skills: CmsUi["skills"] & { groups: CmsSkillGroup[] };
};
