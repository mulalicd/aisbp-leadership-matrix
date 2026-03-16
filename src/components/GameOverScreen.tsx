import { useState, useEffect } from 'react';
import { Trophy, TrendingDown, Calendar, Target, BarChart3, RefreshCw, Home, Star, Award, Skull, DollarSign, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import GlowingOrb from './GlowingOrb';
import FeedbackSurvey from './FeedbackSurvey';

interface GameOverScreenProps {
  finalStats: {
    daysPlayed: number;
    finalCash: number;
    peakCash: number;
    finalStability: number;
    finalReputation: number;
    finalRisk: number;
    totalDecisions: number;
    optimalDecisions: number;
    correctStreak: number;
  };
  gameStatus: 'BANKRUPT' | 'COMPLETED';
  sessionData: {
    country: string;
    mainSector: string;
    subBranch: string;
    difficultyLevel: string;
  };
  userId?: string;
  sessionId?: string | null;
  onRestart: () => void;
  onExit: () => void;
}

const GameOverScreen = ({ finalStats, gameStatus, sessionData, userId, sessionId, onRestart, onExit }: GameOverScreenProps) => {
  const [showContent, setShowContent] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);
  const [surveyCompleted, setSurveyCompleted] = useState(false);

  const isVictory = gameStatus === 'COMPLETED';
  const accuracyRate = finalStats.totalDecisions > 0
    ? Math.round((finalStats.optimalDecisions / finalStats.totalDecisions) * 100) : 0;

  const performanceTier = getPerformanceTier(finalStats, isVictory);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300);
  }, []);

  if (showSurvey && !surveyCompleted) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
        <GlowingOrb size="xl" color="primary" className="-top-96 -right-96 opacity-40" pulse />
        <GlowingOrb size="lg" color="magenta" className="-bottom-64 -left-64 opacity-30" pulse />
        <FeedbackSurvey
          userId={userId}
          sessionId={sessionId || undefined}
          onComplete={() => { setSurveyCompleted(true); setShowSurvey(false); }}
          onSkip={() => setShowSurvey(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
      <GlowingOrb size="xl" color={isVictory ? 'primary' : 'magenta'} className="-top-96 -right-96 opacity-40" pulse />
      <GlowingOrb size="lg" color={isVictory ? 'primary' : 'magenta'} className="-bottom-64 -left-64 opacity-30" pulse />
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />

      <div className={cn(
        "max-w-4xl xl:max-w-5xl 2xl:max-w-6xl w-full transition-all duration-1000 transform",
        showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}>
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-card border-2 border-primary/50 mb-6 animate-pulse">
            {isVictory ? <Trophy className="w-12 h-12 text-primary" /> : <Skull className="w-12 h-12 text-destructive" />}
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-3">
            <span className={cn("text-glow", !isVictory && "text-destructive")}>
              {isVictory ? 'SIMULATION COMPLETE' : 'COMPANY BANKRUPT'}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground font-mono">
            {sessionData.mainSector} • {sessionData.country} • {finalStats.daysPlayed} Days
          </p>
        </div>

        {/* Performance Tier */}
        <Card className="mb-8 border-primary/30 bg-card/80 backdrop-blur-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          <CardContent className="relative p-8 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className={cn(
                "w-32 h-32 rounded-full flex items-center justify-center text-lg font-display font-black border-4",
                performanceTier.borderColor
              )}>
                <div className="text-center">
                  <div className={cn("text-4xl", performanceTier.textColor)}>{performanceTier.icon}</div>
                </div>
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-display font-bold mb-2">{performanceTier.title}</h2>
                <p className="text-muted-foreground max-w-md">{performanceTier.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={DollarSign} label="Final Cash" value={formatCurrency(finalStats.finalCash)} highlight={isVictory} />
          <StatCard icon={Shield} label="Stability" value={`${finalStats.finalStability}`} suffix="/100" highlight={finalStats.finalStability >= 50} />
          <StatCard icon={Users} label="Reputation" value={`${finalStats.finalReputation}`} suffix="/100" highlight={finalStats.finalReputation >= 40} />
          <StatCard icon={Target} label="Accuracy" value={`${accuracyRate}`} suffix="%" highlight={accuracyRate >= 50} />
        </div>

        {/* Breakdown */}
        <Card className="mb-8 border-border bg-card/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <BarChart3 className="w-5 h-5 text-primary" />
              Performance Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BreakdownRow label="Days Survived" value={`${finalStats.daysPlayed} / 30`} />
            <BreakdownRow label="Total Decisions" value={finalStats.totalDecisions} />
            <BreakdownRow label="Optimal Decisions" value={finalStats.optimalDecisions} highlight />
            <BreakdownRow label="Peak Cash" value={formatCurrency(finalStats.peakCash)} />
            <BreakdownRow label="Final Risk Level" value={`${finalStats.finalRisk}/100`} />
            <BreakdownRow label="Difficulty" value={sessionData.difficultyLevel.replace('_', ' ')} />
            <BreakdownRow label="Industry" value={`${sessionData.mainSector} - ${sessionData.subBranch}`} />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={onRestart} className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-display px-8">
            <RefreshCw className="w-5 h-5" />
            New Simulation
          </Button>
          {!surveyCompleted && (
            <Button size="lg" variant="outline" onClick={() => setShowSurvey(true)} className="gap-2 font-display px-8">
              <Star className="w-5 h-5" />
              Leave Feedback
            </Button>
          )}
          <Button size="lg" variant="outline" onClick={onExit} className="gap-2 font-display px-8">
            <Home className="w-5 h-5" />
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

// Helpers
interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  suffix?: string;
  highlight?: boolean;
}

const StatCard = ({ icon: Icon, label, value, suffix = '', highlight }: StatCardProps) => (
  <Card className={cn(
    "border-border bg-card/80 backdrop-blur-xl",
    highlight && "border-primary/50 shadow-[0_0_20px_rgba(var(--primary),0.1)]"
  )}>
    <CardContent className="p-4 text-center">
      <Icon className={cn("w-6 h-6 mx-auto mb-2", highlight ? "text-primary" : "text-muted-foreground")} />
      <div className={cn("text-2xl font-display font-bold", highlight && "text-glow")}>{value}{suffix}</div>
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">{label}</div>
    </CardContent>
  </Card>
);

const BreakdownRow = ({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) => (
  <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
    <span className="text-muted-foreground text-sm">{label}</span>
    <span className={cn("font-mono font-medium", highlight && "text-primary")}>{value}</span>
  </div>
);

function getPerformanceTier(stats: GameOverScreenProps['finalStats'], isVictory: boolean) {
  if (!isVictory) {
    return {
      title: 'Company Collapsed',
      icon: '💀',
      description: `Your ${stats.daysPlayed}-day tenure ended in bankruptcy. The market proved unforgiving, but every failure is a strategic lesson.`,
      borderColor: 'border-destructive',
      textColor: 'text-destructive',
    };
  }

  const finalScore = stats.finalCash / 100 + stats.finalStability * 10 + stats.finalReputation * 5 - stats.finalRisk * 5;

  if (finalScore >= 20000) return {
    title: 'Elite Strategist',
    icon: '👑',
    description: 'Exceptional performance. You demonstrated world-class executive leadership, consistently making optimal decisions under extreme pressure.',
    borderColor: 'border-yellow-400',
    textColor: 'text-yellow-400',
  };
  if (finalScore >= 12000) return {
    title: 'Resilient Operator',
    icon: '⭐',
    description: 'Outstanding leadership. Your strategic acumen kept the organization thriving through 30 days of intense challenges.',
    borderColor: 'border-primary',
    textColor: 'text-primary',
  };
  if (finalScore >= 6000) return {
    title: 'Tactical Survivor',
    icon: '🛡️',
    description: 'Solid performance. You navigated complex challenges and kept the company alive. Room for improvement in strategic depth.',
    borderColor: 'border-accent-green',
    textColor: 'text-accent-green',
  };
  return {
    title: 'Barely Survived',
    icon: '😰',
    description: 'You made it through 30 days, but just barely. The company survived more by luck than strategy. Study your decisions carefully.',
    borderColor: 'border-accent-amber',
    textColor: 'text-accent-amber',
  };
}

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  if (value <= 0) return '$0';
  return `$${value}`;
}

export default GameOverScreen;
