import { ChallengeTemplate } from './index';

export const financeTemplates: ChallengeTemplate[] = [
  {
    template_id: 'FIN_001',
    sector: 'FINANCIALS',
    sub_sector: 'BANKS',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'DIGITAL BANKING MIGRATION DECISION',
    narrative_template: `Your {country} bank is facing pressure to modernize its core banking infrastructure. Legacy systems are causing operational inefficiencies, and younger customers are demanding mobile-first experiences. The board has allocated ${'{currency_symbol}'}15 million for digital transformation but wants ROI projections within 18 months.

Your CTO proposes a complete system overhaul, while your CFO advocates for incremental updates. Meanwhile, a fintech startup has approached you with a white-label solution that could launch in 6 months. Local regulators in {country} are also tightening digital banking requirements.

Customer satisfaction scores have dropped 12% this quarter, and three key clients representing 8% of deposits have hinted at exploring alternatives if mobile capabilities don't improve.`,
    injection_variables: ['country', 'currency_symbol', 'bank_size', 'regulatory_body'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Commit to the full system overhaul - a 24-month transformation with higher upfront costs but long-term competitive advantage.',
        strategy_reference: 'Similar to DBS Bank\'s complete digital transformation under Piyush Gupta',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -8,
          is_optimal: false,
          functional_consequence: 'Long transformation period causes short-term customer loss but builds strong foundation'
        }
      },
      {
        id: 'B',
        text: 'Adopt the fintech white-label solution for quick wins while planning a phased internal upgrade.',
        strategy_reference: 'Similar to Goldman Sachs Marcus partnership approach',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: 6,
          is_optimal: true,
          functional_consequence: 'Balances speed to market with maintaining strategic control'
        }
      },
      {
        id: 'C',
        text: 'Focus on incremental improvements to existing systems and invest heavily in marketing to retain customers.',
        hidden_outcome: {
          db_change: 12,
          fv_impact_percent: 2,
          is_optimal: false,
          functional_consequence: 'Low risk but fails to address fundamental competitive gap'
        }
      }
    ],
    optimal_rationale: 'The hybrid approach balances immediate customer needs with long-term strategic positioning, minimizing risk while maintaining optionality.',
    tags: ['digital_transformation', 'fintech', 'customer_experience', 'regulatory']
  },
  {
    template_id: 'FIN_002',
    sector: 'FINANCIALS',
    sub_sector: 'CAPITAL_MARKETS',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'ALGORITHMIC TRADING ETHICS CRISIS',
    narrative_template: `Your {country}-based investment firm's proprietary trading algorithm has generated exceptional returns - 340% above benchmark. However, your compliance team has flagged potential concerns: the algorithm may be exploiting a regulatory gray area in {country}'s market surveillance systems.

The strategy is technically legal but ethically questionable. If regulators investigate, they may retroactively classify it as market manipulation. Your largest institutional clients are demanding continued performance, and your top quant team threatens to leave for a competitor if you shut down the strategy.

Yesterday, a financial journalist reached out asking about "unusual trading patterns" your firm may be involved in. You have 48 hours before they publish.`,
    injection_variables: ['country', 'regulatory_body', 'firm_size', 'market_type'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Immediately suspend the algorithm and proactively report to regulators, accepting short-term performance hit.',
        strategy_reference: 'Similar to how Jamie Dimon handled the London Whale disclosure',
        hidden_outcome: {
          db_change: 35,
          fv_impact_percent: -15,
          is_optimal: true,
          functional_consequence: 'Short-term pain but protects long-term reputation and avoids regulatory action'
        }
      },
      {
        id: 'B',
        text: 'Modify the algorithm to eliminate the gray-area behavior while maintaining as much performance as possible.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: -5,
          is_optimal: false,
          functional_consequence: 'Partial fix may not satisfy regulators if investigation occurs'
        }
      },
      {
        id: 'C',
        text: 'Continue operations while your legal team prepares a defensive position, betting regulators won\'t act.',
        hidden_outcome: {
          db_change: -25,
          fv_impact_percent: 8,
          is_optimal: false,
          functional_consequence: 'High risk strategy that could result in severe regulatory penalties'
        }
      },
      {
        id: 'D',
        text: 'Engage the journalist for an exclusive interview, framing your firm as an industry leader in algorithmic innovation.',
        hidden_outcome: {
          db_change: 5,
          fv_impact_percent: -2,
          is_optimal: false,
          functional_consequence: 'PR gamble that could backfire if narrative shifts'
        }
      }
    ],
    optimal_rationale: 'Proactive transparency with regulators, while painful, prevents larger crises and demonstrates leadership integrity - a key differentiator in financial services.',
    tags: ['ethics', 'regulation', 'algorithmic_trading', 'crisis_management']
  },
  {
    template_id: 'FIN_003',
    sector: 'FINANCIALS',
    sub_sector: 'INSURANCE',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'CLIMATE CATASTROPHE EXPOSURE DECISION',
    narrative_template: `Your {country} insurance company faces an existential decision. Climate modeling shows that your coastal property portfolio - representing 35% of premiums - has catastrophic loss probability that's 400% higher than your actuarial models assumed just 5 years ago.

Reinsurance costs have tripled. If you maintain current pricing, you'll be insolvent within 3 years. If you reprice accurately, you'll lose 60% of these customers to competitors who haven't updated their models yet. The {country} government is considering mandatory climate disclosure requirements.

Your board is split: the CFO wants immediate exit from coastal markets, the CEO wants to lobby for government backstops, and your Chief Actuary is proposing a radical new parametric insurance product. Meanwhile, a major hurricane is forecast to hit a heavily insured region next month.`,
    injection_variables: ['country', 'regulatory_body', 'coastal_regions', 'currency_symbol'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Execute a rapid, 18-month exit from high-risk coastal markets while developing new climate-resilient product lines.',
        hidden_outcome: {
          db_change: 25,
          fv_impact_percent: -20,
          is_optimal: false,
          functional_consequence: 'Protects solvency but cedes significant market share to competitors'
        }
      },
      {
        id: 'B',
        text: 'Launch the parametric insurance product as a pilot, repricing gradually while building public awareness about climate risk.',
        strategy_reference: 'Similar to Swiss Re\'s climate adaptation strategy',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: -8,
          is_optimal: true,
          functional_consequence: 'Innovative approach that positions company as climate leader while managing transition'
        }
      },
      {
        id: 'C',
        text: 'Form an industry coalition to lobby for government climate risk backstops and shared reinsurance pools.',
        hidden_outcome: {
          db_change: 15,
          fv_impact_percent: 5,
          is_optimal: false,
          functional_consequence: 'Buys time but depends on political outcomes beyond control'
        }
      },
      {
        id: 'D',
        text: 'Acquire a climate analytics startup to develop proprietary risk models and offer them to competitors as a service.',
        hidden_outcome: {
          db_change: 22,
          fv_impact_percent: -12,
          is_optimal: false,
          functional_consequence: 'Strategic but doesn\'t address immediate portfolio risk'
        }
      }
    ],
    optimal_rationale: 'The parametric insurance innovation addresses both the immediate risk and positions the company as an industry leader in climate adaptation, creating new revenue streams while managing the transition.',
    tags: ['climate_risk', 'insurance', 'innovation', 'existential_risk', 'ESG']
  },
  {
    template_id: 'FIN_004',
    sector: 'FINANCIALS',
    sub_sector: 'FINTECH',
    difficulty: 'BEGINNER',
    urgency: 'MEDIUM',
    title_template: 'PAYMENT PLATFORM FRAUD SPIKE',
    narrative_template: `Your {country} digital payments startup has experienced a 500% increase in fraudulent transactions over the past month. While your machine learning fraud detection catches 94% of fraudulent attempts, the 6% that slip through are costing ${'{currency_symbol}'}2.3 million monthly and damaging merchant relationships.

Your engineering team can deploy a more aggressive model that would catch 99% of fraud but would also block 12% of legitimate transactions. Your largest merchant partner has threatened to switch providers if fraud losses continue.

A competitor just announced they've eliminated fraud liability for merchants entirely - a move that's winning them market share but is likely unsustainable.`,
    injection_variables: ['country', 'currency_symbol', 'merchant_count', 'transaction_volume'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Deploy the aggressive fraud model and invest in customer support to manually review blocked legitimate transactions.',
        hidden_outcome: {
          db_change: 22,
          fv_impact_percent: 3,
          is_optimal: true,
          functional_consequence: 'Balances fraud prevention with customer experience through human review'
        }
      },
      {
        id: 'B',
        text: 'Match the competitor\'s zero-liability guarantee to retain merchants while absorbing fraud losses temporarily.',
        hidden_outcome: {
          db_change: 8,
          fv_impact_percent: -18,
          is_optimal: false,
          functional_consequence: 'Unsustainable approach that burns cash without solving root problem'
        }
      },
      {
        id: 'C',
        text: 'Implement tiered fraud protection - premium merchants get better coverage, others accept shared liability.',
        hidden_outcome: {
          db_change: 18,
          fv_impact_percent: 6,
          is_optimal: false,
          functional_consequence: 'Creates two-tier service that may alienate smaller merchants'
        }
      }
    ],
    optimal_rationale: 'Combining aggressive automation with human review provides the best customer experience while effectively managing fraud risk.',
    tags: ['fraud', 'fintech', 'machine_learning', 'customer_experience']
  },
  {
    template_id: 'FIN_005',
    sector: 'FINANCIALS',
    sub_sector: 'BANKS',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'WHISTLEBLOWER COMPLIANCE DILEMMA',
    narrative_template: `A senior compliance officer at your {country} bank has filed an internal whistleblower complaint alleging that the retail lending division has been systematically approving loans that violate {country}'s consumer protection regulations. The officer claims this has been happening for 18 months with implicit knowledge from division leadership.

Initial investigation confirms some irregularities. The lending division generates 40% of your profits and the division head is a 25-year veteran with strong board relationships. The whistleblower has retained outside counsel and explicitly stated they will go to regulators if "adequate action" isn't taken within 30 days.

Your general counsel advises that early self-reporting could reduce potential penalties by 50%, but would trigger immediate regulatory scrutiny of all lending practices.`,
    injection_variables: ['country', 'regulatory_body', 'bank_name', 'currency_symbol'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Immediately self-report to regulators, suspend implicated executives, and launch a comprehensive third-party audit.',
        strategy_reference: 'Similar to Wells Fargo\'s eventual response to the fake accounts scandal',
        hidden_outcome: {
          db_change: 30,
          fv_impact_percent: -22,
          is_optimal: true,
          functional_consequence: 'Painful but necessary - demonstrates commitment to compliance and limits regulatory penalties'
        }
      },
      {
        id: 'B',
        text: 'Conduct a quiet internal investigation, remediate issues, and report only if legally required.',
        hidden_outcome: {
          db_change: -15,
          fv_impact_percent: 5,
          is_optimal: false,
          functional_consequence: 'High risk - if whistleblower goes external, penalties double and trust is destroyed'
        }
      },
      {
        id: 'C',
        text: 'Negotiate with the whistleblower for a delayed timeline while implementing corrective measures.',
        hidden_outcome: {
          db_change: 10,
          fv_impact_percent: -5,
          is_optimal: false,
          functional_consequence: 'Buying time but creates appearance of cover-up if it becomes public'
        }
      }
    ],
    optimal_rationale: 'Self-reporting and decisive action, while expensive, protects the institution from much larger penalties and reputational damage that would result from appearing to cover up misconduct.',
    tags: ['compliance', 'whistleblower', 'ethics', 'regulatory', 'crisis_management']
  },
  {
    template_id: 'FIN_006',
    sector: 'FINANCIALS',
    sub_sector: 'FINTECH',
    difficulty: 'LEADER_EXPERT',
    urgency: 'CRITICAL',
    title_template: 'CRYPTOCURRENCY TREASURY DECISION',
    narrative_template: `Your {country}-based fintech company has ${'{currency_symbol}'}500 million in cash reserves. Your CFO is proposing to allocate 15% to Bitcoin as an inflation hedge, citing MicroStrategy's approach. However, {country}'s financial regulators have issued warnings about corporate cryptocurrency holdings.

Your institutional investors are split - tech-forward VCs support the move, while traditional pension funds threaten to divest if you "gamble with treasury assets." The CEO of your largest enterprise client has explicitly said they would reconsider the partnership if you "become a crypto company."

Bitcoin has dropped 25% in the past month, which your CFO argues creates a buying opportunity. Your auditors have flagged significant accounting complexity.`,
    injection_variables: ['country', 'currency_symbol', 'company_valuation', 'regulatory_body'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Proceed with a smaller 5% Bitcoin allocation, framing it as innovation R&D rather than treasury management.',
        hidden_outcome: {
          db_change: 20,
          fv_impact_percent: -5,
          is_optimal: false,
          functional_consequence: 'Compromise that may satisfy no one fully'
        }
      },
      {
        id: 'B',
        text: 'Reject cryptocurrency but invest in blockchain infrastructure companies and stablecoin technology instead.',
        strategy_reference: 'Similar to PayPal\'s measured crypto approach under Dan Schulman',
        hidden_outcome: {
          db_change: 28,
          fv_impact_percent: 8,
          is_optimal: true,
          functional_consequence: 'Captures upside of crypto ecosystem without volatility of holding Bitcoin directly'
        }
      },
      {
        id: 'C',
        text: 'Implement the full 15% Bitcoin allocation with a clear communication strategy emphasizing long-term conviction.',
        hidden_outcome: {
          db_change: -10,
          fv_impact_percent: 15,
          is_optimal: false,
          functional_consequence: 'High risk, high reward - could damage enterprise relationships significantly'
        }
      },
      {
        id: 'D',
        text: 'Maintain traditional treasury management and launch a separate crypto-focused subsidiary to contain risk.',
        hidden_outcome: {
          db_change: 22,
          fv_impact_percent: 3,
          is_optimal: false,
          functional_consequence: 'Organizational complexity but protects core business'
        }
      }
    ],
    optimal_rationale: 'Investing in blockchain infrastructure captures the growth potential of the crypto ecosystem while avoiding the volatility and regulatory risk of direct Bitcoin holdings.',
    tags: ['cryptocurrency', 'treasury', 'investor_relations', 'regulatory', 'innovation']
  },
  {
    template_id: 'FIN_007',
    sector: 'FINANCIALS',
    sub_sector: 'CAPITAL_MARKETS',
    difficulty: 'MEDIUM',
    urgency: 'HIGH',
    title_template: 'ESG FUND GREENWASHING ACCUSATION',
    narrative_template: `Your {country} asset management firm's flagship ESG fund has been publicly accused by an environmental NGO of "greenwashing." They claim that 23% of the fund's holdings fail to meet basic sustainability criteria, including three fossil fuel companies.

The fund has ${'{currency_symbol}'}4.2 billion in AUM and has attracted significant inflows based on its ESG positioning. Your ESG screening methodology was developed internally and has not been independently verified. Two major pension funds have frozen new allocations pending clarification.

The NGO is threatening a formal complaint to {country}'s securities regulator, and a journalist from the Financial Times is preparing an investigative piece.`,
    injection_variables: ['country', 'currency_symbol', 'regulatory_body', 'fund_name'],
    max_db_score: 100,
    options: [
      {
        id: 'A',
        text: 'Commission an immediate third-party ESG audit and publicly commit to divesting from any holdings that fail scrutiny.',
        strategy_reference: 'Similar to BlackRock\'s transparency initiatives under Larry Fink',
        hidden_outcome: {
          db_change: 32,
          fv_impact_percent: -8,
          is_optimal: true,
          functional_consequence: 'Proactive transparency restores credibility and may even attract ESG-focused investors'
        }
      },
      {
        id: 'B',
        text: 'Issue a detailed technical defense of your ESG methodology and challenge the NGO\'s criteria publicly.',
        hidden_outcome: {
          db_change: 5,
          fv_impact_percent: -3,
          is_optimal: false,
          functional_consequence: 'Defensive posture that may escalate conflict and appear dismissive'
        }
      },
      {
        id: 'C',
        text: 'Quietly update the fund\'s holdings to remove controversial companies and hope the story loses momentum.',
        hidden_outcome: {
          db_change: -10,
          fv_impact_percent: -12,
          is_optimal: false,
          functional_consequence: 'If discovered, this approach will be seen as cover-up and damage trust further'
        }
      }
    ],
    optimal_rationale: 'Third-party verification and transparent commitment to improvement turns a crisis into a demonstration of authentic ESG leadership.',
    tags: ['ESG', 'greenwashing', 'asset_management', 'reputation', 'transparency']
  }
];
