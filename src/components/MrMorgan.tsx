import { useState, useEffect } from 'react';
import mrMorganImage from '@/assets/MrMorgan.png';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MrMorganProps {
  message?: string;
  isVisible?: boolean;
  onAskHelp?: () => void;
  variant?: 'floating' | 'inline' | 'minimal';
  className?: string;
}

const MrMorgan = ({ 
  message, 
  isVisible = true, 
  onAskHelp, 
  variant = 'floating',
  className = ''
}: MrMorganProps) => {
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(message);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const greetings = [
    "Welcome to The Leadership Matrix! I'm Mr. Morgan, your guide.",
    "Need strategic advice? I'm here to help you succeed.",
    "Every decision matters. Let me help you analyze your options.",
    "Great leaders ask for guidance. How can I assist you today?",
  ];

  useEffect(() => {
    if (message) {
      setCurrentMessage(message);
      setShowMessage(true);
    }
  }, [message]);

  useEffect(() => {
    // Periodic subtle animation
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleMorganClick = () => {
    if (!showMessage) {
      const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
      setCurrentMessage(randomGreeting);
      setShowMessage(true);
    } else if (onAskHelp) {
      onAskHelp();
    }
  };

  if (!isVisible) return null;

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
            
            {/* Arrow pointing to avatar */}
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
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full bg-primary/30 blur-xl transition-all duration-500 ${
          isHovered || isAnimating ? 'opacity-100 scale-110' : 'opacity-50'
        }`} />
        
        {/* Pulse ring */}
        <div className={`absolute inset-0 rounded-full border-2 border-primary/50 transition-all duration-500 ${
          isAnimating ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`} />
        
        {/* Avatar container */}
        <div className={`relative w-20 h-20 rounded-full overflow-hidden border-3 border-primary shadow-glow transition-all duration-300 ${
          isHovered ? 'scale-110 shadow-[0_0_40px_hsl(var(--primary)/0.6)]' : ''
        } ${isAnimating ? 'animate-bounce' : ''}`}>
          <img
            src={mrMorganImage}
            alt="Mr. Morgan - Your AI Business Advisor"
            className="w-full h-full object-cover object-top"
          />
          
          {/* Holographic overlay on hover */}
          <div className={`absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
        </div>

        {/* Online indicator */}
        <span className="absolute bottom-0 right-0 w-6 h-6 bg-accent-green rounded-full border-3 border-background flex items-center justify-center animate-pulse">
          <Sparkles className="w-3 h-3 text-background" />
        </span>

        {/* Tooltip on hover */}
        {!showMessage && isHovered && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-card border border-border rounded-lg whitespace-nowrap animate-fade-in">
            <span className="text-sm text-foreground">Click to talk to Mr. Morgan</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default MrMorgan;
