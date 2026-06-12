import type { CmsCareerTimelineItem, CmsSkill, CmsSkillGroup } from "@/types/cms";
import { getCmsData } from "./cms";

export type Skill = CmsSkill;
export type SkillGroup = CmsSkillGroup;

export const skillGroups: SkillGroup[] = getCmsData().skillGroups;
export const careerTimeline: CmsCareerTimelineItem[] = getCmsData().careerTimeline;
