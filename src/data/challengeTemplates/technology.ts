import { ChallengeTemplate } from './index';

export const technologyTemplates: ChallengeTemplate[] = [
  {
    template_id: 'TECH_001',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'SOFTWARE',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'CRITICAL SECURITY VULNERABILITY DISCLOSURE',
    narrative_template: `Your {country}-based SaaS company has discovered a critical security vulnerability in your core product that affects 15,000 enterprise customers. The vulnerability could allow unauthorized access to customer data, though there's no evidence of exploitation yet.

Your security team estimates a patch will take 7-10 days to develop and test properly. Immediate disclosure would alert potential attackers, but delayed disclosure could violate {country}'s data protection regulations if a breach occurs. Your largest customer, a government agency, has contractual notification requirements.

A security researcher has independently discovered the same vulnerability and has given you 14 days before public disclosure.`,
    injection_variables: ['country', 'regulatory_body', 'customer_count', 'product_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Immediate private disclosure to all customers with specific mitigation steps while racing to complete the patch.',
        strategy_reference: 'Similar to Microsoft\'s coordinated disclosure practices under Brad Smith',
        hidden_outcome: {
          db_change: 30,
          fv_impact_percent: -5,
          is_optimal: true,
          functional_consequence: 'Transparent approach builds trust and gives customers agency in protecting themselves'
        }
      },
      {
        id: 'B',
        text: 'Work with the security researcher to extend the deadline and quietly deploy a partial mitigation immediately.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: 2,
          is_optimal: false,
          functional_consequence: 'Buys time but creates liability if breach occurs before full disclosure'
        }
      },
      {
        id: 'C',
        text: 'Focus all engineering resources on the patch, aiming for 5-day delivery, then disclose after the fix is ready.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Rushed development may introduce new issues; regulatory risk if breach occurs'
        }
      }
    ],
    optimal_rationale: 'Immediate transparent disclosure with mitigation guidance respects customer agency, meets regulatory obligations, and builds long-term trust even though short-term disruption is higher.',
    tags: ['cybersecurity', 'disclosure', 'compliance', 'customer_trust', 'SaaS']
  },
  {
    template_id: 'TECH_002',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'AI_ML',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'AI MODEL BIAS DISCOVERY',
    narrative_template: `Your {country} AI company's flagship machine learning model - used by 200+ enterprises for hiring decisions - has been found to exhibit significant demographic bias. Independent testing shows the model rejects candidates from certain ethnic backgrounds at 2.3x the rate of others.

The model is generating ${'{currency_symbol}'}45 million in annual recurring revenue. Clients include major corporations who could face discrimination lawsuits if this becomes public. Your data science team believes they can retrain the model in 4-6 weeks, but the new model's accuracy may decrease by 15%.

An employee has leaked internal emails discussing the bias to a journalist. You have 48 hours before the story breaks.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'affected_demographics'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Immediately suspend the product, issue full refunds, and announce a complete rebuild with third-party bias auditing.',
        strategy_reference: 'Similar to IBM\'s decision to exit facial recognition over bias concerns',
        hidden_outcome: {
          db_change: 35,
          fv_impact_percent: -40,
          is_optimal: true,
          functional_consequence: 'Massive short-term pain but establishes ethical leadership and may avoid regulatory action'
        }
      },
      {
        id: 'B',
        text: 'Add disclaimer language, offer optional bias testing as a premium service, and accelerate the retraining project.',
        hidden_outcome: {
          db_change: 0,
          fv_impact_percent: -15,
          is_optimal: false,
          functional_consequence: 'Inadequate response that exposes clients to legal risk and damages reputation'
        }
      },
      {
        id: 'C',
        text: 'Proactively contact the journalist, acknowledge the issue, and position the company as leading the solution.',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -25,
          is_optimal: false,
          functional_consequence: 'Better than silence but without product suspension, message lacks credibility'
        }
      },
      {
        id: 'D',
        text: 'Pivot the product to non-hiring use cases while developing an unbiased version for HR applications.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: -20,
          is_optimal: false,
          functional_consequence: 'Avoids core issue and may not satisfy regulators or affected parties'
        }
      }
    ],
    optimal_rationale: 'Full product suspension with commitment to third-party auditing is the only response that adequately addresses the severity of discriminatory AI in hiring decisions.',
    tags: ['AI_ethics', 'bias', 'crisis_management', 'regulatory', 'responsibility']
  },
  {
    template_id: 'TECH_003',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'CLOUD_COMPUTING',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'CLOUD PROVIDER LOCK-IN DECISION',
    narrative_template: `Your {country} startup has been offered an exclusive partnership with a major cloud provider worth ${'{currency_symbol}'}5 million in credits over 3 years, plus co-marketing support. The catch: you must commit to their exclusive ecosystem and migrate away from multi-cloud architecture.

Your CTO warns that this creates dangerous vendor dependency. Your CFO notes that the credits would extend your runway by 18 months. Three of your enterprise customers have expressed preference for multi-cloud flexibility due to their own compliance requirements.

The cloud provider's sales team has indicated this is a limited-time offer that expires in 5 days. A competitor is rumored to be negotiating a similar deal.`,
    injection_variables: ['country', 'currency_symbol', 'cloud_provider', 'startup_stage'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Accept the partnership but negotiate a 2-year exit clause and maintain abstraction layers in your architecture.',
        strategy_reference: 'Similar to how Spotify maintained AWS flexibility while leveraging Google Cloud',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: 12,
          is_optimal: true,
          functional_consequence: 'Captures benefits while preserving strategic flexibility'
        }
      },
      {
        id: 'B',
        text: 'Decline the exclusive deal and maintain multi-cloud architecture to preserve enterprise customer optionality.',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -5,
          is_optimal: false,
          functional_consequence: 'Principled but may cost significant runway during critical growth phase'
        }
      },
      {
        id: 'C',
        text: 'Counter-propose a non-exclusive partnership with reduced credits but without architecture constraints.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: 5,
          is_optimal: false,
          functional_consequence: 'May work but cloud provider typically prefers exclusive arrangements'
        }
      }
    ],
    optimal_rationale: 'Negotiating exit clauses and maintaining abstraction layers captures the financial benefits while preserving strategic flexibility - the best of both worlds.',
    tags: ['cloud', 'vendor_lock_in', 'partnerships', 'architecture', 'fundraising']
  },
  {
    template_id: 'TECH_004',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'CYBERSECURITY',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'RANSOMWARE ATTACK RESPONSE',
    narrative_template: `Your {country} technology company has been hit by a sophisticated ransomware attack. Attackers have encrypted critical systems and are demanding ${'{currency_symbol}'}5 million in cryptocurrency. They claim to have exfiltrated 2TB of customer data and will publish it in 72 hours if the ransom isn't paid.

Your incident response team has isolated the affected systems, but business operations are 80% impacted. Recovery from backups would take 3-4 weeks and may have 48-hour data gaps. Your cyber insurance covers ${'{currency_symbol}'}2 million of the ransom but paying may violate {country}'s sanctions regulations depending on the attacker's identity.

Three major customers are demanding immediate updates, and your stock price has dropped 15% on rumors of the attack.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'customer_count'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Do not pay the ransom. Focus on recovery from backups, engage law enforcement, and provide full transparency to stakeholders.',
        strategy_reference: 'Similar to Norsk Hydro\'s response to their 2019 attack',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: -25,
          is_optimal: true,
          functional_consequence: 'Painful recovery but maintains ethical stance and doesn\'t fund criminal enterprises'
        }
      },
      {
        id: 'B',
        text: 'Pay the ransom through a third-party negotiator to recover quickly and minimize customer impact.',
        hidden_outcome: {
          db_change: 5,
          fv_impact_percent: -15,
          is_optimal: false,
          functional_consequence: 'Quick resolution but funds criminals, may invite future attacks, and creates legal risk'
        }
      },
      {
        id: 'C',
        text: 'Negotiate to buy time while racing to recover from backups and assessing the leaked data risk.',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -18,
          is_optimal: false,
          functional_consequence: 'Tactical approach but attackers may not cooperate and trust is damaged'
        }
      },
      {
        id: 'D',
        text: 'Engage a specialist firm to trace the attackers and attempt counter-operations while managing public communications.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: -22,
          is_optimal: false,
          functional_consequence: 'Counter-operations rarely succeed and may escalate the situation'
        }
      }
    ],
    optimal_rationale: 'Not paying ransoms is the principled stance that law enforcement advocates. Combined with transparency and robust recovery, it protects long-term reputation and doesn\'t incentivize future attacks.',
    tags: ['ransomware', 'cybersecurity', 'crisis_management', 'ethics', 'business_continuity']
  },
  {
    template_id: 'TECH_005',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'SOFTWARE',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'OPEN SOURCE LICENSE VIOLATION DISCOVERY',
    narrative_template: `Your {country} software company has discovered that a critical component in your flagship product uses open-source code with a copyleft license (GPL). This was introduced by a contractor 2 years ago without proper review. Under GPL terms, your entire codebase may need to be open-sourced.

The affected product generates ${'{currency_symbol}'}12 million in annual revenue. Your legal team believes you have 90 days before the license violation becomes publicly known through a routine code audit by a large enterprise prospect. Rewriting the affected component would take 6 months and ${'{currency_symbol}'}800,000.

The original open-source project maintainers are known to be aggressive in enforcing license compliance.`,
    injection_variables: ['country', 'currency_symbol', 'product_name', 'license_type'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Proactively reach out to the open-source maintainers to negotiate a commercial license or compliance path.',
        strategy_reference: 'Similar to how many companies work with the Linux Foundation on compliance',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: -8,
          is_optimal: true,
          functional_consequence: 'Proactive approach often results in reasonable accommodation and protects reputation'
        }
      },
      {
        id: 'B',
        text: 'Immediately begin the 6-month rewrite project while quietly delaying the enterprise audit.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: -12,
          is_optimal: false,
          functional_consequence: 'Risky delay that could be discovered and damage trust significantly'
        }
      },
      {
        id: 'C',
        text: 'Consult legal counsel about the specific scope of the license requirements - the violation may be narrower than assumed.',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -3,
          is_optimal: false,
          functional_consequence: 'Good due diligence but doesn\'t solve the underlying problem'
        }
      }
    ],
    optimal_rationale: 'Proactive engagement with open-source maintainers often leads to reasonable solutions and demonstrates good faith that protects reputation in the developer community.',
    tags: ['open_source', 'licensing', 'compliance', 'intellectual_property', 'legal']
  },
  {
    template_id: 'TECH_006',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'SEMICONDUCTORS',
    difficulty: 'LEADER_EXPERT',
    urgency: 'HIGH',
    title_template: 'GEOPOLITICAL SUPPLY CHAIN DISRUPTION',
    narrative_template: `Your {country} semiconductor company sources 70% of critical rare earth materials from a region experiencing escalating geopolitical tensions. The {country} government has just announced potential export controls that could take effect in 60 days.

Your 12-month inventory would last only 4 months at current production rates. Alternative suppliers exist but at 3x the cost and 18-month qualification timelines. Your largest customer (40% of revenue) has demanded supply continuity guarantees or they'll dual-source from a competitor.

Intelligence suggests the export controls may be temporary (6-12 months), but there's 40% probability they become permanent. Your CFO warns that building emergency inventory would consume 80% of your cash reserves.`,
    injection_variables: ['country', 'source_region', 'currency_symbol', 'material_type'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Diversify suppliers immediately, accept the cost increase, and pass 50% to customers with transparent communication.',
        strategy_reference: 'Similar to Apple\'s supply chain diversification under Tim Cook',
        hidden_outcome: {
          db_change: 30,
          fv_impact_percent: -15,
          is_optimal: true,
          functional_consequence: 'Builds long-term resilience and maintains customer relationships through transparency'
        }
      },
      {
        id: 'B',
        text: 'Build emergency inventory now and negotiate government subsidies to offset the cash burn.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: -25,
          is_optimal: false,
          functional_consequence: 'Short-term solution that doesn\'t address fundamental supply chain risk'
        }
      },
      {
        id: 'C',
        text: 'Form an industry consortium to jointly qualify alternative suppliers and share qualification costs.',
        hidden_outcome: {
          db_change: 22,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Good long-term approach but too slow for the immediate crisis'
        }
      },
      {
        id: 'D',
        text: 'Invest in recycling technology to recover rare earths from electronic waste, reducing virgin material dependency.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: -10,
          is_optimal: false,
          functional_consequence: 'Innovative but requires years to scale - doesn\'t address immediate threat'
        }
      }
    ],
    optimal_rationale: 'Immediate supplier diversification with transparent customer communication addresses both the crisis and builds long-term supply chain resilience.',
    tags: ['supply_chain', 'geopolitics', 'semiconductors', 'risk_management', 'customer_relations']
  },
  {
    template_id: 'TECH_007',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'IT_SERVICES',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'AI AUTOMATION WORKFORCE TRANSITION',
    narrative_template: `Your {country} IT services company has developed an AI platform that can automate 60% of the work currently done by 5,000 entry-level analysts. The platform would reduce costs by ${'{currency_symbol}'}120 million annually and dramatically improve service quality and speed.

Your workforce is unionized, and the union has threatened strikes if layoffs occur. Your largest client is pressuring you to deploy the AI platform or they'll move to a competitor who already has. Internal surveys show 40% of affected employees would welcome retraining opportunities if offered.

The {country} government is considering new regulations requiring companies to provide 12 months notice before AI-related job displacement.`,
    injection_variables: ['country', 'currency_symbol', 'employee_count', 'union_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Implement a 3-year gradual transition with full retraining programs, internal mobility priority, and voluntary separation packages.',
        strategy_reference: 'Similar to AT&T\'s workforce transformation under Randall Stephenson',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: 8,
          is_optimal: true,
          functional_consequence: 'Balances business necessity with workforce responsibility, building long-term loyalty'
        }
      },
      {
        id: 'B',
        text: 'Deploy AI immediately for new clients only, allowing natural attrition to reduce headcount over time.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: 12,
          is_optimal: false,
          functional_consequence: 'Avoids confrontation but may lose major client and slows transformation'
        }
      },
      {
        id: 'C',
        text: 'Spin off the AI platform as a separate company, creating new high-skill jobs while the legacy business manages decline.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: 5,
          is_optimal: false,
          functional_consequence: 'Creative structure but may be seen as abandoning core workforce'
        }
      }
    ],
    optimal_rationale: 'A gradual, well-supported transition respects workforce dignity while achieving business objectives. Companies that manage AI transitions responsibly build stronger employer brands.',
    tags: ['AI_automation', 'workforce', 'unions', 'transformation', 'social_responsibility']
  },
  {
    template_id: 'TECH_008',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'AI_ML',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'GENERATIVE AI CONTENT POLICY',
    narrative_template: `Your {country} tech company's employees are using generative AI tools for work tasks, from coding to customer communications. Productivity has increased 30%, but legal has flagged concerns about intellectual property, accuracy, and confidentiality of data shared with external AI services.

Your CTO wants to ban all external AI tools immediately. Your head of innovation argues this would make you uncompetitive and frustrate employees. Several competitors have embraced AI tools with mixed results.

A recent incident saw confidential product roadmap information accidentally shared with an AI chatbot.`,
    injection_variables: ['country'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Develop a comprehensive AI use policy with approved tools, training requirements, and data classification guidelines.', hidden_outcome: { db_change: 28, fv_impact_percent: 5, is_optimal: true, functional_consequence: 'Balances innovation with risk management' } },
      { id: 'B', text: 'Ban all external AI tools and accelerate development of internal AI capabilities.', hidden_outcome: { db_change: 15, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Safe but may frustrate employees and slow productivity' } },
      { id: 'C', text: 'Allow unrestricted AI use with employee acknowledgment of risks.', hidden_outcome: { db_change: 8, fv_impact_percent: 12, is_optimal: false, functional_consequence: 'Maximum flexibility but significant IP and legal exposure' } }
    ],
    optimal_rationale: 'A thoughtful AI policy enables productivity benefits while managing genuine risks around IP, accuracy, and data confidentiality.',
    tags: ['generative_AI', 'policy', 'productivity', 'IP_protection', 'innovation']
  },
  {
    template_id: 'TECH_009',
    sector: 'INFORMATION_TECHNOLOGY',
    sub_sector: 'SOFTWARE',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'PLATFORM MIGRATION DEADLINE CRISIS',
    narrative_template: `Your {country} SaaS company must migrate 2,500 enterprise customers from a legacy platform to your new architecture. The migration was promised for completion by year-end, but engineering reports only 40% of customers can be migrated safely by then.

Rushing the remaining 60% risks data integrity issues that could violate {country} data protection laws. Delaying migration will breach contractual commitments to key customers. Your largest customer (15% of revenue) has tied their contract renewal to successful migration.

Competitors are actively approaching your customers citing "platform stability concerns."`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body'],
    max_db_score: 100,
    options: [
      { id: 'A', text: 'Proactively communicate delays to customers, offer compensation, and prioritize safe migration over speed.', strategy_reference: 'Similar to Salesforce deliberate migration approach', hidden_outcome: { db_change: 30, fv_impact_percent: -12, is_optimal: true, functional_consequence: 'Transparency preserves trust; compensation costs less than data incidents' } },
      { id: 'B', text: 'Accelerate migration with additional engineering resources and aggressive timelines.', hidden_outcome: { db_change: 12, fv_impact_percent: -5, is_optimal: false, functional_consequence: 'Meets deadline but risks data issues and team burnout' } },
      { id: 'C', text: 'Prioritize the largest customer and key accounts, allowing others to slip into next year.', hidden_outcome: { db_change: 18, fv_impact_percent: -8, is_optimal: false, functional_consequence: 'Saves key revenue but may create two-tier perception' } }
    ],
    optimal_rationale: 'Proactive transparency about platform migrations builds long-term trust. The cost of data integrity failures far exceeds delay-related compensation.',
    tags: ['platform_migration', 'SaaS', 'customer_communication', 'deadlines', 'trust']
  }
];
