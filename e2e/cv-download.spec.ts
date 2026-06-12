import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");

test.describe("CV download", () => {
  test("serves cv.pdf as a downloadable PDF", async ({ request }) => {
    const response = await request.get("/cv.pdf");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toMatch(/pdf/);

    const body = await response.body();
    expect(body.subarray(0, 4).toString("ascii")).toBe("%PDF");
    expect(body.length).toBeGreaterThan(100);
  });

  test("homepage hero triggers CV download", async ({ page }) => {
    await page.goto("/");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: "Download CV" }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/cv\.pdf/i);

    const path = await download.path();
    expect(path).toBeTruthy();
    const bytes = readFileSync(path!);
    expect(bytes.subarray(0, 4).toString("ascii")).toBe("%PDF");
  });

  test("Spanish homepage triggers CV download with localized label", async ({ page }) => {
    await page.goto("/es/");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: "Descargar CV" }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/cv\.pdf/i);
  });

  test("resume page offers PDF download in English and Spanish", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", "/cv.pdf");

    await page.goto("/es/resume");
    await expect(page.getByRole("link", { name: "Descargar PDF" })).toHaveAttribute("href", "/cv.pdf");
  });
});
