import * as React from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft, TrendingUp, Shield, Users, Zap, BarChart3, Brain } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSimulation: () => void;
}

const DEMO_SLIDES = [
  {
    title: 'Choose Your Battlefield',
    subtitle: 'Step 1 — Initialization',
    description:
      'Select your country, industry sector, and difficulty level. The AI engine builds a unique economic environment with real-world parameters — tax rates, regulatory frameworks, and market conditions.',
    icon: Zap,
    visual: (
      <div className="space-y-3">
        <div className="flex gap-2 flex-wrap">
          {['Japan', 'Germany', 'USA', 'Brazil', 'UAE'].map((c) => (
            <span key={c} className="px-3 py-1.5 rounded-sm bg-muted text-sm font-mono text-foreground border border-border">
              {c}
            </span>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {['Finance', 'Technology', 'Healthcare', 'Energy'].map((s) => (
            <span
              key={s}
              className="px-3 py-1.5 rounded-sm bg-primary/5 text-sm font-mono text-primary border border-primary/20"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          {['Beginner', 'Medium', 'Expert'].map((d) => (
            <span
              key={d}
              className="px-3 py-1.5 rounded-sm bg-muted text-xs font-mono text-muted-foreground border border-border"
            >
              {d}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Face Real Challenges',
    subtitle: 'Step 2 — Daily Decisions',
    description:
      'Each day brings an AI-generated business crisis inspired by real-world scenarios. Read the briefing carefully, analyze the situation, and choose from up to 5 strategic options — each with hidden financial consequences.',
    icon: Shield,
    visual: (
      <div className="space-y-3">
        <div className="p-3 rounded-sm bg-primary/5 border border-primary/20">
          <p className="text-xs font-mono text-primary mb-1">URGENT COMMUNIQUÉ • DAY 7</p>
          <p className="text-sm text-foreground font-medium">Regulatory Compliance Crisis</p>
          <p className="text-xs text-muted-foreground mt-1">New data privacy regulations threaten your core operations...</p>
        </div>
        <div className="space-y-2">
          {['A) Full compliance overhaul', 'B) Phased implementation', 'C) Lobby for extension'].map((opt, i) => (
            <div
              key={i}
              className={`p-2 rounded-sm border text-xs font-mono ${
                i === 1 ? 'border-primary/40 bg-primary/5 text-primary' : 'border-border text-muted-foreground'
              }`}
            >
              {opt}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Track Your Performance',
    subtitle: 'Step 3 — Metrics & Feedback',
    description:
      'Monitor Financial Value, Daily Points, Reputation, Risk, and Stability in real-time. After each decision, receive a detailed After Action Report with strategic analysis and impact assessment.',
    icon: BarChart3,
    visual: (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Financial Value', value: '$2.4M', color: 'text-accent-green' },
            { label: 'Daily Points', value: '87', color: 'text-accent-amber' },
            { label: 'Reputation', value: '72%', color: 'text-primary' },
            { label: 'Risk Level', value: '34%', color: 'text-accent-magenta' },
          ].map((m) => (
            <div key={m.label} className="p-2 rounded-sm bg-muted border border-border text-center">
              <span className={`font-mono font-bold text-sm ${m.color}`}>{m.value}</span>
              <span className="block text-[10px] text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="h-12 flex items-end gap-1">
          {[40, 55, 48, 62, 58, 71, 65, 78, 72, 85].map((h, i) => (
            <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }}>
              <div className="w-full bg-primary rounded-t-sm" style={{ height: '40%' }} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Meet Mr. Morgan',
    subtitle: 'Step 4 — AI Strategic Coach',
    description:
      'Your personal AI advisor uses the AISBP 8-section strategic framework. Get real-time guidance with references to actual regulatory bodies, CEO precedents, and industry best practices.',
    icon: Brain,
    visual: (
      <div className="space-y-2">
        <div className="flex gap-2 items-start">
          <div className="w-7 h-7 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-primary" />
          </div>
          <div className="p-2 rounded-sm bg-muted border border-border text-xs text-muted-foreground flex-1">
            "How should I handle the GDPR compliance deadline?"
          </div>
        </div>
        <div className="flex gap-2 items-start">
          <div className="w-7 h-7 rounded-sm bg-accent-green/10 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-accent-green">M</span>
          </div>
          <div className="p-2 rounded-sm bg-primary/5 border border-primary/20 text-xs text-foreground flex-1 space-y-1">
            <p className="font-semibold text-primary">Strategic Analysis:</p>
            <p>
              Reference: Satya Nadella's Microsoft GDPR approach (2018). Recommend phased compliance with DPA
              notification...
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Survive & Lead',
    subtitle: 'The Goal',
    description:
      "How many days can you survive as CEO? Every decision shapes your company's future. Compete on the global leaderboard, refine your strategic thinking, and master the art of executive decision-making.",
    icon: TrendingUp,
    visual: (
      <div className="space-y-3">
        <div className="p-3 rounded-sm bg-muted border border-border">
          <p className="text-xs font-mono text-muted-foreground mb-2">LEADERBOARD — TOP 3</p>
          {[
            { rank: 1, name: 'StrategyMaster', days: 47, fv: '$8.2M' },
            { rank: 2, name: 'ExecutiveAlpha', days: 38, fv: '$5.1M' },
            { rank: 3, name: 'GlobalLeader', days: 31, fv: '$3.7M' },
          ].map((e) => (
            <div key={e.rank} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono font-bold text-sm ${e.rank === 1 ? 'text-accent-amber' : 'text-muted-foreground'}`}
                >
                  #{e.rank}
                </span>
                <span className="text-sm text-foreground">{e.name}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-xs font-mono text-muted-foreground">{e.days}d</span>
                <span className="text-xs font-mono text-accent-green">{e.fv}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const DemoModal = React.forwardRef<HTMLDivElement, DemoModalProps>(
  ({ isOpen, onClose, onStartSimulation }, ref) => {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const slide = DEMO_SLIDES[currentSlide];
    const Icon = slide.icon;

    const handleClose = () => {
      setCurrentSlide(0);
      onClose();
    };

    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent
          ref={ref}
          className="sm:max-w-lg p-0 gap-0 bg-card border-border overflow-hidden"
          aria-describedby="demo-description"
        >
          <DialogTitle className="sr-only">Simulation Demo Walkthrough</DialogTitle>
          <DialogDescription id="demo-description" className="sr-only">
            A step-by-step walkthrough of the Executive Forge leadership simulation
          </DialogDescription>
          {/* Header */}
          <div className="p-6 pb-4">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-mono text-primary">{slide.subtitle}</p>
                <h2 className="font-display text-xl font-bold text-foreground">{slide.title}</h2>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="px-6 pb-4">
            <div className="p-4 rounded-sm bg-background border border-border">{slide.visual}</div>
          </div>

          {/* Description */}
          <div className="px-6 pb-4">
            <p className="text-sm text-muted-foreground leading-relaxed">{slide.description}</p>
          </div>

          {/* Navigation */}
          <div className="px-6 pb-6 flex items-center justify-between">
            <div className="flex gap-1.5">
              {DEMO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide ? 'w-6 bg-primary' : 'w-1.5 bg-border hover:bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              {currentSlide > 0 && (
                <Button variant="outline" size="sm" onClick={() => setCurrentSlide((c) => c - 1)}>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              )}
              {currentSlide < DEMO_SLIDES.length - 1 ? (
                <Button size="sm" onClick={() => setCurrentSlide((c) => c + 1)} className="gap-1">
                  Next <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  variant="hero"
                  size="sm"
                  onClick={() => {
                    handleClose();
                    onStartSimulation();
                  }}
                  className="gap-1"
                >
                  Begin Simulation <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  },
);
DemoModal.displayName = 'DemoModal';

export default DemoModal;
