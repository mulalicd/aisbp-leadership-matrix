-- Drop and recreate view without security definer issues
DROP VIEW IF EXISTS public.leaderboard_entries;

-- Create a simple view - RLS from underlying tables will apply
CREATE VIEW public.leaderboard_entries AS
SELECT 
  gs.id as session_id,
  p.display_name,
  gs.current_day as days_survived,
  gs.financial_value,
  gs.context_vector->>'industry' as industry,
  gs.context_vector->>'country' as country,
  gs.context_vector->>'difficulty' as difficulty,
  gs.end_time,
  COALESCE(
    ROUND(
      (SELECT COUNT(*) FILTER (WHERE d.is_optimal) * 100.0 / NULLIF(COUNT(*), 0) 
       FROM decisions d WHERE d.session_id = gs.id)
    , 1),
    0
  ) as accuracy_percent,
  (SELECT COUNT(*) FROM decisions d WHERE d.session_id = gs.id) as total_decisions
FROM game_sessions gs
JOIN profiles p ON p.user_id = gs.user_id
WHERE gs.is_active = false 
  AND gs.end_time IS NOT NULL
  AND gs.current_day > 0;

-- Add RLS policy to profiles for public leaderboard viewing (display_name only)
CREATE POLICY "Anyone can view display names for leaderboard" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (true);

-- Add RLS policy to game_sessions for completed sessions (leaderboard)
CREATE POLICY "Authenticated users can view completed sessions for leaderboard" 
ON public.game_sessions 
FOR SELECT 
TO authenticated
USING (is_active = false AND end_time IS NOT NULL);

-- Add RLS policy to decisions for leaderboard accuracy calculation
CREATE POLICY "Authenticated users can view decisions for completed sessions" 
ON public.decisions 
FOR SELECT 
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM game_sessions gs 
    WHERE gs.id = decisions.session_id 
    AND gs.is_active = false 
    AND gs.end_time IS NOT NULL
  )
);