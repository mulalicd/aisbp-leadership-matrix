-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL,
  display_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  last_login_at TIMESTAMP WITH TIME ZONE,
  lifetime_stats JSONB DEFAULT '{}'::jsonb
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create game_sessions table
CREATE TABLE public.game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  end_time TIMESTAMP WITH TIME ZONE,
  current_day INTEGER NOT NULL DEFAULT 1,
  financial_value NUMERIC(18,2) NOT NULL,
  daily_points INTEGER NOT NULL DEFAULT 100,
  context_vector JSONB NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on game_sessions
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;

-- Game sessions policies
CREATE POLICY "Users can view their own sessions" 
ON public.game_sessions 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sessions" 
ON public.game_sessions 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sessions" 
ON public.game_sessions 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create challenges table for AI-generated challenges
CREATE TABLE public.challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.game_sessions(id) ON DELETE CASCADE NOT NULL,
  challenge_day INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  narrative TEXT NOT NULL,
  urgency VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
  options JSONB NOT NULL,
  hidden_outcomes JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on challenges
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;

-- Challenges policies (users can view their own session's challenges)
CREATE POLICY "Users can view their session challenges" 
ON public.challenges 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.game_sessions gs 
    WHERE gs.id = challenges.session_id 
    AND gs.user_id = auth.uid()
  )
);

CREATE POLICY "System can insert challenges" 
ON public.challenges 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.game_sessions gs 
    WHERE gs.id = challenges.session_id 
    AND gs.user_id = auth.uid()
  )
);

-- Create decisions table for user decisions
CREATE TABLE public.decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.game_sessions(id) ON DELETE CASCADE NOT NULL,
  challenge_id UUID REFERENCES public.challenges(id) ON DELETE CASCADE NOT NULL,
  chosen_option_id VARCHAR(10) NOT NULL,
  db_change INTEGER NOT NULL,
  fv_change_percent NUMERIC(10,2) NOT NULL,
  is_optimal BOOLEAN NOT NULL DEFAULT FALSE,
  feedback_narrative TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on decisions
ALTER TABLE public.decisions ENABLE ROW LEVEL SECURITY;

-- Decisions policies
CREATE POLICY "Users can view their own decisions" 
ON public.decisions 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.game_sessions gs 
    WHERE gs.id = decisions.session_id 
    AND gs.user_id = auth.uid()
  )
);

CREATE POLICY "Users can insert their own decisions" 
ON public.decisions 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.game_sessions gs 
    WHERE gs.id = decisions.session_id 
    AND gs.user_id = auth.uid()
  )
);

-- Create SIR Models table (anonymized, no user FK)
CREATE TABLE public.sir_models (
  id BIGSERIAL PRIMARY KEY,
  anonymization_hash VARCHAR(64) NOT NULL,
  timestamp_collected TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  score_achieved INTEGER NOT NULL,
  context_data JSONB NOT NULL,
  challenge_data JSONB NOT NULL,
  performance_metrics JSONB,
  is_optimized BOOLEAN NOT NULL DEFAULT TRUE
);

-- Enable RLS on sir_models (restricted access)
ALTER TABLE public.sir_models ENABLE ROW LEVEL SECURITY;

-- SIR Models policy - no public access (only system/admin)
CREATE POLICY "No public access to SIR models" 
ON public.sir_models 
FOR SELECT 
USING (false);

-- Create trigger function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for game_sessions timestamp
CREATE TRIGGER update_game_sessions_updated_at
  BEFORE UPDATE ON public.game_sessions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();