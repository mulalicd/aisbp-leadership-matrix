import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import aisbpLogo from '@/assets/AISBP_FRAMEWORK.png';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, ArrowLeft, Globe, Building2, Target, Zap, Loader2, Search, ChevronDown, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import GlowingOrb from './GlowingOrb';
import MrMorgan from './MrMorgan';
import { COUNTRIES, Country, REGIONS } from '@/data/countries';
import { INDUSTRIES, Industry } from '@/data/industries';

interface WizardData {
  country: string;
  countryData?: Country;
  mainSector: string;
  sectorData?: Industry;
  subSector: string;
  subBranch: string;
  specificContext: string;
  difficultyLevel: string;
}

interface InitializationWizardProps {
  onComplete: (data: WizardData) => void;
}

const DIFFICULTY_LEVELS = [
  { value: 'BEGINNER', label: 'Emerging Leader', description: 'Clear cause-effect, operational decisions. Ideal for new managers.' },
  { value: 'MEDIUM', label: 'Seasoned Executive', description: 'Cross-functional trade-offs, medium complexity. Strategic thinking required.' },
  { value: 'LEADER_EXPERT', label: 'C-Suite Strategist', description: 'Ambiguous ethical dilemmas, geopolitical risk, long-term strategy.' },
];

const MORGAN_MESSAGES = {
  1: "Excellent! Your operating region determines economic regulations, market dynamics, and cultural factors. Choose wisely - it shapes every challenge ahead.",
  2: "Industry selection is crucial. Each sector has unique challenges, from regulatory hurdles to market disruptions. I'll tailor scenarios to your specific domain expertise.",
  3: "Now let's get specific. Your specialization and niche will drive hyper-personalized challenges. The more detail, the better I can simulate real-world scenarios.",
  4: "Final step! Your contextual briefing becomes THE PRIMARY SOURCE for scenario generation. Describe your current situation, goals, and challenges in detail.",
};

