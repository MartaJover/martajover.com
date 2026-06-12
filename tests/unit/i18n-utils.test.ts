import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  getLocaleFromPath,
  getLocaleSwitchPath,
  getOppositeLocale,
  isLocale,
  localizePath,
  stripLocalePrefix,
} from "@/i18n/utils";

describe("i18n path utilities", () => {
  it("detects Spanish locale from /es paths", () => {
    expect(getLocaleFromPath("/es")).toBe("es");
    expect(getLocaleFromPath("/es/")).toBe("es");
    expect(getLocaleFromPath("/es/projects")).toBe("es");
    expect(getLocaleFromPath("/es/projects/foo")).toBe("es");
  });

  it("defaults to English for non-/es paths", () => {
    expect(getLocaleFromPath("/")).toBe("en");
    expect(getLocaleFromPath("/about")).toBe("en");
    expect(getLocaleFromPath("/projects/slug")).toBe("en");
  });

  it("strips /es prefix correctly", () => {
    expect(stripLocalePrefix("/es")).toBe("/");
    expect(stripLocalePrefix("/es/")).toBe("/");
    expect(stripLocalePrefix("/es/about")).toBe("/about");
    expect(stripLocalePrefix("/about")).toBe("/about");
  });

  it("localizes paths for Spanish", () => {
    expect(localizePath("/", "es")).toBe("/es/");
    expect(localizePath("/about", "es")).toBe("/es/about");
    expect(localizePath("/projects", "en")).toBe("/projects");
  });

  it("builds locale switch paths", () => {
    expect(getLocaleSwitchPath("/projects/foo", "es")).toBe("/es/projects/foo");
    expect(getLocaleSwitchPath("/es/projects/foo", "en")).toBe("/projects/foo");
  });

  it("returns opposite locale", () => {
    expect(getOppositeLocale("en")).toBe("es");
    expect(getOppositeLocale("es")).toBe("en");
  });

  it("validates locale strings", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("es")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(defaultLocale).toBe("en");
  });
});
