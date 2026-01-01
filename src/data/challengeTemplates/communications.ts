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
  }
];
