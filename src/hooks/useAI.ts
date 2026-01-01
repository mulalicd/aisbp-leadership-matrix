import { useState } from 'react';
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

  const askMrMorgan = async (message: string, context?: GameContext): Promise<string> => {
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

  const generateChallenge = async (context: GameContext, currentDay: number): Promise<Challenge> => {
    setIsGenerating(true);

    try {
      const { data, error } = await supabase.functions.invoke('generate-challenge', {
        body: {
          context,
          currentDay,
        },
      });

      if (error) {
        console.error('Challenge generation error:', error);
        throw new Error(error.message || 'Failed to generate challenge');
      }

      return data.challenge;
    } catch (error) {
      console.error('Error generating challenge:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateChallenge,
    isGenerating,
  };
};
