import { ChallengeTemplate } from './index';

export const consumerTemplates: ChallengeTemplate[] = [
  {
    template_id: 'CONS_001',
    sector: 'CONSUMER_DISCRETIONARY',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'E-COMMERCE PRICING STRATEGY',
    narrative_template: `Your {country} retail company is losing market share to aggressive online competitors. Dynamic pricing algorithms could recover margins but risk customer backlash. Your loyal customer base values price consistency.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Implement transparent dynamic pricing with loyalty program price locks.', hidden_outcome: { db_change: 26, fv_impact_percent: 8, is_optimal: true, functional_consequence: 'Balances competitiveness with trust' } },
      { id: 'B', text: 'Match competitor pricing aggressively, accepting lower margins.', hidden_outcome: { db_change: 15, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Unsustainable race to bottom' } },
      { id: 'C', text: 'Focus on premium experience and avoid price wars.', hidden_outcome: { db_change: 20, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'Protects margins but cedes market share' } }
    ],
    optimal_rationale: 'Transparent pricing with loyalty benefits maintains trust while enabling competitive flexibility.',
    tags: ['retail', 'pricing', 'e-commerce']
  }
];
