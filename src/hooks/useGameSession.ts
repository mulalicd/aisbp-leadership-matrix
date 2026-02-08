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

interface GameState {
  sessionId: string | null;
  currentDay: number;
  dailyPoints: number;
  financialValue: number;
  isActive: boolean;
  isGameOver: boolean;
  streak: number;
  peakFV: number;
  totalDecisions: number;
  optimalDecisions: number;
  trendData: Array<{ day: number; fv: number; db: number }>;
}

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
  db_change: number;
  fv_impact_percent: number;
  is_optimal: boolean;
  functional_consequence?: string;
}

export const useGameSession = (userId: string | undefined, sessionData: SessionData) => {
  const [gameState, setGameState] = useState<GameState>({
    sessionId: null,
    currentDay: 1,
    dailyPoints: 100,
    financialValue: 1000000,
    isActive: true,
    isGameOver: false,
    streak: 0,
    peakFV: 1000000,
    totalDecisions: 0,
    optimalDecisions: 0,
    trendData: [{ day: 1, fv: 1000000, db: 100 }],
  });
  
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

  // Calculate initial financial value based on country and sector
  const calculateInitialFV = useCallback((country: string, sector: string, difficulty: string): number => {
    let baseFV = 1000000;
    
    // Country modifiers
    const developedCountries = ['US', 'GB', 'DE', 'JP', 'FR', 'CA', 'AU'];
    const emergingCountries = ['CN', 'IN', 'BR', 'MX', 'ID', 'TR', 'ZA'];
    
    if (developedCountries.includes(sessionData.countryCode)) {
      baseFV *= 1.5;
    } else if (emergingCountries.includes(sessionData.countryCode)) {
      baseFV *= 1.0;
    } else {
      baseFV *= 0.7;
    }

    // Sector modifiers
    const highValueSectors = ['FINANCIALS', 'INFORMATION_TECHNOLOGY', 'ENERGY'];
    const mediumValueSectors = ['HEALTH_CARE', 'CONSUMER_DISCRETIONARY', 'INDUSTRIALS'];
    
    if (highValueSectors.includes(sessionData.sectorCode)) {
      baseFV *= 1.3;
    } else if (mediumValueSectors.includes(sessionData.sectorCode)) {
      baseFV *= 1.1;
    }

    // Difficulty modifiers
    if (difficulty === 'BEGINNER') {
      baseFV *= 1.2;
    } else if (difficulty === 'LEADER_EXPERT') {
      baseFV *= 0.8;
    }

    return Math.floor(baseFV);
  }, [sessionData]);

  // Initialize or resume game session
  const initializeSession = useCallback(async () => {
    if (!userId || initializingRef.current || sessionInitializedRef.current) return;
    initializingRef.current = true;

    try {
      setIsLoading(true);
      
      // Check for existing active session
      const { data: existingSession, error: fetchError } = await supabase
        .from('game_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existingSession && !fetchError) {
        // Resume existing session
        const contextVector = existingSession.context_vector as any;
        setGameState({
          sessionId: existingSession.id,
          currentDay: existingSession.current_day,
          dailyPoints: existingSession.daily_points,
          financialValue: Number(existingSession.financial_value),
          isActive: existingSession.is_active,
          isGameOver: false,
          streak: 0,
          peakFV: Number(existingSession.financial_value),
          totalDecisions: 0,
          optimalDecisions: 0,
          trendData: [{ 
            day: existingSession.current_day, 
            fv: Number(existingSession.financial_value), 
            db: existingSession.daily_points 
          }],
        });
        
        console.log('Resumed existing session:', existingSession.id);
        await loadOrGenerateChallenge(existingSession.id, existingSession.current_day);
        return;
      }

      // Create new session
      const initialFV = calculateInitialFV(
        sessionData.country, 
        sessionData.mainSector, 
        sessionData.difficultyLevel
      );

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
          financial_value: initialFV,
          daily_points: 100,
          current_day: 1,
          context_vector: contextVector,
          is_active: true,
        })
        .select()
        .single();

      if (createError) throw createError;

      setGameState({
        sessionId: newSession.id,
        currentDay: 1,
        dailyPoints: 100,
        financialValue: initialFV,
        isActive: true,
        isGameOver: false,
        streak: 0,
        peakFV: initialFV,
        totalDecisions: 0,
        optimalDecisions: 0,
        trendData: [{ day: 1, fv: initialFV, db: 100 }],
      });

      console.log('Created new session:', newSession.id);
      await loadOrGenerateChallenge(newSession.id, 1);

    } catch (error) {
      console.error('Session initialization error:', error);
      toast.error('Failed to initialize game session');
    } finally {
      initializingRef.current = false;
      sessionInitializedRef.current = true;
    }
  }, [userId, calculateInitialFV]);

  // Load existing challenge or generate new one
  const loadOrGenerateChallenge = async (sessionId: string, day: number) => {
    try {
      // Check for existing challenge for this day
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

      // Generate new challenge using AI
      await generateNewChallenge(sessionId, day);

    } catch (error) {
      console.error('Error loading challenge:', error);
      await generateNewChallenge(sessionId, day);
    }
  };

  // Generate new AI challenge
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
        financialValue: gameState.financialValue,
        dailyPoints: gameState.dailyPoints,
        performance: gameState.streak > 2 ? 'Excellent' : gameState.streak > 0 ? 'Good' : 'Standard',
      };

      const result = await generateChallenge(context, day);
      
      if (result) {
        // Store challenge in database
        const { data: savedChallenge, error } = await supabase
          .from('challenges')
          .insert({
            session_id: sessionId,
            challenge_day: day,
            title: result.title,
            narrative: result.narrative,
            urgency: result.urgency || 'MEDIUM',
            options: result.options,
            hidden_outcomes: (result as any)._internal?.hidden_outcomes || generateDefaultOutcomes(result.options),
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
      // Use fallback challenge
      setCurrentChallenge(getFallbackChallenge(day));
      setHiddenOutcomes(getFallbackOutcomes());
    } finally {
      setIsLoading(false);
    }
  };

  // Generate default outcomes if AI doesn't provide them
  const generateDefaultOutcomes = (options: any[]): Record<string, HiddenOutcome> => {
    const outcomes: Record<string, HiddenOutcome> = {};
    options.forEach((opt, index) => {
      outcomes[opt.id] = {
        db_change: index === 0 ? 25 : index === 1 ? 15 : 5,
        fv_impact_percent: index === 0 ? 8 : index === 1 ? 3 : -5,
        is_optimal: index === 0,
        functional_consequence: 'Strategic decision with mixed implications',
      };
    });
    return outcomes;
  };

  // Fallback challenge if AI fails
  const getFallbackChallenge = (day: number): Challenge => ({
    id: `fallback-${day}-${Date.now()}`,
    title: 'STRATEGIC MARKET DECISION',
    narrative: `Day ${day} brings an unexpected strategic opportunity in your ${sessionData.mainSector} operations in ${sessionData.country}. Market conditions have shifted, presenting both risks and opportunities. Your leadership team awaits your decision on how to proceed.`,
    urgency: 'MEDIUM',
    options: [
      { id: 'A', text: 'Take aggressive action to capitalize on the opportunity immediately.' },
      { id: 'B', text: 'Proceed cautiously with measured steps and careful analysis.' },
      { id: 'C', text: 'Hold position and gather more intelligence before committing.' },
    ],
  });

  const getFallbackOutcomes = (): Record<string, HiddenOutcome> => ({
    A: { db_change: 20, fv_impact_percent: 10, is_optimal: false, functional_consequence: 'Aggressive but risky' },
    B: { db_change: 28, fv_impact_percent: 5, is_optimal: true, functional_consequence: 'Balanced approach' },
    C: { db_change: 12, fv_impact_percent: -2, is_optimal: false, functional_consequence: 'Conservative but may miss opportunity' },
  });

  // Helper: Check if game is over
  const checkGameOver = (fv: number, db: number): boolean => {
    return fv <= 0 || db <= 0;
  };

  // Submit decision
  const submitDecision = async (optionId: string) => {
    if (!gameState.sessionId || !currentChallenge || !hiddenOutcomes) return;

    try {
      setIsSubmitting(true);

      const outcome = hiddenOutcomes[optionId];
      if (!outcome) {
        console.error('Invalid option selected:', optionId);
        toast.error('Invalid option selected');
        return;
      }

      // Calculate new values with safe defaults
      const dbChange = outcome.db_change ?? 0;
      const fvChange = outcome.fv_impact_percent ?? 0;
      const newDb = Math.max(0, Math.min(100, gameState.dailyPoints + dbChange));
      const newFv = Math.max(0, gameState.financialValue + (gameState.financialValue * fvChange / 100));
      const newDay = gameState.currentDay + 1;
      const newStreak = outcome.is_optimal ? gameState.streak + 1 : 0;

      // Check for game over condition
      if (checkGameOver(newFv, newDb)) {
        await endGame('GAME_OVER');
        return;
      }

      // Update session in database
      const { error: updateError } = await supabase
        .from('game_sessions')
        .update({
          current_day: newDay,
          daily_points: newDb,
          financial_value: newFv,
          updated_at: new Date().toISOString(),
        })
        .eq('id', gameState.sessionId);

      if (updateError) throw updateError;

      // Record decision
      const { error: decisionError } = await supabase
        .from('decisions')
        .insert({
          session_id: gameState.sessionId,
          challenge_id: currentChallenge.id,
          chosen_option_id: optionId,
          db_change: dbChange,
          fv_change_percent: fvChange,
          is_optimal: outcome.is_optimal,
          feedback_narrative: outcome.functional_consequence,
        });

      if (decisionError) console.error('Decision recording error:', decisionError);

      // Update local state
      setGameState(prev => ({
        ...prev,
        currentDay: newDay,
        dailyPoints: newDb,
        financialValue: Math.floor(newFv),
        streak: newStreak,
        peakFV: Math.max(prev.peakFV, Math.floor(newFv)),
        totalDecisions: prev.totalDecisions + 1,
        optimalDecisions: prev.optimalDecisions + (outcome.is_optimal ? 1 : 0),
        trendData: [...prev.trendData, { day: newDay, fv: Math.floor(newFv), db: newDb }],
      }));

      // Show feedback
      setFeedbackData({
        title: outcome.is_optimal ? 'Excellent Decision' : 'Decision Evaluated',
        narrative: outcome.is_optimal
          ? 'Your strategic choice demonstrated exceptional business acumen. The market has responded favorably, and stakeholder confidence has increased significantly.'
          : outcome.functional_consequence || 'Your decision has been evaluated. Consider the trade-offs for future strategic choices.',
        dbChange,
        fvChange,
        newDb,
        newFv: Math.floor(newFv),
        isOptimal: outcome.is_optimal,
      });

      setShowFeedback(true);

    } catch (error) {
      console.error('Decision submission error:', error);
      toast.error('Failed to process decision');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Close feedback and advance to next challenge
  const closeFeedback = async () => {
    setShowFeedback(false);
    if (gameState.sessionId) {
      await loadOrGenerateChallenge(gameState.sessionId, gameState.currentDay);
    }
  };

  // End game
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

      setGameState(prev => ({ 
        ...prev, 
        isActive: false,
        isGameOver: true,
      }));
      
    } catch (error) {
      console.error('Error ending game:', error);
    }
  };

  // Restart game (new session)
  const restartGame = () => {
    sessionInitializedRef.current = false;
    setGameState({
      sessionId: null,
      currentDay: 1,
      dailyPoints: 100,
      financialValue: 1000000,
      isActive: true,
      isGameOver: false,
      streak: 0,
      peakFV: 1000000,
      totalDecisions: 0,
      optimalDecisions: 0,
      trendData: [{ day: 1, fv: 1000000, db: 100 }],
    });
    setCurrentChallenge(null);
    setHiddenOutcomes(null);
    setIsLoading(true);
  };

  // Initialize session on mount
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
