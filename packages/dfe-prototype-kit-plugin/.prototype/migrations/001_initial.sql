CREATE TABLE IF NOT EXISTS prototypes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  prototype_id TEXT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS versions (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  version_number INTEGER NOT NULL,
  slug TEXT NOT NULL,
  status TEXT NOT NULL,
  parent_version_id TEXT,
  summary TEXT,
  rationale TEXT,
  created_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  version_id TEXT NOT NULL,
  route TEXT NOT NULL,
  title TEXT NOT NULL,
  template_type TEXT NOT NULL,
  brand_mode TEXT NOT NULL,
  file_path TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS decisions (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  version_id TEXT,
  page_id TEXT,
  title TEXT NOT NULL,
  decision TEXT NOT NULL,
  rationale TEXT,
  evidence_url TEXT,
  status TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  version_id TEXT,
  page_id TEXT,
  target_selector TEXT,
  comment TEXT NOT NULL,
  status TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS changes (
  id TEXT PRIMARY KEY,
  from_version_id TEXT,
  to_version_id TEXT NOT NULL,
  change_type TEXT NOT NULL,
  file_path TEXT,
  route TEXT,
  summary TEXT NOT NULL,
  rationale TEXT,
  created_at TEXT NOT NULL
);
