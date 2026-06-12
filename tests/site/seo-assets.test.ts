import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { distPath, hasDistBuild } from "../helpers/paths";

describe("SEO static assets in dist", () => {
  it.skipIf(!hasDistBuild())("robots.txt exists and allows crawlers", () => {
    const path = distPath("robots.txt");
    expect(existsSync(path)).toBe(true);
    const text = readFileSync(path, "utf-8").toLowerCase();
    expect(text).toContain("user-agent");
  });

  it.skipIf(!hasDistBuild())("sitemap index references sitemap files", () => {
    const indexPath = distPath("sitemap-index.xml");
    const sitemapPath = distPath("sitemap-0.xml");
    expect(existsSync(indexPath)).toBe(true);
    expect(existsSync(sitemapPath)).toBe(true);

    const index = readFileSync(indexPath, "utf-8");
    expect(index).toContain("sitemap");
    expect(index).toContain("martajover.com");
  });

  it.skipIf(!hasDistBuild())("sitemap includes bilingual routes", () => {
    const sitemap = readFileSync(distPath("sitemap-0.xml"), "utf-8");
    expect(sitemap).toContain("/es/");
    expect(sitemap).toContain("/projects/");
  });
});
