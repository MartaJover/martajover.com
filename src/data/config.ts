import { getCmsData } from "./cms";

const cms = getCmsData();

export const SITE_URL = cms.site.url;
export const SITE_NAME = cms.site.name;
export const SITE_DESCRIPTION = cms.site.description;
