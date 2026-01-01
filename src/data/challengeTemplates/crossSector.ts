import { ChallengeTemplate } from './index';

export const crossSectorTemplates: ChallengeTemplate[] = [
  {
    template_id: 'CROSS_001',
    sector: 'CROSS_SECTOR',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'REMOTE WORK POLICY DECISION',
    narrative_template: `Your {country} company must decide on permanent remote work policy. Employees demand flexibility, but some executives believe in-office collaboration drives innovation. Office leases cost ${'{currency_symbol}'}5 million annually.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Implement hybrid model with 2-3 required office days and redesigned collaborative spaces.', hidden_outcome: { db_change: 28, fv_impact_percent: 12, is_optimal: true, functional_consequence: 'Balances flexibility with collaboration' } },
      { id: 'B', text: 'Go fully remote and reinvest office savings in employee home office stipends.', hidden_outcome: { db_change: 20, fv_impact_percent: 18, is_optimal: false, functional_consequence: 'Cost savings but culture risks' } },
      { id: 'C', text: 'Return to full-time office with competitive compensation increase.', hidden_outcome: { db_change: 8, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Risks talent exodus' } }
    ],
    optimal_rationale: 'Hybrid models offer the flexibility employees demand while preserving collaboration benefits.',
    tags: ['remote_work', 'culture', 'real_estate']
  },
  {
    template_id: 'CROSS_002',
    sector: 'CROSS_SECTOR',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'SUSTAINABILITY REPORTING REQUIREMENTS',
    narrative_template: `New {country} regulations require detailed ESG reporting starting next year. Your company lacks the systems and data to comply. Competitors are using this as marketing advantage. Non-compliance penalties are significant.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Invest in comprehensive ESG data infrastructure and use it as competitive differentiator.', hidden_outcome: { db_change: 30, fv_impact_percent: -8, is_optimal: true, functional_consequence: 'Future-proofs business and builds stakeholder trust' } },
      { id: 'B', text: 'Meet minimum compliance requirements with manual processes initially.', hidden_outcome: { db_change: 15, fv_impact_percent: -3, is_optimal: false, functional_consequence: 'Compliance but inefficient and limited strategic value' } },
      { id: 'C', text: 'Hire external consultants to handle reporting while focusing on core business.', hidden_outcome: { db_change: 18, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Dependency on external parties' } }
    ],
    optimal_rationale: 'Investing in ESG infrastructure creates long-term competitive advantage beyond mere compliance.',
    tags: ['ESG', 'compliance', 'sustainability']
  },
  {
    template_id: 'CROSS_003',
    sector: 'CROSS_SECTOR',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'HOSTILE TAKEOVER DEFENSE',
    narrative_template: `An activist investor has acquired 12% of your {country} company and is pushing for a sale. They argue management has underperformed and the company is worth 40% more in a sale. Your board is divided.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Engage constructively with the activist, implement some improvements, but defend independence.', hidden_outcome: { db_change: 28, fv_impact_percent: 15, is_optimal: true, functional_consequence: 'Shows responsiveness while protecting strategy' } },
      { id: 'B', text: 'Implement a poison pill defense and refuse to engage.', hidden_outcome: { db_change: 5, fv_impact_percent: -10, is_optimal: false, functional_consequence: 'May alienate other shareholders' } },
      { id: 'C', text: 'Initiate a formal sale process to maximize shareholder value.', hidden_outcome: { db_change: 15, fv_impact_percent: 25, is_optimal: false, functional_consequence: 'May destroy long-term value' } }
    ],
    optimal_rationale: 'Constructive engagement often resolves activist situations while allowing management to retain strategic control.',
    tags: ['M&A', 'activist', 'governance']
  }
];
