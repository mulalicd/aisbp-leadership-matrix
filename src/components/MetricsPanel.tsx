import { Card } from '@/components/ui/card';
import { Target, Calendar, Zap, Activity, AlertCircle } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { cn } from '@/lib/utils';

interface MetricsPanelProps {
  dailyPoints: number;
  financialValue: number;
  day: number;
  streak: number;
}

const MetricsPanel = ({ dailyPoints, financialValue, day, streak }: MetricsPanelProps) => {
  const dbStatus = dailyPoints >= 80 ? 'optimal' : dailyPoints >= 50 ? 'warning' : 'critical';
  const fvTrend = financialValue >= 1000000 ? 'up' : financialValue >= 500000 ? 'stable' : 'down';

  return (
    <Card variant="gradient" className="p-6 space-y-6 relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      
      {/* Header */}
      <div className="relative flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shadow-glow">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground">Performance Metrics</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Activity className="w-3 h-3" />
            Real-time simulation data
          </p>
        </div>
      </div>

      <div className="relative space-y-5">
        {/* Daily Points */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border hover-lift">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-primary" />
              Daily Points (DB)
            </span>
            <span className={cn(
              'text-xs font-mono px-2 py-0.5 rounded',
              dbStatus === 'optimal' && 'bg-accent-green/20 text-accent-green',
              dbStatus === 'warning' && 'bg-accent-amber/20 text-accent-amber',
              dbStatus === 'critical' && 'bg-destructive/20 text-destructive animate-urgency-pulse',
            )}>
              {dbStatus === 'optimal' && 'OPTIMAL'}
              {dbStatus === 'warning' && 'CAUTION'}
              {dbStatus === 'critical' && 'CRITICAL'}
            </span>
          </div>
          
          <div className="flex items-baseline gap-2 mb-3">
            <AnimatedCounter
              value={dailyPoints}
              className="text-4xl font-bold text-foreground"
              showChange
            />
            <span className="text-sm text-muted-foreground font-mono">/ 100 pts</span>
          </div>
          
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div 
              className={cn(
                'h-full rounded-full transition-all duration-1000 shadow-glow',
                dbStatus === 'optimal' && 'bg-gradient-to-r from-accent-green to-primary',
                dbStatus === 'warning' && 'bg-gradient-to-r from-accent-amber to-primary',
                dbStatus === 'critical' && 'bg-gradient-to-r from-destructive to-accent-amber',
              )}
              style={{ width: `${Math.min(dailyPoints, 100)}%` }}
            />
          </div>
          
          {dbStatus === 'critical' && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-destructive">
              <AlertCircle className="w-3 h-3" />
              <span>Performance below threshold</span>
            </div>
          )}
        </div>

        {/* Financial Value */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border hover-lift">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Financial Value (FV)
            </span>
            <span className={cn(
              'text-xs font-mono px-2 py-0.5 rounded flex items-center gap-1',
              fvTrend === 'up' && 'bg-accent-green/20 text-accent-green',
              fvTrend === 'stable' && 'bg-accent-amber/20 text-accent-amber',
              fvTrend === 'down' && 'bg-destructive/20 text-destructive',
            )}>
              {fvTrend === 'up' && '↑ GROWTH'}
              {fvTrend === 'stable' && '→ STABLE'}
              {fvTrend === 'down' && '↓ DECLINE'}
            </span>
          </div>
          
          <AnimatedCounter
            value={financialValue}
            prefix="$"
            formatValue={(v) => v.toLocaleString()}
            className={cn(
              'text-3xl font-bold text-glow',
              fvTrend === 'up' && 'text-accent-green',
              fvTrend === 'stable' && 'text-primary',
              fvTrend === 'down' && 'text-destructive',
            )}
            showChange
          />
          
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-1 rounded-full bg-muted">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan animate-shimmer"
                style={{ width: `${Math.min((financialValue / 2000000) * 100, 100)}%` }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {((financialValue / 2000000) * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Day and Streak */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-lg bg-muted/30 border border-border text-center hover-lift">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Day</span>
            </div>
            <AnimatedCounter
              value={day}
              className="text-3xl font-bold text-foreground"
            />
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              {day === 1 ? 'SIMULATION START' : day > 15 ? 'VETERAN STATUS' : 'IN PROGRESS'}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border text-center hover-lift">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-accent-amber" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Streak</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <AnimatedCounter
                value={streak}
                className="text-3xl font-bold text-accent-amber"
              />
              {streak > 0 && <span className="text-2xl">🔥</span>}
            </div>
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              {streak === 0 ? 'NO STREAK' : streak >= 5 ? 'ON FIRE!' : 'BUILDING...'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MetricsPanel;
