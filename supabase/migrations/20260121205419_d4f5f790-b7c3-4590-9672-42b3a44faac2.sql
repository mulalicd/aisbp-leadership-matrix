-- Drop and recreate the view with security_invoker enabled
DROP VIEW IF EXISTS public.leaderboard_entries;

CREATE VIEW public.leaderboard_entries 
WITH (security_invoker = true)
AS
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