import { Card } from '@/components/ui/card';
import DataDisplay from './DataDisplay';
import { TrendingUp, Target, Zap, Calendar } from 'lucide-react';

interface MetricsPanelProps {
  dailyPoints: number;
  financialValue: number;
  day: number;
  streak: number;
}

const MetricsPanel = ({ dailyPoints, financialValue, day, streak }: MetricsPanelProps) => {
  return (
    <Card variant="gradient" className="p-6 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground">Performance Metrics</h3>
          <p className="text-xs text-muted-foreground">Real-time simulation data</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <DataDisplay
            label="Daily Points (DB)"
            value={dailyPoints}
            suffix="pts"
            trend={dailyPoints >= 80 ? 'up' : dailyPoints >= 50 ? 'neutral' : 'down'}
            size="lg"
          />
          <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full transition-all duration-1000 shadow-glow"
              style={{ width: `${Math.min(dailyPoints, 100)}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <DataDisplay
            label="Financial Value (FV)"
            value={financialValue}
            prefix="$"
            trend={financialValue >= 1000000 ? 'up' : financialValue >= 500000 ? 'neutral' : 'down'}
            size="lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Day</span>
            </div>
            <span className="font-mono text-2xl font-bold text-foreground">{day}</span>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-accent-amber" />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Streak</span>
            </div>
            <span className="font-mono text-2xl font-bold text-accent-amber">{streak}🔥</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MetricsPanel;
