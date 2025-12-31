import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, TrendingUp, Users } from 'lucide-react';
import MatrixBackground from '@/components/MatrixBackground';
import GlowingOrb from '@/components/GlowingOrb';
import AuthModal from '@/components/AuthModal';
import InitializationWizard from '@/components/InitializationWizard';
import GameDashboard from '@/components/GameDashboard';
import MrMorgan from '@/components/MrMorgan';

type AppState = 'landing' | 'initializing' | 'playing';

interface User {
  email: string;
  name?: string;
}

interface SessionData {
  country: string;
  mainSector: string;
  subBranch: string;
  specificContext: string;
  difficultyLevel: string;
}

const Index = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setShowAuth(false);
    setAppState('initializing');
  };

  const handleInitComplete = (data: SessionData) => {
    setSessionData(data);
    setAppState('playing');
  };

  const handleLogout = () => {
    setUser(null);
    setSessionData(null);
    setAppState('landing');
  };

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
      
      {/* Glowing orbs for ambient lighting */}
      <GlowingOrb size="xl" color="primary" className="-top-64 -left-64" />
      <GlowingOrb size="lg" color="magenta" className="top-1/2 -right-48" />
      <GlowingOrb size="md" color="green" className="-bottom-32 left-1/4" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-20 container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center shadow-glow">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            TLM
          </span>
        </div>
        
        <Button
          variant="outline"
          onClick={() => setShowAuth(true)}
          className="hidden sm:flex"
        >
          Operator Access
        </Button>
      </nav>

      {/* Hero section */}
      <main className="relative z-10 container mx-auto px-4 pt-12 md:pt-24 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-mono text-primary">SYSTEM ONLINE • v2.0 MAP</span>
          </div>

          {/* Title */}
          <h1 
            className={`font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-foreground">THE</span>
            <br />
            <span className="text-glow-intense bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent-cyan to-accent-magenta">
              LEADERSHIP
            </span>
            <br />
            <span className="text-foreground">MATRIX</span>
          </h1>

          {/* Subtitle */}
          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            A hyper-realistic business simulation where every decision shapes your corporate destiny. 
            Face AI-generated challenges calibrated to your industry. Lead. Adapt. Survive.
          </p>

          {/* CTA buttons */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              variant="hero"
              size="xl"
              onClick={() => setShowAuth(true)}
              className="w-full sm:w-auto"
            >
              ENTER THE MATRIX
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="w-full sm:w-auto"
            >
              View Demo
            </Button>
          </div>

          {/* Feature cards */}
          <div 
            className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="group p-6 rounded-xl bg-card/60 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Dynamic Challenges</h3>
              <p className="text-sm text-muted-foreground">
                AI-generated scenarios tailored to your industry, geography, and experience level.
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-card/60 backdrop-blur-sm border border-border hover:border-accent-magenta/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(320_100%_60%/0.3)]">
              <div className="w-12 h-12 rounded-lg bg-accent-magenta/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-accent-magenta" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Real Consequences</h3>
              <p className="text-sm text-muted-foreground">
                Every decision impacts your Financial Value and Daily Points. One wrong move could end your run.
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-card/60 backdrop-blur-sm border border-border hover:border-accent-green/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(160_100%_45%/0.3)]">
              <div className="w-12 h-12 rounded-lg bg-accent-green/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Global Context</h3>
              <p className="text-sm text-muted-foreground">
                Economic vectors and regulations calibrated to your chosen market region.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-card/40 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 The Leadership Matrix. Simulation for training purposes only.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Mr. Morgan - Landing Page Coach */}
      <MrMorgan 
        variant="coach"
        message="Hello! I'm Mr. Morgan, your personal strategic advisor. I've coached thousands of business leaders through complex decisions. Ready to test your leadership skills? Enter the Matrix and let's begin your journey to excellence!"
        className="fixed left-6 bottom-6 z-50"
      />
    </div>
  );
};

export default Index;
