import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface ExistingSession {
  id: string;
  currentDay: number;
  financialValue: number;
  dailyPoints: number;
  contextVector: {
    country: string;
    countryCode: string;
    currencySymbol: string;
    industry: string;
    sectorCode: string;
    specialization: string;
    briefing: string;
    difficulty: string;
  };
  createdAt: string;
  updatedAt: string;
}

export const useExistingSession = (userId: string | undefined) => {
  const [existingSession, setExistingSession] = useState<ExistingSession | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkForExistingSession = useCallback(async () => {
    if (!userId) {
      setExistingSession(null);
      return;
    }

    try {
      setIsChecking(true);
      
      const { data, error } = await supabase
        .from('game_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('Error checking for existing session:', error);
        setExistingSession(null);
        return;
      }

      if (data) {
        const contextVector = data.context_vector as any;
        setExistingSession({
          id: data.id,
          currentDay: data.current_day,
          financialValue: Number(data.financial_value),
          dailyPoints: data.daily_points,
          contextVector: {
            country: contextVector?.country || 'Unknown',
            countryCode: contextVector?.countryCode || 'US',
            currencySymbol: contextVector?.currencySymbol || '$',
            industry: contextVector?.industry || 'Unknown',
            sectorCode: contextVector?.sectorCode || 'GENERAL',
            specialization: contextVector?.specialization || '',
            briefing: contextVector?.briefing || '',
            difficulty: contextVector?.difficulty || 'MEDIUM',
          },
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        });
      } else {
        setExistingSession(null);
      }
    } catch (error) {
      console.error('Error checking for existing session:', error);
      setExistingSession(null);
    } finally {
      setIsChecking(false);
    }
  }, [userId]);

  const clearExistingSession = useCallback(async () => {
    if (!existingSession) return;

    try {
      await supabase
        .from('game_sessions')
        .update({ is_active: false, end_time: new Date().toISOString() })
        .eq('id', existingSession.id);
      
      setExistingSession(null);
    } catch (error) {
      console.error('Error clearing session:', error);
    }
  }, [existingSession]);

  useEffect(() => {
    checkForExistingSession();
  }, [checkForExistingSession]);

  return {
    existingSession,
    isChecking,
    checkForExistingSession,
    clearExistingSession,
  };
};