const InitializationWizard = ({ onComplete }: InitializationWizardProps) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('');
  const [industrySearch, setIndustrySearch] = useState('');
  const [expandedIndustry, setExpandedIndustry] = useState<string | null>(null);
  
  const [data, setData] = useState<WizardData>({
    country: '',
    mainSector: '',
    subSector: '',
    subBranch: '',
    specificContext: '',
    difficultyLevel: '',
  });

  const totalSteps = 4;

  // Filtered countries based on search and region
  const filteredCountries = useMemo(() => {
    return COUNTRIES.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                           country.code.toLowerCase().includes(countrySearch.toLowerCase());
      const matchesRegion = !regionFilter || country.region === regionFilter;
      return matchesSearch && matchesRegion;
    });
  }, [countrySearch, regionFilter]);

  // Filtered industries based on search
  const filteredIndustries = useMemo(() => {
    if (!industrySearch) return INDUSTRIES;
    return INDUSTRIES.filter(industry => 
      industry.name.toLowerCase().includes(industrySearch.toLowerCase()) ||
      industry.subSectors.some(sub => sub.name.toLowerCase().includes(industrySearch.toLowerCase()))
    );
  }, [industrySearch]);

  const handleCountrySelect = (country: Country) => {
    setData({ ...data, country: country.name, countryData: country });
  };

  const handleIndustrySelect = (industry: Industry, subSectorCode?: string) => {
    const subSector = subSectorCode 
      ? industry.subSectors.find(s => s.code === subSectorCode)
      : undefined;
    setData({ 
      ...data, 
      mainSector: industry.code, 
      sectorData: industry,
      subSector: subSectorCode || ''
    });
  };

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
    await new Promise((resolve) => setTimeout(resolve, 2500));
    toast.success('Simulation initialized. Mr. Morgan is preparing your first challenge.');
    onComplete(data);
    setIsLoading(false);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return data.country !== '';
      case 2: return data.mainSector !== '';
      case 3: return data.subBranch.length >= 10;
      case 4: return data.difficultyLevel !== '' && data.specificContext.length >= 150;
      default: return false;
    }
  };

  const getGdpBadge = (indicator: Country['gdpIndicator']) => {
    const styles = {
      'high': 'bg-accent-green/20 text-accent-green border-accent-green/30',
      'upper-middle': 'bg-primary/20 text-primary border-primary/30',
      'lower-middle': 'bg-accent-amber/20 text-accent-amber border-accent-amber/30',
      'low': 'bg-muted text-muted-foreground border-border',
    };
    return styles[indicator];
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
                195 UN-recognized nations available. Economic factors, regulations, and market dynamics calibrated by selection.
              </p>

              {/* Search and Filter */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    variant="matrix"
                    placeholder="Search countries..."
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-muted/50 border border-primary/30 text-foreground focus:border-primary outline-none"
                >
                  <option value="">All Regions</option>
                  {REGIONS.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              {/* Selected Country Display */}
              {data.countryData && (
                <div className="p-4 rounded-lg border border-primary bg-primary/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{data.countryData.flag}</span>
                    <div>
                      <p className="font-semibold text-foreground">{data.countryData.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {data.countryData.currency} ({data.countryData.currencySymbol}) • {data.countryData.region}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs border ${getGdpBadge(data.countryData.gdpIndicator)}`}>
                    {data.countryData.economicClass.toUpperCase()}
                  </span>
                </div>
              )}

              {/* Country Grid */}
              <div className="max-h-[300px] overflow-y-auto rounded-lg border border-border bg-muted/20 p-2">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {filteredCountries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country)}
                      className={`p-3 rounded-lg border text-left transition-all duration-200 flex items-center gap-2 ${
                        data.country === country.name
                          ? 'border-primary bg-primary/10 shadow-glow'
                          : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <span className="text-xl">{country.flag}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{country.name}</p>
                        <p className="text-xs text-muted-foreground">{country.currency}</p>
                      </div>
                    </button>
                  ))}
                </div>
                {filteredCountries.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No countries match your search.</p>
                )}
              </div>
              <p className="text-xs text-muted-foreground text-right">
                Showing {filteredCountries.length} of {COUNTRIES.length} countries
              </p>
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
                GICS + NAICS classification with 14 sectors and 80+ sub-sectors. Click to expand.
              </p>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  variant="matrix"
                  placeholder="Search industries or sub-sectors..."
                  value={industrySearch}
                  onChange={(e) => setIndustrySearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Selected Industry Display */}
              {data.sectorData && (
                <div className="p-4 rounded-lg border border-primary bg-primary/10">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{data.sectorData.icon}</span>
                    <div>
                      <p className="font-semibold text-foreground">{data.sectorData.name}</p>
                      {data.subSector && (
                        <p className="text-sm text-primary">
                          → {data.sectorData.subSectors.find(s => s.code === data.subSector)?.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Industry Accordion */}
              <div className="max-h-[350px] overflow-y-auto rounded-lg border border-border bg-muted/20 p-2 space-y-2">
                {filteredIndustries.map((industry) => (
                  <div key={industry.code} className="rounded-lg border border-border overflow-hidden">
                    <button
                      onClick={() => {
                        if (expandedIndustry === industry.code) {
                          setExpandedIndustry(null);
                        } else {
                          setExpandedIndustry(industry.code);
                          handleIndustrySelect(industry);
                        }
                      }}
                      className={`w-full p-4 flex items-center justify-between transition-all ${
                        data.mainSector === industry.code
                          ? 'bg-primary/10 border-primary'
                          : 'bg-muted/30 hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{industry.icon}</span>
                        <div className="text-left">
                          <p className="font-medium text-foreground">{industry.name}</p>
                          <p className="text-xs text-muted-foreground">{industry.description}</p>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${
                        expandedIndustry === industry.code ? 'rotate-180' : ''
                      }`} />
                    </button>
                    
                    {expandedIndustry === industry.code && (
                      <div className="p-3 bg-muted/50 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-2">
                        {industry.subSectors.map((subSector) => (
                          <button
                            key={subSector.code}
                            onClick={() => handleIndustrySelect(industry, subSector.code)}
                            className={`p-3 rounded-lg text-left transition-all ${
                              data.subSector === subSector.code
                                ? 'bg-primary/20 border border-primary'
                                : 'bg-muted/30 border border-transparent hover:bg-primary/10'
                            }`}
                          >
                            <p className="text-sm font-medium text-foreground">{subSector.name}</p>
                            <p className="text-xs text-muted-foreground">{subSector.description}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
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
            
            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-lg font-medium">Your Specific Niche</Label>
                <p className="text-muted-foreground text-sm">
                  Describe your specialization within {data.sectorData?.name || 'your industry'}. This becomes MANDATORY for all scenario generation.
                </p>
                
                {/* Examples based on sector */}
                <div className="p-4 rounded-lg bg-muted/30 border border-border">
                  <p className="text-xs font-mono text-muted-foreground mb-2">EXAMPLES FOR {data.sectorData?.name?.toUpperCase() || 'YOUR SECTOR'}:</p>
                  <div className="flex flex-wrap gap-2">
                    {data.mainSector === 'FINANCIALS' && ['Mergers & Acquisitions', 'Cryptocurrency Trading', 'Islamic Banking', 'Venture Capital', 'Private Equity'].map(ex => (
                      <button key={ex} onClick={() => setData({...data, subBranch: ex})} className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors">{ex}</button>
                    ))}
                    {data.mainSector === 'INFORMATION_TECHNOLOGY' && ['Enterprise SaaS', 'Cloud Infrastructure', 'AI/ML Products', 'DevOps Platforms', 'Cybersecurity Solutions'].map(ex => (
                      <button key={ex} onClick={() => setData({...data, subBranch: ex})} className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors">{ex}</button>
                    ))}
                    {data.mainSector === 'HEALTH_CARE' && ['Telemedicine Platforms', 'Genomic Sequencing', 'Medical Device Regulation', 'Clinical Trials', 'Digital Therapeutics'].map(ex => (
                      <button key={ex} onClick={() => setData({...data, subBranch: ex})} className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors">{ex}</button>
                    ))}
                    {!['FINANCIALS', 'INFORMATION_TECHNOLOGY', 'HEALTH_CARE'].includes(data.mainSector) && ['Strategic Planning', 'Operations Excellence', 'Market Expansion', 'Digital Transformation', 'Sustainability'].map(ex => (
                      <button key={ex} onClick={() => setData({...data, subBranch: ex})} className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors">{ex}</button>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="e.g., We specialize in B2B SaaS for healthcare compliance, focusing on HIPAA-compliant data management for mid-sized hospital networks..."
                  value={data.subBranch}
                  onChange={(e) => setData({ ...data, subBranch: e.target.value })}
                  className="min-h-[120px] bg-muted/50 border-primary/30 focus:border-primary focus:shadow-glow resize-none"
                  maxLength={1000}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span className={data.subBranch.length < 10 ? 'text-destructive' : 'text-accent-green'}>
                    {data.subBranch.length < 10 ? `Minimum 10 characters (${10 - data.subBranch.length} more needed)` : '✓ Minimum met'}
                  </span>
                  <span>{data.subBranch.length}/1000 characters</span>
                </div>
              </div>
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
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-foreground">{level.label}</p>
                        {level.value === 'LEADER_EXPERT' && (
                          <span className="px-2 py-1 rounded text-xs bg-accent-amber/20 text-accent-amber border border-accent-amber/30">
                            ELITE
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{level.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-lg font-medium">Contextual Briefing</Label>
                <p className="text-muted-foreground text-sm">
                  This description becomes THE PRIMARY SOURCE for hyper-personalized scenario generation. 
                  <span className="text-primary font-medium"> AI deeply analyzes every detail you provide.</span>
                </p>
                
                <div className="p-4 rounded-lg bg-muted/30 border border-border">
                  <p className="text-xs font-mono text-muted-foreground mb-2">PROMPT SUGGESTIONS:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Describe your company's current market position</li>
                    <li>• What specific leadership dilemmas are you facing?</li>
                    <li>• Outline strategic decisions you need to simulate</li>
                    <li>• Include team dynamics, stakeholder pressures, regulatory concerns</li>
                  </ul>
                </div>

                <Textarea
                  placeholder="We are a Series B fintech startup ($50M raised) operating in Southeast Asia. Our core product is a B2B payment infrastructure serving 200+ SME clients. We're facing pressure from board to expand to 3 new markets while maintaining <2% churn rate. Key challenges include: regulatory compliance across different jurisdictions, talent retention amid aggressive competitor hiring, and balancing growth investment with path to profitability. Our leadership team has diverging views on market prioritization..."
                  value={data.specificContext}
                  onChange={(e) => setData({ ...data, specificContext: e.target.value })}
                  className="min-h-[180px] bg-muted/50 border-primary/30 focus:border-primary focus:shadow-glow resize-none"
                  maxLength={2000}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span className={data.specificContext.length < 150 ? 'text-destructive' : 'text-accent-green'}>
                    {data.specificContext.length < 150 
                      ? `Minimum 150 characters (${150 - data.specificContext.length} more needed)` 
                      : '✓ Minimum met - more detail = better scenarios'}
                  </span>
                  <span>{data.specificContext.length}/2000 characters</span>
                </div>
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

      {/* Mr. Morgan - On-Screen Coach */}
      <MrMorgan 
        variant="coach"
        message={MORGAN_MESSAGES[step as keyof typeof MORGAN_MESSAGES]}
        className="fixed left-6 bottom-6 z-50"
      />

      <Card variant="glass" className="w-full max-w-3xl xl:max-w-4xl 2xl:max-w-5xl relative z-10">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <a href="https://aisbp.ai-studio.wiki/" target="_blank" rel="noopener noreferrer">
              <img src={aisbpLogo} alt="AISBP Framework" className="h-10 w-auto hover:opacity-80 transition-opacity" />
            </a>
          </div>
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
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                  i < step ? 'bg-primary shadow-glow' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground font-mono">
            <span>REGION</span>
            <span>INDUSTRY</span>
            <span>NICHE</span>
            <span>CONFIG</span>
          </div>
        </div>

        <CardContent className="pt-8 pb-6">
          <div key={step}>
            {renderStep()}
          </div>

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
                  Initializing Matrix...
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
