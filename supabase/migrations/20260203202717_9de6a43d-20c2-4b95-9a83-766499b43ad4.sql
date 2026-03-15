-- SECURITY FIX: Update profiles table RLS to protect email addresses
DROP POLICY IF EXISTS "Public can view display names only" ON public.profiles;

-- Create a new policy that ONLY allows viewing display_name for non-owners
CREATE POLICY "Public can view display names for leaderboard" 
ON public.profiles 
FOR SELECT 
USING (
  auth.uid() = user_id OR 
  (display_name IS NOT NULL) -- Only allow seeing display_name, not email
);

-- However, since we can't restrict columns in RLS, we need a view approach
-- The safest approach is to remove public access and only allow authenticated users

-- Actually remove public access entirely and only let owners see their own data
DROP POLICY IF EXISTS "Public can view display names for leaderboard" ON public.profiles;

CREATE POLICY "Users can only view own profile data" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

-- SECURITY FIX: Enable RLS on leaderboard_entries view and add proper policies
-- Note: leaderboard_entries is a VIEW, so we need to ensure the underlying tables have proper RLS

-- SECURITY FIX: Add explicit INSERT policy for sir_models (system-only via service role)
-- SIR models should only be inserted by backend/edge functions using service role
-- The current "No public access" policy is correct, but we need to ensure INSERT is blocked
CREATE POLICY "Block public insert on sir_models" 
ON public.sir_models 
FOR INSERT 
WITH CHECK (false);

CREATE POLICY "Block public update on sir_models" 
ON public.sir_models 
FOR UPDATE 
USING (false);

CREATE POLICY "Block public delete on sir_models" 
ON public.sir_models 
FOR DELETE 
USING (false);

-- SECURITY FIX: Add explicit policies for survey_responses to prevent UPDATE/DELETE by others
CREATE POLICY "Users can only update own survey responses" 
ON public.survey_responses 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can only delete own survey responses" 
ON public.survey_responses 
FOR DELETE 
USING (auth.uid() = user_id);

-- SECURITY FIX: Block UPDATE and DELETE on challenges table
CREATE POLICY "Block challenge updates" 
ON public.challenges 
FOR UPDATE 
USING (false);

CREATE POLICY "Block challenge deletes" 
ON public.challenges 
FOR DELETE 
USING (false);

-- SECURITY FIX: Block UPDATE and DELETE on decisions table
CREATE POLICY "Block decision updates" 
ON public.decisions 
FOR UPDATE 
USING (false);

CREATE POLICY "Block decision deletes" 
ON public.decisions 
FOR DELETE 
USING (false);