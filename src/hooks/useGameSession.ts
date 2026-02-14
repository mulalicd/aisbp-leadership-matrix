import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useChallengeGenerator } from './useAI';
import { toast } from 'sonner';

interface SessionData {
  country: string;
  countryCode: string;
  currencySymbol: string;
  mainSector: string;
  sectorCode: string;
  subBranch: string;
  briefing: string;
  difficultyLevel: string;
}

// New CompanyState model
export interface CompanyState {
  sessionId: string | null;
  currentDay: number;
  cash: number;
  stabilityScore: number;
  reputationScore: number;
  riskLevel: number;
  correctStreak: number;
  wrongStreak: number;
  gameStatus: 'ACTIVE' | 'BANKRUPT' | 'COMPLETED';
  totalDecisions: number;
  optimalDecisions: number;
  peakCash: number;
  trendData: Array<{ day: number; cash: number; stability: number; reputation: number; risk: number }>;
}

export type AnswerClassification = 'TOP_CORRECT' | 'CORRECT' | 'PARTIALLY_CORRECT' | 'WRONG';

interface Challenge {
  id: string;
  title: string;
  narrative: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  options: Array<{
    id: string;
    text: string;
    strategy_reference?: string;
  }>;
}

interface HiddenOutcome {
  answer_classification: AnswerClassification;
  cash_impact: number;
  stability_change: number;
  reputation_change: number;
  risk_change: number;
  functional_consequence?: string;
}

// Scoring constants — must match edge function
const SCORING: Record<AnswerClassification, { cash: number; stability: number; reputation: number; risk: number }> = {
  TOP_CORRECT: { cash: 120000, stability: 10, reputation: 10, risk: -10 },
  CORRECT: { cash: 50000, stability: 5, reputation: 5, risk: -5 },
  PARTIALLY_CORRECT: { cash: -25000, stability: -3, reputation: 0, risk: 5 },
  WRONG: { cash: -75000, stability: -10, reputation: -5, risk: 10 },
};

const INITIAL_STATE: CompanyState = {
  sessionId: null,
  currentDay: 1,
  cash: 1_000_000,
  stabilityScore: 100,
  reputationScore: 50,
  riskLevel: 0,
  correctStreak: 0,
  wrongStreak: 0,
  gameStatus: 'ACTIVE',
  totalDecisions: 0,
  optimalDecisions: 0,
  peakCash: 1_000_000,
  trendData: [{ day: 1, cash: 1_000_000, stability: 100, reputation: 50, risk: 0 }],
};

// Excellence bonus: 3 correct streak
const EXCELLENCE_BONUS = { cash: 300_000, reputation: 20, risk: -15 };

