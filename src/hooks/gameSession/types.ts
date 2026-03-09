// ─── Shared interfaces & constants ──────────────────────────────────────────

export interface SessionData {
  country: string;
  countryCode: string;
  currencySymbol: string;
  mainSector: string;
  sectorCode: string;
  subBranch: string;
  briefing: string;
  difficultyLevel: string;
}

export interface CompanyState {
  sessionId: string | null;
  currentDay: number;
  cash: number;
  stabilityScore: number;
  reputationScore: number;
  riskLevel: number;
  correctStreak: number;
  wrongStreak: number;
  gameStatus: 'ACTIVE' | 'BANKRUPT' | 'COMPLETED';
  totalDecisions: number;
  optimalDecisions: number;
  peakCash: number;
  trendData: Array<{ day: number; cash: number; stability: number; reputation: number; risk: number }>;
}

export type AnswerClassification = 'TOP_CORRECT' | 'CORRECT' | 'PARTIALLY_CORRECT' | 'WRONG';

export interface Challenge {
  id: string;
  title: string;
  narrative: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  options: Array<{
    id: string;
    text: string;
    strategy_reference?: string;
  }>;
}

export interface HiddenOutcome {
  answer_classification: AnswerClassification;
  cash_impact: number;
  stability_change: number;
  reputation_change: number;
  risk_change: number;
  functional_consequence?: string;
}

export const SCORING: Record<AnswerClassification, { cash: number; stability: number; reputation: number; risk: number }> = {
  TOP_CORRECT:      { cash:  120_000, stability:  10, reputation:  10, risk: -10 },
  CORRECT:          { cash:   50_000, stability:   5, reputation:   5, risk:  -5 },
  PARTIALLY_CORRECT:{ cash:  -25_000, stability:  -3, reputation:   0, risk:   5 },
  WRONG:            { cash:  -75_000, stability: -10, reputation:  -5, risk:  10 },
};

export const EXCELLENCE_BONUS = { cash: 300_000, reputation: 20, risk: -15 };

export const INITIAL_STATE: CompanyState = {
  sessionId: null,
  currentDay: 1,
  cash: 1_000_000,
  stabilityScore: 100,
  reputationScore: 50,
  riskLevel: 0,
  correctStreak: 0,
  wrongStreak: 0,
  gameStatus: 'ACTIVE',
  totalDecisions: 0,
  optimalDecisions: 0,
  peakCash: 1_000_000,
  trendData: [{ day: 1, cash: 1_000_000, stability: 100, reputation: 50, risk: 0 }],
};
