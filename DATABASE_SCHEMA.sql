-- Database Schema for Journal Prompt Generator
-- Compatible with PostgreSQL (Supabase)
-- Matches PROJECT_PLAN.md requirements

-- Themes table
CREATE TABLE IF NOT EXISTS themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Prompts table
CREATE TABLE IF NOT EXISTS prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  themes UUID[] DEFAULT '{}', -- Array of theme IDs
  created_at TIMESTAMP DEFAULT NOW(),
  usage_count INTEGER DEFAULT 0
);

-- User Prompts (saved/journaled entries)
CREATE TABLE IF NOT EXISTS user_prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt_id UUID REFERENCES prompts(id) ON DELETE SET NULL,
  response_text TEXT,
  washi_tape_config JSONB, -- Store washi tape positions, rotations, etc.
  image_url TEXT, -- URL to saved image
  created_at TIMESTAMP DEFAULT NOW()
);

-- Board Posts (public shared entries)
CREATE TABLE IF NOT EXISTS board_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_prompt_id UUID REFERENCES user_prompts(id) ON DELETE CASCADE,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_prompts_themes ON prompts USING GIN(themes);
CREATE INDEX IF NOT EXISTS idx_board_posts_created ON board_posts(created_at DESC);

-- Sample data insertion (for development)
-- Themes
INSERT INTO themes (name, description, category) VALUES
  ('Gratitude', 'Reflect on what you''re thankful for', 'wellness'),
  ('Self-Reflection', 'Deep dive into your thoughts and feelings', 'personal'),
  ('Goals', 'Plan and reflect on your aspirations', 'productivity'),
  ('Relationships', 'Explore connections with others', 'social'),
  ('Creativity', 'Spark your creative thinking', 'artistic'),
  ('Mindfulness', 'Present moment awareness', 'wellness'),
  ('Growth', 'Personal development and learning', 'personal'),
  ('Memories', 'Reflect on past experiences', 'nostalgic')
ON CONFLICT DO NOTHING;

-- Sample Prompts
INSERT INTO prompts (text, themes) VALUES
  ('What are three things you''re grateful for today?', 
   (SELECT ARRAY_AGG(id) FROM themes WHERE name IN ('Gratitude'))),
  ('Describe a moment this week that made you smile.', 
   (SELECT ARRAY_AGG(id) FROM themes WHERE name IN ('Memories', 'Gratitude'))),
  ('What is one fear you want to overcome, and what''s the first step?', 
   (SELECT ARRAY_AGG(id) FROM themes WHERE name IN ('Growth', 'Self-Reflection'))),
  ('Write a letter to your future self one year from now.', 
   (SELECT ARRAY_AGG(id) FROM themes WHERE name IN ('Goals', 'Self-Reflection')))
ON CONFLICT DO NOTHING;
