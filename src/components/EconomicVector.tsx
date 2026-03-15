import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus, Globe, Briefcase, Building2, DollarSign } from 'lucide-react';

interface EconomicVectorProps {
  country: string;
  sector: string;
  difficulty: string;
  taxRate?: number;
  currency?: string;
  marketVolatility?: 'low' | 'medium' | 'high';
  economicOutlook?: 'recession' | 'stable' | 'growth';
  className?: string;
}

const EconomicVector = forwardRef<HTMLDivElement, EconomicVectorProps>(({
  country,
  sector,
  difficulty,
  taxRate = 25,
  currency = 'USD',
  marketVolatility = 'medium',
  economicOutlook = 'stable',
  className = '',
}, ref) => {
  const volatilityConfig = {
    low: { color: 'text-accent-green', bg: 'bg-accent-green/10', label: 'Stable', width: '33%' },
    medium: { color: 'text-accent-amber', bg: 'bg-accent-amber/10', label: 'Moderate', width: '66%' },
    high: { color: 'text-destructive', bg: 'bg-destructive/10', label: 'Volatile', width: '100%' },
  };

  const outlookConfig = {
    recession: { icon: TrendingDown, color: 'text-destructive', label: 'Contraction' },
    stable: { icon: Minus, color: 'text-accent-amber', label: 'Stable' },
    growth: { icon: TrendingUp, color: 'text-accent-green', label: 'Expansion' },
  };

  const volatility = volatilityConfig[marketVolatility];
  const outlook = outlookConfig[economicOutlook];
  const OutlookIcon = outlook.icon;

  return (
    <div ref={ref} className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
          <Globe className="w-3 h-3 text-primary" />
        </div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          Economic Vector
        </span>
      </div>

      {/* Context Summary */}
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 p-2 rounded bg-muted/30 border border-border">
          <Globe className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-foreground truncate">{country}</span>
        </div>
        <div className="flex items-center gap-2 p-2 rounded bg-muted/30 border border-border">
          <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-foreground truncate">{sector}</span>
        </div>
      </div>

      {/* Economic Indicators */}
      <div className="space-y-3 p-3 rounded-lg bg-muted/20 border border-border">
        {/* Tax Rate */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Building2 className="w-3 h-3" />
              Corp. Tax Rate
            </span>
            <span className="font-mono text-xs text-foreground">{taxRate}%</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full animate-economic-indicator"
              style={{ width: `${taxRate}%` }}
            />
          </div>
        </div>

        {/* Market Volatility */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3" />
              Market Volatility
            </span>
            <span className={cn('font-mono text-xs', volatility.color)}>
              {volatility.label}
            </span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full animate-economic-indicator', volatility.bg)}
              style={{ 
                width: volatility.width,
                animationDelay: '0.2s'
              }}
            />
          </div>
        </div>

        {/* Economic Outlook */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <DollarSign className="w-3 h-3" />
            Economic Outlook
          </span>
          <div className={cn('flex items-center gap-1', outlook.color)}>
            <OutlookIcon className="w-3.5 h-3.5" />
            <span className="font-mono text-xs">{outlook.label}</span>
          </div>
        </div>

        {/* Currency */}
        <div className="flex items-center justify-between border-t border-border pt-2 mt-2">
          <span className="text-xs text-muted-foreground">Base Currency</span>
          <span className="font-mono text-xs text-primary font-semibold">{currency}</span>
        </div>
      </div>

      {/* Difficulty Badge */}
      <div className={cn(
        'flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-mono uppercase tracking-wider',
        difficulty === 'BEGINNER' && 'bg-accent-green/10 border-accent-green/30 text-accent-green',
        difficulty === 'MEDIUM' && 'bg-accent-amber/10 border-accent-amber/30 text-accent-amber',
        difficulty === 'LEADER_EXPERT' && 'bg-accent-magenta/10 border-accent-magenta/30 text-accent-magenta',
      )}>
        {difficulty === 'BEGINNER' && '● Foundation'}
        {difficulty === 'MEDIUM' && '●● Strategic'}
        {difficulty === 'LEADER_EXPERT' && '●●● Executive'}
      </div>
    </div>
  );
});

EconomicVector.displayName = 'EconomicVector';

export default EconomicVector;