export const useGameSession = (userId: string | undefined, sessionData: SessionData) => {
  const [gameState, setGameState] = useState<CompanyState>({ ...INITIAL_STATE });
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [hiddenOutcomes, setHiddenOutcomes] = useState<Record<string, HiddenOutcome> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackData, setFeedbackData] = useState<any>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const initializingRef = useRef(false);
  const sessionInitializedRef = useRef(false);
  const sessionDataRef = useRef(sessionData);
  sessionDataRef.current = sessionData;
  const { generateChallenge, isGenerating } = useChallengeGenerator();

  const calculateInitialCash = useCallback((): number => {
    let baseCash = 1_000_000;
    const developedCountries = ['US', 'GB', 'DE', 'JP', 'FR', 'CA', 'AU'];
    const emergingCountries = ['CN', 'IN', 'BR', 'MX', 'ID', 'TR', 'ZA'];
    
    if (developedCountries.includes(sessionData.countryCode)) baseCash *= 1.5;
    else if (emergingCountries.includes(sessionData.countryCode)) baseCash *= 1.0;
    else baseCash *= 0.7;

    const highValueSectors = ['FINANCIALS', 'INFORMATION_TECHNOLOGY', 'ENERGY'];
    const mediumValueSectors = ['HEALTH_CARE', 'CONSUMER_DISCRETIONARY', 'INDUSTRIALS'];
    
    if (highValueSectors.includes(sessionData.sectorCode)) baseCash *= 1.3;
    else if (mediumValueSectors.includes(sessionData.sectorCode)) baseCash *= 1.1;

    if (sessionData.difficultyLevel === 'BEGINNER') baseCash *= 1.2;
    else if (sessionData.difficultyLevel === 'LEADER_EXPERT') baseCash *= 0.8;

    return Math.floor(baseCash);
  }, [sessionData]);

  // Initialize or resume session
  const initializeSession = useCallback(async () => {
    if (!userId || initializingRef.current || sessionInitializedRef.current) return;
    initializingRef.current = true;

    try {
      setIsLoading(true);
      
      const { data: existingSession, error: fetchError } = await supabase
        .from('game_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existingSession && !fetchError) {
        setGameState({
          sessionId: existingSession.id,
          currentDay: existingSession.current_day,
          cash: Number(existingSession.financial_value),
          stabilityScore: existingSession.stability_score,
          reputationScore: existingSession.reputation_score,
          riskLevel: existingSession.risk_level,
          correctStreak: existingSession.correct_streak,
          wrongStreak: existingSession.wrong_streak,
          gameStatus: 'ACTIVE',
          totalDecisions: 0,
          optimalDecisions: 0,
          peakCash: Number(existingSession.financial_value),
          trendData: [{ 
            day: existingSession.current_day, 
            cash: Number(existingSession.financial_value),
            stability: existingSession.stability_score,
            reputation: existingSession.reputation_score,
            risk: existingSession.risk_level,
          }],
        });
        
        await loadOrGenerateChallenge(existingSession.id, existingSession.current_day);
        return;
      }

      const initialCash = calculateInitialCash();

      const contextVector = {
        country: sessionData.country,
        countryCode: sessionData.countryCode,
        currencySymbol: sessionData.currencySymbol,
        industry: sessionData.mainSector,
        sectorCode: sessionData.sectorCode,
        specialization: sessionData.subBranch,
        briefing: sessionData.briefing,
        difficulty: sessionData.difficultyLevel,
      };

      const { data: newSession, error: createError } = await supabase
        .from('game_sessions')
        .insert({
          user_id: userId,
          financial_value: initialCash,
          daily_points: 100,
          current_day: 1,
          context_vector: contextVector,
          is_active: true,
          stability_score: 100,
          reputation_score: 50,
          risk_level: 0,
          correct_streak: 0,
          wrong_streak: 0,
        })
        .select()
        .single();

      if (createError) throw createError;

      setGameState({
        ...INITIAL_STATE,
        sessionId: newSession.id,
        cash: initialCash,
        peakCash: initialCash,
        trendData: [{ day: 1, cash: initialCash, stability: 100, reputation: 50, risk: 0 }],
      });

      await loadOrGenerateChallenge(newSession.id, 1);

    } catch (error) {
      console.error('Session initialization error:', error);
      toast.error('Failed to initialize game session');
    } finally {
      initializingRef.current = false;
      sessionInitializedRef.current = true;
    }
  }, [userId, calculateInitialCash]);

  const loadOrGenerateChallenge = async (sessionId: string, day: number) => {
    try {
      const { data: existingChallenge, error } = await supabase
        .from('challenges')
        .select('*')
        .eq('session_id', sessionId)
        .eq('challenge_day', day)
        .maybeSingle();

      if (existingChallenge && !error) {
        setCurrentChallenge({
          id: existingChallenge.id,
          title: existingChallenge.title,
          narrative: existingChallenge.narrative,
          urgency: existingChallenge.urgency as any,
          options: existingChallenge.options as any,
        });
        setHiddenOutcomes(existingChallenge.hidden_outcomes as any);
        setIsLoading(false);
        return;
      }

      await generateNewChallenge(sessionId, day);
    } catch (error) {
      console.error('Error loading challenge:', error);
      await generateNewChallenge(sessionId, day);
    }
  };

  const generateNewChallenge = async (sessionId: string, day: number) => {
    try {
      setIsLoading(true);
      
      const context = {
        country: sessionData.country,
        industry: sessionData.mainSector,
        specialization: sessionData.subBranch,
        briefing: sessionData.briefing,
        difficulty: sessionData.difficultyLevel,
        currentDay: day,
        currencySymbol: sessionData.currencySymbol,
      };

      const result = await generateChallenge(context, day);
      
      if (result) {
        const { data: savedChallenge, error } = await supabase
          .from('challenges')
          .insert({
            session_id: sessionId,
            challenge_day: day,
            title: result.title,
            narrative: result.narrative,
            urgency: result.urgency || 'MEDIUM',
            options: result.options,
            hidden_outcomes: (result as any)._internal?.hidden_outcomes || generateDefaultOutcomes(),
          })
          .select()
          .single();

        if (error) throw error;

        setCurrentChallenge({
          id: savedChallenge.id,
          title: savedChallenge.title,
          narrative: savedChallenge.narrative,
          urgency: savedChallenge.urgency as any,
          options: savedChallenge.options as any,
        });
        setHiddenOutcomes(savedChallenge.hidden_outcomes as any);
      }

    } catch (error) {
      console.error('Challenge generation error:', error);
      toast.error('Failed to generate challenge. Using fallback.');
      setCurrentChallenge(getFallbackChallenge(day));
      setHiddenOutcomes(getFallbackOutcomes());
    } finally {
      setIsLoading(false);
    }
  };

  const generateDefaultOutcomes = (): Record<string, HiddenOutcome> => {
    const classifications: AnswerClassification[] = ['TOP_CORRECT', 'CORRECT', 'PARTIALLY_CORRECT', 'WRONG', 'WRONG'];
    // Shuffle
    for (let i = classifications.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [classifications[i], classifications[j]] = [classifications[j], classifications[i]];
    }
    const ids = ['A', 'B', 'C', 'D', 'E'];
    const outcomes: Record<string, HiddenOutcome> = {};
    ids.forEach((id, i) => {
      const cls = classifications[i];
      const s = SCORING[cls];
      outcomes[id] = {
        answer_classification: cls,
        cash_impact: s.cash,
        stability_change: s.stability,
        reputation_change: s.reputation,
        risk_change: s.risk,
        functional_consequence: 'Strategic decision with mixed implications.',
      };
    });
    return outcomes;
  };

  const getFallbackChallenge = (day: number): Challenge => ({
    id: `fallback-${day}-${Date.now()}`,
    title: 'STRATEGIC MARKET DECISION',
    narrative: `Day ${day} brings an unexpected strategic opportunity in your ${sessionData.mainSector} operations in ${sessionData.country}. Market conditions have shifted, presenting both risks and opportunities. Your leadership team awaits your decision on how to proceed.`,
    urgency: 'MEDIUM',
    options: [
      { id: 'A', text: 'Take aggressive action to capitalize on the opportunity immediately.' },
      { id: 'B', text: 'Proceed cautiously with measured steps and careful analysis.' },
      { id: 'C', text: 'Hold position and gather more intelligence before committing.' },
      { id: 'D', text: 'Restructure existing resources to create a defensive position while exploring the opportunity.' },
      { id: 'E', text: 'Form a strategic alliance with a competitor to share both the risk and the potential reward.' },
    ],
  });

  const getFallbackOutcomes = (): Record<string, HiddenOutcome> => generateDefaultOutcomes();

  // Check collapse conditions
  const checkCollapse = (cash: number, stability: number, risk: number): boolean => {
    return cash <= 0 || stability <= 0 || risk >= 100;
  };

  // Submit decision
  const submitDecision = async (optionId: string) => {
    if (!gameState.sessionId || !currentChallenge || !hiddenOutcomes) return;

    try {
      setIsSubmitting(true);

      const outcome = hiddenOutcomes[optionId];
      if (!outcome) {
        toast.error('Invalid option selected');
        return;
      }

      const classification = outcome.answer_classification || 'WRONG';
      const scoring = SCORING[classification] || SCORING.WRONG;

      let newCash = gameState.cash + scoring.cash;
      let newStability = Math.max(0, Math.min(200, gameState.stabilityScore + scoring.stability));
      let newReputation = Math.max(0, Math.min(100, gameState.reputationScore + scoring.reputation));
      let newRisk = Math.max(0, Math.min(100, gameState.riskLevel + scoring.risk));
      
      let newCorrectStreak = (classification === 'TOP_CORRECT' || classification === 'CORRECT')
        ? gameState.correctStreak + 1 : 0;
      let newWrongStreak = classification === 'WRONG'
        ? gameState.wrongStreak + 1 : 0;

      let excellenceBonusTriggered = false;
      let bankruptcyTriggered = false;

      // Critical failure: 3 wrong in a row
      if (newWrongStreak >= 3) {
        bankruptcyTriggered = true;
        newCash = 0;
        newStability = 0;
      }

      // Excellence bonus: 3 correct streak
      if (newCorrectStreak >= 3 && !bankruptcyTriggered) {
        excellenceBonusTriggered = true;
        newCash += EXCELLENCE_BONUS.cash;
        newReputation = Math.min(100, newReputation + EXCELLENCE_BONUS.reputation);
        newRisk = Math.max(0, newRisk + EXCELLENCE_BONUS.risk);
        newCorrectStreak = 0; // Reset after bonus
      }

      // Check systemic collapse
      const isCollapsed = bankruptcyTriggered || checkCollapse(newCash, newStability, newRisk);
      const newDay = gameState.currentDay + 1;
      const isVictory = newDay > 30 && !isCollapsed;
      
      let newGameStatus: 'ACTIVE' | 'BANKRUPT' | 'COMPLETED' = 'ACTIVE';
      if (isCollapsed) newGameStatus = 'BANKRUPT';
      else if (isVictory) newGameStatus = 'COMPLETED';

      // Update session in database
      const { error: updateError } = await supabase
        .from('game_sessions')
        .update({
          current_day: newDay,
          financial_value: newCash,
          daily_points: newStability, // legacy compat
          stability_score: newStability,
          reputation_score: newReputation,
          risk_level: newRisk,
          correct_streak: newCorrectStreak,
          wrong_streak: newWrongStreak,
          is_active: newGameStatus === 'ACTIVE',
          ...(newGameStatus !== 'ACTIVE' ? { end_time: new Date().toISOString() } : {}),
          updated_at: new Date().toISOString(),
        })
        .eq('id', gameState.sessionId);

      if (updateError) throw updateError;

      // Record decision with full logging
      const { error: decisionError } = await supabase
        .from('decisions')
        .insert({
          session_id: gameState.sessionId,
          challenge_id: currentChallenge.id,
          chosen_option_id: optionId,
          db_change: scoring.stability,
          fv_change_percent: (scoring.cash / gameState.cash) * 100,
          is_optimal: classification === 'TOP_CORRECT',
          feedback_narrative: outcome.functional_consequence,
          answer_classification: classification,
          cash_after: newCash,
          stability_after: newStability,
          reputation_after: newReputation,
          risk_after: newRisk,
        });

      if (decisionError) console.error('Decision recording error:', decisionError);

      // Update local state
      setGameState(prev => ({
        ...prev,
        currentDay: newDay,
        cash: Math.floor(newCash),
        stabilityScore: newStability,
        reputationScore: newReputation,
        riskLevel: newRisk,
        correctStreak: newCorrectStreak,
        wrongStreak: newWrongStreak,
        gameStatus: newGameStatus,
        totalDecisions: prev.totalDecisions + 1,
        optimalDecisions: prev.optimalDecisions + (classification === 'TOP_CORRECT' ? 1 : 0),
        peakCash: Math.max(prev.peakCash, Math.floor(newCash)),
        trendData: [...prev.trendData, { 
          day: newDay, cash: Math.floor(newCash), stability: newStability, 
          reputation: newReputation, risk: newRisk 
        }],
      }));

      // Build feedback
      const classificationLabels: Record<AnswerClassification, string> = {
        TOP_CORRECT: 'Strategic Mastery',
        CORRECT: 'Sound Decision',
        PARTIALLY_CORRECT: 'Mixed Results',
        WRONG: 'Strategic Error',
      };

      setFeedbackData({
        title: classificationLabels[classification],
        narrative: outcome.functional_consequence || 'Your decision has been evaluated.',
        classification,
        cashChange: scoring.cash,
        stabilityChange: scoring.stability,
        reputationChange: scoring.reputation,
        riskChange: scoring.risk,
        newCash: Math.floor(newCash),
        newStability: newStability,
        newReputation: newReputation,
        newRisk: newRisk,
        excellenceBonus: excellenceBonusTriggered,
        bankruptcy: bankruptcyTriggered,
        correctStreak: newCorrectStreak,
        wrongStreak: newWrongStreak,
      });

      setShowFeedback(true);

    } catch (error) {
      console.error('Decision submission error:', error);
      toast.error('Failed to process decision');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeFeedback = async () => {
    setShowFeedback(false);
    
    // Check if game ended
    if (gameState.gameStatus !== 'ACTIVE') return;
    
    if (gameState.sessionId) {
      await loadOrGenerateChallenge(gameState.sessionId, gameState.currentDay);
    }
  };

  const endGame = async (reason: 'GAME_OVER' | 'PLAYER_EXIT') => {
    if (!gameState.sessionId) return;
    try {
      await supabase
        .from('game_sessions')
        .update({
          is_active: false,
          end_time: new Date().toISOString(),
        })
        .eq('id', gameState.sessionId);

      setGameState(prev => ({ ...prev, gameStatus: 'BANKRUPT' }));
    } catch (error) {
      console.error('Error ending game:', error);
    }
  };

  const restartGame = () => {
    sessionInitializedRef.current = false;
    setGameState({ ...INITIAL_STATE });
    setCurrentChallenge(null);
    setHiddenOutcomes(null);
    setIsLoading(true);
  };

  useEffect(() => {
    if (userId) {
      initializeSession();
    }
  }, [userId, initializeSession]);

  return {
    gameState,
    currentChallenge,
    isLoading: isLoading || isGenerating,
    isSubmitting,
    feedbackData,
    showFeedback,
    submitDecision,
    closeFeedback,
    endGame,
    restartGame,
  };
};
