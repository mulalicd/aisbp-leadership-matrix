import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, TrendingUp, Users, Play, Plus, Calendar, DollarSign, Loader2, Trophy } from 'lucide-react';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';
import MatrixBackground from '@/components/MatrixBackground';
import GlowingOrb from '@/components/GlowingOrb';
import AuthModal from '@/components/AuthModal';
import InitializationWizard from '@/components/InitializationWizard';
import GameDashboard from '@/components/GameDashboard';
import MrMorgan from '@/components/MrMorgan';
import Leaderboard from '@/components/Leaderboard';
import DemoModal from '@/components/DemoModal';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useExistingSession } from '@/hooks/useExistingSession';

type AppState = 'landing' | 'session-choice' | 'initializing' | 'playing';

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value}`;
}

interface User {
  id?: string;
  email: string;
  name?: string;
}

interface SessionData {
  country: string;
  countryCode?: string;
  currencySymbol?: string;
  mainSector: string;
  sectorCode?: string;
  subBranch: string;
  briefing?: string;
  difficultyLevel: string;
}

interface WizardOutput {
  country: string;
  countryData?: { code: string; currencySymbol: string };
  mainSector: string;
  sectorData?: { code: string };
  subBranch: string;
  specificContext: string;
  difficultyLevel: string;
}

const Index = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const { user: authUser, loading: authLoading, signOut } = useAuth();
  const { existingSession, isChecking, clearExistingSession } = useExistingSession(user?.id);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    
    if (authUser) {
      const newUser = {
        id: authUser.id,
        email: authUser.email || '',
        name: authUser.user_metadata?.display_name || authUser.user_metadata?.full_name,
      };
      setUser(newUser);
      // Auto-transition to session-choice if user is authenticated but still on landing
      if (appState === 'landing') {
        setShowAuth(false);
        setAppState('session-choice');
      }
    } else {
      // User signed out — reset to landing
      setUser(null);
      setSessionData(null);
      setAppState('landing');
    }
  }, [authUser, authLoading]);

  const handleAuthSuccess = (userData: { email: string; name?: string; id?: string }) => {
    setUser({
      id: userData.id || authUser?.id,
      email: userData.email,
      name: userData.name,
    });
    setShowAuth(false);
    setAppState('session-choice');
  };

  const handleContinueSession = () => {
    if (existingSession) {
      setSessionData({
        country: existingSession.contextVector.country,
        countryCode: existingSession.contextVector.countryCode,
        currencySymbol: existingSession.contextVector.currencySymbol,
        mainSector: existingSession.contextVector.industry,
        sectorCode: existingSession.contextVector.sectorCode,
        subBranch: existingSession.contextVector.specialization,
        briefing: existingSession.contextVector.briefing,
        difficultyLevel: existingSession.contextVector.difficulty,
      });
      setAppState('playing');
    }
  };

  const handleNewSession = async () => {
    if (existingSession) {
      await clearExistingSession();
    }
    setAppState('initializing');
  };

  const handleInitComplete = (wizardData: WizardOutput) => {
    const sessionData: SessionData = {
      country: wizardData.country,
      countryCode: wizardData.countryData?.code,
      currencySymbol: wizardData.countryData?.currencySymbol,
      mainSector: wizardData.sectorData?.code || wizardData.mainSector,
      sectorCode: wizardData.sectorData?.code,
      subBranch: wizardData.subBranch,
      briefing: wizardData.specificContext,
      difficultyLevel: wizardData.difficultyLevel,
    };
    setSessionData(sessionData);
    setAppState('playing');
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.warn('Sign out fallback activated:', error);
    } finally {
      setUser(null);
      setSessionData(null);
      setShowAuth(false);
      setAppState('landing');
    }
  };

  // Session choice screen
  if (appState === 'session-choice' && user) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
        <MatrixBackground />

        <div className="relative z-10 max-w-2xl xl:max-w-3xl w-full space-y-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Welcome Back, {user.name || user.email.split('@')[0]}
            </h1>
            <p className="text-muted-foreground text-lg">
              Choose how you'd like to proceed
            </p>
          </div>

          {isChecking ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <span className="ml-3 text-muted-foreground">Checking for active sessions...</span>
            </div>
          ) : (
            <div className="grid gap-6">
              {existingSession && (
                <Card 
                  className="border-primary/30 bg-card cursor-pointer hover:border-primary hover:shadow-md transition-all group"
                  onClick={handleContinueSession}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <Play className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-display text-xl font-bold text-foreground">
                              Continue Simulation
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Resume your active session
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 p-4 rounded-sm bg-muted/50">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-primary mb-1">
                              <Calendar className="w-4 h-4" />
                              <span className="font-mono font-bold">{existingSession.currentDay}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">Day</span>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-accent-green mb-1">
                              <DollarSign className="w-4 h-4" />
                              <span className="font-mono font-bold">
                                {formatCurrency(existingSession.financialValue)}
                              </span>
                            </div>
                            <span className="text-xs text-muted-foreground">Value</span>
                          </div>
                          <div className="text-center">
                            <span className="font-mono font-bold text-accent-amber">{existingSession.dailyPoints}</span>
                            <span className="text-xs text-muted-foreground block">Points</span>
                          </div>
                          <div className="text-center">
                            <span className="font-mono font-bold text-primary capitalize">
                              {existingSession.contextVector.difficulty.toLowerCase().replace('_', ' ')}
                            </span>
                            <span className="text-xs text-muted-foreground block">Difficulty</span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-sm bg-primary/10 text-primary text-xs font-mono">
                            {existingSession.contextVector.country}
                          </span>
                          <span className="px-3 py-1 rounded-sm bg-accent-cyan/10 text-accent-cyan text-xs font-mono">
                            {existingSession.contextVector.industry}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card 
                className="border-border bg-card cursor-pointer hover:border-foreground/30 hover:shadow-md transition-all group"
                onClick={handleNewSession}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-sm bg-foreground/5 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Plus className="w-6 h-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          New Simulation
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {existingSession 
                            ? 'Start fresh (this will end your current session)' 
                            : 'Begin a new leadership challenge'}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLeaderboard(true)}
              className="gap-2"
            >
              <Trophy className="w-4 h-4" />
              Leaderboard
            </Button>
            <button
              onClick={handleLogout}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>

        {showLeaderboard && <Leaderboard onClose={() => setShowLeaderboard(false)} />}
      </div>
    );
  }

  if (appState === 'initializing' && user) {
    return <InitializationWizard onComplete={handleInitComplete} />;
  }

  if (appState === 'playing' && user && sessionData) {
    return (
      <GameDashboard
        user={user}
        sessionData={sessionData}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <MatrixBackground />

      {/* Navigation */}
      <nav className="relative z-20 container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="https://aisbp.ai-studio.wiki/" target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <motion.div
              className="px-6 py-3 rounded-lg font-display text-sm font-bold text-white tracking-wide cursor-pointer select-none"
              style={{
                background: "linear-gradient(180deg, hsl(0 72% 48%) 0%, hsl(0 72% 38%) 100%)",
                boxShadow: "0 2px 8px hsl(0 72% 41% / 0.4), inset 0 1px 0 hsl(0 72% 60% / 0.3)"
              }}
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 2px 8px hsl(0 72% 41% / 0.4), inset 0 1px 0 hsl(0 72% 60% / 0.3)",
                  "0 4px 20px hsl(0 72% 41% / 0.7), inset 0 1px 0 hsl(0 72% 60% / 0.3)",
                  "0 2px 8px hsl(0 72% 41% / 0.4), inset 0 1px 0 hsl(0 72% 60% / 0.3)"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.12 }}
            >
              AISBP Framework™
            </motion.div>
          </a>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowLeaderboard(true)}
            className="gap-2"
          >
            <Trophy className="w-4 h-4" />
            <span className="hidden sm:inline">Leaderboard</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowAuth(true)}
            className="hidden sm:flex"
          >
            Operator Access
          </Button>
        </div>
      </nav>

      {showLeaderboard && <Leaderboard onClose={() => setShowLeaderboard(false)} />}

      {/* Hero section */}
      <main className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-12 md:pt-24 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Status badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary/5 border border-primary/20 mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-mono text-primary">SYSTEM ONLINE • v2.0</span>
          </div>

          {/* Title - AISBP condensed bold style */}
          <h1 
            className={`font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tight leading-[0.85] mb-8 transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-foreground block" style={{ color: 'hsl(0 0% 7%)' }}>THE</span>
            <span className="block" style={{ color: 'hsl(0 84% 44%)' }}>LEADERSHIP</span>
            <span className="text-foreground block" style={{ color: 'hsl(0 0% 7%)' }}>MATRIX</span>
          </h1>

          {/* Subtitle */}
          <div className="border-t-2 border-primary w-20 mb-6" />
          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Real-World Challenges from many Industries.
            <br />
            AI SOLVED BUSINESS PROBLEMS A, Manager's Workbook — Inspired
          </p>

          {/* CTA buttons */}
          <div 
            className={`flex flex-col sm:flex-row items-start gap-4 mb-20 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              variant="hero"
              size="xl"
              onClick={() => setShowAuth(true)}
              className="w-full sm:w-auto"
            >
              BEGIN SIMULATION
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="w-full sm:w-auto"
              onClick={() => setShowDemo(true)}
            >
              View Demo
            </Button>
          </div>

          {/* Feature cards */}
          <div 
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="group p-6 rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-md">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Dynamic Challenges</h3>
              <p className="text-sm text-muted-foreground">
                AI-generated scenarios tailored to your industry, geography, and experience level.
              </p>
            </div>

            <div className="group p-6 rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-md">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Risk Management</h3>
              <p className="text-sm text-muted-foreground">
                Navigate complex trade-offs with real-time financial impact analysis and strategic feedback.
              </p>
            </div>

            <div className="group p-6 rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-md">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">AI Strategic Coach</h3>
              <p className="text-sm text-muted-foreground">
                Mr. Morgan — your personal AI advisor with deep AISBP strategic framework knowledge.
              </p>
            </div>
          </div>

          {/* Author credit & Footer */}
          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Based on the book <span className="font-semibold text-foreground">"AI Solved Business Problems"</span> by <span className="font-semibold text-foreground">Davor Mulalić</span>
            </p>
            <a 
              href="https://mulalic.ai-studio.wiki/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground/60 hover:text-primary transition-colors"
            >
              mulalic.ai-studio.wiki
            </a>
          </div>
        </div>
      </main>

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onSuccess={handleAuthSuccess}
      />

      <DemoModal
        isOpen={showDemo}
        onClose={() => setShowDemo(false)}
        onStartSimulation={() => setShowAuth(true)}
      />
    </div>
  );
};

export default Index;
