import { expect, test } from "@playwright/test";

test.describe("bilingual site", () => {
  test("English homepage has lang=en and English UI", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("navigation").getByRole("link", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Download CV" })).toBeVisible();
    await expect(page.getByText("Hi, I'm")).toBeVisible();
  });

  test("Spanish homepage has lang=es and Spanish UI", async ({ page }) => {
    await page.goto("/es/");

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("navigation").getByRole("link", { name: "Sobre mí" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Descargar CV" })).toBeVisible();
    await expect(page.getByText("Hola, soy")).toBeVisible();
  });

  test("loads Spanish CMS project title on /es/projects", async ({ page }) => {
    await page.goto("/es/projects/precygrap-digital-modernization");

    await expect(page.locator("h1")).toContainText("Modernización Digital de Precygrap");
    await expect(page.locator("h1")).not.toContainText("Legacy stack migration");
  });

  test("loads English CMS project title on /projects", async ({ page }) => {
    await page.goto("/projects/precygrap-digital-modernization");

    await expect(page.locator("h1")).toContainText("Precygrap Digital Modernization");
  });

  test("language switcher navigates between EN and ES", async ({ page }) => {
    await page.goto("/projects/precygrap-digital-modernization");

    await page.locator(".shared-lang-switcher").getByRole("link", { name: "ES", exact: true }).click();
    await expect(page).toHaveURL(/\/es\/projects\/precygrap-digital-modernization/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");

    await page.locator(".shared-lang-switcher").getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/projects\/precygrap-digital-modernization/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("Spanish experience page shows localized role titles", async ({ page }) => {
    await page.goto("/es/experience");

    await expect(page.getByText("Desarrolladora Front-End")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("all main Spanish routes are reachable", async ({ page }) => {
    const routes = ["/es/", "/es/about", "/es/experience", "/es/projects", "/es/resume", "/es/contact"];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.ok()).toBe(true);
      await expect(page.locator("html")).toHaveAttribute("lang", "es");
    }
  });
});
