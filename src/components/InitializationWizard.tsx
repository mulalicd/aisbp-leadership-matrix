import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, ArrowLeft, Globe, Building2, Target, Zap, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import GlowingOrb from './GlowingOrb';

interface WizardData {
  country: string;
  mainSector: string;
  subBranch: string;
  specificContext: string;
  difficultyLevel: string;
}

interface InitializationWizardProps {
  onComplete: (data: WizardData) => void;
}

const COUNTRIES = [
  'United States', 'United Kingdom', 'Germany', 'France', 'Japan',
  'China', 'India', 'Brazil', 'Australia', 'Canada', 'Singapore',
  'United Arab Emirates', 'Switzerland', 'Netherlands', 'South Korea',
];

const SECTORS = [
  { value: 'FINANCE', label: 'Finance & Banking', icon: '💰' },
  { value: 'TECH', label: 'Technology & Software', icon: '💻' },
  { value: 'HEALTHCARE', label: 'Healthcare & Biotech', icon: '🏥' },
  { value: 'ENERGY', label: 'Energy & Utilities', icon: '⚡' },
  { value: 'MANUFACTURING', label: 'Manufacturing', icon: '🏭' },
  { value: 'RETAIL', label: 'Retail & E-commerce', icon: '🛒' },
  { value: 'CONSULTING', label: 'Consulting & Services', icon: '📊' },
  { value: 'MEDIA', label: 'Media & Entertainment', icon: '🎬' },
];

const DIFFICULTY_LEVELS = [
  { value: 'BEGINNER', label: 'Emerging Leader', description: 'Ideal for new managers. Focused fundamentals.' },
  { value: 'MEDIUM', label: 'Seasoned Executive', description: 'Complex scenarios. Strategic thinking required.' },
  { value: 'LEADER_EXPERT', label: 'C-Suite Strategist', description: 'Maximum complexity. Enterprise-scale challenges.' },
];

const InitializationWizard = ({ onComplete }: InitializationWizardProps) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<WizardData>({
    country: '',
    mainSector: '',
    subBranch: '',
    specificContext: '',
    difficultyLevel: '',
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    toast.success('Simulation initialized. Prepare for your first challenge.');
    onComplete(data);
    setIsLoading(false);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return data.country !== '';
      case 2: return data.mainSector !== '';
      case 3: return data.subBranch.length >= 3;
      case 4: return data.difficultyLevel !== '' && data.specificContext.length >= 50;
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3 text-primary">
              <Globe className="w-6 h-6" />
              <span className="font-mono text-sm uppercase tracking-wider">Step 1: Geographic Context</span>
            </div>
            <div className="space-y-4">
              <Label className="text-lg font-medium">Select Your Operating Region</Label>
              <p className="text-muted-foreground text-sm">
                Economic factors, regulations, and market dynamics will be calibrated based on your selection.
              </p>
              <Select value={data.country} onValueChange={(value) => setData({ ...data, country: value })}>
                <SelectTrigger className="h-14 bg-muted/50 border-primary/30 text-lg">
                  <SelectValue placeholder="Choose a country..." />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/30">
                  {COUNTRIES.map((country) => (
                    <SelectItem key={country} value={country} className="text-foreground hover:bg-primary/10">
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3 text-primary">
              <Building2 className="w-6 h-6" />
              <span className="font-mono text-sm uppercase tracking-wider">Step 2: Industry Sector</span>
            </div>
            <div className="space-y-4">
              <Label className="text-lg font-medium">Define Your Business Domain</Label>
              <p className="text-muted-foreground text-sm">
                Challenges will be tailored to industry-specific scenarios and terminology.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SECTORS.map((sector) => (
                  <button
                    key={sector.value}
                    onClick={() => setData({ ...data, mainSector: sector.value })}
                    className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                      data.mainSector === sector.value
                        ? 'border-primary bg-primary/10 shadow-glow'
                        : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    <span className="text-2xl">{sector.icon}</span>
                    <p className="mt-2 font-medium text-foreground">{sector.label}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3 text-primary">
              <Target className="w-6 h-6" />
              <span className="font-mono text-sm uppercase tracking-wider">Step 3: Specialization</span>
            </div>
            <div className="space-y-4">
              <Label className="text-lg font-medium">Your Sub-Branch or Specialty</Label>
              <p className="text-muted-foreground text-sm">
                Provide your specific niche within the industry (e.g., "Investment Banking", "SaaS Products").
              </p>
              <Input
                variant="matrix"
                placeholder="e.g., Private Equity, Cloud Infrastructure, Retail Banking..."
                value={data.subBranch}
                onChange={(e) => setData({ ...data, subBranch: e.target.value })}
                maxLength={100}
              />
              <p className="text-xs text-muted-foreground text-right">
                {data.subBranch.length}/100 characters
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3 text-primary">
              <Zap className="w-6 h-6" />
              <span className="font-mono text-sm uppercase tracking-wider">Step 4: Simulation Parameters</span>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-lg font-medium">Difficulty Level</Label>
                <div className="grid gap-3">
                  {DIFFICULTY_LEVELS.map((level) => (
                    <button
                      key={level.value}
                      onClick={() => setData({ ...data, difficultyLevel: level.value })}
                      className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                        data.difficultyLevel === level.value
                          ? 'border-primary bg-primary/10 shadow-glow'
                          : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <p className="font-semibold text-foreground">{level.label}</p>
                      <p className="text-sm text-muted-foreground mt-1">{level.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-lg font-medium">Contextual Briefing</Label>
                <p className="text-muted-foreground text-sm">
                  Describe your current business situation, goals, or specific challenges you want to simulate.
                </p>
                <Textarea
                  placeholder="We are a mid-sized tech company facing digital transformation challenges. Our primary goal is to expand into new markets while maintaining operational efficiency..."
                  value={data.specificContext}
                  onChange={(e) => setData({ ...data, specificContext: e.target.value })}
                  className="min-h-[150px] bg-muted/50 border-primary/30 focus:border-primary focus:shadow-glow resize-none"
                  maxLength={1000}
                />
                <p className="text-xs text-muted-foreground text-right">
                  {data.specificContext.length}/1000 characters (minimum 50)
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <GlowingOrb size="xl" color="primary" className="-top-64 -left-64" />
      <GlowingOrb size="lg" color="magenta" className="-bottom-32 -right-32" />

      <Card variant="glass" className="w-full max-w-2xl relative z-10">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl font-bold text-glow">
            SIMULATION INITIALIZATION
          </CardTitle>
          <CardDescription className="text-base">
            Configure your leadership environment parameters
          </CardDescription>
        </CardHeader>

        {/* Progress bar */}
        <div className="px-6">
          <div className="flex gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  i < step ? 'bg-primary shadow-glow' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <CardContent className="pt-8 pb-6">
          {renderStep()}

          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              variant="hero"
              onClick={handleNext}
              disabled={!canProceed() || isLoading}
              className="gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Initializing...
                </>
              ) : step === totalSteps ? (
                <>
                  Launch Simulation
                  <Zap className="w-4 h-4" />
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InitializationWizard;
