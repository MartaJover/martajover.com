import { existsSync } from "node:fs";
import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "../..");
export const DIST_DIR = join(ROOT, "dist");
export const PUBLIC_DIR = join(ROOT, "public");
export const CMS_JSON_PATH = join(ROOT, "src/generated/cms.json");

export function hasDistBuild(): boolean {
  return existsSync(join(DIST_DIR, "index.html"));
}

export function distPath(...segments: string[]): string {
  return join(DIST_DIR, ...segments);
}

export function publicPath(...segments: string[]): string {
  return join(PUBLIC_DIR, ...segments);
}
