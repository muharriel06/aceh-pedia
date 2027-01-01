-- Skema database ACEH PEDIA / Pintu Aceh.
-- Dipakai oleh scripts/seed.mjs (npm run db:seed).

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS words (
  id SERIAL PRIMARY KEY,
  indonesian_text TEXT NOT NULL UNIQUE,
  acehnese_text TEXT NOT NULL,
  audio_url TEXT,
  image_url TEXT,
  category_id INTEGER NOT NULL REFERENCES categories (id) ON DELETE CASCADE,
  tour_order INTEGER UNIQUE CHECK (tour_order IS NULL OR tour_order > 0),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS game_questions (
  id SERIAL PRIMARY KEY,
  word_id INTEGER NOT NULL REFERENCES words (id) ON DELETE CASCADE,
  question_type TEXT NOT NULL DEFAULT 'visual'
    CHECK (question_type IN ('visual', 'audio')),
  option_word_ids INTEGER[] NOT NULL
    CHECK (cardinality(option_word_ids) = 3),
  correct_answer_index INTEGER NOT NULL
    CHECK (correct_answer_index BETWEEN 0 AND 2),
  difficulty_level INTEGER NOT NULL DEFAULT 1,
  UNIQUE (word_id, question_type)
);

CREATE INDEX IF NOT EXISTS words_category_id_idx ON words (category_id);
CREATE INDEX IF NOT EXISTS game_questions_word_id_idx
  ON game_questions (word_id);
