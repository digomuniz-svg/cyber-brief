-- Cyber Brief - Supabase Schema

CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  tags TEXT[] DEFAULT '{}',
  image_url TEXT,
  views INTEGER DEFAULT 0,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_source_url ON articles(source_url);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Articles are public for read" ON articles
  FOR SELECT USING (true);

CREATE POLICY "Service role can insert articles" ON articles
  FOR INSERT WITH CHECK (true);

-- Social tokens for X/Twitter OAuth 2.0 refresh token rotation
CREATE TABLE IF NOT EXISTS social_tokens (
  service TEXT PRIMARY KEY,
  refresh_token TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE social_tokens ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can manage social_tokens" ON social_tokens
  FOR ALL USING (true);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER articles_updated_at
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Increment view counter function
CREATE OR REPLACE FUNCTION increment_article_views(p_slug TEXT)
RETURNS void AS $$
BEGIN
  UPDATE articles SET views = views + 1 WHERE slug = p_slug;
END;
$$ LANGUAGE plpgsql;
