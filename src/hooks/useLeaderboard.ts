import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface LeaderboardEntry {
  session_id: string;
  display_name: string;
  days_survived: number;
  financial_value: number;
  accuracy_percent: number;
  industry: string;
  country: string;
  difficulty: string;
  total_decisions: number;
  rank?: number;
}

export type SortBy = 'days_survived' | 'financial_value' | 'accuracy';

export const useLeaderboard = (sortBy: SortBy = 'days_survived', limit: number = 50) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Query the view directly
        let query = supabase
          .from('leaderboard_entries')
          .select('*')
          .limit(limit);

        // Apply sorting
        if (sortBy === 'days_survived') {
          query = query.order('days_survived', { ascending: false })
            .order('financial_value', { ascending: false });
        } else if (sortBy === 'financial_value') {
          query = query.order('financial_value', { ascending: false })
            .order('days_survived', { ascending: false });
        } else if (sortBy === 'accuracy') {
          query = query.order('accuracy_percent', { ascending: false })
            .order('days_survived', { ascending: false });
        }

        const { data, error: queryError } = await query;

        if (queryError) {
          console.error('Leaderboard query error:', queryError);
          setError('Failed to load leaderboard');
          setEntries([]);
          return;
        }

        // Add rank to entries
        const rankedEntries = (data || []).map((entry, index) => ({
          ...entry,
          rank: index + 1,
        })) as LeaderboardEntry[];

        setEntries(rankedEntries);
      } catch (err) {
        console.error('Leaderboard fetch error:', err);
        setError('Failed to load leaderboard');
        setEntries([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
  }, [sortBy, limit]);

  return { entries, isLoading, error };
};
