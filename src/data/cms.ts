import type { CmsData } from "@/types/cms";
import type { Locale } from "@/i18n/types";

import cmsJson from "../generated/cms.json";

type CmsJsonFile = {
  locales?: Record<Locale, CmsData>;
} & Partial<CmsData>;

const file = cmsJson as CmsJsonFile;

export function getCmsData(locale: Locale = "en"): CmsData {
  if (file.locales?.[locale]) {
    return file.locales[locale];
  }
  if (file.site && file.presentation) {
    return file as CmsData;
  }
  throw new Error(`No CMS data for locale '${locale}'. Run: npm run cms:sync`);
}
