import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, User, Briefcase, MapPin, Loader2 } from 'lucide-react';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';
import MetricsPanel from './MetricsPanel';
import TrendChart from './TrendChart';
import ChallengeCard from './ChallengeCard';
import FeedbackModal from './FeedbackModal';
import GlowingOrb from './GlowingOrb';
import MrMorganEnhanced from './MrMorganEnhanced';
import EconomicVector from './EconomicVector';
import GameOverScreen from './GameOverScreen';
import { useGameSession } from '@/hooks/useGameSession';

interface GameDashboardProps {
  user: { id?: string; email: string; name?: string };
  sessionData: {
    country: string;
    countryCode?: string;
    currencySymbol?: string;
    mainSector: string;
    sectorCode?: string;
    subBranch: string;
    briefing?: string;
    difficultyLevel: string;
  };
  onLogout: () => void;
}

const GameDashboard = ({ user, sessionData, onLogout }: GameDashboardProps) => {
  const {
    gameState,
    currentChallenge,
    isLoading,
    isSubmitting,
    feedbackData,
    showFeedback,
    submitDecision,
    closeFeedback,
    restartGame,
  } = useGameSession(user.id, {
    country: sessionData.country,
    countryCode: sessionData.countryCode || 'US',
    currencySymbol: sessionData.currencySymbol || '$',
    mainSector: sessionData.mainSector,
    sectorCode: sessionData.sectorCode || 'GENERAL',
    subBranch: sessionData.subBranch,
    briefing: sessionData.briefing || '',
    difficultyLevel: sessionData.difficultyLevel,
  });

  // Show Game Over screen when game ends
  if (gameState.gameStatus === 'BANKRUPT' || gameState.gameStatus === 'COMPLETED') {
    return (
      <GameOverScreen
        finalStats={{
          daysPlayed: gameState.currentDay - 1,
          finalCash: gameState.cash,
          peakCash: gameState.peakCash,
          finalStability: gameState.stabilityScore,
          finalReputation: gameState.reputationScore,
          finalRisk: gameState.riskLevel,
          totalDecisions: gameState.totalDecisions,
          optimalDecisions: gameState.optimalDecisions,
          correctStreak: gameState.correctStreak,
        }}
        gameStatus={gameState.gameStatus}
        sessionData={{
          country: sessionData.country,
          mainSector: sessionData.mainSector,
          subBranch: sessionData.subBranch,
          difficultyLevel: sessionData.difficultyLevel,
        }}
        userId={user.id}
        sessionId={gameState.sessionId}
        onRestart={restartGame}
        onExit={onLogout}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden w-full">
      <GlowingOrb size="xl" color="primary" className="-top-96 -right-96 opacity-50" pulse={false} />
      <GlowingOrb size="lg" color="magenta" className="-bottom-64 -left-64 opacity-30" pulse={false} />

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="https://aisbp.ai-studio.wiki/" target="_blank" rel="noopener noreferrer">
              <img src={aisbpLogo} alt="AISBP Framework" className="h-8 w-auto hover:opacity-80 transition-opacity" />
            </a>
            <div className="w-px h-6 bg-border" />
            <h1 className="font-display text-xl font-bold text-glow tracking-tight">
              THE LEADERSHIP MATRIX
            </h1>
            <span className="hidden md:inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
              DAY {gameState.currentDay}/30 • {gameState.gameStatus}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{sessionData.country}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="w-4 h-4" />
                <span>{sessionData.mainSector}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <span className="hidden sm:inline text-sm text-foreground">
                  {user.name || user.email.split('@')[0]}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Left column - Metrics */}
          <aside className="lg:col-span-3">
            <MetricsPanel
              cash={gameState.cash}
              stabilityScore={gameState.stabilityScore}
              reputationScore={gameState.reputationScore}
              riskLevel={gameState.riskLevel}
              day={gameState.currentDay}
              correctStreak={gameState.correctStreak}
              wrongStreak={gameState.wrongStreak}
            />
          </aside>

          {/* Center column - Challenge */}
          <section className="lg:col-span-6">
            {isLoading ? (
              <div className="h-[500px] flex flex-col items-center justify-center bg-card rounded-xl border border-border">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="font-mono text-sm text-muted-foreground animate-pulse">
                  GENERATING AI CHALLENGE...
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Analyzing {sessionData.country} market conditions
                </p>
              </div>
            ) : currentChallenge ? (
              <ChallengeCard
                challenge={currentChallenge}
                onSubmit={submitDecision}
                isSubmitting={isSubmitting}
                currentDay={gameState.currentDay}
              />
            ) : (
              <div className="h-[500px] flex items-center justify-center bg-card rounded-xl border border-border">
                <p className="text-muted-foreground">No challenge available</p>
              </div>
            )}
          </section>

          {/* Right column - Trend & Economic Vector */}
          <aside className="lg:col-span-3 space-y-6">
            <TrendChart data={gameState.trendData} />
            <EconomicVector
              country={sessionData.country}
              sector={sessionData.mainSector}
              difficulty={sessionData.difficultyLevel}
              taxRate={22}
              currency={sessionData.currencySymbol || 'USD'}
              marketVolatility="medium"
              economicOutlook="stable"
            />
          </aside>
        </div>
      </main>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedback}
        onClose={closeFeedback}
        feedback={feedbackData}
      />

      {/* Mr. Morgan */}
      <MrMorganEnhanced
        context={{
          country: sessionData.country,
          countryCode: sessionData.countryCode || 'US',
          industry: sessionData.mainSector,
          specialization: sessionData.subBranch,
          briefing: sessionData.briefing,
          difficulty: sessionData.difficultyLevel,
          currentDay: gameState.currentDay,
          financialValue: gameState.cash,
          dailyPoints: gameState.stabilityScore,
        }}
        currentChallenge={currentChallenge || undefined}
      />
    </div>
  );
};

export default GameDashboard;
