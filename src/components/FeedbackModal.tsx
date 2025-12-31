import { useEffect, useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, ArrowRight, FileText, Award, AlertTriangle, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCounter from './AnimatedCounter';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: {
    title: string;
    narrative: string;
    dbChange: number;
    fvChange: number;
    newDb: number;
    newFv: number;
    isOptimal: boolean;
  } | null;
}

const FeedbackModal = ({ isOpen, onClose, feedback }: FeedbackModalProps) => {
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

  const getTrendIcon = (change: number, size = 'w-5 h-5') => {
    if (change > 0) return <TrendingUp className={cn(size, 'text-accent-green')} />;
    if (change < 0) return <TrendingDown className={cn(size, 'text-destructive')} />;
    return <Minus className={cn(size, 'text-muted-foreground')} />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-primary/30 shadow-glow sm:max-w-xl overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-glow opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-pattern opacity-5 pointer-events-none" />
        
        {/* Outcome stamp */}
        {showStamp && (
          <div className={cn(
            'absolute top-12 right-8 rotate-[-15deg] pointer-events-none z-20 animate-stamp-in',
            feedback.isOptimal ? 'text-accent-green' : 'text-accent-amber'
          )}>
            <div className={cn(
              'border-4 px-4 py-2 rounded-sm font-black text-xl tracking-wider',
              feedback.isOptimal 
                ? 'border-accent-green/50 bg-accent-green/10' 
                : 'border-accent-amber/50 bg-accent-amber/10'
            )}>
              {feedback.isOptimal ? 'OPTIMAL' : 'SUBOPTIMAL'}
            </div>
          </div>
        )}
        
        <DialogHeader className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                After Action Report
              </span>
              <span className="text-xs font-mono text-primary ml-2">
                • CLASSIFIED
              </span>
            </div>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-foreground">
            {feedback.title}
          </DialogTitle>
        </DialogHeader>

        <div className="relative z-10 space-y-6 mt-4">
          {/* Score changes with animated counters */}
          <div className={cn(
            'grid grid-cols-2 gap-4 transition-all duration-500',
            animationPhase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            {/* DB Change */}
            <div className="p-4 rounded-lg bg-muted/30 border border-border space-y-3">
              <div className="flex items-center gap-2">
                {getTrendIcon(feedback.dbChange)}
                <span className="text-sm text-muted-foreground font-medium">Daily Points</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className={cn(
                  'font-mono text-3xl font-bold',
                  feedback.dbChange > 0 ? 'text-accent-green' : feedback.dbChange < 0 ? 'text-destructive' : 'text-foreground'
                )}>
                  {feedback.dbChange > 0 ? '+' : ''}{feedback.dbChange}
                </span>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <ArrowRight className="w-4 h-4" />
                  <AnimatedCounter 
                    value={feedback.newDb} 
                    className="text-lg font-semibold text-foreground"
                  />
                  <span className="text-sm">pts</span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div 
                  className={cn(
                    'h-full rounded-full transition-all duration-1000',
                    feedback.dbChange >= 0 ? 'bg-gradient-to-r from-primary to-accent-green' : 'bg-gradient-to-r from-destructive to-accent-amber'
                  )}
                  style={{ width: `${Math.min(feedback.newDb, 100)}%` }}
                />
              </div>
            </div>

            {/* FV Change */}
            <div className="p-4 rounded-lg bg-muted/30 border border-border space-y-3">
              <div className="flex items-center gap-2">
                {getTrendIcon(feedback.fvChange)}
                <span className="text-sm text-muted-foreground font-medium">Financial Value</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className={cn(
                  'font-mono text-3xl font-bold',
                  feedback.fvChange > 0 ? 'text-accent-green' : feedback.fvChange < 0 ? 'text-destructive' : 'text-foreground'
                )}>
                  {feedback.fvChange > 0 ? '+' : ''}{feedback.fvChange}%
                </span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <ArrowRight className="w-4 h-4" />
                <AnimatedCounter 
                  value={feedback.newFv} 
                  prefix="$"
                  formatValue={(v) => v.toLocaleString()}
                  className="text-lg font-semibold text-foreground"
                />
              </div>
            </div>
          </div>

          {/* Performance assessment */}
          <div className={cn(
            'p-4 rounded-lg border transition-all duration-500',
            animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
            feedback.isOptimal 
              ? 'bg-accent-green/10 border-accent-green/30' 
              : 'bg-accent-amber/10 border-accent-amber/30'
          )}>
            <div className="flex items-start gap-3">
              <div className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                feedback.isOptimal ? 'bg-accent-green/20' : 'bg-accent-amber/20'
              )}>
                {feedback.isOptimal 
                  ? <Award className="w-5 h-5 text-accent-green" />
                  : <AlertTriangle className="w-5 h-5 text-accent-amber" />
                }
              </div>
              <div>
                <p className={cn(
                  'font-semibold mb-1',
                  feedback.isOptimal ? 'text-accent-green' : 'text-accent-amber'
                )}>
                  {feedback.isOptimal ? 'Strategic Excellence' : 'Room for Improvement'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {feedback.isOptimal 
                    ? 'Your decision demonstrates superior business acumen. This choice maximized potential value and positioned the organization for continued success.'
                    : 'While your approach showed initiative, alternative strategies may have yielded better outcomes. Consider gathering more intelligence before similar future decisions.'}
                </p>
              </div>
            </div>
          </div>

          {/* Narrative analysis */}
          <div className={cn(
            'transition-all duration-500',
            animationPhase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Situation Analysis
              </span>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-border">
              <p className="text-sm text-foreground leading-relaxed">
                {feedback.narrative}
              </p>
            </div>
          </div>

          {/* Continue button */}
          <Button
            variant="hero"
            size="lg"
            onClick={onClose}
            className="w-full"
          >
            Proceed to Next Challenge
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
