import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, User, Briefcase, MapPin, Loader2 } from 'lucide-react';
import MetricsPanel from './MetricsPanel';
import TrendChart from './TrendChart';
import ChallengeCard from './ChallengeCard';
import FeedbackModal from './FeedbackModal';
import GlowingOrb from './GlowingOrb';
import MrMorgan from './MrMorgan';
import EconomicVector from './EconomicVector';
import { toast } from 'sonner';

interface GameDashboardProps {
  user: { email: string; name?: string };
  sessionData: {
    country: string;
    mainSector: string;
    subBranch: string;
    difficultyLevel: string;
  };
  onLogout: () => void;
}

const SAMPLE_CHALLENGES = [
  {
    id: '1',
    title: 'MARKET DISRUPTION ALERT',
    narrative: 'A major competitor has announced a breakthrough product that threatens to capture 30% of your market share within the next quarter. Your board is demanding an immediate response. Intelligence suggests their technology may have regulatory vulnerabilities, but pursuing this angle carries reputational risks.',
    urgency: 'HIGH' as const,
    options: [
      { id: 'A', text: 'Accelerate your own R&D timeline by reallocating 40% of marketing budget to product development.' },
      { id: 'B', text: 'Launch an aggressive pricing strategy to lock in existing customers with long-term contracts.' },
      { id: 'C', text: 'Pursue strategic acquisition of a smaller competitor to consolidate market position.' },
      { id: 'D', text: 'Commission a discrete investigation into the competitor\'s regulatory compliance.' },
    ],
  },
  {
    id: '2',
    title: 'TALENT EXODUS CRISIS',
    narrative: 'Your top engineering team lead has received a competing offer from a FAANG company at 2x salary. Three other senior engineers have expressed similar intentions. This team is responsible for 60% of your core product development.',
    urgency: 'CRITICAL' as const,
    options: [
      { id: 'A', text: 'Match the salary offers and implement immediate retention bonuses across the team.' },
      { id: 'B', text: 'Counter with equity packages that vest over 4 years, betting on company growth.' },
      { id: 'C', text: 'Accept departures as inevitable and begin aggressive external recruitment campaign.' },
      { id: 'D', text: 'Restructure the team to reduce key-person dependency and promote from within.' },
    ],
  },
];

const GameDashboard = ({ user, sessionData, onLogout }: GameDashboardProps) => {
  const [dailyPoints, setDailyPoints] = useState(100);
  const [financialValue, setFinancialValue] = useState(1000000);
  const [day, setDay] = useState(1);
  const [streak, setStreak] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState<any>(null);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [trendData, setTrendData] = useState([
    { day: 1, fv: 1000000, db: 100 },
  ]);

  useEffect(() => {
    // Simulate loading challenge
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmitDecision = async (optionId: string) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Calculate random outcome (in real app, this comes from backend)
    const isOptimal = optionId === 'A' || optionId === 'C';
    const dbChange = isOptimal ? Math.floor(Math.random() * 20) + 10 : Math.floor(Math.random() * 10) - 15;
    const fvChange = isOptimal ? Math.floor(Math.random() * 10) + 5 : Math.floor(Math.random() * 5) - 10;
    
    const newDb = Math.max(0, Math.min(100, dailyPoints + dbChange));
    const newFv = Math.max(0, financialValue + (financialValue * fvChange / 100));

    setDailyPoints(newDb);
    setFinancialValue(Math.floor(newFv));
    setDay(day + 1);
    if (isOptimal) setStreak(streak + 1);
    else setStreak(0);

    setTrendData([...trendData, { day: day + 1, fv: Math.floor(newFv), db: newDb }]);

    setFeedbackData({
      title: 'Decision Evaluated',
      narrative: isOptimal 
        ? 'Your strategic choice demonstrated strong business acumen. The market has responded favorably to your decisive action, and stakeholder confidence has increased.'
        : 'While your decision showed initiative, market analysis suggests alternative approaches may have yielded better outcomes. Consider gathering more intelligence before similar future decisions.',
      dbChange,
      fvChange,
      newDb,
      newFv: Math.floor(newFv),
      isOptimal,
    });

    setIsSubmitting(false);
    setShowFeedback(true);
  };

  const handleCloseFeedback = () => {
    setShowFeedback(false);
    setCurrentChallengeIndex((prev) => (prev + 1) % SAMPLE_CHALLENGES.length);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const currentChallenge = SAMPLE_CHALLENGES[currentChallengeIndex];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <GlowingOrb size="xl" color="primary" className="-top-96 -right-96 opacity-50" pulse={false} />
      <GlowingOrb size="lg" color="magenta" className="-bottom-64 -left-64 opacity-30" pulse={false} />

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="font-display text-xl font-bold text-glow tracking-tight">
              THE LEADERSHIP MATRIX
            </h1>
            <span className="hidden md:inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
              SIMULATION ACTIVE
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
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column - Metrics */}
          <aside className="lg:col-span-3">
            <MetricsPanel
              dailyPoints={dailyPoints}
              financialValue={financialValue}
              day={day}
              streak={streak}
            />
          </aside>

          {/* Center column - Challenge */}
          <section className="lg:col-span-6">
            {isLoading ? (
              <div className="h-[500px] flex flex-col items-center justify-center bg-card rounded-xl border border-border">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="font-mono text-sm text-muted-foreground animate-pulse">
                  GENERATING CHALLENGE...
                </p>
              </div>
            ) : (
              <ChallengeCard
                challenge={currentChallenge}
                onSubmit={handleSubmitDecision}
                isSubmitting={isSubmitting}
                currentDay={day}
              />
            )}
          </section>

          {/* Right column - Trend & Economic Vector */}
          <aside className="lg:col-span-3 space-y-6">
            <TrendChart data={trendData} />
            <EconomicVector
              country={sessionData.country}
              sector={sessionData.mainSector}
              difficulty={sessionData.difficultyLevel}
              taxRate={22}
              currency="USD"
              marketVolatility="medium"
              economicOutlook="stable"
            />
          </aside>
        </div>
      </main>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedback}
        onClose={handleCloseFeedback}
        feedback={feedbackData}
      />

      {/* Mr. Morgan - AI Strategic Coach */}
      <MrMorgan 
        variant="dashboard"
        message="Welcome, Leader! I'm Mr. Morgan, your strategic advisor. I've analyzed your context and I'm ready to provide CEO-level guidance. Click on me to discuss your current challenge or ask about optimal strategies."
        onAskHelp={() => toast.info("Mr. Morgan's AI chat will be available once Cloud is enabled!")}
        onSendMessage={(msg) => {
          toast.info(`Mr. Morgan is analyzing: "${msg.substring(0, 50)}..."`);
          // AI chat will be connected once Cloud is enabled
        }}
      />
    </div>
  );
};

export default GameDashboard;
