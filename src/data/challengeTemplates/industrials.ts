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
  },
  {
    template_id: 'IND_002',
    sector: 'INDUSTRIALS',
    sub_sector: 'AEROSPACE',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'AIRCRAFT CERTIFICATION SAFETY CONFLICT',
    narrative_template: `Your {country} aerospace company's new aircraft model is in final certification. Internal testing has revealed a potential flight control software issue that appears in 1-in-50,000 flight simulations. Your engineering team is divided on whether it represents a real risk.

The certification deadline is in 45 days. Delay would cost {currency_symbol}400 million and breach contracts with 3 major airlines. The {country} aviation regulator has not identified the issue in their testing. Your chief safety officer has submitted a formal internal objection.

A competitor's similar aircraft recently received certification, and airlines are eager to receive their first deliveries.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Delay certification to conduct comprehensive additional testing and resolve the software concern completely.', strategy_reference: 'Learning from Boeing 737 MAX crisis lessons', hidden_outcome: { db_change: 35, fv_impact_percent: -30, is_optimal: true, functional_consequence: 'Massive short-term cost but protects lives and company long-term' } },
      { id: 'B', text: 'Proceed with certification while implementing additional pilot training to mitigate the software scenario.', hidden_outcome: { db_change: -40, fv_impact_percent: 15, is_optimal: false, functional_consequence: 'Catastrophic risk - pilot training cannot adequately compensate for software failures' } },
      { id: 'C', text: 'Disclose the internal debate to regulators and request their determination on certification readiness.', hidden_outcome: { db_change: 25, fv_impact_percent: -20, is_optimal: false, functional_consequence: 'Appropriate transparency but abdicates engineering leadership' } },
      { id: 'D', text: 'Implement a software patch and conduct expedited testing to meet the deadline.', hidden_outcome: { db_change: 15, fv_impact_percent: -10, is_optimal: false, functional_consequence: 'Rushed fix may introduce new issues; root cause may not be addressed' } }
    ],
    optimal_rationale: 'In aviation, there is no acceptable level of known safety risk. The Boeing 737 MAX disasters demonstrated that schedule pressure cannot override safety concerns.',
    tags: ['aerospace', 'safety', 'certification', 'regulatory', 'crisis']
  },
  {
    template_id: 'IND_003',
    sector: 'INDUSTRIALS',
    sub_sector: 'CONSTRUCTION',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'SUSTAINABLE BUILDING MATERIALS TRANSITION',
    narrative_template: `Your {country} construction company has been offered a major government contract that requires 80% sustainable building materials. Your current supply chain only supports 35% sustainable materials. The contract is worth {currency_symbol}180 million over 3 years.

Transitioning suppliers would increase costs by 25% and require 6 months of qualification testing. Your competitors have already begun sustainability transitions. The government has indicated this contract will serve as a model for future procurement.

Your largest current supplier has threatened to end the relationship if you diversify.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Accept the contract and accelerate sustainable supplier transition, investing in long-term capability.', hidden_outcome: { db_change: 30, fv_impact_percent: -5, is_optimal: true, functional_consequence: 'Positions company for future contracts and market direction' } },
      { id: 'B', text: 'Negotiate modified sustainability requirements that match current capabilities.', hidden_outcome: { db_change: 18, fv_impact_percent: 5, is_optimal: false, functional_consequence: 'May work short-term but doesn\'t build required capabilities' } },
      { id: 'C', text: 'Decline the contract and focus on private sector work without sustainability requirements.', hidden_outcome: { db_change: 12, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Avoids transition cost but cedes growing market segment' } }
    ],
    optimal_rationale: 'Government contracts often signal future market direction. Early investment in sustainability capabilities creates competitive advantage.',
    tags: ['construction', 'sustainability', 'government_contracts', 'supply_chain']
  },
  {
    template_id: 'IND_004',
    sector: 'INDUSTRIALS',
    sub_sector: 'TRANSPORTATION',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'ELECTRIC VEHICLE FLEET CONVERSION',
    narrative_template: `Your {country} logistics company operates 2,500 delivery vehicles. Electric vehicle technology has matured enough for your urban routes (60% of operations), but rural routes remain challenging. Complete fleet conversion would cost {currency_symbol}120 million.

{country} is implementing low-emission zones in major cities starting next year. Diesel vehicles will face increasing restrictions and fees. Your drivers union has concerns about EV range and charging infrastructure.

A major e-commerce customer has announced they will only work with carbon-neutral logistics providers by 2027.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Convert urban fleet to EV immediately while piloting hydrogen/EV solutions for rural routes.', strategy_reference: 'Similar to Amazon\'s phased fleet electrification strategy', hidden_outcome: { db_change: 28, fv_impact_percent: -12, is_optimal: true, functional_consequence: 'Addresses regulatory requirements while managing technical uncertainty' } },
      { id: 'B', text: 'Full fleet conversion to electric, investing heavily in charging infrastructure for all routes.', hidden_outcome: { db_change: 20, fv_impact_percent: -25, is_optimal: false, functional_consequence: 'Aggressive but may face operational challenges on rural routes' } },
      { id: 'C', text: 'Delay conversion and focus on newer diesel technology that meets emission standards.', hidden_outcome: { db_change: 10, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Short-term savings but risks customer loss and regulatory obsolescence' } }
    ],
    optimal_rationale: 'Phased electrification addresses immediate regulatory and customer requirements while managing technical risk in challenging applications.',
    tags: ['logistics', 'electric_vehicles', 'sustainability', 'fleet_management']
  },
  {
    template_id: 'IND_005',
    sector: 'INDUSTRIALS',
    sub_sector: 'MACHINERY',
    difficulty: 'LEADER_EXPERT',
    urgency: 'HIGH',
    title_template: 'INDUSTRIAL IOT SECURITY VULNERABILITY',
    narrative_template: `Your {country} industrial equipment company's IoT-connected machinery has been identified as vulnerable to cyberattack. A security researcher has demonstrated that hackers could remotely manipulate operating parameters on 12,000 machines deployed globally in manufacturing facilities.

No attacks have occurred yet, but the researcher will present findings at a security conference in 30 days. A complete security patch requires firmware updates that must be installed on-site, taking 6 months to complete. Your customers include defense contractors and critical infrastructure operators.

Liability insurance costs will increase 400% if the vulnerability becomes public without remediation.`,
    injection_variables: ['country', 'currency_symbol'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Immediately disclose to all customers, provide temporary network isolation guidance, and deploy emergency patch team.', hidden_outcome: { db_change: 32, fv_impact_percent: -18, is_optimal: true, functional_consequence: 'Transparent response protects customers and limits liability' } },
      { id: 'B', text: 'Negotiate with the researcher to delay disclosure while accelerating patch deployment.', hidden_outcome: { db_change: 15, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Buys time but creates ethical concerns and legal exposure' } },
      { id: 'C', text: 'Focus remediation on highest-risk customers (defense, infrastructure) while developing broader rollout plan.', hidden_outcome: { db_change: 20, fv_impact_percent: -12, is_optimal: false, functional_consequence: 'Prioritization makes sense but non-priority customers remain exposed' } },
      { id: 'D', text: 'Announce a next-generation secure product line and offer discounted upgrades to affected customers.', hidden_outcome: { db_change: 10, fv_impact_percent: -25, is_optimal: false, functional_consequence: 'Doesn\'t address immediate vulnerability; appears to profit from own failure' } }
    ],
    optimal_rationale: 'Immediate transparent disclosure with actionable mitigation guidance is the ethical and legally prudent response to IoT security vulnerabilities.',
    tags: ['IoT', 'cybersecurity', 'manufacturing', 'disclosure', 'liability']
  },
  {
    template_id: 'IND_006',
    sector: 'INDUSTRIALS',
    sub_sector: 'AEROSPACE',
    difficulty: 'MEDIUM',
    urgency: 'MEDIUM',
    title_template: 'DEFENSE CONTRACT ETHICAL DILEMMA',
    narrative_template: `Your {country} aerospace company has been offered a {currency_symbol}500 million contract to develop drone technology for a foreign government with a controversial human rights record. The contract would secure 1,500 jobs for 5 years and utilize underused manufacturing capacity.

Several employees have voiced ethical objections, and two senior engineers have threatened resignation. Your company's ESG commitments include human rights due diligence. The foreign government has indicated that declining will end all commercial relationships.

Your board of directors is divided, and major institutional investors are inquiring about your position.`,
    injection_variables: ['country', 'currency_symbol', 'foreign_country'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Decline the contract, publicly affirming your human rights commitments, and explore alternative contracts.', hidden_outcome: { db_change: 28, fv_impact_percent: -15, is_optimal: true, functional_consequence: 'Protects reputation and aligns actions with stated values' } },
      { id: 'B', text: 'Accept with strict end-use monitoring requirements and human rights safeguards in the contract.', hidden_outcome: { db_change: 15, fv_impact_percent: 8, is_optimal: false, functional_consequence: 'Monitoring rarely prevents misuse; reputation risk remains' } },
      { id: 'C', text: 'Request an independent human rights assessment before making a decision.', hidden_outcome: { db_change: 20, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Due diligence is appropriate but may delay decision and not change outcome' } }
    ],
    optimal_rationale: 'When contracts conflict with stated human rights commitments, declining is often the only option that maintains corporate integrity and stakeholder trust.',
    tags: ['defense', 'ethics', 'human_rights', 'ESG', 'aerospace']
  }
];
