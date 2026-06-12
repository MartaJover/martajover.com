import { expect, test } from "@playwright/test";

test.describe("SEO and static assets", () => {
  test("homepage has meta description and canonical", async ({ page }) => {
    await page.goto("/");

    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /.+/);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", /martajover\.com/);
  });

  test("skip link is present for accessibility", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeAttached();

    await page.goto("/es/");
    await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeAttached();
  });

  test("contact page shows email from CMS presentation", async ({ page }) => {
    await page.goto("/contact");
    await expect(
      page.locator("#main-content").getByRole("link", { name: "martajover.dev@gmail.com" }),
    ).toBeVisible();
  });
});
