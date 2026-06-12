import type { Locale } from "./types";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.replace(/\/$/, "") || "/";
  if (normalized === "/es") return "/";
  if (normalized.startsWith("/es/")) return normalized.slice(3) || "/";
  return normalized;
}

export function localizePath(path: string, locale: Locale): string {
  const clean = stripLocalePrefix(path.startsWith("/") ? path : `/${path}`);
  if (locale === "es") {
    return clean === "/" ? "/es/" : `/es${clean}`;
  }
  return clean;
}

export function getLocaleSwitchPath(currentPath: string, targetLocale: Locale): string {
  return localizePath(stripLocalePrefix(currentPath), targetLocale);
}

export function getOppositeLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.replace(/\/$/, "") || "/";
  if (normalized === "/es" || normalized.startsWith("/es/")) {
    return "es";
  }
  return defaultLocale;
}
