import { useState, useEffect, useRef, forwardRef } from 'react';
import mrMorganImage from '@/assets/MrMorgan.png';
import { MessageCircle, X, Sparkles, Send, Mic, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface MrMorganProps {
  message?: string;
  isVisible?: boolean;
  onAskHelp?: () => void;
  variant?: 'floating' | 'inline' | 'minimal' | 'coach' | 'dashboard';
  className?: string;
  onSendMessage?: (message: string) => void;
  isThinking?: boolean;
}

const MrMorgan = forwardRef<HTMLDivElement, MrMorganProps>(({ 
  message, 
  isVisible = true, 
  onAskHelp, 
  variant = 'floating',
  className = '',
  onSendMessage,
  isThinking = false,
}, ref) => {
  const [showMessage, setShowMessage] = useState(true);
  const [currentMessage, setCurrentMessage] = useState(message);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTalking, setIsTalking] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [morganMood, setMorganMood] = useState<'neutral' | 'thinking' | 'excited' | 'concerned'>('neutral');

  const greetings = [
    "Welcome to The Leadership Matrix! I'm Mr. Morgan, your strategic advisor.",
    "Need guidance? I've analyzed thousands of business cases to help you.",
    "Every decision matters. Let me help you analyze your options.",
    "Great leaders ask for guidance. How can I assist you today?",
    "Remember: in business, information is power. Let's strategize together.",
  ];

  useEffect(() => {
    if (message) {
      setCurrentMessage(message);
      setShowMessage(true);
      // Simulate talking animation
      setIsTalking(true);
      setTimeout(() => setIsTalking(false), 2000);
    }
  }, [message]);

  useEffect(() => {
    // Periodic breathing animation
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isThinking) {
      setMorganMood('thinking');
    } else {
      setMorganMood('neutral');
    }
  }, [isThinking]);

  const handleMorganClick = () => {
    if (variant === 'coach' || variant === 'dashboard') {
      setShowChat(!showChat);
    } else if (!showMessage) {
      const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
      setCurrentMessage(randomGreeting);
      setShowMessage(true);
      setIsTalking(true);
      setTimeout(() => setIsTalking(false), 2000);
    } else if (onAskHelp) {
      onAskHelp();
    }
  };

  const handleSendMessage = () => {
    if (chatInput.trim() && onSendMessage) {
      onSendMessage(chatInput);
      setChatInput('');
    }
  };

  if (!isVisible) return null;

  // Coach variant - Large on-screen presence with speech bubble
  if (variant === 'coach') {
    return (
      <div className={`flex items-end gap-4 ${className}`}>
        {/* Mr. Morgan Avatar - Large */}
        <div className="relative group">
          {/* Glow effect */}
          <div className={`absolute inset-0 rounded-full bg-primary/40 blur-2xl transition-all duration-700 ${
            isAnimating ? 'opacity-100 scale-110' : 'opacity-60'
          }`} />
          
          {/* Pulse rings */}
          <div className={`absolute inset-0 rounded-full border-2 border-primary/30 transition-all duration-1000 ${
            isTalking ? 'scale-150 opacity-0' : 'scale-100 opacity-50'
          }`} />
          <div className={`absolute inset-0 rounded-full border-2 border-primary/20 transition-all duration-1000 delay-200 ${
            isTalking ? 'scale-175 opacity-0' : 'scale-100 opacity-30'
          }`} />
          
          {/* Avatar */}
          <button
            onClick={handleMorganClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative"
          >
            <div className={`relative w-28 h-28 rounded-full overflow-hidden border-4 border-primary shadow-[0_0_40px_hsl(var(--primary)/0.5)] transition-all duration-500 ${
              isHovered ? 'scale-105' : ''
            } ${isAnimating ? 'animate-[float_3s_ease-in-out_infinite]' : ''}`}>
              <img
                src={mrMorganImage}
                alt="Mr. Morgan - Strategic AI Coach"
                className={`w-full h-full object-cover object-top transition-transform duration-300 ${
                  isTalking ? 'scale-105' : ''
                }`}
              />
              
              {/* Mood overlay */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                morganMood === 'thinking' ? 'bg-primary/20 opacity-100' : 'opacity-0'
              }`} />
            </div>

            {/* Status indicator */}
            <span className={`absolute bottom-1 right-1 w-6 h-6 rounded-full border-3 border-background flex items-center justify-center ${
              isThinking ? 'bg-accent-amber animate-pulse' : 'bg-accent-green'
            }`}>
              {isThinking ? (
                <div className="w-3 h-3 border-2 border-background border-t-transparent rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-3 h-3 text-background" />
              )}
            </span>
          </button>

          {/* Name tag */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full border border-primary/30 whitespace-nowrap">
            <span className="text-xs font-display font-semibold text-primary">Mr. Morgan</span>
          </div>
        </div>

        {/* Speech Bubble */}
        {showMessage && currentMessage && (
          <div className="relative max-w-md animate-fade-in mb-8">
            <div className="bg-card/95 backdrop-blur-xl rounded-2xl rounded-bl-md border border-primary/40 p-5 shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="font-display font-semibold text-primary text-sm">Strategic Insight</span>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{currentMessage}</p>
              
              {/* Typing indicator when thinking */}
              {isThinking && (
                <div className="flex items-center gap-1 mt-3 pt-3 border-t border-border">
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span className="text-xs text-muted-foreground ml-2">Analyzing...</span>
                </div>
              )}
            </div>
            
            {/* Pointer to avatar */}
            <div className="absolute left-0 bottom-4 -ml-2 w-4 h-4 bg-card border-l border-b border-primary/40 transform rotate-45" />
          </div>
        )}
      </div>
    );
  }

  // Dashboard variant - Prominent presence with chat capability
  if (variant === 'dashboard') {
    return (
      <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
        {/* Chat panel */}
        {showChat && (
          <div className="absolute bottom-full right-0 mb-4 w-96 animate-scale-in origin-bottom-right">
            <div className="bg-card/95 backdrop-blur-xl rounded-xl border border-primary/40 shadow-[0_0_50px_hsl(var(--primary)/0.3)] overflow-hidden">
              {/* Chat header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-primary/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary">
                    <img src={mrMorganImage} alt="Mr. Morgan" className="w-full h-full object-cover object-top" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Mr. Morgan</p>
                    <p className="text-xs text-accent-green">AI Strategic Advisor • Online</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setShowChat(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Chat messages */}
              <div className="h-80 p-4 overflow-y-auto space-y-4 bg-muted/20">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/50 flex-shrink-0">
                    <img src={mrMorganImage} alt="Mr. Morgan" className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="bg-card/80 rounded-lg rounded-tl-none p-3 max-w-[80%]">
                    <p className="text-sm text-foreground">
                      {currentMessage || "Hello! I'm Mr. Morgan, your strategic advisor. Ask me anything about your current challenge or business strategy."}
                    </p>
                  </div>
                </div>
                
                {isThinking && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/50 flex-shrink-0">
                      <img src={mrMorganImage} alt="Mr. Morgan" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="bg-card/80 rounded-lg rounded-tl-none p-3">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat input */}
              <div className="p-4 border-t border-border bg-card/50">
                <div className="flex items-center gap-2">
                  <Input
                    variant="glass"
                    placeholder="Ask Mr. Morgan..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <Mic className="w-4 h-4" />
                  </Button>
                  <Button variant="hero" size="icon" onClick={handleSendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  AI coaching powered by The Leadership Matrix
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mr. Morgan avatar button */}
        <button
          onClick={handleMorganClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative group"
        >
          {/* Glow effect */}
          <div className={`absolute inset-0 rounded-full bg-primary/30 blur-xl transition-all duration-500 ${
            isHovered || isAnimating ? 'opacity-100 scale-125' : 'opacity-50'
          }`} />
          
          {/* Pulse ring */}
          <div className={`absolute inset-0 rounded-full border-2 border-primary/50 transition-all duration-500 ${
            isAnimating ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
          }`} />
          
          {/* Avatar */}
          <div className={`relative w-20 h-20 rounded-full overflow-hidden border-3 border-primary shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all duration-300 ${
            isHovered ? 'scale-110' : ''
          } ${showChat ? 'ring-4 ring-primary/50' : ''}`}>
            <img
              src={mrMorganImage}
              alt="Mr. Morgan - AI Business Advisor"
              className="w-full h-full object-cover object-top"
            />
            
            {/* Overlay when chat is open */}
            <div className={`absolute inset-0 bg-primary/20 transition-opacity duration-300 ${
              showChat ? 'opacity-100' : 'opacity-0'
            }`} />
          </div>

          {/* Online indicator */}
          <span className={`absolute bottom-0 right-0 w-6 h-6 rounded-full border-3 border-background flex items-center justify-center ${
            isThinking ? 'bg-accent-amber' : 'bg-accent-green'
          } animate-pulse`}>
            <Sparkles className="w-3 h-3 text-background" />
          </span>

          {/* Notification badge when message available */}
          {!showChat && currentMessage && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-magenta rounded-full flex items-center justify-center animate-bounce">
              <MessageCircle className="w-3 h-3 text-white" />
            </span>
          )}
        </button>
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <button
        onClick={handleMorganClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative group transition-all duration-300 ${className}`}
      >
        <div className={`w-12 h-12 rounded-full overflow-hidden border-2 border-primary/50 shadow-glow transition-all duration-300 ${
          isHovered ? 'scale-110 border-primary' : ''
        }`}>
          <img
            src={mrMorganImage}
            alt="Mr. Morgan"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent-green rounded-full border-2 border-background flex items-center justify-center">
          <Sparkles className="w-2 h-2 text-background" />
        </span>
      </button>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`flex items-start gap-4 ${className}`}>
        <div className="relative flex-shrink-0">
          <div className={`w-16 h-16 rounded-full overflow-hidden border-2 border-primary/50 shadow-glow transition-transform duration-500 ${
            isAnimating ? 'scale-105' : ''
          }`}>
            <img
              src={mrMorganImage}
              alt="Mr. Morgan"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent-green rounded-full border-2 border-background flex items-center justify-center animate-pulse">
            <Sparkles className="w-3 h-3 text-background" />
          </span>
        </div>
        {currentMessage && (
          <div className="flex-1 bg-card/80 backdrop-blur-sm rounded-lg border border-primary/30 p-4 shadow-glow">
            <div className="flex items-center justify-between mb-2">
              <span className="font-display font-semibold text-primary text-sm">Mr. Morgan</span>
              <span className="text-xs text-muted-foreground font-mono">AI ADVISOR</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{currentMessage}</p>
          </div>
        )}
      </div>
    );
  }

  // Floating variant (default)
  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {/* Speech bubble */}
      {showMessage && currentMessage && (
        <div className="absolute bottom-full right-0 mb-4 w-80 animate-fade-in">
          <div className="relative bg-card/95 backdrop-blur-xl rounded-xl border border-primary/40 p-4 shadow-glow">
            <button 
              onClick={() => setShowMessage(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="font-display font-semibold text-primary text-sm">Mr. Morgan</span>
              <span className="text-xs text-accent-green font-mono">ONLINE</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed pr-4">{currentMessage}</p>
            
            {onAskHelp && (
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-3 w-full"
                onClick={onAskHelp}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Ask for Help
              </Button>
            )}
            
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-card border-r border-b border-primary/40 transform rotate-45" />
          </div>
        </div>
      )}

      {/* Mr. Morgan avatar */}
      <button
        onClick={handleMorganClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group"
      >
        <div className={`absolute inset-0 rounded-full bg-primary/30 blur-xl transition-all duration-500 ${
          isHovered || isAnimating ? 'opacity-100 scale-110' : 'opacity-50'
        }`} />
        
        <div className={`absolute inset-0 rounded-full border-2 border-primary/50 transition-all duration-500 ${
          isAnimating ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`} />
        
        <div className={`relative w-20 h-20 rounded-full overflow-hidden border-3 border-primary shadow-glow transition-all duration-300 ${
          isHovered ? 'scale-110 shadow-[0_0_40px_hsl(var(--primary)/0.6)]' : ''
        } ${isAnimating ? 'animate-bounce' : ''}`}>
          <img
            src={mrMorganImage}
            alt="Mr. Morgan - Your AI Business Advisor"
            className="w-full h-full object-cover object-top"
          />
          
          <div className={`absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
        </div>

        <span className="absolute bottom-0 right-0 w-6 h-6 bg-accent-green rounded-full border-3 border-background flex items-center justify-center animate-pulse">
          <Sparkles className="w-3 h-3 text-background" />
        </span>

        {!showMessage && isHovered && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-card border border-border rounded-lg whitespace-nowrap animate-fade-in">
            <span className="text-sm text-foreground">Click to talk to Mr. Morgan</span>
          </div>
        )}
      </button>
    </div>
  );
});

MrMorgan.displayName = 'MrMorgan';

export default MrMorgan;
