export type CmsSocial = {
  label: string;
  link: string;
  ariaLabel: string;
};

export type CmsPresentation = {
  name: string;
  title: string;
  subtitle: string;
  mail: string;
  socials: CmsSocial[];
};

export type CmsNavItem = {
  label: string;
  href: string;
};

export type CmsExperienceRole = {
  title: string;
  period: string;
  description: string[];
};

export type CmsExperienceEntry = {
  company: string;
  roles: CmsExperienceRole[];
};

export type CmsProjectMetric = {
  value: string;
  label: string;
};

export type CmsMediaAsset = {
  slug: string;
  filename: string;
  mimeType: string;
  altText: string | null;
  publicPath: string;
};

export type CmsArchitectureDiagram = {
  title: string;
  layers: { label: string; items: string[] }[];
};

export type CmsTransformation = {
  number: number;
  title: string;
  from: { label: string; items: string[] };
  to: { label: string; items: string[] };
  benefits: string[];
};

export type CmsTimelineStep = {
  phase: string;
  title: string;
  description: string;
};

export type CmsCaseStudy = {
  challengeItems: string[];
  goalItems: string[];
  architectureBefore: CmsArchitectureDiagram;
  architectureAfter: CmsArchitectureDiagram;
  transformations: CmsTransformation[];
  timelineSteps: CmsTimelineStep[];
};

export type CmsProject = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  featured: boolean;
  href?: string;
  metrics?: CmsProjectMetric[];
  coverImage?: CmsMediaAsset;
  caseStudy?: CmsCaseStudy;
};

export type CmsSkill = {
  name: string;
  level: number;
};

export type CmsSkillGroup = {
  title: string;
  skills: CmsSkill[];
};

export type CmsCareerTimelineItem = {
  role: string;
  description: string;
};

export type CmsReadingItem = {
  title: string;
  author: string;
  type: "book" | "article" | "course";
  url?: string;
};

export type CmsFeaturedSkill = {
  title: string;
  description: string;
  highlights: string[];
};

export type CmsUi = {
  header: {
    brandAria: string;
    contactCta: string;
    menuToggle: string;
    langEn: string;
    langEs: string;
    switchToEn: string;
    switchToEs: string;
  };
  footer: {
    ctaTitle: string;
    ctaBeforeResume: string;
    ctaAfterResume: string;
    resume: string;
    rights: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    downloadCv: string;
    getInTouch: string;
  };
  featuredSkills: CmsFeaturedSkill[];
  about: {
    metaDescription: string;
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    badges: string[];
    bridgeTitle: string;
    bridgeItems: { title: string; description: string }[];
  };
  experience: {
    metaDescription: string;
    title: string;
    subtitle: string;
  };
  projects: {
    metaDescription: string;
    title: string;
    subtitle: string;
    allProjects: string;
    caseStudy: string;
    project: string;
    challenge: string;
    legacyTitle: string;
    goalsTitle: string;
    architecture: string;
    actions: string;
    timeline: string;
    results: string;
    resultsNote: string;
    comingSoon: string;
    discussProject: string;
    featured: string;
  };
  resume: {
    metaDescription: string;
    title: string;
    subtitle: string;
    downloadPdf: string;
    contactMe: string;
    experience: string;
    contact: string;
    skills: string;
    education: string;
    educationDegree: string;
    educationCurrent: string;
  };
  contact: {
    metaDescription: string;
    title: string;
    subtitle: string;
    linkedInHint: string;
    githubHint: string;
    emailHint: string;
    directEmail: string;
  };
  skills: {
    title: string;
    subtitle: string;
  };
  skipLink: string;
};

export type CmsData = {
  site: {
    url: string;
    name: string;
    description: string;
  };
  presentation: CmsPresentation;
  navigation: CmsNavItem[];
  experience: CmsExperienceEntry[];
  projects: CmsProject[];
  skillGroups: CmsSkillGroup[];
  careerTimeline: CmsCareerTimelineItem[];
  readingNow: CmsReadingItem[];
  mediaAssets: CmsMediaAsset[];
  ui: CmsUi;
};
