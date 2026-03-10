/**
 * useSessionInit — handles Supabase session recovery / creation.
 * Owns no state; mutates CompanyState via setGameState injected from the parent.
 */
import { useRef, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { SessionData, CompanyState } from './types';
import { INITIAL_STATE } from './types';

export const useSessionInit = (
  userId: string | undefined,
  sessionData: SessionData,
  setGameState: React.Dispatch<React.SetStateAction<CompanyState>>,
  /** Called once a session ID is ready so the challenge manager can start. */
  onSessionReady: (sessionId: string, day: number) => Promise<void>,
) => {
  const initializingRef = useRef(false);
  const sessionInitializedRef = useRef(false);
  // Keep a stable ref to the callback to avoid stale-closure issues
  const onSessionReadyRef = useRef(onSessionReady);
  onSessionReadyRef.current = onSessionReady;

  const calculateInitialCash = useCallback((): number => {
    let base = 1_000_000;
    const developed  = ['US', 'GB', 'DE', 'JP', 'FR', 'CA', 'AU'];
    const emerging   = ['CN', 'IN', 'BR', 'MX', 'ID', 'TR', 'ZA'];
    if (developed.includes(sessionData.countryCode))       base *= 1.5;
    else if (emerging.includes(sessionData.countryCode))   base *= 1.0;
    else                                                    base *= 0.7;

    const highValue   = ['FINANCIALS', 'INFORMATION_TECHNOLOGY', 'ENERGY'];
    const mediumValue = ['HEALTH_CARE', 'CONSUMER_DISCRETIONARY', 'INDUSTRIALS'];
    if (highValue.includes(sessionData.sectorCode))        base *= 1.3;
    else if (mediumValue.includes(sessionData.sectorCode)) base *= 1.1;

    if (sessionData.difficultyLevel === 'BEGINNER')        base *= 1.2;
    else if (sessionData.difficultyLevel === 'LEADER_EXPERT') base *= 0.8;

    return Math.floor(base);
  }, [sessionData]);

  /** Allow re-initialization (called by restartGame in the orchestrator). */
  const resetInitFlag = useCallback(() => {
    sessionInitializedRef.current = false;
    initializingRef.current = false;
  }, []);

  const initializeSession = useCallback(async () => {
    if (!userId || initializingRef.current || sessionInitializedRef.current) return;
    initializingRef.current = true;

    try {
      // ── Try to resume an existing active session ──────────────────────────
      const { data: existing, error: fetchErr } = await supabase
        .from('game_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existing && !fetchErr) {
        // Recover decision counts from the decisions table
        const { count: totalDec } = await supabase
          .from('decisions')
          .select('*', { count: 'exact', head: true })
          .eq('session_id', existing.id);

        const { count: optimalDec } = await supabase
          .from('decisions')
          .select('*', { count: 'exact', head: true })
          .eq('session_id', existing.id)
          .eq('is_optimal', true);

        setGameState(prev => ({
          ...prev,
          sessionId:       existing.id,
          currentDay:      existing.current_day,
          cash:            Number(existing.financial_value),
          stabilityScore:  existing.stability_score,
          reputationScore: existing.reputation_score,
          riskLevel:       existing.risk_level,
          correctStreak:   existing.correct_streak,
          wrongStreak:     existing.wrong_streak,
          gameStatus:      'ACTIVE',
          totalDecisions:  totalDec ?? 0,
          optimalDecisions: optimalDec ?? 0,
          peakCash:        Math.max(prev.peakCash, Number(existing.financial_value)),
          trendData: [{
            day:        existing.current_day,
            cash:       Number(existing.financial_value),
            stability:  existing.stability_score,
            reputation: existing.reputation_score,
            risk:       existing.risk_level,
          }],
        }));
        await onSessionReadyRef.current(existing.id, existing.current_day);
        return;
      }

      // ── Create a brand-new session ────────────────────────────────────────
      const initialCash = calculateInitialCash();
      const contextVector = {
        country:        sessionData.country,
        countryCode:    sessionData.countryCode,
        currencySymbol: sessionData.currencySymbol,
        industry:       sessionData.mainSector,
        sectorCode:     sessionData.sectorCode,
        specialization: sessionData.subBranch,
        briefing:       sessionData.briefing,
        difficulty:     sessionData.difficultyLevel,
      };

      const { data: newSession, error: createErr } = await supabase
        .from('game_sessions')
        .insert({
          user_id:         userId,
          financial_value: initialCash,
          daily_points:    100,
          current_day:     1,
          context_vector:  contextVector,
          is_active:       true,
          stability_score: 100,
          reputation_score: 50,
          risk_level:      0,
          correct_streak:  0,
          wrong_streak:    0,
        })
        .select()
        .single();

      if (createErr) throw createErr;

      setGameState({
        ...INITIAL_STATE,
        sessionId: newSession.id,
        cash:      initialCash,
        peakCash:  initialCash,
        trendData: [{ day: 1, cash: initialCash, stability: 100, reputation: 50, risk: 0 }],
      });

      await onSessionReadyRef.current(newSession.id, 1);
    } catch (err) {
      console.error('Session initialization error:', err);
      toast.error('Failed to initialize game session');
    } finally {
      initializingRef.current = false;
      sessionInitializedRef.current = true;
    }
  }, [userId, calculateInitialCash, sessionData, setGameState]);

  return { initializeSession, resetInitFlag };
};
