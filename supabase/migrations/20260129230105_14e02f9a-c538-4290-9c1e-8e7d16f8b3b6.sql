-- Create survey_responses table for KUM-3 satisfaction tracking
CREATE TABLE IF NOT EXISTS public.survey_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  session_id TEXT,
  satisfaction_rating INTEGER NOT NULL CHECK (satisfaction_rating >= 1 AND satisfaction_rating <= 5),
  difficulty_feedback TEXT,
  favorite_aspect TEXT,
  improvement_suggestion TEXT,
  would_recommend BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;

-- Users can create their own survey responses
CREATE POLICY "Users can create own survey responses"
ON public.survey_responses
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can view their own survey responses
CREATE POLICY "Users can view own survey responses"
ON public.survey_responses
FOR SELECT
USING (auth.uid() = user_id);

-- Add indexes for analytics queries
CREATE INDEX idx_survey_responses_rating ON public.survey_responses(satisfaction_rating);
CREATE INDEX idx_survey_responses_created_at ON public.survey_responses(created_at);