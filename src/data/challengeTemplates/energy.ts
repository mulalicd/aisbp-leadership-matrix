import { ChallengeTemplate } from './index';

export const energyTemplates: ChallengeTemplate[] = [
  {
    template_id: 'ENERGY_001',
    sector: 'ENERGY',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'RENEWABLE ENERGY TRANSITION DECISION',
    narrative_template: `Your {country} energy company faces pressure to accelerate the transition from fossil fuels. Investors demand 50% renewable capacity by 2030, but current infrastructure investments have 15-year depreciation schedules. The {country} government offers tax incentives for early transition but penalties for carbon emissions are increasing.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Accelerate renewable investment with strategic asset sales of fossil fuel operations.', hidden_outcome: { db_change: 28, fv_impact_percent: -12, is_optimal: true, functional_consequence: 'Positions for long-term but short-term financial pain' } },
      { id: 'B', text: 'Maintain current transition timeline and lobby for extended compliance deadlines.', hidden_outcome: { db_change: 12, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'Short-term protection but regulatory risk' } },
      { id: 'C', text: 'Acquire a renewable energy company to fast-track capabilities.', hidden_outcome: { db_change: 22, fv_impact_percent: -18, is_optimal: false, functional_consequence: 'Quick capability gain but integration challenges' } }
    ],
    optimal_rationale: 'Strategic acceleration with asset optimization balances stakeholder demands with financial sustainability.',
    tags: ['energy_transition', 'ESG', 'regulatory']
  }
];
