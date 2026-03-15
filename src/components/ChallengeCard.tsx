import { useState, useEffect, forwardRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock, TrendingUp, Loader2, Shield, Stamp, FileWarning } from 'lucide-react';
import { cn } from '@/lib/utils';
import { markdownToHtml } from '@/lib/sanitizeHtml';

interface ChallengeOption {
  id: string;
  text: string;
}

interface ChallengeCardProps {
  challenge: {
    id: string;
    title: string;
    narrative: string;
    urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    options: ChallengeOption[];
  };
  onSubmit: (optionId: string) => void;
  isSubmitting: boolean;
  currentDay?: number;
}

const ChallengeCard = forwardRef<HTMLDivElement, ChallengeCardProps>(({ challenge, onSubmit, isSubmitting, currentDay = 1 }, ref) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);
  const [isEntering, setIsEntering] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setIsEntering(true);
    setShowContent(false);
    setSelectedOption(null);
    
    const timer1 = setTimeout(() => setIsEntering(false), 700);
    const timer2 = setTimeout(() => setShowContent(true), 400);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [challenge.id]);

  const urgencyConfig = {
    LOW: { 
      color: 'text-accent-green', 
      bg: 'bg-accent-green/10', 
      border: 'border-accent-green/30', 
      label: 'ADVISORY',
      icon: Shield,
      glow: 'shadow-[0_0_20px_hsl(160_100%_45%/0.2)]'
    },
    MEDIUM: { 
      color: 'text-primary', 
      bg: 'bg-primary/10', 
      border: 'border-primary/30', 
      label: 'ATTENTION REQUIRED',
      icon: FileWarning,
      glow: 'shadow-glow'
    },
    HIGH: { 
      color: 'text-accent-amber', 
      bg: 'bg-accent-amber/10', 
      border: 'border-accent-amber/30', 
      label: 'URGENT PRIORITY',
      icon: AlertTriangle,
      glow: 'shadow-[0_0_25px_hsl(40_100%_55%/0.3)]'
    },
    CRITICAL: { 
      color: 'text-destructive', 
      bg: 'bg-destructive/10', 
      border: 'border-destructive/30', 
      label: 'CRITICAL - IMMEDIATE ACTION',
      icon: AlertTriangle,
      glow: 'shadow-[0_0_30px_hsl(0_72%_51%/0.4)]',
      pulse: true
    },
  };

  const config = urgencyConfig[challenge.urgency];
  const UrgencyIcon = config.icon;

  const handleSubmit = () => {
    if (selectedOption) {
      onSubmit(selectedOption);
    }
  };

  const currentTime = new Date();
  const formattedTime = `${currentTime.getHours().toString().padStart(2, '0')}:${currentTime.getMinutes().toString().padStart(2, '0')} HRS`;

  return (
    <Card 
      variant="communique" 
      className={cn(
        'relative overflow-hidden',
        isEntering ? 'animate-communique-entry' : '',
        config.glow,
        'pulse' in config && config.pulse && 'animate-urgency-pulse'
      )}
    >
      {/* Classified Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
        <span className="text-6xl font-black text-primary/[0.02] tracking-[0.3em] rotate-[-15deg] whitespace-nowrap animate-classified-stamp">
          CLASSIFIED
        </span>
      </div>

      {/* Top Security Banner */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-1',
        challenge.urgency === 'CRITICAL' && 'bg-gradient-to-r from-destructive via-accent-amber to-destructive animate-shimmer',
        challenge.urgency === 'HIGH' && 'bg-gradient-to-r from-accent-amber to-primary',
        challenge.urgency === 'MEDIUM' && 'bg-primary',
        challenge.urgency === 'LOW' && 'bg-accent-green',
      )} />

      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-full border',
            config.bg, 
            config.border,
            'pulse' in config && config.pulse && 'animate-urgency-pulse'
          )}>
            <UrgencyIcon className={cn('w-4 h-4', config.color)} />
            <span className={cn('text-xs font-mono font-bold tracking-wider', config.color)}>
              {config.label}
            </span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="flex items-center gap-2 px-2 py-1 rounded bg-muted/30 border border-border">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-mono">DAY {currentDay}</span>
            </div>
            <span className="text-xs font-mono text-primary">{formattedTime}</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Stamp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">
              EXECUTIVE COMMUNIQUÉ
            </p>
            <CardTitle className="text-xl font-display leading-tight text-foreground">
              {challenge.title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>

      <CardContent className={cn(
        'space-y-6 relative z-10 transition-all duration-500',
        showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}>
        {/* Narrative */}
        <div className="prose prose-invert max-w-none border-l-2 border-primary/30 pl-4">
          <div 
            className="text-muted-foreground leading-relaxed text-sm [&>p]:mb-2 [&>ul]:ml-4 [&>ol]:ml-4 [&>strong]:text-foreground"
            dangerouslySetInnerHTML={{ __html: markdownToHtml(challenge.narrative) }}
          />
        </div>

        {/* Options */}
        <div className="border-t border-border pt-6">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Strategic Response Options
            <span className="ml-auto text-primary">SELECT ONE</span>
          </p>

          <div className="space-y-3">
            {challenge.options.map((option, index) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                onMouseEnter={() => setHoveredOption(option.id)}
                onMouseLeave={() => setHoveredOption(null)}
                disabled={isSubmitting}
                className={cn(
                  'decision-option w-full p-4 rounded-lg border text-left transition-all duration-300 group',
                  selectedOption === option.id
                    ? 'border-primary bg-primary/10 shadow-glow'
                    : hoveredOption === option.id
                    ? 'border-primary/50 bg-muted/50'
                    : 'border-border bg-muted/30 hover:border-primary/30',
                  isSubmitting && 'opacity-50 cursor-not-allowed',
                  'animate-fade-in-up',
                )}
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-sm transition-all duration-300',
                      selectedOption === option.id
                        ? 'bg-primary text-primary-foreground shadow-glow'
                        : 'bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary'
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <div 
                    className="text-foreground text-sm leading-relaxed pt-1 [&>p]:mb-0 [&>strong]:font-bold"
                    dangerouslySetInnerHTML={{ __html: markdownToHtml(option.text) }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground font-mono">
            {selectedOption 
              ? `OPTION ${selectedOption} SELECTED` 
              : 'AWAITING SELECTION...'}
          </div>
          <Button
            variant="urgent"
            size="lg"
            onClick={handleSubmit}
            disabled={!selectedOption || isSubmitting}
            className="w-full sm:w-auto sm:min-w-[220px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Simulating Consequences...
              </>
            ) : (
              'EXECUTE DECISION'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
});

ChallengeCard.displayName = 'ChallengeCard';

export default ChallengeCard;
