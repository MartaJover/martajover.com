-- martajover.com CMS schema (bilingual)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE locale AS ENUM ('en', 'es');
CREATE TYPE project_status AS ENUM ('published', 'draft');
CREATE TYPE reading_type AS ENUM ('book', 'article', 'course');

-- Site settings (single row, non-translatable fields)
CREATE TABLE site_settings (
  id          SERIAL PRIMARY KEY,
  site_url    TEXT NOT NULL,
  site_name   TEXT NOT NULL,
  person_name TEXT NOT NULL,
  email       TEXT NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE site_settings_i18n (
  site_settings_id  INT NOT NULL REFERENCES site_settings(id) ON DELETE CASCADE,
  locale            locale NOT NULL,
  site_description  TEXT NOT NULL,
  person_title      TEXT NOT NULL,
  person_subtitle   TEXT NOT NULL,
  PRIMARY KEY (site_settings_id, locale)
);

-- Social links
CREATE TABLE social_links (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url         TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE social_links_i18n (
  social_link_id  UUID NOT NULL REFERENCES social_links(id) ON DELETE CASCADE,
  locale          locale NOT NULL,
  label           TEXT NOT NULL,
  aria_label      TEXT NOT NULL,
  PRIMARY KEY (social_link_id, locale)
);

-- Navigation
CREATE TABLE nav_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  href        TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0,
  is_visible  BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE nav_items_i18n (
  nav_item_id  UUID NOT NULL REFERENCES nav_items(id) ON DELETE CASCADE,
  locale       locale NOT NULL,
  label        TEXT NOT NULL,
  PRIMARY KEY (nav_item_id, locale)
);

-- Media assets (images stored as BYTEA)
CREATE TABLE media_assets (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,
  filename    TEXT NOT NULL,
  mime_type   TEXT NOT NULL,
  alt_text    TEXT,
  width       INT,
  height      INT,
  data        BYTEA NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Companies
CREATE TABLE companies (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE companies_i18n (
  company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  locale      locale NOT NULL,
  name        TEXT NOT NULL,
  PRIMARY KEY (company_id, locale)
);

-- Experience roles
CREATE TABLE experience_roles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  period      TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE experience_roles_i18n (
  role_id       UUID NOT NULL REFERENCES experience_roles(id) ON DELETE CASCADE,
  locale        locale NOT NULL,
  title         TEXT NOT NULL,
  description   TEXT[] NOT NULL DEFAULT '{}',
  PRIMARY KEY (role_id, locale)
);

-- Projects
CREATE TABLE projects (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  featured        BOOLEAN NOT NULL DEFAULT false,
  external_href   TEXT,
  cover_image_id  UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  status          project_status NOT NULL DEFAULT 'published'
);

CREATE TABLE projects_i18n (
  project_id    UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  locale        locale NOT NULL,
  title         TEXT NOT NULL,
  subtitle      TEXT NOT NULL,
  description   TEXT NOT NULL,
  PRIMARY KEY (project_id, locale)
);

-- Project tags
CREATE TABLE project_tags (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE project_tags_i18n (
  tag_id    UUID NOT NULL REFERENCES project_tags(id) ON DELETE CASCADE,
  locale    locale NOT NULL,
  tag       TEXT NOT NULL,
  PRIMARY KEY (tag_id, locale)
);

-- Project metrics
CREATE TABLE project_metrics (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  value       TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE project_metrics_i18n (
  metric_id  UUID NOT NULL REFERENCES project_metrics(id) ON DELETE CASCADE,
  locale     locale NOT NULL,
  label      TEXT NOT NULL,
  PRIMARY KEY (metric_id, locale)
);

-- Case studies (1:1 with projects)
CREATE TABLE case_studies (
  project_id  UUID PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE case_studies_i18n (
  project_id          UUID NOT NULL REFERENCES case_studies(project_id) ON DELETE CASCADE,
  locale              locale NOT NULL,
  challenge_items     TEXT[] NOT NULL DEFAULT '{}',
  goal_items          TEXT[] NOT NULL DEFAULT '{}',
  architecture_before JSONB NOT NULL DEFAULT '{}',
  architecture_after  JSONB NOT NULL DEFAULT '{}',
  transformations     JSONB NOT NULL DEFAULT '[]',
  timeline_steps      JSONB NOT NULL DEFAULT '[]',
  PRIMARY KEY (project_id, locale)
);

-- Skill groups
CREATE TABLE skill_groups (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE skill_groups_i18n (
  group_id  UUID NOT NULL REFERENCES skill_groups(id) ON DELETE CASCADE,
  locale    locale NOT NULL,
  title     TEXT NOT NULL,
  PRIMARY KEY (group_id, locale)
);

-- Skills
CREATE TABLE skills (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id    UUID NOT NULL REFERENCES skill_groups(id) ON DELETE CASCADE,
  level       INT NOT NULL CHECK (level >= 0 AND level <= 100),
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE skills_i18n (
  skill_id  UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  locale    locale NOT NULL,
  name      TEXT NOT NULL,
  PRIMARY KEY (skill_id, locale)
);

-- Career timeline
CREATE TABLE career_timeline (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE career_timeline_i18n (
  item_id       UUID NOT NULL REFERENCES career_timeline(id) ON DELETE CASCADE,
  locale        locale NOT NULL,
  role          TEXT NOT NULL,
  description   TEXT NOT NULL,
  PRIMARY KEY (item_id, locale)
);

-- Reading items
CREATE TABLE reading_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author      TEXT NOT NULL,
  type        reading_type NOT NULL,
  url         TEXT,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE reading_items_i18n (
  item_id  UUID NOT NULL REFERENCES reading_items(id) ON DELETE CASCADE,
  locale   locale NOT NULL,
  title    TEXT NOT NULL,
  PRIMARY KEY (item_id, locale)
);

-- UI copy (page chrome, labels, featured skills — per locale JSON document)
CREATE TABLE ui_copy (
  locale    locale PRIMARY KEY,
  content   JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_social_links_sort ON social_links(sort_order);
CREATE INDEX idx_nav_items_sort ON nav_items(sort_order);
CREATE INDEX idx_companies_sort ON companies(sort_order);
CREATE INDEX idx_experience_roles_company ON experience_roles(company_id, sort_order);
CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_project_tags_project ON project_tags(project_id, sort_order);
CREATE INDEX idx_project_metrics_project ON project_metrics(project_id, sort_order);
CREATE INDEX idx_skill_groups_sort ON skill_groups(sort_order);
CREATE INDEX idx_skills_group ON skills(group_id, sort_order);
CREATE INDEX idx_career_timeline_sort ON career_timeline(sort_order);
CREATE INDEX idx_reading_items_sort ON reading_items(sort_order);
