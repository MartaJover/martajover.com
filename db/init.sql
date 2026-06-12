-- martajover.com CMS schema

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Site settings (single row)
CREATE TABLE site_settings (
  id                SERIAL PRIMARY KEY,
  site_url          TEXT NOT NULL,
  site_name         TEXT NOT NULL,
  site_description  TEXT NOT NULL,
  person_name       TEXT NOT NULL,
  person_title      TEXT NOT NULL,
  person_subtitle   TEXT NOT NULL,
  email             TEXT NOT NULL,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Social links
CREATE TABLE social_links (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label       TEXT NOT NULL,
  url         TEXT NOT NULL,
  aria_label  TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Navigation
CREATE TABLE nav_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label       TEXT NOT NULL,
  href        TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0,
  is_visible  BOOLEAN NOT NULL DEFAULT true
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
  name        TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Experience roles
CREATE TABLE experience_roles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  period      TEXT NOT NULL,
  description TEXT[] NOT NULL DEFAULT '{}',
  sort_order  INT NOT NULL DEFAULT 0
);

-- Projects
CREATE TYPE project_status AS ENUM ('published', 'draft');

CREATE TABLE projects (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  title           TEXT NOT NULL,
  subtitle        TEXT NOT NULL,
  description     TEXT NOT NULL,
  featured        BOOLEAN NOT NULL DEFAULT false,
  external_href   TEXT,
  cover_image_id  UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  status          project_status NOT NULL DEFAULT 'published'
);

-- Project tags
CREATE TABLE project_tags (
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  tag         TEXT NOT NULL,
  PRIMARY KEY (project_id, tag)
);

-- Project metrics
CREATE TABLE project_metrics (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  value       TEXT NOT NULL,
  label       TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Case studies (1:1 with projects)
CREATE TABLE case_studies (
  project_id            UUID PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE,
  challenge_items       TEXT[] NOT NULL DEFAULT '{}',
  goal_items            TEXT[] NOT NULL DEFAULT '{}',
  architecture_before   JSONB NOT NULL DEFAULT '{}',
  architecture_after    JSONB NOT NULL DEFAULT '{}',
  transformations       JSONB NOT NULL DEFAULT '[]',
  timeline_steps        JSONB NOT NULL DEFAULT '[]'
);

-- Skill groups
CREATE TABLE skill_groups (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Skills
CREATE TABLE skills (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id    UUID NOT NULL REFERENCES skill_groups(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  level       INT NOT NULL CHECK (level >= 0 AND level <= 100),
  sort_order  INT NOT NULL DEFAULT 0
);

-- Career timeline
CREATE TABLE career_timeline (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role        TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Reading items
CREATE TYPE reading_type AS ENUM ('book', 'article', 'course');

CREATE TABLE reading_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  author      TEXT NOT NULL,
  type        reading_type NOT NULL,
  url         TEXT,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Indexes
CREATE INDEX idx_social_links_sort ON social_links(sort_order);
CREATE INDEX idx_nav_items_sort ON nav_items(sort_order);
CREATE INDEX idx_companies_sort ON companies(sort_order);
CREATE INDEX idx_experience_roles_company ON experience_roles(company_id, sort_order);
CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_project_metrics_project ON project_metrics(project_id, sort_order);
CREATE INDEX idx_skill_groups_sort ON skill_groups(sort_order);
CREATE INDEX idx_skills_group ON skills(group_id, sort_order);
CREATE INDEX idx_career_timeline_sort ON career_timeline(sort_order);
CREATE INDEX idx_reading_items_sort ON reading_items(sort_order);
