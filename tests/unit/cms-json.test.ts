import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getCmsData } from "@/data/cms";
import { CMS_JSON_PATH } from "../helpers/paths";

describe("synced CMS JSON", () => {
  it("exists after cms:sync", () => {
    expect(existsSync(CMS_JSON_PATH)).toBe(true);
  });

  it("contains bilingual locale keys", () => {
    const raw = JSON.parse(readFileSync(CMS_JSON_PATH, "utf-8"));
    expect(raw.locales).toBeDefined();
    expect(raw.locales.en).toBeDefined();
    expect(raw.locales.es).toBeDefined();
  });

  it("loads English and Spanish via getCmsData", () => {
    const en = getCmsData("en");
    const es = getCmsData("es");

    expect(en.presentation.name).toBe("Marta Jover");
    expect(es.presentation.name).toBe("Marta Jover");
    expect(en.projects.length).toBeGreaterThan(0);
    expect(es.projects.length).toBe(en.projects.length);
  });

  it("has different localized project titles for EN and ES", () => {
    const en = getCmsData("en");
    const es = getCmsData("es");

    const enPrecygrap = en.projects.find((p) => p.slug === "precygrap-digital-modernization");
    const esPrecygrap = es.projects.find((p) => p.slug === "precygrap-digital-modernization");

    expect(enPrecygrap?.title).toContain("Precygrap");
    expect(esPrecygrap?.title).toContain("Precygrap");
    expect(enPrecygrap?.title).not.toBe(esPrecygrap?.title);
    expect(esPrecygrap?.title).toMatch(/Modernización/i);
  });

  it("has localized experience role titles", () => {
    const en = getCmsData("en");
    const es = getCmsData("es");

    const enRole = en.experience[0]?.roles[0]?.title ?? "";
    const esRole = es.experience[0]?.roles[0]?.title ?? "";

    expect(enRole).toMatch(/Front-End/i);
    expect(esRole).toMatch(/Front-End|Desarrolladora/i);
    expect(enRole).not.toBe(esRole);
  });

  it("has required CMS shape for all locales", () => {
    for (const locale of ["en", "es"] as const) {
      const cms = getCmsData(locale);
      expect(cms.site.url).toMatch(/^https?:\/\//);
      expect(cms.presentation.mail).toContain("@");
      expect(cms.presentation.socials.length).toBeGreaterThanOrEqual(1);
      expect(cms.skillGroups.length).toBeGreaterThanOrEqual(1);
      expect(cms.ui.hero.downloadCv).toBeTruthy();
      expect(cms.ui.featuredSkills.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("has localized UI copy for EN and ES", () => {
    const en = getCmsData("en");
    const es = getCmsData("es");

    expect(en.ui.hero.downloadCv).toBe("Download CV");
    expect(es.ui.hero.downloadCv).toBe("Descargar CV");
    expect(en.ui.about.title).not.toBe(es.ui.about.title);
  });
});
