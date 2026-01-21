-- Drop the security definer function that was causing issues
DROP FUNCTION IF EXISTS public.get_leaderboard(TEXT, INTEGER);