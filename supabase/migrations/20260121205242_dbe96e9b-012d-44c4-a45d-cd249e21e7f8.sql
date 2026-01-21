-- Create a view for leaderboard data from completed sessions
CREATE OR REPLACE VIEW public.leaderboard_entries AS
SELECT 
  gs.id as session_id,
  p.display_name,
  gs.current_day as days_survived,
  gs.financial_value,
  gs.context_vector->>'industry' as industry,
  gs.context_vector->>'country' as country,
  gs.context_vector->>'difficulty' as difficulty,
  gs.end_time,
  -- Calculate accuracy from decisions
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

-- Enable RLS on the view (views inherit from base tables, but we add explicit policy)
-- Grant select access - leaderboard is public data

-- Create function to get top performers by different metrics
CREATE OR REPLACE FUNCTION public.get_leaderboard(
  sort_by TEXT DEFAULT 'days_survived',
  limit_count INTEGER DEFAULT 50
)
RETURNS TABLE (
  rank BIGINT,
  display_name VARCHAR,
  days_survived INTEGER,
  financial_value NUMERIC,
  accuracy_percent NUMERIC,
  industry TEXT,
  country TEXT,
  difficulty TEXT,
  total_decisions BIGINT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    ROW_NUMBER() OVER (
      ORDER BY 
        CASE 
          WHEN sort_by = 'days_survived' THEN le.days_survived 
          WHEN sort_by = 'financial_value' THEN le.financial_value::INTEGER
          WHEN sort_by = 'accuracy' THEN le.accuracy_percent::INTEGER
          ELSE le.days_survived
        END DESC,
        le.financial_value DESC
    ) as rank,
    le.display_name,
    le.days_survived,
    le.financial_value,
    le.accuracy_percent,
    le.industry,
    le.country,
    le.difficulty,
    le.total_decisions
  FROM leaderboard_entries le
  ORDER BY 
    CASE 
      WHEN sort_by = 'days_survived' THEN le.days_survived 
      WHEN sort_by = 'financial_value' THEN le.financial_value::INTEGER
      WHEN sort_by = 'accuracy' THEN le.accuracy_percent::INTEGER
      ELSE le.days_survived
    END DESC,
    le.financial_value DESC
  LIMIT limit_count;
$$;