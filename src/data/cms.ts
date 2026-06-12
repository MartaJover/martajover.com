import type { CmsData } from "@/types/cms";

import cmsJson from "../generated/cms.json";

export function getCmsData(): CmsData {
  return cmsJson as CmsData;
}