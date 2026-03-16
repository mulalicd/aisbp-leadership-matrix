/**
 * useDecisionSubmit — processes a chosen option, updates Supabase, manages
 * streak/bonus/bankruptcy logic, and surfaces feedback state.
 */
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { CompanyState, Challenge, HiddenOutcome, AnswerClassification, SessionData } from './types';
import { SCORING, EXCELLENCE_BONUS } from './types';

export interface FeedbackData {
  title: string;
  narrative: string;
  classification: AnswerClassification;
  cashChange: number;
  stabilityChange: number;
  reputationChange: number;
  riskChange: number;
  newCash: number;
  newStability: number;
  newReputation: number;
  newRisk: number;
  excellenceBonus: boolean;
  bankruptcy: boolean;
  correctStreak: number;
  wrongStreak: number;
}

const LABELS: Record<AnswerClassification, string> = {
  TOP_CORRECT:       'Strategic Mastery',
  CORRECT:           'Sound Decision',
  PARTIALLY_CORRECT: 'Mixed Results',
  WRONG:             'Strategic Error',
};

const checkCollapse = (cash: number, stability: number, risk: number) =>
  cash <= 0 || stability <= 0 || risk >= 100;

export const useDecisionSubmit = (
  gameState:    CompanyState,
  setGameState: React.Dispatch<React.SetStateAction<CompanyState>>,
  currentChallenge: Challenge | null,
  hiddenOutcomes:   Record<string, HiddenOutcome> | null,
  /** Called after closing the feedback modal to load the next challenge. */
  onNextChallenge: (sessionId: string, day: number) => Promise<void>,
  userId?: string,
  sessionData?: SessionData,
) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackData, setFeedbackData] = useState<FeedbackData | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const submitDecision = useCallback(async (optionId: string) => {
    if (!gameState.sessionId || !currentChallenge || !hiddenOutcomes) return;

    try {
      setIsSubmitting(true);

      const outcome = hiddenOutcomes[optionId];
      if (!outcome) { toast.error('Invalid option selected'); return; }

      const classification = outcome.answer_classification || 'WRONG';
      const scoring        = SCORING[classification] || SCORING.WRONG;

      let newCash       = gameState.cash            + scoring.cash;
      let newStability  = Math.max(0, Math.min(100, gameState.stabilityScore  + scoring.stability));
      let newReputation = Math.max(0, Math.min(100, gameState.reputationScore + scoring.reputation));
      let newRisk       = Math.max(0, Math.min(100, gameState.riskLevel       + scoring.risk));

      let newCorrectStreak = (classification === 'TOP_CORRECT' || classification === 'CORRECT')
        ? gameState.correctStreak + 1 : 0;
      let newWrongStreak = classification === 'WRONG'
        ? gameState.wrongStreak + 1 : 0;

      let excellenceBonusTriggered = false;
      let bankruptcyTriggered      = false;

      // 3 wrong-in-a-row → instant bankruptcy
      if (newWrongStreak >= 3) {
        bankruptcyTriggered = true;
        newCash = 0; newStability = 0;
      }

      // 3 correct-in-a-row → excellence bonus
      if (newCorrectStreak >= 3 && !bankruptcyTriggered) {
        excellenceBonusTriggered = true;
        newCash       += EXCELLENCE_BONUS.cash;
        newReputation  = Math.min(100, newReputation + EXCELLENCE_BONUS.reputation);
        newRisk        = Math.max(0,   newRisk       + EXCELLENCE_BONUS.risk);
        newCorrectStreak = 0; // reset after bonus
      }

      const isCollapsed     = bankruptcyTriggered || checkCollapse(newCash, newStability, newRisk);
      const newDay          = gameState.currentDay + 1;
      const isVictory       = newDay > 30 && !isCollapsed;
      const newGameStatus: CompanyState['gameStatus'] =
        isCollapsed ? 'BANKRUPT' : isVictory ? 'COMPLETED' : 'ACTIVE';

      // ── Persist to Supabase ──────────────────────────────────────────────
      const { error: updateErr } = await supabase
        .from('game_sessions')
        .update({
          current_day:     newDay,
          financial_value: newCash,
          daily_points:    newStability,
          stability_score: newStability,
          reputation_score: newReputation,
          risk_level:      newRisk,
          correct_streak:  newCorrectStreak,
          wrong_streak:    newWrongStreak,
          is_active:       newGameStatus === 'ACTIVE',
          ...(newGameStatus !== 'ACTIVE' ? { end_time: new Date().toISOString() } : {}),
          updated_at:      new Date().toISOString(),
        })
        .eq('id', gameState.sessionId);

      if (updateErr) throw updateErr;

      const { error: decisionErr } = await supabase
        .from('decisions')
        .insert({
          session_id:           gameState.sessionId,
          challenge_id:         currentChallenge.id,
          chosen_option_id:     optionId,
          db_change:            scoring.stability,
          fv_change_percent:    gameState.cash !== 0 ? (scoring.cash / gameState.cash) * 100 : 0,
          is_optimal:           classification === 'TOP_CORRECT',
          feedback_narrative:   outcome.functional_consequence,
          answer_classification: classification,
          cash_after:           newCash,
          stability_after:      newStability,
          reputation_after:     newReputation,
          risk_after:           newRisk,
        });

      if (decisionErr) console.error('Decision recording error:', decisionErr);

      // ── Leaderboard entry when game ends ─────────────────────────────────
      if (newGameStatus !== 'ACTIVE' && userId) {
        const totalDec   = gameState.totalDecisions + 1;
        const optimalDec = gameState.optimalDecisions + (classification === 'TOP_CORRECT' ? 1 : 0);
        const { error: lbErr } = await supabase
          .from('leaderboard_entries')
          .insert({
            user_id:           userId,
            display_name:      userId || 'Anonymous',
            days_survived:     gameState.currentDay,
            financial_value:   Math.floor(newCash),
            stability_score:   newStability,
            reputation_score:  newReputation,
            optimal_decisions: optimalDec,
            total_decisions:   totalDec,
            accuracy_percent:  totalDec > 0 ? Math.round((optimalDec / totalDec) * 100) : 0,
            country:           sessionData?.country   || '',
            industry:          sessionData?.mainSector || '',
            difficulty:        sessionData?.difficultyLevel || '',
            game_status:       newGameStatus,
          });
        if (lbErr) console.error('Leaderboard insert error:', lbErr);
      }

      // ── Update local state ───────────────────────────────────────────────
      setGameState(prev => ({
        ...prev,
        currentDay:      newDay,
        cash:            Math.floor(newCash),
        stabilityScore:  newStability,
        reputationScore: newReputation,
        riskLevel:       newRisk,
        correctStreak:   newCorrectStreak,
        wrongStreak:     newWrongStreak,
        gameStatus:      newGameStatus,
        totalDecisions:  prev.totalDecisions + 1,
        optimalDecisions: prev.optimalDecisions + (classification === 'TOP_CORRECT' ? 1 : 0),
        peakCash:        Math.max(prev.peakCash, Math.floor(newCash)),
        trendData:       [
          ...prev.trendData,
          { day: newDay, cash: Math.floor(newCash), stability: newStability, reputation: newReputation, risk: newRisk },
        ],
      }));

      setFeedbackData({
        title:            LABELS[classification],
        narrative:        outcome.functional_consequence || 'Your decision has been evaluated.',
        classification,
        cashChange:       scoring.cash,
        stabilityChange:  scoring.stability,
        reputationChange: scoring.reputation,
        riskChange:       scoring.risk,
        newCash:          Math.floor(newCash),
        newStability,
        newReputation,
        newRisk,
        excellenceBonus:  excellenceBonusTriggered,
        bankruptcy:       bankruptcyTriggered,
        correctStreak:    newCorrectStreak,
        wrongStreak:      newWrongStreak,
      });

      setShowFeedback(true);
    } catch (err) {
      console.error('Decision submission error:', err);
      toast.error('Failed to process decision');
    } finally {
      setIsSubmitting(false);
    }
  }, [gameState, currentChallenge, hiddenOutcomes, setGameState]);

  const closeFeedback = useCallback(async () => {
    setShowFeedback(false);
    if (gameState.gameStatus !== 'ACTIVE') return;
    if (gameState.sessionId) {
      await onNextChallenge(gameState.sessionId, gameState.currentDay);
    }
  }, [gameState.gameStatus, gameState.sessionId, gameState.currentDay, onNextChallenge]);

  return { isSubmitting, feedbackData, showFeedback, submitDecision, closeFeedback };
};
