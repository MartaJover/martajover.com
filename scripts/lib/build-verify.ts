import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

export const FORBIDDEN_BUILD_STRINGS = [
  "localhost:8000",
  "127.0.0.1:8000",
  "fastapi",
  "postgresql",
  "cms.json",
  "ADMIN_API_TOKEN",
  "DATABASE_URL",
  "/api/cms",
  "uvicorn",
  "asyncpg",
] as const;

export function walkHtmlFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];

  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...walkHtmlFiles(fullPath));
    } else if (entry.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

export function findForbiddenStringsInHtml(
  distDir: string,
  forbidden: readonly string[] = FORBIDDEN_BUILD_STRINGS,
): { file: string; match: string }[] {
  const violations: { file: string; match: string }[] = [];
  const htmlFiles = walkHtmlFiles(distDir);

  for (const file of htmlFiles) {
    const content = readFileSync(file, "utf-8").toLowerCase();
    for (const term of forbidden) {
      if (content.includes(term.toLowerCase())) {
        violations.push({ file, match: term });
      }
    }
  }

  return violations;
}

export function isPdfFile(path: string): boolean {
  if (!existsSync(path)) return false;
  const header = readFileSync(path).subarray(0, 5).toString("ascii");
  return header.startsWith("%PDF");
}
