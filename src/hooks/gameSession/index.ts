/**
 * useGameSession — orchestrator.
 * Composes useSessionInit + useChallengeManager + useDecisionSubmit and
 * exposes the same surface API used by GameDashboard / FeedbackModal.
 */
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { INITIAL_STATE, type SessionData, type CompanyState } from './types';
import { useSessionInit }      from './useSessionInit';
import { useChallengeManager } from './useChallengeManager';
import { useDecisionSubmit }   from './useDecisionSubmit';

// Re-export types so callers can import them from the same path.
export type { CompanyState, AnswerClassification } from './types';

export const useGameSession = (userId: string | undefined, sessionData: SessionData) => {
  const [gameState, setGameState] = useState<CompanyState>({ ...INITIAL_STATE });
  // Incrementing this key forces re-initialization on restartGame
  const [initKey, setInitKey] = useState(0);

  // ── Challenge manager ──────────────────────────────────────────────────────
  const { currentChallenge, hiddenOutcomes, isLoading, loadOrGenerateChallenge, resetChallenge } =
    useChallengeManager(sessionData);

  // ── Session init ───────────────────────────────────────────────────────────
  const { initializeSession, resetInitFlag } = useSessionInit(
    userId,
    sessionData,
    setGameState,
    loadOrGenerateChallenge,
  );

  // ── Decision submit ────────────────────────────────────────────────────────
  const { isSubmitting, feedbackData, showFeedback, submitDecision, closeFeedback } =
    useDecisionSubmit(
      gameState,
      setGameState,
      currentChallenge,
      hiddenOutcomes,
      loadOrGenerateChallenge,
      userId,
      sessionData,
    );

  // ── Boot / restart ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (userId) initializeSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, initKey]);

  // ── Aux actions ────────────────────────────────────────────────────────────
  const endGame = useCallback(async (_reason: 'GAME_OVER' | 'PLAYER_EXIT') => {
    if (!gameState.sessionId) return;
    try {
      await supabase
        .from('game_sessions')
        .update({ is_active: false, end_time: new Date().toISOString() })
        .eq('id', gameState.sessionId);
      setGameState(prev => ({ ...prev, gameStatus: 'BANKRUPT' }));
    } catch (err) {
      console.error('Error ending game:', err);
    }
  }, [gameState.sessionId]);

  const restartGame = useCallback(() => {
    resetInitFlag();
    resetChallenge();
    setGameState({ ...INITIAL_STATE });
    setInitKey(k => k + 1); // triggers the useEffect above
  }, [resetInitFlag, resetChallenge]);

  return {
    gameState,
    currentChallenge,
    isLoading,
    isSubmitting,
    feedbackData,
    showFeedback,
    submitDecision,
    closeFeedback,
    endGame,
    restartGame,
  };
};
