import { useEffect, useState, forwardRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, ArrowRight, FileText, Award, AlertTriangle, BarChart3, Skull, Sparkles, DollarSign, Shield, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCounter from './AnimatedCounter';
import { markdownToHtml } from '@/lib/sanitizeHtml';
import type { AnswerClassification } from '@/hooks/useGameSession';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: {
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
  } | null;
}

const classificationConfig: Record<AnswerClassification, { 
  color: string; bgColor: string; borderColor: string; icon: typeof Award; label: string; stampText: string 
}> = {
  TOP_CORRECT: { 
    color: 'text-accent-green', bgColor: 'bg-accent-green/10', borderColor: 'border-accent-green/30',
    icon: Award, label: 'Strategic Mastery', stampText: 'OPTIMAL' 
  },
  CORRECT: { 
    color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/30',
    icon: TrendingUp, label: 'Sound Decision', stampText: 'EFFECTIVE' 
  },
  PARTIALLY_CORRECT: { 
    color: 'text-accent-amber', bgColor: 'bg-accent-amber/10', borderColor: 'border-accent-amber/30',
    icon: AlertTriangle, label: 'Mixed Results', stampText: 'SUBOPTIMAL' 
  },
  WRONG: { 
    color: 'text-destructive', bgColor: 'bg-destructive/10', borderColor: 'border-destructive/30',
    icon: Skull, label: 'Strategic Error', stampText: 'FAILED' 
  },
};

const FeedbackModal = forwardRef<unknown, FeedbackModalProps>(({ isOpen, onClose, feedback }, _ref) => {
  const [animationPhase, setAnimationPhase] = useState(0);
  const [showStamp, setShowStamp] = useState(false);

  useEffect(() => {
    if (isOpen && feedback) {
      setAnimationPhase(0);
      setShowStamp(false);
      const timers = [
        setTimeout(() => setAnimationPhase(1), 300),
        setTimeout(() => setAnimationPhase(2), 800),
        setTimeout(() => setAnimationPhase(3), 1300),
        setTimeout(() => setShowStamp(true), 1600),
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [isOpen, feedback]);

  if (!feedback) return null;

  const config = classificationConfig[feedback.classification];
  const StampIcon = config.icon;

  const changeIndicator = (val: number, invert = false) => {
    const effective = invert ? -val : val;
    if (effective > 0) return <TrendingUp className="w-4 h-4 text-accent-green" />;
    if (effective < 0) return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-primary/30 shadow-glow sm:max-w-xl lg:max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="absolute inset-0 bg-gradient-glow opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-pattern opacity-5 pointer-events-none" />
        
        {/* Stamp */}
        {showStamp && (
          <div className={cn(
            'absolute top-12 right-8 rotate-[-15deg] pointer-events-none z-20 animate-stamp-in',
            config.color
          )}>
            <div className={cn('border-4 px-4 py-2 rounded-sm font-black text-xl tracking-wider', config.borderColor, config.bgColor)}>
              {config.stampText}
            </div>
          </div>
        )}
        
        <DialogHeader className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', config.bgColor)}>
              <FileText className={cn('w-4 h-4', config.color)} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">After Action Report</span>
              <span className={cn('text-xs font-mono ml-2', config.color)}>• {config.label}</span>
            </div>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-foreground">
            {feedback.title}
          </DialogTitle>
        </DialogHeader>

        <div className="relative z-10 space-y-5 mt-4">
          {/* Excellence Bonus Banner */}
          {feedback.excellenceBonus && (
            <div className="p-4 rounded-lg bg-accent-green/10 border border-accent-green/30 flex items-center gap-3 animate-fade-in-up">
              <Sparkles className="w-6 h-6 text-accent-green flex-shrink-0" />
              <div>
                <p className="font-bold text-accent-green">🎯 Excellence Bonus Triggered!</p>
                <p className="text-sm text-muted-foreground">3 correct decisions in a row! +$300,000 capital inflow, +20 reputation, -15 risk.</p>
              </div>
            </div>
          )}

          {/* Bankruptcy Warning */}
          {feedback.bankruptcy && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 flex items-center gap-3 animate-urgency-pulse">
              <Skull className="w-6 h-6 text-destructive flex-shrink-0" />
              <div>
                <p className="font-bold text-destructive">💀 Company Bankruptcy</p>
                <p className="text-sm text-muted-foreground">3 consecutive wrong decisions. All accounts frozen. Investor confidence lost.</p>
              </div>
            </div>
          )}

          {/* 4-metric grid */}
          <div className={cn(
            'grid grid-cols-2 gap-3 transition-all duration-500',
            animationPhase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <MetricChange icon={DollarSign} label="Cash" change={feedback.cashChange} prefix="$" formatLarge />
            <MetricChange icon={Shield} label="Stability" change={feedback.stabilityChange} suffix=" pts" />
            <MetricChange icon={Users} label="Reputation" change={feedback.reputationChange} suffix=" pts" />
            <MetricChange icon={TrendingDown} label="Risk" change={feedback.riskChange} suffix=" pts" invert />
          </div>

          {/* Narrative */}
          <div className={cn(
            'transition-all duration-500',
            animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Situation Analysis</span>
            </div>
            <div className={cn('p-4 rounded-lg border', config.bgColor, config.borderColor)}>
              <div 
                className="text-sm text-foreground leading-relaxed [&>p]:mb-2 [&>ul]:ml-4 [&>strong]:font-bold"
                dangerouslySetInnerHTML={{ __html: markdownToHtml(feedback.narrative) }}
              />
            </div>
          </div>

          {/* Wrong streak warning */}
          {feedback.wrongStreak >= 2 && !feedback.bankruptcy && (
            <div className={cn(
              'p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-center transition-all duration-500',
              animationPhase >= 3 ? 'opacity-100' : 'opacity-0'
            )}>
              <p className="text-sm text-destructive font-bold">⚠️ WARNING: {feedback.wrongStreak} consecutive wrong decisions. One more = BANKRUPTCY.</p>
            </div>
          )}

          <Button variant="hero" size="lg" onClick={onClose} className="w-full">
            {feedback.bankruptcy ? 'View Final Report' : 'Proceed to Next Challenge'}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
});

FeedbackModal.displayName = 'FeedbackModal';

// Helper
interface MetricChangeProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  change: number;
  prefix?: string;
  suffix?: string;
  invert?: boolean;
  formatLarge?: boolean;
}

const MetricChange = ({ icon: Icon, label, change, prefix = '', suffix = '', invert = false, formatLarge }: MetricChangeProps) => {
  const effective = invert ? -change : change;
  const isPositive = effective > 0;
  const isNegative = effective < 0;
  const displayVal = formatLarge ? Math.abs(change).toLocaleString() : Math.abs(change);

  return (
    <div className="p-3 rounded-lg bg-muted/30 border border-border">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-primary" />
        <span className="text-xs text-muted-foreground font-medium">{label}</span>
      </div>
      <span className={cn(
        'font-mono text-2xl font-bold',
        isPositive ? 'text-accent-green' : isNegative ? 'text-destructive' : 'text-foreground'
      )}>
        {change > 0 ? '+' : change < 0 ? '-' : ''}{prefix}{displayVal}{suffix}
      </span>
    </div>
  );
};

export default FeedbackModal;
