import type { CmsExperienceEntry, CmsExperienceRole } from "@/types/cms";
import { getCmsData } from "./cms";

export type ExperienceRole = CmsExperienceRole;
export type ExperienceEntry = CmsExperienceEntry;

export const experience: ExperienceEntry[] = getCmsData().experience;
