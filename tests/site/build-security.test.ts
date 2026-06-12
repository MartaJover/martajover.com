import { describe, expect, it } from "vitest";
import { findForbiddenStringsInHtml, walkHtmlFiles } from "../../scripts/lib/build-verify.js";
import { DIST_DIR, hasDistBuild } from "../helpers/paths";

describe("production HTML security", () => {
  it.skipIf(!hasDistBuild())("has no forbidden stack fingerprints in dist HTML", () => {
    const violations = findForbiddenStringsInHtml(DIST_DIR);
    expect(violations).toEqual([]);
  });

  it.skipIf(!hasDistBuild())("builds at least 18 HTML pages", () => {
    const files = walkHtmlFiles(DIST_DIR);
    expect(files.length).toBeGreaterThanOrEqual(18);
  });

  it.skipIf(!hasDistBuild())("does not expose CMS_API_URL in HTML", () => {
    const violations = findForbiddenStringsInHtml(DIST_DIR, ["cms_api_url", "localhost:8000"]);
    expect(violations).toEqual([]);
  });
});
