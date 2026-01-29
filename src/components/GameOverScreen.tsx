import { useState, useEffect } from 'react';
import { Trophy, TrendingDown, Calendar, Target, BarChart3, RefreshCw, Home, Star, Award, Skull } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import GlowingOrb from './GlowingOrb';
import FeedbackSurvey from './FeedbackSurvey';

interface GameOverScreenProps {
  finalStats: {
    daysPlayed: number;
    finalFV: number;
    peakFV: number;
    totalDecisions: number;
    optimalDecisions: number;
    streak: number;
  };
  sessionData: {
    country: string;
    mainSector: string;
    subBranch: string;
    difficultyLevel: string;
  };
  userId?: string;
  sessionId?: string;
  onRestart: () => void;
  onExit: () => void;
}

const GameOverScreen = ({ finalStats, sessionData, userId, sessionId, onRestart, onExit }: GameOverScreenProps) => {
  const [showContent, setShowContent] = useState(false);
  const [showSurvey, setShowSurvey] = useState(true);
  const [surveyCompleted, setSurveyCompleted] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({
    days: 0,
    fv: 0,
    accuracy: 0,
  });

  const accuracyRate = finalStats.totalDecisions > 0
    ? Math.round((finalStats.optimalDecisions / finalStats.totalDecisions) * 100)
    : 0;

  const performanceGrade = getPerformanceGrade(finalStats.daysPlayed, accuracyRate);
  const performanceTitle = getPerformanceTitle(performanceGrade);

  useEffect(() => {
    // Trigger entrance animation
    setTimeout(() => setShowContent(true), 300);

    // Animate counter values
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        days: Math.floor(easeOut * finalStats.daysPlayed),
        fv: Math.floor(easeOut * finalStats.finalFV),
        accuracy: Math.floor(easeOut * accuracyRate),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [finalStats, accuracyRate]);

  // Show survey first if not completed
  if (showSurvey && !surveyCompleted) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
        <GlowingOrb size="xl" color="primary" className="-top-96 -right-96 opacity-40" pulse />
        <GlowingOrb size="lg" color="magenta" className="-bottom-64 -left-64 opacity-30" pulse />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
        
        <FeedbackSurvey
          userId={userId}
          sessionId={sessionId}
          onComplete={() => {
            setSurveyCompleted(true);
            setShowSurvey(false);
          }}
          onSkip={() => {
            setShowSurvey(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
      {/* Background effects */}
      <GlowingOrb 
        size="xl" 
        color={performanceGrade === 'S' || performanceGrade === 'A' ? 'primary' : 'magenta'} 
        className="-top-96 -right-96 opacity-40" 
        pulse 
      />
      <GlowingOrb 
        size="lg" 
        color={performanceGrade === 'F' ? 'magenta' : 'primary'} 
        className="-bottom-64 -left-64 opacity-30" 
        pulse 
      />

      {/* Scanlines overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />

      <div className={cn(
        "max-w-4xl w-full transition-all duration-1000 transform",
        showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}>
        {/* Main Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-card border-2 border-primary/50 mb-6 animate-pulse">
            {performanceGrade === 'F' ? (
              <Skull className="w-12 h-12 text-destructive" />
            ) : (
              <Trophy className="w-12 h-12 text-primary" />
            )}
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-3">
            <span className={cn(
              "text-glow",
              performanceGrade === 'F' && "text-destructive"
            )}>
              {performanceGrade === 'F' ? 'GAME OVER' : 'SIMULATION COMPLETE'}
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground font-mono">
            {sessionData.mainSector} • {sessionData.country}
          </p>
        </div>

        {/* Performance Grade */}
        <Card className="mb-8 border-primary/30 bg-card/80 backdrop-blur-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          <CardContent className="relative p-8 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="relative">
                <div className={cn(
                  "w-32 h-32 rounded-full flex items-center justify-center text-6xl font-display font-black border-4",
                  performanceGrade === 'S' && "border-yellow-400 text-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.5)]",
                  performanceGrade === 'A' && "border-primary text-primary shadow-[0_0_30px_rgba(var(--primary),0.5)]",
                  performanceGrade === 'B' && "border-green-400 text-green-400 shadow-[0_0_30px_rgba(74,222,128,0.3)]",
                  performanceGrade === 'C' && "border-amber-400 text-amber-400",
                  performanceGrade === 'D' && "border-orange-400 text-orange-400",
                  performanceGrade === 'F' && "border-destructive text-destructive shadow-[0_0_30px_rgba(239,68,68,0.3)]",
                )}>
                  {performanceGrade}
                </div>
                {performanceGrade === 'S' && (
                  <Star className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 fill-yellow-400 animate-pulse" />
                )}
              </div>
              
              <div className="text-left">
                <h2 className="text-2xl font-display font-bold mb-2">{performanceTitle}</h2>
                <p className="text-muted-foreground max-w-md">
                  {getPerformanceDescription(performanceGrade, finalStats.daysPlayed)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={Calendar}
            label="Days Survived"
            value={animatedValues.days}
            suffix=" days"
            highlight={finalStats.daysPlayed >= 30}
          />
          <StatCard
            icon={TrendingDown}
            label="Final Value"
            value={formatCurrency(animatedValues.fv)}
            highlight={finalStats.finalFV >= finalStats.peakFV * 0.8}
          />
          <StatCard
            icon={Target}
            label="Decision Accuracy"
            value={animatedValues.accuracy}
            suffix="%"
            highlight={accuracyRate >= 70}
          />
          <StatCard
            icon={Award}
            label="Best Streak"
            value={finalStats.streak}
            suffix=" optimal"
            highlight={finalStats.streak >= 5}
          />
        </div>

        {/* Performance Breakdown */}
        <Card className="mb-8 border-border bg-card/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <BarChart3 className="w-5 h-5 text-primary" />
              Performance Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BreakdownRow
              label="Total Decisions Made"
              value={finalStats.totalDecisions}
            />
            <BreakdownRow
              label="Optimal Decisions"
              value={finalStats.optimalDecisions}
              highlight
            />
            <BreakdownRow
              label="Peak Financial Value"
              value={formatCurrency(finalStats.peakFV)}
            />
            <BreakdownRow
              label="Difficulty Level"
              value={sessionData.difficultyLevel.replace('_', ' ')}
            />
            <BreakdownRow
              label="Industry"
              value={`${sessionData.mainSector} - ${sessionData.subBranch}`}
            />
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={onRestart}
            className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-display px-8"
          >
            <RefreshCw className="w-5 h-5" />
            New Simulation
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onExit}
            className="gap-2 font-display px-8"
          >
            <Home className="w-5 h-5" />
            Return to Home
          </Button>
        </div>

        {/* Footer message */}
        <p className="text-center text-muted-foreground text-sm mt-8 font-mono">
          Your leadership journey data has been recorded for analysis.
        </p>
      </div>
    </div>
  );
};

// Helper Components
interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  suffix?: string;
  highlight?: boolean;
}

const StatCard = ({ icon: Icon, label, value, suffix = '', highlight }: StatCardProps) => (
  <Card className={cn(
    "border-border bg-card/80 backdrop-blur-xl transition-all",
    highlight && "border-primary/50 shadow-[0_0_20px_rgba(var(--primary),0.1)]"
  )}>
    <CardContent className="p-4 text-center">
      <Icon className={cn(
        "w-6 h-6 mx-auto mb-2",
        highlight ? "text-primary" : "text-muted-foreground"
      )} />
      <div className={cn(
        "text-2xl font-display font-bold",
        highlight && "text-glow"
      )}>
        {value}{suffix}
      </div>
      <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">
        {label}
      </div>
    </CardContent>
  </Card>
);

interface BreakdownRowProps {
  label: string;
  value: string | number;
  highlight?: boolean;
}

const BreakdownRow = ({ label, value, highlight }: BreakdownRowProps) => (
  <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
    <span className="text-muted-foreground text-sm">{label}</span>
    <span className={cn(
      "font-mono font-medium",
      highlight && "text-primary"
    )}>
      {value}
    </span>
  </div>
);

// Helper Functions
function getPerformanceGrade(days: number, accuracy: number): string {
  const score = (days * 2) + accuracy;
  if (score >= 150) return 'S';
  if (score >= 120) return 'A';
  if (score >= 90) return 'B';
  if (score >= 60) return 'C';
  if (score >= 30) return 'D';
  return 'F';
}

function getPerformanceTitle(grade: string): string {
  switch (grade) {
    case 'S': return 'Legendary Executive';
    case 'A': return 'Master Strategist';
    case 'B': return 'Skilled Leader';
    case 'C': return 'Competent Manager';
    case 'D': return 'Emerging Leader';
    case 'F': return 'Learning Experience';
    default: return 'Evaluated';
  }
}

function getPerformanceDescription(grade: string, days: number): string {
  switch (grade) {
    case 'S':
      return `Exceptional performance! You demonstrated world-class leadership over ${days} days, consistently making optimal decisions under pressure.`;
    case 'A':
      return `Outstanding leadership skills. Your strategic acumen and decision-making prowess kept your organization thriving for ${days} days.`;
    case 'B':
      return `Solid performance. You navigated complex challenges effectively and maintained stability throughout your ${days}-day tenure.`;
    case 'C':
      return `Respectable effort. You showed promise in handling business challenges over ${days} days. Room for growth in strategic decision-making.`;
    case 'D':
      return `A challenging run. Your ${days}-day journey revealed areas for leadership development. Every setback is a learning opportunity.`;
    case 'F':
      return `The market proved unforgiving. Your ${days}-day experience provides valuable lessons for future leadership challenges.`;
    default:
      return 'Your performance has been evaluated.';
  }
}

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value}`;
}

export default GameOverScreen;
