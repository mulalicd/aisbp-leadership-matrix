import { ChallengeTemplate } from './index';

export const healthcareTemplates: ChallengeTemplate[] = [
  {
    template_id: 'HEALTH_001',
    sector: 'HEALTH_CARE',
    sub_sector: 'PHARMACEUTICALS',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'DRUG PRICING ETHICAL CRISIS',
    narrative_template: `Your {country} pharmaceutical company has developed a breakthrough treatment for a rare pediatric disease affecting 5,000 children globally. R&D costs were ${'{currency_symbol}'}2.8 billion over 12 years. Your finance team has calculated the price needed to recoup investment: ${'{currency_symbol}'}850,000 per patient annually.

At this price, most families cannot afford treatment, and many {country} insurance systems refuse to cover it. Patient advocacy groups are mobilizing protests, and legislators are threatening to invoke compulsory licensing. Your investors are demanding returns after years of losses.

A generic manufacturer in another country is offering to produce the drug at ${'{currency_symbol}'}45,000 per year if you license the formula, but this would set precedent affecting your entire pipeline.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'disease_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Implement tiered pricing based on country income levels and establish a compassionate use program for families who can\'t afford treatment.',
        strategy_reference: 'Similar to Gilead\'s approach with Hepatitis C medications',
        hidden_outcome: {
          db_change: 35,
          fv_impact_percent: -15,
          is_optimal: true,
          functional_consequence: 'Balances access with sustainability, protects reputation, avoids regulatory action'
        }
      },
      {
        id: 'B',
        text: 'Maintain the full price but create a robust patient assistance program funded by a portion of profits.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: 5,
          is_optimal: false,
          functional_consequence: 'Appearance of charity rather than addressing core pricing issue'
        }
      },
      {
        id: 'C',
        text: 'License to the generic manufacturer for markets below a GDP threshold while maintaining premium pricing in wealthy countries.',
        hidden_outcome: {
          db_change: 25,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Practical but creates parallel import risks and investor concerns'
        }
      },
      {
        id: 'D',
        text: 'Reduce the price significantly and pursue outcomes-based contracts where payers only pay if treatment is effective.',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: -20,
          is_optimal: false,
          functional_consequence: 'Innovative model but complex to administer and uncertain revenue'
        }
      }
    ],
    optimal_rationale: 'Tiered pricing with compassionate use programs addresses access concerns while maintaining sustainable business model. This approach has become industry standard for rare disease treatments.',
    tags: ['drug_pricing', 'ethics', 'rare_disease', 'access', 'regulatory']
  },
  {
    template_id: 'HEALTH_002',
    sector: 'HEALTH_CARE',
    sub_sector: 'HEALTHCARE_TECHNOLOGY',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'TELEHEALTH DATA PRIVACY BREACH',
    narrative_template: `Your {country} telehealth platform has discovered that a configuration error exposed patient consultation recordings to unauthorized access for 3 weeks. Approximately 45,000 patients may be affected, including sensitive mental health and substance abuse consultations.

{country}'s health data protection laws require notification within 72 hours of discovering a breach. Your legal team believes delaying notification while you complete a full forensic investigation could reduce regulatory penalties, but increases patient harm if the data is misused.

Two healthcare systems representing 30% of your revenue have demanded immediate answers, and your security auditor's report is not expected for another 5 days.`,
    injection_variables: ['country', 'regulatory_body', 'currency_symbol', 'patient_count'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Immediately notify regulators and patients with what you know, commit to updates as investigation proceeds.',
        strategy_reference: 'Similar to HCA Healthcare\'s transparent breach response',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: -12,
          is_optimal: true,
          functional_consequence: 'Meets legal obligations, demonstrates patient-first values, limits long-term damage'
        }
      },
      {
        id: 'B',
        text: 'Wait for the forensic report to provide complete information in a single, comprehensive notification.',
        hidden_outcome: {
          db_change: 5,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Violates notification timeline and appears to prioritize company over patients'
        }
      },
      {
        id: 'C',
        text: 'Notify regulators immediately but delay patient notification until you can offer identity protection services.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: -15,
          is_optimal: false,
          functional_consequence: 'Partial transparency that may be seen as inadequate for sensitive health data'
        }
      }
    ],
    optimal_rationale: 'Immediate transparent notification, even with incomplete information, meets legal requirements and demonstrates that patient welfare is the priority.',
    tags: ['data_breach', 'privacy', 'telehealth', 'regulatory', 'crisis_management']
  },
  {
    template_id: 'HEALTH_003',
    sector: 'HEALTH_CARE',
    sub_sector: 'BIOTECHNOLOGY',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'GENE THERAPY CLINICAL TRIAL DEATH',
    narrative_template: `A patient in your {country} biotech company's Phase 3 gene therapy trial has died. The cause appears related to an immune response to the viral vector used in the therapy. This is the first death in 850 patients treated, and the therapy has shown remarkable efficacy for a previously untreatable condition.

The FDA equivalent in {country} has given you 48 hours to recommend whether to continue, pause, or terminate the trial. Your scientific team believes the death may be due to a pre-existing condition not detected by screening. 200 patients are mid-treatment.

Your company's market cap has dropped ${'{currency_symbol}'}2.3 billion on the news, and patient advocacy groups are demanding the trial continue because it's their only hope.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'condition_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Voluntarily pause the trial pending a complete safety review, while continuing treatment for patients already mid-course.',
        strategy_reference: 'Similar to Bluebird Bio\'s approach to safety signals in gene therapy',
        hidden_outcome: {
          db_change: 30,
          fv_impact_percent: -25,
          is_optimal: true,
          functional_consequence: 'Demonstrates safety commitment, gives time for analysis, protects patients and company'
        }
      },
      {
        id: 'B',
        text: 'Continue the trial with enhanced screening protocols to exclude patients with similar risk factors.',
        hidden_outcome: {
          db_change: 10,
          fv_impact_percent: -10,
          is_optimal: false,
          functional_consequence: 'May not be sufficient to identify root cause; regulatory pushback likely'
        }
      },
      {
        id: 'C',
        text: 'Terminate the trial entirely and pivot to a modified therapy approach with a different viral vector.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: -45,
          is_optimal: false,
          functional_consequence: 'Overreaction that abandons patients and wastes years of development'
        }
      },
      {
        id: 'D',
        text: 'Request an independent safety monitoring board review and abide by their recommendation.',
        hidden_outcome: {
          db_change: 25,
          fv_impact_percent: -20,
          is_optimal: false,
          functional_consequence: 'Appropriate but abdicate leadership; regulators expect company recommendation'
        }
      }
    ],
    optimal_rationale: 'A voluntary pause demonstrates safety leadership while preserving the path forward for a potentially life-saving therapy. It allows time for proper analysis without abandoning patients.',
    tags: ['clinical_trial', 'patient_safety', 'gene_therapy', 'regulatory', 'crisis']
  },
  {
    template_id: 'HEALTH_004',
    sector: 'HEALTH_CARE',
    sub_sector: 'HEALTHCARE_PROVIDERS',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'HOSPITAL CAPACITY CRISIS',
    narrative_template: `Your {country} hospital network is facing a staffing crisis. Nursing vacancies have reached 22%, and remaining staff are burning out with 60+ hour weeks. Patient satisfaction scores have dropped 18 points, and two near-miss safety incidents were reported last week.

Travel nurses could fill gaps at 3x regular salary (${'{currency_symbol}'}8 million monthly), but local staff resent the pay disparity. Your competitor is offering ${'{currency_symbol}'}25,000 signing bonuses to poach your nurses. The {country} nursing board has suggested relaxing credential requirements temporarily.

Your hospital's operating margin is already negative, and the board is reluctant to approve additional staffing costs.`,
    injection_variables: ['country', 'currency_symbol', 'hospital_name', 'nursing_board'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Implement a comprehensive retention package with competitive salaries, wellness programs, and career development.',
        strategy_reference: 'Similar to Cleveland Clinic\'s nurse retention initiatives',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: -15,
          is_optimal: true,
          functional_consequence: 'Addresses root cause, builds long-term workforce stability'
        }
      },
      {
        id: 'B',
        text: 'Bring in travel nurses for immediate relief while developing a longer-term retention strategy.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: -25,
          is_optimal: false,
          functional_consequence: 'Quick fix that may worsen morale and is unsustainably expensive'
        }
      },
      {
        id: 'C',
        text: 'Reduce service lines and patient capacity to match available staff, focusing on highest-margin services.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: 10,
          is_optimal: false,
          functional_consequence: 'Protects margins but harms community access and mission'
        }
      }
    ],
    optimal_rationale: 'Investment in retention addresses the root cause of burnout and pay concerns, building sustainable workforce stability rather than expensive temporary fixes.',
    tags: ['healthcare_workforce', 'staffing', 'burnout', 'patient_safety', 'retention']
  },
  {
    template_id: 'HEALTH_005',
    sector: 'HEALTH_CARE',
    sub_sector: 'HEALTHCARE_EQUIPMENT',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'MEDICAL DEVICE RECALL DECISION',
    narrative_template: `Your {country} medical device company has received 47 field reports of a component failure in your cardiac monitoring device. No patient injuries have occurred yet, but analysis suggests a 2% failure rate that could lead to missed critical alerts.

A voluntary recall would cost ${'{currency_symbol}'}180 million and take 8 months to complete. Your engineering team believes a software update could address 80% of the risk within 2 weeks. The {country} regulator has not yet demanded action but is "monitoring the situation."

Your stock has dropped 8% on rumors of the issue, and a competitor is aggressively approaching your hospital customers.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'device_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Initiate a voluntary recall immediately while offering free loaner devices to maintain patient care.',
        strategy_reference: 'Similar to Medtronic\'s proactive recall practices',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: -22,
          is_optimal: true,
          functional_consequence: 'Protects patients, demonstrates leadership, maintains long-term customer trust'
        }
      },
      {
        id: 'B',
        text: 'Deploy the software update first, monitor results, and recall only if failures continue.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Partial fix that leaves 20% risk; if patient harmed, liability severe'
        }
      },
      {
        id: 'C',
        text: 'Engage the regulator proactively to jointly determine the appropriate response based on risk analysis.',
        hidden_outcome: {
          db_change: 22,
          fv_impact_percent: -12,
          is_optimal: false,
          functional_consequence: 'Collaborative but may be seen as avoiding decision until forced'
        }
      }
    ],
    optimal_rationale: 'Voluntary recall in medical devices is the gold standard response to patient safety concerns. The short-term cost is far outweighed by protecting patients and maintaining regulatory trust.',
    tags: ['medical_device', 'recall', 'patient_safety', 'regulatory', 'reputation']
  },
  {
    template_id: 'HEALTH_006',
    sector: 'HEALTH_CARE',
    sub_sector: 'BIOTECHNOLOGY',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'RESEARCH PARTNERSHIP INTELLECTUAL PROPERTY DISPUTE',
    narrative_template: `Your {country} biotech startup co-developed a promising cancer biomarker with a university research lab. The partnership agreement was informal, and now both parties claim ownership of the key patent. The university is threatening to license the technology to your competitor.

The biomarker is central to your diagnostic platform and ${'{currency_symbol}'}15 million in Series B funding depends on clear IP ownership. Your legal team advises that litigation would cost ${'{currency_symbol}'}3 million and take 2+ years with uncertain outcome.

The university's tech transfer office has indicated they might accept an exclusive license arrangement, but their initial terms include 8% royalties and approval rights over future development.`,
    injection_variables: ['country', 'currency_symbol', 'university_name', 'biomarker_type'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Negotiate a fair exclusive license with reasonable royalties and co-development rights, prioritizing the relationship.',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: 5,
          is_optimal: true,
          functional_consequence: 'Secures IP, maintains academic relationships for future research'
        }
      },
      {
        id: 'B',
        text: 'Pursue litigation to establish clear ownership rights before negotiating.',
        hidden_outcome: {
          db_change: 8,
          fv_impact_percent: -15,
          is_optimal: false,
          functional_consequence: 'Delays fundraising, damages university relationship, uncertain outcome'
        }
      },
      {
        id: 'C',
        text: 'Pivot to develop an alternative biomarker in-house to avoid the IP conflict entirely.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: -25,
          is_optimal: false,
          functional_consequence: 'Delays product by 2+ years, may not replicate the scientific value'
        }
      }
    ],
    optimal_rationale: 'Negotiated licenses preserve valuable academic relationships essential for biotech companies while securing the IP needed for investor confidence.',
    tags: ['intellectual_property', 'partnerships', 'university', 'biotech', 'fundraising']
  }
];
