-- ============================================================
-- Food Tech Startup Tracker — Supabase / PostgreSQL Migration
-- ============================================================
-- Run this in the Supabase SQL Editor (or via psql) to create
-- all tables, indexes, RLS policies, and helper functions.
-- ============================================================

-- 0. Extensions (gen_random_uuid is built-in on PG 13+, but
--    Supabase has pgcrypto enabled by default)
-- CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================
-- 1. TABLES
-- ============================================================

-- ---------- companies ----------
CREATE TABLE IF NOT EXISTS companies (
  id                   uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  name                 text         UNIQUE NOT NULL,
  country              text         NOT NULL,
  stage                text         NOT NULL,
  funding              text         NOT NULL DEFAULT 'Undisclosed',
  funding_num          numeric(10,2) NOT NULL DEFAULT 0,
  ingredient_or_enabler text        NOT NULL CHECK (ingredient_or_enabler IN ('Ingredient', 'Enabler')),
  category             text         NOT NULL,
  technology           text         NOT NULL,
  segment              text         NOT NULL,
  industry             text         NOT NULL,
  description          text         NOT NULL,
  date_added           date         NOT NULL DEFAULT CURRENT_DATE,
  created_at           timestamptz  DEFAULT now(),
  updated_at           timestamptz  DEFAULT now()
);

-- ---------- news_articles ----------
CREATE TABLE IF NOT EXISTS news_articles (
  id          uuid       PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text       NOT NULL,
  slug        text       UNIQUE NOT NULL,
  date        date       NOT NULL,
  summary     text       NOT NULL,
  tags        text[]     NOT NULL DEFAULT '{}',
  source      text       NOT NULL,
  source_url  text       NOT NULL,
  created_at  timestamptz DEFAULT now()
);

-- ---------- market_signals ----------
CREATE TABLE IF NOT EXISTS market_signals (
  id          uuid       PRIMARY KEY DEFAULT gen_random_uuid(),
  direction   text       NOT NULL CHECK (direction IN ('up', 'down', 'neutral')),
  text        text       NOT NULL,
  sort_order  integer    NOT NULL DEFAULT 0,
  active      boolean    NOT NULL DEFAULT true,
  created_at  timestamptz DEFAULT now()
);

-- ---------- seen_startups ----------
CREATE TABLE IF NOT EXISTS seen_startups (
  id              uuid   PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text   UNIQUE NOT NULL,
  first_seen_date date   NOT NULL DEFAULT CURRENT_DATE,
  created_at      timestamptz DEFAULT now()
);

-- ---------- scan_log ----------
CREATE TABLE IF NOT EXISTS scan_log (
  id                    uuid       PRIMARY KEY DEFAULT gen_random_uuid(),
  scan_date             date       NOT NULL,
  new_companies_found   integer    NOT NULL DEFAULT 0,
  total_companies_after integer    NOT NULL DEFAULT 0,
  new_articles_found    integer    NOT NULL DEFAULT 0,
  status                text       NOT NULL DEFAULT 'success',
  error_message         text,
  created_at            timestamptz DEFAULT now()
);

-- ============================================================
-- 2. INDEXES
-- ============================================================

-- companies
CREATE INDEX IF NOT EXISTS idx_companies_ingredient_or_enabler ON companies (ingredient_or_enabler);
CREATE INDEX IF NOT EXISTS idx_companies_category              ON companies (category);
CREATE INDEX IF NOT EXISTS idx_companies_technology            ON companies (technology);
CREATE INDEX IF NOT EXISTS idx_companies_segment               ON companies (segment);
CREATE INDEX IF NOT EXISTS idx_companies_stage                 ON companies (stage);
CREATE INDEX IF NOT EXISTS idx_companies_country               ON companies (country);
CREATE INDEX IF NOT EXISTS idx_companies_date_added_desc       ON companies (date_added DESC);
CREATE INDEX IF NOT EXISTS idx_companies_lower_name            ON companies (lower(name));

-- news_articles
CREATE INDEX IF NOT EXISTS idx_news_articles_date_desc ON news_articles (date DESC);
CREATE INDEX IF NOT EXISTS idx_news_articles_tags      ON news_articles USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_news_articles_slug      ON news_articles (slug);

-- market_signals
CREATE INDEX IF NOT EXISTS idx_market_signals_active_sort ON market_signals (active, sort_order);

-- seen_startups
CREATE INDEX IF NOT EXISTS idx_seen_startups_lower_name ON seen_startups (lower(name));

-- ============================================================
-- 3. UPDATED_AT TRIGGER FUNCTION (companies)
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_companies_updated_at ON companies;
CREATE TRIGGER set_companies_updated_at
  BEFORE UPDATE ON companies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- 4. ROW-LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on every table
ALTER TABLE companies      ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE seen_startups  ENABLE ROW LEVEL SECURITY;
ALTER TABLE scan_log       ENABLE ROW LEVEL SECURITY;

-- ---- Public read policies ----

-- companies: anyone can read
DROP POLICY IF EXISTS "Public read access on companies" ON companies;
CREATE POLICY "Public read access on companies"
  ON companies
  FOR SELECT
  USING (true);

-- news_articles: anyone can read
DROP POLICY IF EXISTS "Public read access on news_articles" ON news_articles;
CREATE POLICY "Public read access on news_articles"
  ON news_articles
  FOR SELECT
  USING (true);

-- market_signals: anyone can read active signals only
DROP POLICY IF EXISTS "Public read access on active market_signals" ON market_signals;
CREATE POLICY "Public read access on active market_signals"
  ON market_signals
  FOR SELECT
  USING (active = true);

-- ---- No public access on internal tables ----
-- seen_startups and scan_log have RLS enabled but NO public
-- select policy, so anonymous / authenticated users cannot
-- read them unless a service-role key is used.

-- ============================================================
-- Done!
-- ============================================================
