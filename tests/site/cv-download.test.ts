import { readFileSync, existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isPdfFile } from "../../scripts/lib/build-verify.js";
import { distPath, hasDistBuild, publicPath } from "../helpers/paths";

describe("CV download asset", () => {
  it("cv.pdf exists in public/ and is a valid PDF", () => {
    const cvPath = publicPath("cv.pdf");
    expect(existsSync(cvPath)).toBe(true);
    expect(isPdfFile(cvPath)).toBe(true);

    const size = statSync(cvPath).size;
    expect(size).toBeGreaterThan(100);
  });

  it.skipIf(!hasDistBuild())("cv.pdf is copied to dist/ after build", () => {
    const cvPath = distPath("cv.pdf");
    expect(existsSync(cvPath)).toBe(true);
    expect(isPdfFile(cvPath)).toBe(true);
  });
});

describe("CV download links in built HTML", () => {
  it.skipIf(!hasDistBuild())("homepage links to /cv.pdf with download attribute", () => {
    const html = readFileSync(distPath("index.html"), "utf-8");
    expect(html).toContain('href="/cv.pdf"');
    expect(html).toContain("download");
    expect(html).toMatch(/Download CV|download/i);
  });

  it.skipIf(!hasDistBuild())("Spanish homepage links to /cv.pdf", () => {
    const html = readFileSync(distPath("es/index.html"), "utf-8");
    expect(html).toContain('href="/cv.pdf"');
    expect(html).toContain("Descargar CV");
  });

  it.skipIf(!hasDistBuild())("resume pages link to /cv.pdf for PDF download", () => {
    const enResume = readFileSync(distPath("resume/index.html"), "utf-8");
    const esResume = readFileSync(distPath("es/resume/index.html"), "utf-8");

    expect(enResume).toContain('href="/cv.pdf"');
    expect(enResume).toContain("Download PDF");
    expect(esResume).toContain('href="/cv.pdf"');
    expect(esResume).toContain("Descargar PDF");
  });
});
