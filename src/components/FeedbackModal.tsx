import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, ArrowRight, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import DataDisplay from './DataDisplay';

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
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowDetails(false);
      const timer = setTimeout(() => setShowDetails(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!feedback) return null;

  const getTrend = (change: number): 'up' | 'down' | 'neutral' => {
    if (change > 0) return 'up';
    if (change < 0) return 'down';
    return 'neutral';
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-5 h-5 text-accent-green" />;
    if (change < 0) return <TrendingDown className="w-5 h-5 text-destructive" />;
    return <Minus className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-primary/30 shadow-glow sm:max-w-lg">
        <div className="absolute inset-0 bg-gradient-glow opacity-30 pointer-events-none" />
        
        <DialogHeader className="relative">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              After Action Report
            </span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-foreground">
            {feedback.title}
          </DialogTitle>
        </DialogHeader>

        <div className="relative space-y-6 mt-4">
          {/* Score changes */}
          <div className={cn(
            'grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/30 border border-border',
            'transition-all duration-500',
            showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {getTrendIcon(feedback.dbChange)}
                <span className="text-sm text-muted-foreground">Daily Points</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className={cn(
                  'font-mono text-2xl font-bold',
                  feedback.dbChange > 0 ? 'text-accent-green' : feedback.dbChange < 0 ? 'text-destructive' : 'text-foreground'
                )}>
                  {feedback.dbChange > 0 ? '+' : ''}{feedback.dbChange}
                </span>
                <span className="text-sm text-muted-foreground">→ {feedback.newDb}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {getTrendIcon(feedback.fvChange)}
                <span className="text-sm text-muted-foreground">Financial Value</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className={cn(
                  'font-mono text-2xl font-bold',
                  feedback.fvChange > 0 ? 'text-accent-green' : feedback.fvChange < 0 ? 'text-destructive' : 'text-foreground'
                )}>
                  {feedback.fvChange > 0 ? '+' : ''}{feedback.fvChange}%
                </span>
                <span className="text-sm text-muted-foreground">→ ${feedback.newFv.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Performance indicator */}
          <div className={cn(
            'p-4 rounded-lg border transition-all duration-500 delay-200',
            showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
            feedback.isOptimal 
              ? 'bg-accent-green/10 border-accent-green/30' 
              : 'bg-accent-amber/10 border-accent-amber/30'
          )}>
            <p className={cn(
              'text-sm font-semibold mb-1',
              feedback.isOptimal ? 'text-accent-green' : 'text-accent-amber'
            )}>
              {feedback.isOptimal ? '✓ OPTIMAL DECISION' : '⚠ SUBOPTIMAL OUTCOME'}
            </p>
            <p className="text-sm text-muted-foreground">
              {feedback.isOptimal 
                ? 'Excellent strategic judgment. This decision maximized potential value.'
                : 'Consider alternative approaches in similar future scenarios.'}
            </p>
          </div>

          {/* Narrative */}
          <div className={cn(
            'transition-all duration-500 delay-300',
            showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
              Situation Analysis
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              {feedback.narrative}
            </p>
          </div>

          {/* Continue button */}
          <Button
            variant="hero"
            size="lg"
            onClick={onClose}
            className="w-full"
          >
            Continue to Next Challenge
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
