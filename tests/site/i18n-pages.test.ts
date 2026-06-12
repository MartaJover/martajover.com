import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getCmsData } from "@/data/cms";
import { distPath, hasDistBuild } from "../helpers/paths";

describe("built site i18n", () => {
  it.skipIf(!hasDistBuild())("English pages use lang=en", () => {
    const pages = ["index.html", "about/index.html", "projects/index.html", "resume/index.html"];
    for (const page of pages) {
      const html = readFileSync(distPath(page), "utf-8");
      expect(html).toMatch(/<html[^>]*lang="en"/);
    }
  });

  it.skipIf(!hasDistBuild())("Spanish pages use lang=es", () => {
    const pages = ["es/index.html", "es/about/index.html", "es/projects/index.html"];
    for (const page of pages) {
      const html = readFileSync(distPath(page), "utf-8");
      expect(html).toMatch(/<html[^>]*lang="es"/);
    }
  });

  it.skipIf(!hasDistBuild())("Spanish nav uses localized labels from CMS", () => {
    const cms = getCmsData("es");
    const html = readFileSync(distPath("es/index.html"), "utf-8");

    expect(html).toContain("Sobre mí");
    expect(html).toContain("Proyectos");
    expect(html).toContain("Experiencia");
    expect(html).toContain(cms.presentation.title);
  });

  it.skipIf(!hasDistBuild())("English nav uses localized labels from CMS", () => {
    const cms = getCmsData("en");
    const html = readFileSync(distPath("index.html"), "utf-8");

    expect(html).toContain("About");
    expect(html).toContain("Projects");
    expect(html).toContain(cms.presentation.title);
  });

  it.skipIf(!hasDistBuild())("Spanish project page shows Spanish CMS title", () => {
    const cms = getCmsData("es");
    const project = cms.projects.find((p) => p.slug === "precygrap-digital-modernization");
    expect(project).toBeDefined();

    const html = readFileSync(
      distPath("es/projects/precygrap-digital-modernization/index.html"),
      "utf-8",
    );
    expect(html).toContain(project!.title);
    expect(html).not.toContain("Legacy stack migration");
  });

  it.skipIf(!hasDistBuild())("English project page shows English CMS title", () => {
    const cms = getCmsData("en");
    const project = cms.projects.find((p) => p.slug === "precygrap-digital-modernization");
    expect(project).toBeDefined();

    const html = readFileSync(
      distPath("projects/precygrap-digital-modernization/index.html"),
      "utf-8",
    );
    expect(html).toContain(project!.title);
    expect(html).toContain("Legacy stack migration");
  });

  it.skipIf(!hasDistBuild())("language switcher links EN ↔ ES on project pages", () => {
    const enHtml = readFileSync(
      distPath("projects/precygrap-digital-modernization/index.html"),
      "utf-8",
    );
    const esHtml = readFileSync(
      distPath("es/projects/precygrap-digital-modernization/index.html"),
      "utf-8",
    );

    expect(enHtml).toContain('href="/es/projects/precygrap-digital-modernization"');
    expect(esHtml).toContain('href="/projects/precygrap-digital-modernization"');
  });

  it.skipIf(!hasDistBuild())("generates all expected localized routes", () => {
    const expected = [
      "index.html",
      "es/index.html",
      "about/index.html",
      "es/about/index.html",
      "experience/index.html",
      "es/experience/index.html",
      "projects/index.html",
      "es/projects/index.html",
      "contact/index.html",
      "es/contact/index.html",
      "resume/index.html",
      "es/resume/index.html",
      "projects/precygrap-digital-modernization/index.html",
      "es/projects/precygrap-digital-modernization/index.html",
    ];

    for (const route of expected) {
      expect(() => readFileSync(distPath(route), "utf-8")).not.toThrow();
    }
  });
});
