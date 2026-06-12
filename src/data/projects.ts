import type { CmsProject, CmsProjectMetric } from "@/types/cms";
import { getCmsData } from "./cms";

export type ProjectMetric = CmsProjectMetric;
export type Project = CmsProject;

export const projects: Project[] = getCmsData().projects;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}
