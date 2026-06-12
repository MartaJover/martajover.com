import { describe, expect, it } from "vitest";
import { getCmsData } from "@/data/cms";
import { fetchCms, isApiAvailable } from "../helpers/api";

const apiUp = await isApiAvailable();

describe.skipIf(!apiUp)("FastAPI CMS read endpoints", () => {
  it("health endpoint returns ok", async () => {
    const response = await fetch(`${process.env.CMS_API_URL ?? "http://localhost:8000"}/health`);
    expect(response.ok).toBe(true);
    const body = await response.json();
    expect(body.status).toBe("ok");
  });

  it("returns English CMS payload", async () => {
    const cms = await fetchCms("en");
    expect(cms.site.name).toBe("Marta Jover");
    expect(cms.projects.length).toBeGreaterThan(0);
    expect(cms.presentation.socials.length).toBeGreaterThanOrEqual(1);
  });

  it("returns Spanish CMS payload with localized content", async () => {
    const cms = await fetchCms("es");
    const en = await fetchCms("en");

    expect(cms.projects.length).toBe(en.projects.length);
    const esProject = cms.projects.find((p: { slug: string }) => p.slug === "precygrap-digital-modernization");
    const enProject = en.projects.find((p: { slug: string }) => p.slug === "precygrap-digital-modernization");

    expect(esProject.title).not.toBe(enProject.title);
    expect(esProject.title).toMatch(/Modernización/i);
  });

  it("API CMS matches synced JSON for both locales", async () => {
    const apiEn = await fetchCms("en");
    const apiEs = await fetchCms("es");
    const jsonEn = getCmsData("en");
    const jsonEs = getCmsData("es");

    expect(apiEn.projects.map((p: { slug: string }) => p.slug)).toEqual(
      jsonEn.projects.map((p) => p.slug),
    );
    expect(apiEs.presentation.title).toBe(jsonEs.presentation.title);
  });

  it("rejects invalid locale with 422", async () => {
    const url = `${process.env.CMS_API_URL ?? "http://localhost:8000"}/api/cms?locale=fr`;
    const response = await fetch(url);
    expect(response.status).toBe(422);
  });
});
