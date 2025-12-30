import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock, TrendingUp, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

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
}

const ChallengeCard = ({ challenge, onSubmit, isSubmitting }: ChallengeCardProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);

  const urgencyConfig = {
    LOW: { color: 'text-accent-green', bg: 'bg-accent-green/10', border: 'border-accent-green/30', label: 'ADVISORY' },
    MEDIUM: { color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30', label: 'ATTENTION' },
    HIGH: { color: 'text-accent-amber', bg: 'bg-accent-amber/10', border: 'border-accent-amber/30', label: 'URGENT' },
    CRITICAL: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/30', label: 'CRITICAL' },
  };

  const config = urgencyConfig[challenge.urgency];

  const handleSubmit = () => {
    if (selectedOption) {
      onSubmit(selectedOption);
    }
  };

  return (
    <Card variant="communique" className="animate-slide-in-right">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className={cn('flex items-center gap-2 px-3 py-1 rounded-full', config.bg, config.border, 'border')}>
            <AlertTriangle className={cn('w-4 h-4', config.color)} />
            <span className={cn('text-xs font-mono font-bold tracking-wider', config.color)}>
              {config.label}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-mono">DAY 1 • 09:00 HRS</span>
          </div>
        </div>

        <CardTitle className="text-xl font-display leading-tight text-foreground">
          COMMUNIQUÉ: {challenge.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="prose prose-invert max-w-none">
          <p className="text-muted-foreground leading-relaxed text-sm">
            {challenge.narrative}
          </p>
        </div>

        <div className="border-t border-border pt-6">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Strategic Response Options
          </p>

          <div className="space-y-3">
            {challenge.options.map((option, index) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                onMouseEnter={() => setHoveredOption(option.id)}
                onMouseLeave={() => setHoveredOption(null)}
                className={cn(
                  'w-full p-4 rounded-lg border text-left transition-all duration-300 group',
                  selectedOption === option.id
                    ? 'border-primary bg-primary/10 shadow-glow'
                    : hoveredOption === option.id
                    ? 'border-primary/50 bg-muted/50'
                    : 'border-border bg-muted/30 hover:border-primary/30'
                )}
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
                  <p className="text-foreground text-sm leading-relaxed pt-1">
                    {option.text}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            variant="urgent"
            size="lg"
            onClick={handleSubmit}
            disabled={!selectedOption || isSubmitting}
            className="min-w-[200px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing Decision...
              </>
            ) : (
              'SUBMIT DECISION'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChallengeCard;
