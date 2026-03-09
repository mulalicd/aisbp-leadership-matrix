import { useState, useEffect, useRef, forwardRef } from 'react';
import mrMorganImage from '@/assets/MrMorgan.png';
import { MessageCircle, X, Sparkles, Send, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useMrMorgan } from '@/hooks/useAI';
import { cn } from '@/lib/utils';
import { markdownToHtml } from '@/lib/sanitizeHtml';
import { getCountryInsight, getBusinessCultureTips, formatCountryContextForAI } from '@/data/countryInsights';

interface GameContext {
  country: string;
  countryCode?: string;
  industry: string;
  specialization?: string;
  briefing?: string;
  difficulty: string;
  currentDay?: number;
  financialValue?: number;
  dailyPoints?: number;
  countryContext?: string;
}

interface MrMorganEnhancedProps {
  context: GameContext;
  currentChallenge?: {
    title: string;
    narrative: string;
    options: Array<{ id: string; text: string }>;
  };
  className?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const MrMorganEnhanced = forwardRef<unknown, MrMorganEnhancedProps>(({ context, currentChallenge, className }, _ref) => {
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'thinking' | 'speaking' | 'gesturing'>('idle');
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const { askMrMorgan, isThinking } = useMrMorgan();

  // Get comprehensive country insights from database
  const countryCode = context.countryCode || 'US';
  const countryInsight = getCountryInsight(countryCode);
  const cultureTips = getBusinessCultureTips(countryCode);

  // Initialize with country-aware greeting
  useEffect(() => {
    if (messages.length === 0 && countryInsight) {
      const greeting = countryInsight.businessCulture.communicationStyle.split('.')[0];
      const expertise = [
        ...countryInsight.regulations.keyRegulations.slice(0, 2),
        ...countryInsight.marketDynamics.keyIndustries.slice(0, 2),
      ];
      
      const expertiseList = expertise.map(e => `<li>${e}</li>`).join('');
      const initialMessage: ChatMessage = {
        role: 'assistant',
        content: `<p>Welcome, Leader. ${greeting}.</p><p>As your strategic advisor for ${context.industry} operations in ${countryInsight.name}, I bring expertise in:</p><ul>${expertiseList}<li>${countryInsight.economicFactors.foreignInvestmentClimate}</li></ul><p>How may I assist you today?</p>`,
        timestamp: new Date(),
      };
      setMessages([initialMessage]);
    } else if (messages.length === 0) {
      const initialMessage: ChatMessage = {
        role: 'assistant',
        content: `<p>Welcome, Leader. I'm ready to provide strategic guidance for your ${context.industry} operations in ${context.country}.</p><p>How may I assist you today?</p>`,
        timestamp: new Date(),
      };
      setMessages([initialMessage]);
    }
  }, [context.country, context.industry, countryInsight]);

  // Subtle eye tracking animation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth - 60;
      const centerY = window.innerHeight - 60;
      const deltaX = (e.clientX - centerX) / window.innerWidth;
      const deltaY = (e.clientY - centerY) / window.innerHeight;
      setEyePosition({ 
        x: Math.max(-3, Math.min(3, deltaX * 6)), 
        y: Math.max(-2, Math.min(2, deltaY * 4)) 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation phases
  useEffect(() => {
    if (isThinking) {
      setAnimationPhase('thinking');
    } else if (messages.length > 0 && messages[messages.length - 1].role === 'assistant') {
      setAnimationPhase('speaking');
      const timer = setTimeout(() => setAnimationPhase('idle'), 3000);
      return () => clearTimeout(timer);
    }
  }, [isThinking, messages]);

  // Periodic subtle animations
  useEffect(() => {
    const interval = setInterval(() => {
      if (animationPhase === 'idle') {
        setAnimationPhase('gesturing');
        setTimeout(() => setAnimationPhase('idle'), 2000);
      }
    }, 8000);
    return () => clearInterval(interval);
  }, [animationPhase]);

  // Auto-scroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isThinking) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: chatInput,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setChatInput('');

    try {
      // Include rich country context for AI by enriching the question
      const countryContextInfo = formatCountryContextForAI(countryCode);
      const performance = context.dailyPoints && context.dailyPoints > 70 ? 'Strong' : 
                         context.dailyPoints && context.dailyPoints > 40 ? 'Moderate' : 'Needs Improvement';
      
      // Enrich the question with country context for better AI responses
      const enrichedQuestion = `[Country Context: ${countryContextInfo}] [Culture Tips: ${cultureTips.join('; ')}] [Performance: ${performance}] User Question: ${chatInput}`;
      
      const response = await askMrMorgan(enrichedQuestion, context);

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Mr. Morgan error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'I apologize, but I\'m momentarily unavailable. Please try again in a moment.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleQuickAction = (action: string) => {
    let prompt = '';
    switch (action) {
      case 'analyze':
        prompt = currentChallenge 
          ? `Analyze this challenge for me: "${currentChallenge.title}". What are the key strategic considerations?`
          : 'What strategic opportunities should I focus on today?';
        break;
      case 'options':
        prompt = currentChallenge
          ? `Walk me through the pros and cons of each option in the current challenge: ${currentChallenge.options.map(o => o.text).join(', ')}`
          : 'What decision frameworks do top CEOs use in uncertain situations?';
        break;
      case 'insight':
        prompt = `Given my position in ${context.industry} in ${context.country}, what emerging trends should I be watching?`;
        break;
    }
    setChatInput(prompt);
  };

  return (
    <div className={cn('fixed bottom-6 right-6 z-50', className)}>
      {/* Chat Panel */}
      {showChat && (
        <div className="absolute bottom-full right-0 mb-4 w-[calc(100vw-3rem)] sm:w-[420px] max-w-[420px] animate-scale-in origin-bottom-right">
          <div className="bg-card/98 backdrop-blur-xl rounded-2xl border border-primary/30 shadow-[0_0_60px_hsl(var(--primary)/0.25)] overflow-hidden">
            {/* Header */}
            <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-glow">
                      <img src={mrMorganImage} alt="Mr. Morgan" className="w-full h-full object-cover object-top" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-accent-green rounded-full border-2 border-card" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-foreground">Mr. Morgan</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse" />
                      AI Strategic Advisor • {context.country}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setShowChat(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Quick Actions */}
              <div className="flex gap-2 mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 gap-1"
                  onClick={() => handleQuickAction('analyze')}
                >
                  <Target className="w-3 h-3" />
                  Analyze
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 gap-1"
                  onClick={() => handleQuickAction('options')}
                >
                  <Lightbulb className="w-3 h-3" />
                  Options
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 gap-1"
                  onClick={() => handleQuickAction('insight')}
                >
                  <TrendingUp className="w-3 h-3" />
                  Insights
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="h-80 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'flex gap-3',
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/50 flex-shrink-0">
                        <img src={mrMorganImage} alt="" className="w-full h-full object-cover object-top" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'rounded-2xl p-3 max-w-[80%] text-sm',
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-md'
                          : 'bg-muted rounded-bl-md'
                      )}
                    >
                      {msg.role === 'assistant' ? (
                        <div 
                          className="prose prose-sm max-w-none [&>p]:mb-2 [&>ul]:ml-4 [&>ol]:ml-4 [&>h1]:text-base [&>h2]:text-sm [&>h3]:text-sm [&>h1]:font-bold [&>h2]:font-bold [&>h3]:font-semibold"
                          dangerouslySetInnerHTML={{ __html: markdownToHtml(msg.content) }} 
                        />
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                    </div>
                  </div>
                ))}
                
                {isThinking && (
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/50 flex-shrink-0">
                      <img src={mrMorganImage} alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="bg-muted rounded-2xl rounded-bl-md p-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                        <span className="text-xs text-muted-foreground ml-2">Analyzing...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border bg-muted/30">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask Mr. Morgan for strategic advice..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-background"
                  disabled={isThinking}
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={isThinking || !chatInput.trim()}
                  className="px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-center">
                Powered by AI • Context-aware strategic coaching
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mr. Morgan Avatar Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group focus:outline-none"
      >
        {/* Outer glow */}
        <div className={cn(
          'absolute inset-0 rounded-full blur-xl transition-all duration-700',
          animationPhase === 'thinking' ? 'bg-accent-amber/40 scale-150' :
          animationPhase === 'speaking' ? 'bg-primary/50 scale-125 animate-pulse' :
          isHovered ? 'bg-primary/40 scale-125' : 'bg-primary/20 scale-100'
        )} />
        
        {/* Pulse rings */}
        <div className={cn(
          'absolute inset-0 rounded-full border-2 transition-all duration-1000',
          animationPhase === 'speaking' ? 'border-primary/60 scale-[1.8] opacity-0' : 'border-primary/30 scale-100 opacity-50'
        )} />
        <div className={cn(
          'absolute inset-0 rounded-full border transition-all duration-1000 delay-200',
          animationPhase === 'speaking' ? 'border-primary/40 scale-[2.2] opacity-0' : 'border-primary/20 scale-100 opacity-30'
        )} />
        
        {/* Avatar container with subtle movement */}
        <div 
          className={cn(
            'relative w-20 h-20 rounded-full overflow-hidden border-[3px] transition-all duration-500',
            showChat ? 'border-primary ring-4 ring-primary/30' : 'border-primary/70',
            isHovered ? 'scale-110 shadow-[0_0_40px_hsl(var(--primary)/0.5)]' : 'shadow-glow',
            animationPhase === 'gesturing' ? 'animate-[wiggle_0.5s_ease-in-out]' : ''
          )}
          style={{
            transform: `translate(${eyePosition.x}px, ${eyePosition.y}px) ${isHovered ? 'scale(1.1)' : 'scale(1)'}`,
          }}
        >
          <img
            src={mrMorganImage}
            alt="Mr. Morgan - AI Strategic Advisor"
            className={cn(
              'w-full h-full object-cover object-top transition-transform duration-300',
              animationPhase === 'thinking' ? 'scale-105' : '',
              animationPhase === 'speaking' ? 'scale-[1.02]' : ''
            )}
          />
          
          {/* Mood overlay */}
          <div className={cn(
            'absolute inset-0 transition-opacity duration-500',
            animationPhase === 'thinking' ? 'bg-accent-amber/20 opacity-100' :
            animationPhase === 'speaking' ? 'bg-primary/10 opacity-100' : 'opacity-0'
          )} />
        </div>

        {/* Status indicator */}
        <span className={cn(
          'absolute bottom-0 right-0 w-6 h-6 rounded-full border-[3px] border-card flex items-center justify-center transition-colors duration-300',
          isThinking ? 'bg-accent-amber animate-pulse' : 'bg-accent-green'
        )}>
          {isThinking ? (
            <div className="w-3 h-3 border-2 border-card border-t-transparent rounded-full animate-spin" />
          ) : (
            <Sparkles className="w-3 h-3 text-card" />
          )}
        </span>

        {/* Notification badge */}
        {!showChat && messages.length > 1 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-magenta rounded-full flex items-center justify-center animate-bounce shadow-lg">
            <MessageCircle className="w-3 h-3 text-white" />
          </span>
        )}

        {/* Hover tooltip */}
        {!showChat && isHovered && (
          <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-card border border-border rounded-xl whitespace-nowrap animate-fade-in shadow-lg">
            <span className="text-sm font-medium text-foreground">Ask Mr. Morgan</span>
            <p className="text-xs text-muted-foreground">Strategic AI coaching</p>
          </div>
        )}
      </button>
    </div>
  );
});

MrMorganEnhanced.displayName = 'MrMorganEnhanced';

export default MrMorganEnhanced;
