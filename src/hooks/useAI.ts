import { useState, useRef, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface GameContext {
  country: string;
  industry: string;
  specialization?: string;
  briefing?: string;
  difficulty: string;
  currentDay?: number;
  financialValue?: number;
  dailyPoints?: number;
  performance?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Challenge {
  title: string;
  narrative: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  options: Array<{
    id: string;
    text: string;
    strategy_reference?: string;
  }>;
}

export const useMrMorgan = () => {
  const [isThinking, setIsThinking] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const askMrMorgan = async (message: string, context?: GameContext & { countryContext?: string; cultureTips?: string; performance?: string }): Promise<string> => {
    setIsThinking(true);
    
    const userMessage: ChatMessage = { role: 'user', content: message };
    setChatHistory(prev => [...prev, userMessage]);

    try {
      const { data, error } = await supabase.functions.invoke('mr-morgan-coach', {
        body: {
          messages: [...chatHistory, userMessage],
          context,
        },
      });

      if (error) {
        console.error('Mr. Morgan error:', error);
        throw new Error(error.message || 'Failed to get response from Mr. Morgan');
      }

      const assistantMessage: ChatMessage = { 
        role: 'assistant', 
        content: data.message 
      };
      setChatHistory(prev => [...prev, assistantMessage]);

      return data.message;
    } catch (error) {
      console.error('Error asking Mr. Morgan:', error);
      throw error;
    } finally {
      setIsThinking(false);
    }
  };

  const clearHistory = () => {
    setChatHistory([]);
  };

  return {
    askMrMorgan,
    clearHistory,
    isThinking,
    chatHistory,
  };
};

export const useChallengeGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const inflightRef = useRef<Promise<Challenge> | null>(null);
  const lastRequestKey = useRef<string>('');

  const generateChallenge = useCallback(async (context: GameContext, currentDay: number): Promise<Challenge> => {
    // Deduplication: if the same request is already in-flight, reuse it
    const requestKey = `${context.country}-${context.industry}-${context.difficulty}-${currentDay}`;
    
    if (inflightRef.current && lastRequestKey.current === requestKey) {
      console.log('Challenge generation already in-flight, reusing existing request');
      return inflightRef.current;
    }

    lastRequestKey.current = requestKey;
    setIsGenerating(true);

    const doGenerate = async (): Promise<Challenge> => {
      const maxRetries = 2;
      let lastError: Error | null = null;

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (attempt > 0) {
          // Exponential backoff: 2s, 4s
          const delay = Math.pow(2, attempt) * 1000;
          console.log(`Retry attempt ${attempt}, waiting ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }

        try {
          const { data, error } = await supabase.functions.invoke('generate-challenge', {
            body: { context, currentDay },
          });

          if (error) {
            // Check if rate limited
            if (error.message?.includes('429') || error.message?.includes('rate limit')) {
              lastError = new Error('Rate limited');
              continue; // retry
            }
            throw new Error(error.message || 'Failed to generate challenge');
          }

          if (data?.challenge) {
            // Attach _internal data so the caller can access hidden_outcomes
            const challenge = data.challenge;
            if (data._internal) {
              (challenge as any)._internal = data._internal;
            }
            return challenge;
          }

          throw new Error('No challenge data in response');
        } catch (err: any) {
          lastError = err;
          // Only retry on rate limit or transient errors
          if (err.message?.includes('429') || err.message?.includes('rate limit') || err.message?.includes('parse')) {
            continue;
          }
          throw err;
        }
      }

      throw lastError || new Error('Failed to generate challenge after retries');
    };

    const promise = doGenerate().finally(() => {
      setIsGenerating(false);
      inflightRef.current = null;
      lastRequestKey.current = '';
    });

    inflightRef.current = promise;
    return promise;
  }, []);

  return {
    generateChallenge,
    isGenerating,
  };
};
