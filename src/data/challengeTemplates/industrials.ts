import { ChallengeTemplate } from './index';

export const industrialsTemplates: ChallengeTemplate[] = [
  {
    template_id: 'IND_001',
    sector: 'INDUSTRIALS',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'MANUFACTURING AUTOMATION DECISION',
    narrative_template: `Your {country} manufacturing facility can achieve 40% cost reduction through automation, but this would eliminate 1,200 jobs in a region where you're the largest employer. Union negotiations are tense, and local politicians are threatening regulatory obstacles.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Implement phased automation with comprehensive worker retraining programs.', hidden_outcome: { db_change: 30, fv_impact_percent: 8, is_optimal: true, functional_consequence: 'Balances efficiency with social responsibility' } },
      { id: 'B', text: 'Full automation with generous severance packages.', hidden_outcome: { db_change: 15, fv_impact_percent: 18, is_optimal: false, functional_consequence: 'Faster ROI but reputational damage' } },
      { id: 'C', text: 'Delay automation and focus on process improvements.', hidden_outcome: { db_change: 18, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Avoids conflict but loses competitive edge' } }
    ],
    optimal_rationale: 'Phased approach with retraining demonstrates corporate responsibility while achieving necessary efficiency gains.',
    tags: ['automation', 'workforce', 'manufacturing']
  }
];
