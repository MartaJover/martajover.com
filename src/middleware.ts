import { defineMiddleware } from "astro:middleware";
import { fetchCmsData } from "@/data/fetch-cms";
import { getLocaleFromPath } from "@/i18n/utils";
import type { Locale } from "@/i18n/types";

export const onRequest = defineMiddleware(async (context, next) => {
  const locale: Locale = getLocaleFromPath(context.url.pathname) === "es" ? "es" : "en";
  context.locals.locale = locale;
  context.locals.cms = await fetchCmsData(locale);
  return next();
});
