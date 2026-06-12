/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    locale: "en" | "es";
    cms: import("@/types/cms").CmsData;
  }
}

interface ImportMetaEnv {
  readonly CMS_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
