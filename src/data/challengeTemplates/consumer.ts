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
  },
  {
    template_id: 'CONS_002',
    sector: 'CONSUMER_DISCRETIONARY',
    sub_sector: 'RETAIL',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'PRODUCT SAFETY RECALL DECISION',
    narrative_template: `Your {country} consumer products company has received 23 reports of a product defect that could cause minor injuries. No serious injuries have occurred, but the defect affects 500,000 units sold globally. A voluntary recall would cost {currency_symbol}45 million.

Your legal team believes the current injury rate doesn't legally require a recall in {country}. However, a consumer advocacy group has begun publicizing the issue on social media, and coverage is growing. Your product safety team recommends a recall as a precautionary measure.

Peak holiday shopping season begins in 6 weeks.`,
    injection_variables: ['country', 'currency_symbol', 'product_name'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Initiate immediate voluntary recall with full refund or replacement, treating customer safety as non-negotiable.', strategy_reference: 'Similar to Johnson & Johnson\'s Tylenol recall approach', hidden_outcome: { db_change: 35, fv_impact_percent: -15, is_optimal: true, functional_consequence: 'Short-term cost but builds long-term brand trust' } },
      { id: 'B', text: 'Offer a quiet product exchange program without formal recall announcement.', hidden_outcome: { db_change: 10, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'May appear deceptive if advocacy groups escalate' } },
      { id: 'C', text: 'Wait for regulatory guidance while enhancing customer service response to complaints.', hidden_outcome: { db_change: 5, fv_impact_percent: 3, is_optimal: false, functional_consequence: 'Reactive approach that may escalate into crisis' } }
    ],
    optimal_rationale: 'Proactive recalls for potential safety issues demonstrate customer-first values and build brand loyalty that far exceeds the recall cost.',
    tags: ['product_safety', 'recall', 'consumer', 'crisis_management', 'reputation']
  },
  {
    template_id: 'CONS_003',
    sector: 'CONSUMER_DISCRETIONARY',
    sub_sector: 'HOSPITALITY',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'LUXURY HOTEL LABOR STRIKE',
    narrative_template: `Your {country} luxury hotel chain is facing a coordinated strike by 8,000 workers across 15 properties. The union is demanding 25% wage increases, citing inflation and record profits. Your properties are at 85% occupancy during peak season.

Replacement workers could maintain minimum operations but would damage the service quality that justifies premium pricing. Major corporate clients are inquiring about contingency plans, and competitors are actively soliciting your guests.

The strike has attracted media attention as a symbol of the labor movement in {country}'s hospitality sector. Celebrity endorsements are amplifying the workers' message.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Enter good-faith negotiations with a meaningful counter-offer addressing core concerns while protecting business viability.', hidden_outcome: { db_change: 28, fv_impact_percent: -12, is_optimal: true, functional_consequence: 'Demonstrates respect for workers while maintaining operational focus' } },
      { id: 'B', text: 'Hire replacement workers to break the strike and send a message about management authority.', hidden_outcome: { db_change: -20, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'Short-term operations continue but long-term reputation and quality suffer' } },
      { id: 'C', text: 'Temporarily close affected properties and wait for workers to accept more moderate terms.', hidden_outcome: { db_change: 8, fv_impact_percent: -25, is_optimal: false, functional_consequence: 'Lost revenue and customer relationships may never recover' } },
      { id: 'D', text: 'Accept the 25% wage demand to end the strike quickly and pass costs to customers.', hidden_outcome: { db_change: 15, fv_impact_percent: -18, is_optimal: false, functional_consequence: 'Sets precedent for future negotiations and may not be sustainable' } }
    ],
    optimal_rationale: 'Good-faith negotiation that addresses legitimate worker concerns while maintaining business viability preserves both relationships and reputation.',
    tags: ['labor', 'hospitality', 'negotiations', 'crisis_management', 'luxury']
  },
  {
    template_id: 'CONS_004',
    sector: 'CONSUMER_STAPLES',
    sub_sector: 'FOOD_BEVERAGE',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'SUSTAINABLE PACKAGING TRANSITION',
    narrative_template: `Your {country} food and beverage company is under pressure to eliminate single-use plastic packaging. Consumer surveys show 70% prefer sustainable options, but sustainable packaging costs 40% more and has shorter shelf life.

Major retailers have announced they will prioritize brands with sustainable packaging in store placement. Your main competitor has announced a 2-year transition plan. Environmental groups are ranking companies on packaging sustainability.

Your current plastic supplier offers significant volume discounts that would be lost in a transition.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Commit to accelerated sustainable packaging transition with innovation investment in extended shelf life solutions.', hidden_outcome: { db_change: 30, fv_impact_percent: -8, is_optimal: true, functional_consequence: 'Positions as sustainability leader and maintains retailer relationships' } },
      { id: 'B', text: 'Match competitor timeline to avoid being last but minimize investment ahead of regulatory requirements.', hidden_outcome: { db_change: 18, fv_impact_percent: -3, is_optimal: false, functional_consequence: 'Adequate but doesn\'t create differentiation' } },
      { id: 'C', text: 'Focus on plastic recycling programs and recyclable packaging rather than eliminating plastic.', hidden_outcome: { db_change: 12, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'May be seen as insufficient given industry direction' } }
    ],
    optimal_rationale: 'Accelerated transition with innovation investment creates competitive advantage as sustainable packaging becomes table stakes.',
    tags: ['sustainability', 'packaging', 'food_beverage', 'ESG', 'retail']
  },
  {
    template_id: 'CONS_005',
    sector: 'CONSUMER_DISCRETIONARY',
    sub_sector: 'AUTOMOTIVE',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'AUTONOMOUS VEHICLE LIABILITY FRAMEWORK',
    narrative_template: `Your {country} automotive company is launching its first Level 4 autonomous vehicle. Testing has shown the system is 5x safer than human drivers, but edge cases remain where the AI makes decisions that could result in passenger or pedestrian harm.

{country}'s legal framework for autonomous vehicle liability is unclear. Insurance providers want explicit allocation of responsibility. Consumer surveys show both enthusiasm and concern about safety. A competitor recently faced massive negative publicity after an autonomous vehicle fatality.

Your board wants clear liability limits before launch.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Accept manufacturer liability for autonomous mode decisions and build comprehensive insurance and safety disclosure.', strategy_reference: 'Similar to Volvo\'s autonomous liability commitment', hidden_outcome: { db_change: 32, fv_impact_percent: -10, is_optimal: true, functional_consequence: 'Demonstrates confidence in technology and builds consumer trust' } },
      { id: 'B', text: 'Require drivers to maintain readiness to assume control and attribute liability to driver inattention.', hidden_outcome: { db_change: 5, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Undermines value proposition of autonomous technology' } },
      { id: 'C', text: 'Delay launch until regulatory clarity, allowing competitors to establish market and liability precedents.', hidden_outcome: { db_change: 15, fv_impact_percent: -15, is_optimal: false, functional_consequence: 'Cautious but cedes first-mover advantage' } }
    ],
    optimal_rationale: 'Accepting manufacturer liability for autonomous decisions demonstrates confidence in the technology and is essential for consumer adoption.',
    tags: ['autonomous_vehicles', 'liability', 'automotive', 'innovation', 'safety']
  },
  {
    template_id: 'CONS_006',
    sector: 'CONSUMER_STAPLES',
    sub_sector: 'PERSONAL_PRODUCTS',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'INFLUENCER PARTNERSHIP SCANDAL',
    narrative_template: `Your {country} beauty brand's top influencer partner (15 million followers, driving 30% of online sales) has been publicly accused of racist remarks and workplace harassment. Video evidence is circulating widely. Other brand partners are rapidly distancing themselves.

The influencer has an exclusive 2-year contract worth {currency_symbol}25 million with early termination penalties. Your target demographic is highly values-driven, and social media reactions are intensifying hourly. The influencer's team is requesting a 24-hour delay before any public statement.

Your CMO believes waiting will allow the news cycle to move on. Your head of brand believes immediate action is essential.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Immediately terminate the partnership and issue a public statement aligned with your brand values.', hidden_outcome: { db_change: 35, fv_impact_percent: -20, is_optimal: true, functional_consequence: 'Short-term revenue hit but protects brand integrity and resonates with values-driven consumers' } },
      { id: 'B', text: 'Pause the partnership pending investigation, avoiding definitive action until facts are clearer.', hidden_outcome: { db_change: 10, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'May be seen as indecisive or prioritizing contract over values' } },
      { id: 'C', text: 'Allow the influencer 24 hours to respond before deciding, honoring the relationship.', hidden_outcome: { db_change: -15, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Delay in clear-cut situation appears to condone behavior' } }
    ],
    optimal_rationale: 'In influencer scandals with clear evidence, immediate decisive action aligned with brand values is essential. The cost of association far exceeds contract termination costs.',
    tags: ['influencer', 'brand_crisis', 'values', 'social_media', 'reputation']
  }
];
