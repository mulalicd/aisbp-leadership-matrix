import { ChallengeTemplate } from './index';

export const communicationsTemplates: ChallengeTemplate[] = [
  {
    template_id: 'COMM_001',
    sector: 'COMMUNICATION_SERVICES',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'CONTENT MODERATION CRISIS',
    narrative_template: `Your {country} social media platform is under fire for hosting harmful content. Regulators threaten fines, advertisers are pausing campaigns, but aggressive moderation could alienate your user base and face free speech criticism.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Invest heavily in AI moderation with human review and transparent appeals.', hidden_outcome: { db_change: 28, fv_impact_percent: -10, is_optimal: true, functional_consequence: 'Builds trust with all stakeholders' } },
      { id: 'B', text: 'Implement strict automated moderation to satisfy regulators quickly.', hidden_outcome: { db_change: 12, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Creates false positive issues' } },
      { id: 'C', text: 'Resist regulatory pressure and defend open platform principles.', hidden_outcome: { db_change: -15, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Legal risk and advertiser exodus' } }
    ],
    optimal_rationale: 'Balanced moderation with transparency addresses concerns from all sides while protecting platform value.',
    tags: ['content_moderation', 'social_media', 'regulatory']
  },
  {
    template_id: 'COMM_002',
    sector: 'COMMUNICATION_SERVICES',
    sub_sector: 'TELECOM',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: '5G SPECTRUM AUCTION STRATEGY',
    narrative_template: `Your {country} telecom company must decide how aggressively to bid in the upcoming 5G spectrum auction. Winning premium spectrum would secure network leadership for a decade, but aggressive bidding could require {currency_symbol}15 billion in debt and strain your balance sheet.

Your two main competitors have announced war chests for aggressive bidding. Industry analysts suggest the auction could become a "winner's curse" situation where the victor overpays. Your largest institutional investors have expressed concern about overleveraging.

New satellite-based competitors are emerging that may disrupt traditional spectrum economics within 5-7 years.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Bid strategically for high-value urban spectrum while partnering with regional players for rural coverage.', hidden_outcome: { db_change: 32, fv_impact_percent: -8, is_optimal: true, functional_consequence: 'Balances competitive positioning with financial discipline' } },
      { id: 'B', text: 'Bid aggressively to win premium nationwide spectrum regardless of cost.', hidden_outcome: { db_change: 18, fv_impact_percent: -25, is_optimal: false, functional_consequence: 'May win but financial strain limits investment in network buildout' } },
      { id: 'C', text: 'Limit bidding and focus on network sharing agreements with auction winners.', hidden_outcome: { db_change: 15, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'Preserves capital but may become dependent on competitors' } },
      { id: 'D', text: 'Invest in satellite technology partnerships as alternative to expensive spectrum.', hidden_outcome: { db_change: 22, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Innovative hedge but technology timeline uncertain' } }
    ],
    optimal_rationale: 'Strategic spectrum acquisition focused on highest-value markets with partnership strategies for coverage balances competitive positioning with financial sustainability.',
    tags: ['5G', 'spectrum', 'telecom', 'auctions', 'investment']
  },
  {
    template_id: 'COMM_003',
    sector: 'COMMUNICATION_SERVICES',
    sub_sector: 'MEDIA',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'STREAMING SERVICE SUBSCRIBER DECLINE',
    narrative_template: `Your {country} streaming service has lost 2 million subscribers over the past quarter amid intensifying competition. Content costs have risen 40% while subscriber revenue is flat. Analysts are questioning whether your standalone streaming strategy is viable.

Your original content investments are producing award-winning shows but not translating to subscriber growth. A competitor has offered a merger that would create scale but eliminate your brand. Your board is divided on whether streaming can ever be profitable standalone.

Ad-supported tiers could generate additional revenue but may accelerate premium subscriber churn.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Launch an ad-supported tier with significantly lower pricing while maintaining premium tier exclusives.', strategy_reference: 'Similar to Netflix\'s ad tier launch', hidden_outcome: { db_change: 28, fv_impact_percent: 8, is_optimal: true, functional_consequence: 'Expands addressable market while maintaining premium positioning' } },
      { id: 'B', text: 'Double down on premium content investment to differentiate and win back subscribers.', hidden_outcome: { db_change: 15, fv_impact_percent: -18, is_optimal: false, functional_consequence: 'Costly approach that doesn\'t address fundamental market dynamics' } },
      { id: 'C', text: 'Engage seriously with merger discussions to create a stronger combined offering.', hidden_outcome: { db_change: 20, fv_impact_percent: 15, is_optimal: false, functional_consequence: 'May maximize shareholder value but eliminates independent brand' } }
    ],
    optimal_rationale: 'Ad-supported tiers expand the addressable market and create a sustainable business model without abandoning premium positioning.',
    tags: ['streaming', 'media', 'subscriptions', 'advertising', 'competition']
  },
  {
    template_id: 'COMM_004',
    sector: 'COMMUNICATION_SERVICES',
    sub_sector: 'ADVERTISING',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'PRIVACY REGULATION ADAPTATION',
    narrative_template: `New privacy regulations in {country} will eliminate third-party cookie tracking, which drives 60% of your digital advertising platform's revenue. The regulations take effect in 18 months. Your engineering team has proposed a first-party data solution that requires significant advertiser and publisher cooperation.

Major advertisers are demanding clarity on your post-cookie strategy before renewing contracts worth {currency_symbol}800 million. Your largest competitor claims to have a privacy-preserving solution ready for launch. Industry coalitions are forming to develop common standards.

Your privacy team believes aggressive first-party data collection could create its own regulatory concerns.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Lead development of privacy-preserving industry standards while building first-party data capabilities.', hidden_outcome: { db_change: 32, fv_impact_percent: -5, is_optimal: true, functional_consequence: 'Positions as industry leader while building sustainable future model' } },
      { id: 'B', text: 'Acquire a contextual advertising company to reduce dependence on behavioral targeting.', hidden_outcome: { db_change: 22, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Diversifies but contextual doesn\'t fully replace behavioral performance' } },
      { id: 'C', text: 'Wait for industry standards to emerge and fast-follow the winning approach.', hidden_outcome: { db_change: 10, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Reduces risk but cedes leadership to competitors' } }
    ],
    optimal_rationale: 'Leading industry standard development positions the company to shape the post-cookie advertising ecosystem while building required technical capabilities.',
    tags: ['privacy', 'advertising', 'digital', 'regulatory', 'cookies']
  },
  {
    template_id: 'COMM_005',
    sector: 'COMMUNICATION_SERVICES',
    sub_sector: 'GAMING',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'LOOT BOX GAMBLING CONTROVERSY',
    narrative_template: `Your {country} gaming company's most profitable title generates 70% of revenue from randomized loot boxes. A parliamentary investigation has classified loot boxes as gambling, recommending they be banned for players under 18 and require age verification for adults.

Player surveys show loot box purchasers are 15% of players but generate 80% of revenue. Your stock has dropped 25% on the regulatory news. Alternative monetization models (battle passes, cosmetic stores) generate significantly less revenue per player.

The investigation also revealed that your internal research showed loot boxes used similar psychological mechanisms to gambling machines.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Proactively remove loot boxes for minors, implement spending limits, and pivot to transparent monetization.', hidden_outcome: { db_change: 35, fv_impact_percent: -30, is_optimal: true, functional_consequence: 'Massive revenue hit but protects long-term brand and avoids regulatory action' } },
      { id: 'B', text: 'Implement age verification and spending limits while maintaining loot box mechanics for adults.', hidden_outcome: { db_change: 20, fv_impact_percent: -15, is_optimal: false, functional_consequence: 'Compliance-focused but doesn\'t address ethical concerns' } },
      { id: 'C', text: 'Lobby against the regulations while slowly transitioning to alternative monetization.', hidden_outcome: { db_change: 5, fv_impact_percent: -10, is_optimal: false, functional_consequence: 'Delays inevitable and damages reputation further' } },
      { id: 'D', text: 'Sell the title to a company willing to maintain loot boxes and focus on new games with different monetization.', hidden_outcome: { db_change: 15, fv_impact_percent: 10, is_optimal: false, functional_consequence: 'Exits problem but may face criticism for passing harm to others' } }
    ],
    optimal_rationale: 'Proactive removal of controversial mechanics demonstrates corporate responsibility and protects long-term brand value in an industry under increasing regulatory scrutiny.',
    tags: ['gaming', 'loot_boxes', 'gambling', 'ethics', 'regulatory']
  }
];
