import { forwardRef } from 'react';
import { Card } from '@/components/ui/card';
import { Target, Calendar, Zap, Activity, AlertCircle, Shield, TrendingDown, DollarSign, Users } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { cn } from '@/lib/utils';

interface MetricsPanelProps {
  cash: number;
  stabilityScore: number;
  reputationScore: number;
  riskLevel: number;
  day: number;
  correctStreak: number;
  wrongStreak: number;
  maxDays?: number;
}

const MetricsPanel = forwardRef<HTMLDivElement, MetricsPanelProps>(({ cash, stabilityScore, reputationScore, riskLevel, day, correctStreak, wrongStreak, maxDays = 30 }, ref) => {
  const cashStatus = cash >= 800000 ? 'optimal' : cash >= 400000 ? 'warning' : 'critical';
  const stabilityStatus = stabilityScore >= 70 ? 'optimal' : stabilityScore >= 40 ? 'warning' : 'critical';
  const riskStatus = riskLevel <= 30 ? 'optimal' : riskLevel <= 60 ? 'warning' : 'critical';

  return (
    <Card ref={ref} variant="gradient" className="p-4 sm:p-6 space-y-4 sm:space-y-5 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      
      {/* Header */}
      <div className="relative flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shadow-glow">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground">Company Status</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Activity className="w-3 h-3" />
            Day {day} of {maxDays}
          </p>
        </div>
      </div>

      <div className="relative space-y-4">
        {/* Cash (Liquidity) */}
        <MetricBlock
          icon={DollarSign}
          label="Cash (Liquidity)"
          status={cashStatus}
          statusLabels={{ optimal: 'HEALTHY', warning: 'CAUTION', critical: 'CRITICAL' }}
        >
          <AnimatedCounter
            value={cash}
            prefix="$"
            formatValue={(v) => v.toLocaleString()}
            className={cn(
              'text-3xl font-bold',
              cashStatus === 'optimal' && 'text-accent-green',
              cashStatus === 'warning' && 'text-accent-amber',
              cashStatus === 'critical' && 'text-destructive',
            )}
            showChange
          />
        </MetricBlock>

        {/* Stability Score */}
        <MetricBlock
          icon={Shield}
          label="Stability Score"
          status={stabilityStatus}
          statusLabels={{ optimal: 'STABLE', warning: 'UNSTABLE', critical: 'COLLAPSING' }}
        >
          <div className="flex items-baseline gap-2 mb-2">
            <AnimatedCounter
              value={stabilityScore}
              className="text-3xl font-bold text-foreground"
              showChange
            />
            <span className="text-sm text-muted-foreground font-mono">/ 100</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div 
              className={cn(
                'h-full rounded-full transition-all duration-1000',
                stabilityStatus === 'optimal' && 'bg-gradient-to-r from-accent-green to-primary',
                stabilityStatus === 'warning' && 'bg-gradient-to-r from-accent-amber to-primary',
                stabilityStatus === 'critical' && 'bg-gradient-to-r from-destructive to-accent-amber',
              )}
              style={{ width: `${Math.min(stabilityScore, 100)}%` }}
            />
          </div>
        </MetricBlock>

        {/* Reputation */}
        <MetricBlock
          icon={Users}
          label="Reputation"
          status={reputationScore >= 40 ? 'optimal' : reputationScore >= 20 ? 'warning' : 'critical'}
          statusLabels={{ optimal: 'TRUSTED', warning: 'SHAKY', critical: 'DAMAGED' }}
        >
          <div className="flex items-baseline gap-2 mb-2">
            <AnimatedCounter
              value={reputationScore}
              className="text-3xl font-bold text-foreground"
              showChange
            />
            <span className="text-sm text-muted-foreground font-mono">/ 100</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan transition-all duration-1000"
              style={{ width: `${Math.min(reputationScore, 100)}%` }}
            />
          </div>
        </MetricBlock>

        {/* Risk Level */}
        <MetricBlock
          icon={TrendingDown}
          label="Risk Exposure"
          status={riskStatus}
          statusLabels={{ optimal: 'LOW', warning: 'ELEVATED', critical: 'EXTREME' }}
        >
          <div className="flex items-baseline gap-2 mb-2">
            <AnimatedCounter
              value={riskLevel}
              className={cn(
                'text-3xl font-bold',
                riskStatus === 'optimal' && 'text-accent-green',
                riskStatus === 'warning' && 'text-accent-amber',
                riskStatus === 'critical' && 'text-destructive',
              )}
              showChange
            />
            <span className="text-sm text-muted-foreground font-mono">/ 100</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div 
              className={cn(
                'h-full rounded-full transition-all duration-1000',
                riskStatus === 'optimal' && 'bg-accent-green',
                riskStatus === 'warning' && 'bg-accent-amber',
                riskStatus === 'critical' && 'bg-destructive animate-urgency-pulse',
              )}
              style={{ width: `${Math.min(riskLevel, 100)}%` }}
            />
          </div>
          {riskLevel >= 80 && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-destructive">
              <AlertCircle className="w-3 h-3" />
              <span>Approaching systemic collapse</span>
            </div>
          )}
        </MetricBlock>

        {/* Day Progress & Streaks */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-muted/30 border border-border text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Day</span>
            </div>
            <AnimatedCounter value={day} className="text-2xl font-bold text-foreground" />
            <p className="text-xs text-muted-foreground mt-1 font-mono">{day}/{maxDays}</p>
          </div>

          <div className="p-3 rounded-lg bg-muted/30 border border-border text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Zap className="w-3.5 h-3.5 text-accent-amber" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Streak</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              {correctStreak > 0 ? (
                <>
                  <AnimatedCounter value={correctStreak} className="text-2xl font-bold text-accent-green" />
                  <span className="text-lg">🔥</span>
                </>
              ) : wrongStreak > 0 ? (
                <>
                  <AnimatedCounter value={wrongStreak} className="text-2xl font-bold text-destructive" />
                  <span className="text-lg">💀</span>
                </>
              ) : (
                <span className="text-2xl font-bold text-muted-foreground">0</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              {correctStreak >= 3 ? 'BONUS!' : wrongStreak >= 2 ? 'DANGER!' : correctStreak > 0 ? 'BUILDING' : 'NEUTRAL'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
});

MetricsPanel.displayName = 'MetricsPanel';
// Helper component
interface MetricBlockProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  status: 'optimal' | 'warning' | 'critical';
  statusLabels: Record<string, string>;
  children: React.ReactNode;
}

const MetricBlock = ({ icon: Icon, label, status, statusLabels, children }: MetricBlockProps) => (
  <div className="p-4 rounded-lg bg-muted/30 border border-border">
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-primary" />
        {label}
      </span>
      <span className={cn(
        'text-xs font-mono px-2 py-0.5 rounded',
        status === 'optimal' && 'bg-accent-green/20 text-accent-green',
        status === 'warning' && 'bg-accent-amber/20 text-accent-amber',
        status === 'critical' && 'bg-destructive/20 text-destructive animate-urgency-pulse',
      )}>
        {statusLabels[status]}
      </span>
    </div>
    {children}
  </div>
);

export default MetricsPanel;
