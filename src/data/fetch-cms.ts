import type { CmsData } from "@/types/cms";
import type { Locale } from "@/i18n/types";
import { getCmsData } from "./cms";

export async function fetchCmsData(locale: Locale): Promise<CmsData> {
  const apiUrl = import.meta.env.CMS_API_URL;

  if (apiUrl) {
    try {
      const response = await fetch(`${apiUrl}/api/cms?locale=${locale}`);
      if (response.ok) {
        return (await response.json()) as CmsData;
      }
      console.warn(`CMS API returned ${response.status}, falling back to synced JSON`);
    } catch (error) {
      console.warn("CMS API unavailable, falling back to synced JSON:", error);
    }
  }

  return getCmsData(locale);
}
