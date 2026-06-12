import type { CmsData } from "@/types/cms";
import { getCmsData } from "@/data/cms";
import type { Locale, Translations } from "./types";
import { defaultLocale, getLocaleFromPath, isLocale } from "./utils";

export type { Locale, Translations, FeaturedSkill } from "./types";
export {
  defaultLocale,
  getLocaleSwitchPath,
  getOppositeLocale,
  isLocale,
  localizePath,
  locales,
  stripLocalePrefix,
  getLocaleFromPath,
} from "./utils";

export function resolveLocale(locale: string | undefined): Locale {
  return locale && isLocale(locale) ? locale : defaultLocale;
}

export function getCurrentLocale(astro: {
  url: URL;
  currentLocale?: string;
  locals: App.Locals;
}): Locale {
  if (astro.locals?.locale) {
    return astro.locals.locale;
  }
  const fromPath = getLocaleFromPath(astro.url.pathname);
  if (fromPath === "es") return "es";
  return resolveLocale(astro.currentLocale);
}

export function mergeTranslations(locale: Locale, cms: CmsData): Translations {
  const { ui } = cms;

  return {
    locale,
    site: { description: cms.site.description },
    presentation: cms.presentation,
    navigation: cms.navigation,
    ...ui,
    experience: { ...ui.experience, entries: cms.experience },
    projects: { ...ui.projects, items: cms.projects },
    skills: { ...ui.skills, groups: cms.skillGroups },
  };
}

export function getPageTranslations(astro: {
  url: URL;
  currentLocale?: string;
  locals: App.Locals;
}): Translations {
  const locale = getCurrentLocale(astro);
  const cms = astro.locals?.cms;

  if (cms) {
    return mergeTranslations(locale, cms);
  }

  return mergeTranslations(locale, getFallbackCms(locale));
}

function getFallbackCms(locale: Locale): CmsData {
  return getCmsData(locale);
}
