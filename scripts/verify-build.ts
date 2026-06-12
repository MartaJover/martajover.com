import { join } from "node:path";
import { findForbiddenStringsInHtml, walkHtmlFiles } from "./lib/build-verify.js";

const ROOT = join(import.meta.dirname, "..");
const DIST_DIR = join(ROOT, "dist");

function verify() {
  const violations = findForbiddenStringsInHtml(DIST_DIR);
  const htmlFiles = walkHtmlFiles(DIST_DIR);

  if (violations.length > 0) {
    console.error("Build verification failed — forbidden strings found in HTML output:");
    for (const v of violations) {
      console.error(`  ${v.file.replace(ROOT + "/", "")}: "${v.match}"`);
    }
    process.exit(1);
  }

  console.log(`Build verification passed (${htmlFiles.length} HTML files scanned).`);
}

verify();
