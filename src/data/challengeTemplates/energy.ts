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
  },
  {
    template_id: 'ENERGY_002',
    sector: 'ENERGY',
    sub_sector: 'OIL_GAS',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'OFFSHORE DRILLING SAFETY INCIDENT',
    narrative_template: `Your {country} offshore drilling platform has experienced a significant equipment malfunction during operations. While no spill has occurred yet, sensors indicate a 35% probability of blowout within 48 hours if drilling continues. Shutting down would cost {currency_symbol}15 million daily and breach delivery contracts worth {currency_symbol}200 million.

Your safety officer recommends immediate evacuation and shutdown. The platform manager believes the risk is manageable with enhanced monitoring. Environmental groups are already mobilizing due to the platform's proximity to protected marine areas.

Insurance auditors are scheduled to arrive in 72 hours for routine inspection.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'marine_area'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Immediately evacuate non-essential personnel and initiate controlled shutdown procedures.', strategy_reference: 'Similar to BP\'s eventual post-Deepwater Horizon safety protocols', hidden_outcome: { db_change: 35, fv_impact_percent: -25, is_optimal: true, functional_consequence: 'Protects lives and prevents catastrophic environmental and financial disaster' } },
      { id: 'B', text: 'Continue operations with enhanced safety protocols and 24/7 monitoring until scheduled maintenance.', hidden_outcome: { db_change: -30, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Gambling with catastrophic risk for short-term gains' } },
      { id: 'C', text: 'Reduce operations to 50% capacity while bringing in specialized equipment for repairs.', hidden_outcome: { db_change: 15, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Compromise that may not adequately address the risk' } },
      { id: 'D', text: 'Request emergency regulatory inspection before making any operational decisions.', hidden_outcome: { db_change: 20, fv_impact_percent: -15, is_optimal: false, functional_consequence: 'Abdicates leadership and adds delay to critical decision' } }
    ],
    optimal_rationale: 'Immediate safety response in offshore drilling is non-negotiable. The Deepwater Horizon disaster demonstrated that no contract value justifies catastrophic risk.',
    tags: ['offshore_drilling', 'safety', 'environmental', 'crisis_management', 'oil_gas']
  },
  {
    template_id: 'ENERGY_003',
    sector: 'ENERGY',
    sub_sector: 'UTILITIES',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'GRID MODERNIZATION INVESTMENT',
    narrative_template: `Your {country} utility company\'s power grid infrastructure is aging, with 40% of transmission lines over 50 years old. Reliability has decreased 15% year-over-year, and major outages are becoming more frequent. Regulators are considering penalty structures for service interruptions.

A complete grid modernization would cost {currency_symbol}2.8 billion over 10 years but could be partially offset by smart grid revenue opportunities. Your CFO has proposed a phased approach, while your COO advocates for aggressive investment to leapfrog competitors.

Major industrial customers are threatening to install on-site generation if reliability doesn't improve.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Implement phased modernization prioritizing highest-risk segments with smart grid integration.', strategy_reference: 'Similar to Con Edison\'s strategic grid modernization approach', hidden_outcome: { db_change: 28, fv_impact_percent: -8, is_optimal: true, functional_consequence: 'Balances investment with risk management and creates new revenue streams' } },
      { id: 'B', text: 'Focus on reactive maintenance and repairs to minimize near-term capital expenditure.', hidden_outcome: { db_change: 8, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'Defers necessary investment and increases long-term costs' } },
      { id: 'C', text: 'Seek regulatory approval for rate increases to fund accelerated full modernization.', hidden_outcome: { db_change: 18, fv_impact_percent: -15, is_optimal: false, functional_consequence: 'May face customer and political resistance' } }
    ],
    optimal_rationale: 'Phased modernization with smart grid integration addresses reliability concerns while creating new revenue opportunities from grid services.',
    tags: ['utilities', 'infrastructure', 'investment', 'smart_grid', 'reliability']
  },
  {
    template_id: 'ENERGY_004',
    sector: 'ENERGY',
    sub_sector: 'RENEWABLE',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'SOLAR SUPPLY CHAIN ETHICS CONCERN',
    narrative_template: `Your {country} solar energy company has discovered that a key component supplier may be using forced labor in their manufacturing facilities. The supplier provides 60% of your polysilicon at prices 30% below market average. Switching suppliers would delay projects by 8 months and add {currency_symbol}45 million in costs.

{country}\'s import regulations are tightening on products with forced labor concerns, and customs enforcement is increasing. Several institutional investors have ESG screening requirements that could trigger divestment.

Your communications team has learned that an investigative journalist is working on a story about your industry's supply chain.`,
    injection_variables: ['country', 'currency_symbol', 'supplier_region'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Immediately terminate the supplier relationship and publicly commit to ethical supply chain standards.', strategy_reference: 'Similar to Apple\'s supply chain ethics initiatives', hidden_outcome: { db_change: 32, fv_impact_percent: -20, is_optimal: true, functional_consequence: 'Short-term pain but protects brand, meets ESG requirements, and avoids regulatory action' } },
      { id: 'B', text: 'Conduct an independent audit of the supplier and require remediation before continuing.', hidden_outcome: { db_change: 18, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Buys time but may be insufficient and appears reactive' } },
      { id: 'C', text: 'Begin diversifying suppliers while continuing current operations during transition.', hidden_outcome: { db_change: 12, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Gradual approach that leaves ongoing ethical and regulatory exposure' } }
    ],
    optimal_rationale: 'Immediate and public action on supply chain ethics is essential for companies in the sustainability sector. The contradiction of forced labor in green energy is reputationally devastating.',
    tags: ['supply_chain', 'ethics', 'ESG', 'solar', 'human_rights']
  },
  {
    template_id: 'ENERGY_005',
    sector: 'ENERGY',
    sub_sector: 'OIL_GAS',
    difficulty: 'LEADER_EXPERT',
    urgency: 'HIGH',
    title_template: 'CARBON CAPTURE INVESTMENT DECISION',
    narrative_template: `Your {country} oil and gas company has the opportunity to invest {currency_symbol}800 million in carbon capture technology that could reduce your net emissions by 60%. The technology is proven but operating costs are high. Carbon pricing in {country} is expected to increase from {currency_symbol}50/ton to {currency_symbol}200/ton over 10 years.

Your board is divided: some see this as essential for survival, others view it as throwing good money after a dying industry. Activist shareholders are demanding divestment from all fossil fuel operations.

A major competitor just announced a net-zero commitment that analysts say will require similar investments.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Make the full carbon capture investment and position as industry leader in decarbonization.', hidden_outcome: { db_change: 30, fv_impact_percent: -15, is_optimal: true, functional_consequence: 'Prepares for carbon pricing future and maintains social license to operate' } },
      { id: 'B', text: 'Invest modestly in carbon capture while accelerating pivot to renewable energy investments.', hidden_outcome: { db_change: 25, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Hedges bets but may not adequately address either path' } },
      { id: 'C', text: 'Focus on operational efficiency and lobby against aggressive carbon pricing timelines.', hidden_outcome: { db_change: 5, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Short-term protection but fails to address fundamental business model risk' } },
      { id: 'D', text: 'Use the capital for share buybacks and dividend increases, maximizing returns for current shareholders.', hidden_outcome: { db_change: -10, fv_impact_percent: 15, is_optimal: false, functional_consequence: 'Financial engineering that doesn\'t address existential business challenges' } }
    ],
    optimal_rationale: 'Carbon capture investment positions the company for an inevitable high-carbon-price future while maintaining the expertise and assets that current cash flows depend on.',
    tags: ['carbon_capture', 'climate', 'investment', 'oil_gas', 'decarbonization']
  }
];
