/**
 * useChallengeManager — owns currentChallenge / hiddenOutcomes state and
 * handles load-from-DB and AI-generation with fallback logic.
 */
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useChallengeGenerator } from '../useAI';
import type { SessionData, Challenge, HiddenOutcome, AnswerClassification } from './types';
import { SCORING } from './types';

export const useChallengeManager = (sessionData: SessionData) => {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [hiddenOutcomes, setHiddenOutcomes]     = useState<Record<string, HiddenOutcome> | null>(null);
  const [isLoading, setIsLoading]               = useState(true);

  const { generateChallenge, isGenerating } = useChallengeGenerator();

  // ── Helpers ────────────────────────────────────────────────────────────────

  const generateDefaultOutcomes = useCallback((): Record<string, HiddenOutcome> => {
    const pool: AnswerClassification[] = ['TOP_CORRECT', 'CORRECT', 'PARTIALLY_CORRECT', 'WRONG', 'WRONG'];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const outcomes: Record<string, HiddenOutcome> = {};
    ['A', 'B', 'C', 'D', 'E'].forEach((id, i) => {
      const cls = pool[i];
      const s   = SCORING[cls];
      outcomes[id] = {
        answer_classification: cls,
        cash_impact:           s.cash,
        stability_change:      s.stability,
        reputation_change:     s.reputation,
        risk_change:           s.risk,
        functional_consequence: 'Strategic decision with mixed implications.',
      };
    });
    return outcomes;
  }, []);

  const getFallbackChallenge = useCallback((day: number): Challenge => ({
    id:        `fallback-${day}-${Date.now()}`,
    title:     'STRATEGIC MARKET DECISION',
    narrative: `Day ${day} brings an unexpected strategic opportunity in your ${sessionData.mainSector} operations in ${sessionData.country}. Market conditions have shifted, presenting both risks and opportunities. Your leadership team awaits your decision on how to proceed.`,
    urgency:   'MEDIUM',
    options: [
      { id: 'A', text: 'Take aggressive action to capitalize on the opportunity immediately.' },
      { id: 'B', text: 'Proceed cautiously with measured steps and careful analysis.' },
      { id: 'C', text: 'Hold position and gather more intelligence before committing.' },
      { id: 'D', text: 'Restructure existing resources to create a defensive position while exploring the opportunity.' },
      { id: 'E', text: 'Form a strategic alliance with a competitor to share both the risk and the potential reward.' },
    ],
  }), [sessionData.mainSector, sessionData.country]);

  // ── Core actions ───────────────────────────────────────────────────────────

  const generateNewChallenge = useCallback(async (sessionId: string, day: number) => {
    try {
      setIsLoading(true);
      const context = {
        country:        sessionData.country,
        industry:       sessionData.mainSector,
        specialization: sessionData.subBranch,
        briefing:       sessionData.briefing,
        difficulty:     sessionData.difficultyLevel,
        currentDay:     day,
        currencySymbol: sessionData.currencySymbol,
      };

      const result = await generateChallenge(context, day);
      if (result) {
        const { data: saved, error } = await supabase
          .from('challenges')
          .insert({
            session_id:     sessionId,
            challenge_day:  day,
            title:          result.title,
            narrative:      result.narrative,
            urgency:        result.urgency || 'MEDIUM',
            options:        result.options,
            hidden_outcomes: (result as any)._internal?.hidden_outcomes ?? generateDefaultOutcomes(),
          })
          .select()
          .single();

        if (error) throw error;

        setCurrentChallenge({
          id:        saved.id,
          title:     saved.title,
          narrative: saved.narrative,
          urgency:   saved.urgency as any,
          options:   saved.options as any,
        });
        setHiddenOutcomes(saved.hidden_outcomes as any);
      }
    } catch (err) {
      console.error('Challenge generation error:', err);
      toast.error('Failed to generate challenge. Using fallback.');
      setCurrentChallenge(getFallbackChallenge(day));
      setHiddenOutcomes(generateDefaultOutcomes());
    } finally {
      setIsLoading(false);
    }
  }, [sessionData, generateChallenge, generateDefaultOutcomes, getFallbackChallenge]);

  const loadOrGenerateChallenge = useCallback(async (sessionId: string, day: number) => {
    try {
      const { data: existing, error } = await supabase
        .from('challenges')
        .select('*')
        .eq('session_id', sessionId)
        .eq('challenge_day', day)
        .maybeSingle();

      if (existing && !error) {
        setCurrentChallenge({
          id:        existing.id,
          title:     existing.title,
          narrative: existing.narrative,
          urgency:   existing.urgency as any,
          options:   existing.options as any,
        });
        setHiddenOutcomes(existing.hidden_outcomes as any);
        setIsLoading(false);
        return;
      }

      await generateNewChallenge(sessionId, day);
    } catch (err) {
      console.error('Error loading challenge:', err);
      await generateNewChallenge(sessionId, day);
    }
  }, [generateNewChallenge]);

  const resetChallenge = useCallback(() => {
    setCurrentChallenge(null);
    setHiddenOutcomes(null);
    setIsLoading(true);
  }, []);

  return {
    currentChallenge,
    hiddenOutcomes,
    isLoading: isLoading || isGenerating,
    loadOrGenerateChallenge,
    resetChallenge,
  };
};
