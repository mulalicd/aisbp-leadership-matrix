
-- Add CompanyState columns to game_sessions
ALTER TABLE public.game_sessions 
  ADD COLUMN IF NOT EXISTS stability_score integer NOT NULL DEFAULT 100,
  ADD COLUMN IF NOT EXISTS reputation_score integer NOT NULL DEFAULT 50,
  ADD COLUMN IF NOT EXISTS risk_level integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS correct_streak integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS wrong_streak integer NOT NULL DEFAULT 0;

-- Add answer_classification to decisions
ALTER TABLE public.decisions
  ADD COLUMN IF NOT EXISTS answer_classification varchar DEFAULT 'CORRECT';

-- Add cash_after, stability_after, reputation_after, risk_after to decisions for logging
ALTER TABLE public.decisions
  ADD COLUMN IF NOT EXISTS cash_after numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS stability_after integer DEFAULT 100,
  ADD COLUMN IF NOT EXISTS reputation_after integer DEFAULT 50,
  ADD COLUMN IF NOT EXISTS risk_after integer DEFAULT 0;
