-- Schema for Neon PostgreSQL. Mirrors the `Project` and `Inquiry` types in lib/.

CREATE TABLE IF NOT EXISTS projects (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,
  description   TEXT NOT NULL,
  thumbnail     TEXT NOT NULL,
  video_url     TEXT NOT NULL,
  featured      BOOLEAN NOT NULL DEFAULT FALSE,
  is_sample     BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inquiries (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(200) NOT NULL,
  project_type  VARCHAR(60)  NOT NULL,
  message       VARCHAR(3000) NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
