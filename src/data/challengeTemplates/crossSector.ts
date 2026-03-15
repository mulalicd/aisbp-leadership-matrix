import { ChallengeTemplate } from './index';

export const crossSectorTemplates: ChallengeTemplate[] = [
  {
    template_id: 'CROSS_001',
    sector: 'CROSS_SECTOR',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'REMOTE WORK POLICY DECISION',
    narrative_template: `Your {country} company must decide on permanent remote work policy. Employees demand flexibility, but some executives believe in-office collaboration drives innovation. Office leases cost {currency_symbol}5 million annually.`,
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
  },
  {
    template_id: 'CROSS_004',
    sector: 'CROSS_SECTOR',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'DIVERSITY AND INCLUSION LEADERSHIP',
    narrative_template: `Your {country} company's board and executive team lack diversity, with only 10% representation from underrepresented groups. Institutional investors are demanding measurable progress. Your industry is facing public criticism for systemic exclusion.

Internal talent pipeline reviews suggest qualified diverse candidates exist but face promotion barriers. A diversity consultant has identified unconscious bias in performance reviews and hiring. Employee resource groups are requesting more visible company commitment.

A prominent diversity advocacy organization has requested your CEO speak at their annual conference.`,
    injection_variables: ['country'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Implement comprehensive D&I strategy with measurable targets, bias training, and transparent reporting.', hidden_outcome: { db_change: 30, fv_impact_percent: 5, is_optimal: true, functional_consequence: 'Builds inclusive culture and addresses investor concerns' } },
      { id: 'B', text: 'Focus on entry-level diverse hiring and wait for pipeline to mature naturally.', hidden_outcome: { db_change: 15, fv_impact_percent: 2, is_optimal: false, functional_consequence: 'Addresses symptom but not systemic barriers' } },
      { id: 'C', text: 'Hire a Chief Diversity Officer and defer to their recommendations before taking action.', hidden_outcome: { db_change: 18, fv_impact_percent: -3, is_optimal: false, functional_consequence: 'Good step but delays action and may appear symbolic' } }
    ],
    optimal_rationale: 'Comprehensive D&I strategies with measurable targets demonstrate genuine commitment and address both cultural and structural barriers.',
    tags: ['diversity', 'inclusion', 'ESG', 'culture', 'talent']
  },
  {
    template_id: 'CROSS_005',
    sector: 'CROSS_SECTOR',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'SUPPLY CHAIN DISRUPTION RESPONSE',
    narrative_template: `A major geopolitical event has disrupted your {country} company's primary supply chain, with key components now unavailable for an estimated 4-6 months. You hold 6 weeks of inventory. Alternative suppliers exist but at 80% higher cost and with quality certification requirements.

Customers are demanding assurance of continued supply. Competitors with diversified supply chains are positioning to capture your market share. Your operations team is recommending expensive air freight for partial supply from secondary sources.

The disruption may become permanent if geopolitical tensions escalate.`,
    injection_variables: ['country', 'currency_symbol', 'affected_region'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Immediately qualify alternative suppliers and begin diversification, accepting short-term cost increases.', hidden_outcome: { db_change: 30, fv_impact_percent: -15, is_optimal: true, functional_consequence: 'Builds long-term resilience even at short-term cost' } },
      { id: 'B', text: 'Ration existing inventory to priority customers while waiting for disruption to resolve.', hidden_outcome: { db_change: 12, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Preserves margins but risks customer relationships' } },
      { id: 'C', text: 'Acquire a supplier with alternative sourcing capabilities to secure supply chain.', hidden_outcome: { db_change: 22, fv_impact_percent: -25, is_optimal: false, functional_consequence: 'Strategic but expensive and complex during crisis' } }
    ],
    optimal_rationale: 'Supply chain diversification in response to disruption is essential. The lesson of recent global disruptions is that single-source dependency is an unacceptable risk.',
    tags: ['supply_chain', 'crisis', 'geopolitics', 'resilience', 'operations']
  },
  {
    template_id: 'CROSS_006',
    sector: 'CROSS_SECTOR',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'CEO SUCCESSION CRISIS',
    narrative_template: `Your {country} company's CEO of 15 years has unexpectedly announced immediate resignation due to health reasons. The board has no succession plan, and the three potential internal candidates are viewed as operationally capable but lacking strategic vision.

The company is mid-way through a critical digital transformation, and key customer relationships depend on the departing CEO. Activist investors have previously criticized the board for inadequate succession planning. The stock has dropped 12% on the news.

An executive search firm has identified two external candidates but warns the process would take 6+ months.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Appoint an internal candidate as interim CEO while conducting a thorough external search with board involvement.', hidden_outcome: { db_change: 28, fv_impact_percent: -8, is_optimal: true, functional_consequence: 'Provides stability while ensuring best long-term leader is selected' } },
      { id: 'B', text: 'Promote the strongest internal candidate permanently to provide certainty and continuity.', hidden_outcome: { db_change: 18, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Quick resolution but may not be best leader for transformation' } },
      { id: 'C', text: 'Have the board chair assume interim CEO role while conducting accelerated external search.', hidden_outcome: { db_change: 15, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Creates governance concerns and board chair may lack operational expertise' } },
      { id: 'D', text: 'Create an office of the CEO with the three internal candidates sharing responsibility.', hidden_outcome: { db_change: 10, fv_impact_percent: -15, is_optimal: false, functional_consequence: 'Unclear accountability and may create internal competition' } }
    ],
    optimal_rationale: 'Interim internal leadership with thorough search balances immediate stability with ensuring the best long-term leader is selected.',
    tags: ['succession', 'leadership', 'governance', 'crisis', 'board']
  },
  {
    template_id: 'CROSS_007',
    sector: 'CROSS_SECTOR',
    difficulty: 'MEDIUM',
    urgency: 'MEDIUM',
    title_template: 'ARTIFICIAL INTELLIGENCE ETHICS FRAMEWORK',
    narrative_template: `Your {country} company is deploying AI systems across multiple business functions, from customer service to credit decisions. Employees have raised concerns about algorithmic transparency and potential bias. Regulators in {country} are developing AI governance frameworks.

Your competitors are racing to deploy AI without apparent ethical constraints. Your legal team warns that future regulations may require significant retrofitting of current systems. Customer research shows growing concern about AI decision-making.

An academic researcher has requested access to audit your AI systems for potential bias.`,
    injection_variables: ['country', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Establish an AI ethics board, implement transparency standards, and welcome third-party audits.', hidden_outcome: { db_change: 32, fv_impact_percent: -5, is_optimal: true, functional_consequence: 'Positions as responsible AI leader and prepares for regulation' } },
      { id: 'B', text: 'Continue current AI deployment while monitoring regulatory developments for guidance.', hidden_outcome: { db_change: 12, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Cost-effective but may require expensive retrofitting' } },
      { id: 'C', text: 'Pause new AI deployments until regulatory clarity emerges and industry standards are established.', hidden_outcome: { db_change: 18, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Cautious but cedes competitive advantage to faster movers' } }
    ],
    optimal_rationale: 'Proactive AI ethics governance positions the company for inevitable regulation while building trust with customers and employees.',
    tags: ['AI', 'ethics', 'governance', 'regulatory', 'transparency']
  }
];
