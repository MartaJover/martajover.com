import { describe, expect, it } from "vitest";
import { ADMIN_TOKEN, apiFetch, isApiAvailable } from "../helpers/api";

const apiUp = await isApiAvailable();

describe.skipIf(!apiUp)("FastAPI admin CRUD", () => {
  it("requires auth token for mutating routes", async () => {
    const url = `${process.env.CMS_API_URL ?? "http://localhost:8000"}/api/site`;
    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(response.status).toBe(401);
  });

  it("lists projects with bilingual translations", async () => {
    const projects = await apiFetch("/api/projects");
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);

    const first = projects[0];
    expect(first.translations.en.title).toBeTruthy();
    expect(first.translations.es.title).toBeTruthy();
    expect(first.slug).toBeTruthy();
  });

  it("lists experience companies with roles", async () => {
    const experience = await apiFetch("/api/experience");
    expect(experience.length).toBeGreaterThan(0);
    expect(experience[0].roles.length).toBeGreaterThan(0);
    expect(experience[0].translations.en.name).toBeTruthy();
  });

  it("lists skill groups with skills", async () => {
    const groups = await apiFetch("/api/skills");
    expect(groups.length).toBeGreaterThan(0);
    expect(groups[0].skills.length).toBeGreaterThan(0);
  });

  it("reads site settings with both locales", async () => {
    const site = await apiFetch("/api/site");
    expect(site.site_url).toMatch(/^https?:\/\//);
    expect(site.translations.en.person_title).toBeTruthy();
    expect(site.translations.es.person_title).toBeTruthy();
  });

  it("updates and restores a project title with admin token", async () => {
    const projects = await apiFetch("/api/projects");
    const project = projects.find((p: { slug: string }) => p.slug === "ux-research-toolkit");
    expect(project).toBeDefined();

    const originalEsTitle = project.translations.es.title;
    const testTitle = `${originalEsTitle} [test]`;

    await apiFetch(`/api/projects/${project.id}`, {
      method: "PUT",
      body: JSON.stringify({
        slug: project.slug,
        featured: project.featured,
        external_href: project.external_href,
        cover_image_id: project.cover_image_id,
        sort_order: project.sort_order,
        status: project.status,
        translations: {
          en: {
            title: project.translations.en.title,
            subtitle: project.translations.en.subtitle,
            description: project.translations.en.description,
          },
          es: {
            title: testTitle,
            subtitle: project.translations.es.subtitle,
            description: project.translations.es.description,
          },
        },
      }),
    });

    const updated = await apiFetch(`/api/projects/${project.id}`);
    expect(updated.translations.es.title).toBe(testTitle);

    // Restore
    await apiFetch(`/api/projects/${project.id}`, {
      method: "PUT",
      body: JSON.stringify({
        slug: project.slug,
        featured: project.featured,
        external_href: project.external_href,
        cover_image_id: project.cover_image_id,
        sort_order: project.sort_order,
        status: project.status,
        translations: {
          en: project.translations.en,
          es: project.translations.es,
        },
      }),
    });

    expect(ADMIN_TOKEN).toBeTruthy();
  });
});
