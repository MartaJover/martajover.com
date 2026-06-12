import { describe, expect, it } from "vitest";
import { mergeTranslations } from "@/i18n";
import type { CmsData } from "@/types/cms";
import { UI_COPY } from "../../scripts/seed-ui-copy";

const sampleCms: CmsData = {
  site: { url: "https://example.com", name: "Test", description: "EN site desc" },
  presentation: {
    name: "Marta Jover",
    title: "EN Title",
    subtitle: "EN Subtitle",
    mail: "test@example.com",
    socials: [{ label: "Email", link: "mailto:test@example.com", ariaLabel: "Email" }],
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
  ],
  experience: [{ company: "Acme", roles: [{ title: "Dev", period: "2024", description: ["Built things"] }] }],
  projects: [
    {
      slug: "test-project",
      title: "EN Project",
      subtitle: "EN sub",
      description: "EN desc",
      tags: ["Astro"],
      featured: true,
    },
  ],
  skillGroups: [{ title: "Front-End", skills: [{ name: "HTML", level: 90 }] }],
  careerTimeline: [],
  readingNow: [],
  mediaAssets: [],
  ui: UI_COPY.en,
};

describe("mergeTranslations", () => {
  it("merges English UI copy with CMS content", () => {
    const t = mergeTranslations("en", sampleCms);
    expect(t.locale).toBe("en");
    expect(t.presentation.title).toBe("EN Title");
    expect(t.projects.items[0].title).toBe("EN Project");
    expect(t.experience.entries[0].company).toBe("Acme");
    expect(t.skills.groups[0].title).toBe("Front-End");
    expect(t.hero.downloadCv).toBe("Download CV");
    expect(t.header.brandAria).toBe("Marta Jover homepage");
  });

  it("merges Spanish UI copy with CMS content", () => {
    const esCms: CmsData = {
      ...sampleCms,
      site: { ...sampleCms.site, description: "Descripción ES" },
      presentation: { ...sampleCms.presentation, title: "Título ES", subtitle: "Subtítulo ES" },
      projects: [{ ...sampleCms.projects[0], title: "Proyecto ES" }],
      navigation: [
        { label: "Inicio", href: "/" },
        { label: "Proyectos", href: "/projects" },
      ],
      ui: UI_COPY.es,
    };

    const t = mergeTranslations("es", esCms);
    expect(t.locale).toBe("es");
    expect(t.presentation.title).toBe("Título ES");
    expect(t.projects.items[0].title).toBe("Proyecto ES");
    expect(t.hero.downloadCv).toBe("Descargar CV");
    expect(t.navigation.find((item) => item.href === "/projects")?.label).toBe("Proyectos");
    expect(t.header.brandAria).toBe("Página de inicio de Marta Jover");
  });

  it("keeps UI copy separate from CMS presentation", () => {
    const t = mergeTranslations("en", sampleCms);
    expect(t.about.title).toBe("About");
    expect(t.projects.caseStudy).toBe("Case Study");
    expect(t.presentation.title).toBe("EN Title");
  });
});
