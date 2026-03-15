// Country-specific business insights for 25+ major economies
// Used by Mr. Morgan for context-aware strategic advice

export interface CountryInsight {
  code: string;
  name: string;
  region: string;
  currency: { code: string; symbol: string; name: string };
  businessCulture: {
    communicationStyle: string;
    decisionMaking: string;
    negotiationApproach: string;
    hierarchyLevel: 'HIGH' | 'MEDIUM' | 'LOW';
    relationshipImportance: 'CRITICAL' | 'HIGH' | 'MEDIUM';
    timeOrientation: string;
    keyTips: string[];
  };
  regulations: {
    easeOfBusiness: number; // 1-100 score
    corporateTaxRate: number;
    keyRegulations: string[];
    complianceRisks: string[];
    laborLaws: string;
  };
  marketDynamics: {
    gdpGrowth: string;
    inflation: string;
    unemployment: string;
    keyIndustries: string[];
    emergingOpportunities: string[];
    marketChallenges: string[];
    competitiveLandscape: string;
  };
  economicFactors: {
    stability: 'HIGH' | 'MEDIUM' | 'LOW';
    foreignInvestmentClimate: string;
    tradeAgreements: string[];
    currencyVolatility: 'HIGH' | 'MEDIUM' | 'LOW';
  };
  strategicAdvice: string[];
}

export const countryInsights: Record<string, CountryInsight> = {
  US: {
    code: 'US',
    name: 'United States',
    region: 'North America',
    currency: { code: 'USD', symbol: '$', name: 'US Dollar' },
    businessCulture: {
      communicationStyle: 'Direct and assertive. Americans value clarity and efficiency in business communications.',
      decisionMaking: 'Quick decisions valued. Data-driven with emphasis on ROI and quarterly results.',
      negotiationApproach: 'Competitive but professional. Focus on win-win outcomes with clear contracts.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Time is money. Punctuality expected. Meetings have strict agendas.',
      keyTips: [
        'Lead with data and clear value propositions',
        'Be prepared for aggressive timelines',
        'Litigation risk is real - ensure robust contracts',
        'Regional differences matter (East Coast vs West Coast vs South)'
      ]
    },
    regulations: {
      easeOfBusiness: 84,
      corporateTaxRate: 21,
      keyRegulations: ['SEC regulations', 'SOX compliance', 'FCPA anti-corruption', 'State-level variations'],
      complianceRisks: ['Anti-trust scrutiny', 'Data privacy (CCPA)', 'Employment litigation', 'Environmental regulations'],
      laborLaws: 'At-will employment in most states. Strong anti-discrimination laws. Complex healthcare obligations.'
    },
    marketDynamics: {
      gdpGrowth: '2.5% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (3.5-4%)',
      keyIndustries: ['Technology', 'Healthcare', 'Financial Services', 'Energy', 'Defense'],
      emergingOpportunities: ['AI/ML', 'Clean energy', 'Biotech', 'Cybersecurity', 'EV infrastructure'],
      marketChallenges: ['Labor shortages', 'Supply chain disruptions', 'Political polarization', 'Infrastructure aging'],
      competitiveLandscape: 'Highly competitive with strong IP protection. Venture capital ecosystem is world-leading.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Generally open with CFIUS review for sensitive sectors',
      tradeAgreements: ['USMCA', 'Various bilateral agreements'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Prioritize scalability - US investors expect rapid growth trajectories',
      'Build strong legal foundations early - litigation is common',
      'Leverage the deep talent pool in tech hubs (SF, NYC, Austin, Boston)',
      'Consider state incentives - many states compete aggressively for business'
    ]
  },

  GB: {
    code: 'GB',
    name: 'United Kingdom',
    region: 'Europe',
    currency: { code: 'GBP', symbol: '£', name: 'British Pound' },
    businessCulture: {
      communicationStyle: 'Polite, understated, and indirect. Reading between the lines is important.',
      decisionMaking: 'Deliberate and consensus-seeking. Prefer thorough analysis before commitment.',
      negotiationApproach: 'Reserved and fair-minded. Strong emphasis on precedent and tradition.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Punctual but flexible. Relationship-building precedes business discussions.',
      keyTips: [
        'Understatement is valued - avoid aggressive self-promotion',
        'Humor and wit appreciated in appropriate contexts',
        'The "City" (London financial district) has unique protocols',
        'Post-Brexit regulations require careful navigation'
      ]
    },
    regulations: {
      easeOfBusiness: 83,
      corporateTaxRate: 25,
      keyRegulations: ['UK GDPR', 'FCA regulations', 'Companies Act', 'Employment Rights Act'],
      complianceRisks: ['Post-Brexit trade barriers', 'GDPR enforcement', 'Modern Slavery Act', 'Gender pay gap reporting'],
      laborLaws: 'Strong worker protections. Notice periods required. Tribunal system for disputes.'
    },
    marketDynamics: {
      gdpGrowth: '1.5% average',
      inflation: 'Variable (4-6%)',
      unemployment: 'Low (4%)',
      keyIndustries: ['Financial Services', 'Life Sciences', 'Creative Industries', 'Advanced Manufacturing'],
      emergingOpportunities: ['Fintech', 'Green finance', 'Life sciences', 'Tech services'],
      marketChallenges: ['Brexit adjustments', 'Cost of living pressures', 'Skills shortages', 'Regional inequality'],
      competitiveLandscape: 'Mature market with strong institutions. London remains a global financial hub.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Open and welcoming. Government actively courts investment.',
      tradeAgreements: ['UK-EU Trade and Cooperation Agreement', 'CPTPP', 'Various bilateral FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Position for post-Brexit opportunities in regulatory divergence',
      'Leverage London as gateway for international expansion',
      'Build relationships through industry associations and events',
      'Consider regional expansion beyond London for cost advantages'
    ]
  },

  DE: {
    code: 'DE',
    name: 'Germany',
    region: 'Europe',
    currency: { code: 'EUR', symbol: '€', name: 'Euro' },
    businessCulture: {
      communicationStyle: 'Direct, precise, and formal. Germans value accuracy and detailed information.',
      decisionMaking: 'Thorough and methodical. Extensive analysis and consensus required.',
      negotiationApproach: 'Fact-based and structured. Contracts are detailed and binding.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Extremely punctual. Agendas followed precisely. Long-term planning emphasized.',
      keyTips: [
        'Titles matter - use Herr/Frau with professional titles',
        'Prepare extensively - Germans respect thorough preparation',
        'Avoid surprises - transparency builds trust',
        'Quality (Qualität) is paramount in all deliverables'
      ]
    },
    regulations: {
      easeOfBusiness: 79,
      corporateTaxRate: 30,
      keyRegulations: ['Works Council requirements', 'GDPR', 'Supply Chain Due Diligence Act', 'Environmental regulations'],
      complianceRisks: ['Strong labor protections', 'Environmental compliance', 'Tax complexity', 'Data protection enforcement'],
      laborLaws: 'Co-determination (Mitbestimmung) requires worker representation. Strong unions. Rigid termination rules.'
    },
    marketDynamics: {
      gdpGrowth: '1.5% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (5-6%)',
      keyIndustries: ['Automotive', 'Mechanical Engineering', 'Chemicals', 'Pharma', 'Renewables'],
      emergingOpportunities: ['Industry 4.0', 'Green hydrogen', 'EV transition', 'Digital transformation'],
      marketChallenges: ['Energy transition costs', 'Skilled labor shortage', 'Digital infrastructure', 'Bureaucracy'],
      competitiveLandscape: 'Export-oriented powerhouse. Mittelstand (SMEs) form economic backbone.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Open but scrutinized for critical infrastructure',
      tradeAgreements: ['EU Single Market', 'EU FTAs worldwide'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Invest in German language capabilities - it signals commitment',
      'Build relationships with Mittelstand companies for B2B success',
      'Navigate Works Council requirements proactively',
      'Position for the Energiewende (energy transition) opportunities'
    ]
  },

  FR: {
    code: 'FR',
    name: 'France',
    region: 'Europe',
    currency: { code: 'EUR', symbol: '€', name: 'Euro' },
    businessCulture: {
      communicationStyle: 'Formal and eloquent. French appreciate intellectual discourse and style.',
      decisionMaking: 'Centralized and hierarchical. Senior leadership makes key decisions.',
      negotiationApproach: 'Formal and philosophical. Expect lengthy discussions on principles.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible with time. Relationship discussions may extend meetings.',
      keyTips: [
        'Learn French greetings - effort appreciated even if limited',
        'Business lunches are important relationship-builders',
        'Avoid aggressive tactics - they backfire',
        'August is vacation month - business slows significantly'
      ]
    },
    regulations: {
      easeOfBusiness: 76,
      corporateTaxRate: 25,
      keyRegulations: ['35-hour work week', 'GDPR', 'Duty of Vigilance Law', 'Anti-corruption (Sapin II)'],
      complianceRisks: ['Strong labor unions', 'Complex dismissal procedures', 'Administrative burden', 'Strike risk'],
      laborLaws: 'Highly protective. CDI (permanent contracts) preferred. Complex layoff procedures.'
    },
    marketDynamics: {
      gdpGrowth: '1.8% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Moderate (7-8%)',
      keyIndustries: ['Luxury Goods', 'Aerospace', 'Agriculture', 'Tourism', 'Nuclear Energy'],
      emergingOpportunities: ['Tech startups (Station F ecosystem)', 'Green energy', 'AgriTech', 'Defense'],
      marketChallenges: ['Reform resistance', 'High labor costs', 'Bureaucracy', 'Regional disparities'],
      competitiveLandscape: 'Strong domestic champions (CAC 40). Growing startup ecosystem.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Improving under recent reforms. Strategic sectors protected.',
      tradeAgreements: ['EU Single Market', 'EU FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Invest in relationship-building before pushing for deals',
      'Leverage French Tech ecosystem for innovation partnerships',
      'Navigate labor laws with local HR expertise',
      'Consider regional hubs beyond Paris for cost efficiency'
    ]
  },

  JP: {
    code: 'JP',
    name: 'Japan',
    region: 'Asia-Pacific',
    currency: { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    businessCulture: {
      communicationStyle: 'Indirect and contextual. Harmony (wa) valued over confrontation.',
      decisionMaking: 'Consensus-based (nemawashi). Decisions take time but implementation is swift.',
      negotiationApproach: 'Patient and relationship-focused. Face-saving is paramount.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Extremely punctual. Long-term relationships prioritized over quick wins.',
      keyTips: [
        'Exchange business cards (meishi) with both hands and respect',
        'Silence is not awkward - it indicates thoughtful consideration',
        '"Yes" may mean "I understand" not "I agree"',
        'After-work socializing (nomikai) builds essential relationships'
      ]
    },
    regulations: {
      easeOfBusiness: 78,
      corporateTaxRate: 30,
      keyRegulations: ['Companies Act', 'Financial Instruments Act', 'Labor Standards Act', 'J-SOX'],
      complianceRisks: ['Language barriers', 'Complex distribution systems', 'Keiretsu relationships', 'Regulatory interpretation'],
      laborLaws: 'Lifetime employment tradition evolving. Strong protections. Overtime regulations strict.'
    },
    marketDynamics: {
      gdpGrowth: '1% average',
      inflation: 'Low (2-3%)',
      unemployment: 'Very low (2.5%)',
      keyIndustries: ['Automotive', 'Electronics', 'Robotics', 'Financial Services', 'Gaming'],
      emergingOpportunities: ['Robotics/AI', 'Healthcare for aging population', 'Tourism recovery', 'Renewable energy'],
      marketChallenges: ['Aging demographics', 'Labor shortage', 'Deflation legacy', 'Digital transformation lag'],
      competitiveLandscape: 'Dominated by large conglomerates. Loyalty to existing partners strong.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Improving but cultural barriers remain',
      tradeAgreements: ['CPTPP', 'Japan-EU EPA', 'RCEP'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Patience is essential - rushing destroys trust',
      'Find a respected local partner or advisor',
      'Invest heavily in relationship-building before seeking deals',
      'Quality and reliability must be impeccable'
    ]
  },

  CN: {
    code: 'CN',
    name: 'China',
    region: 'Asia-Pacific',
    currency: { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
    businessCulture: {
      communicationStyle: 'Indirect with emphasis on relationship (guanxi). Context and face matter greatly.',
      decisionMaking: 'Hierarchical but relationship-dependent. Government connections crucial.',
      negotiationApproach: 'Patient and strategic. Expect multiple rounds. Nothing final until signed.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Long-term orientation. Quick wins less valued than enduring partnerships.',
      keyTips: [
        'Build guanxi (relationships) through dinners and gifts',
        'Never cause someone to "lose face" publicly',
        'Government relationships often essential',
        'Expect negotiation even after agreements'
      ]
    },
    regulations: {
      easeOfBusiness: 63,
      corporateTaxRate: 25,
      keyRegulations: ['Foreign Investment Law', 'Cybersecurity Law', 'Data Security Law', 'Anti-monopoly Law'],
      complianceRisks: ['IP protection challenges', 'Data localization requirements', 'Regulatory unpredictability', 'Political risk'],
      laborLaws: 'Labor Contract Law protections. Termination difficult. Social insurance mandatory.'
    },
    marketDynamics: {
      gdpGrowth: '5% average',
      inflation: 'Low (2%)',
      unemployment: 'Official 5% (youth unemployment higher)',
      keyIndustries: ['Manufacturing', 'Technology', 'E-commerce', 'Renewable Energy', 'EV'],
      emergingOpportunities: ['Premium consumer goods', 'Healthcare', 'Green technology', 'B2B services'],
      marketChallenges: ['Geopolitical tensions', 'Property sector stress', 'Demographic shift', 'Decoupling risks'],
      competitiveLandscape: 'Highly competitive with strong domestic champions. Government support for key sectors.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Selective. Encouraged in some sectors, restricted in others.',
      tradeAgreements: ['RCEP', 'Various bilateral agreements'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Local partnerships often essential - choose carefully',
      'Protect IP aggressively from day one',
      'Stay attuned to policy shifts - they happen quickly',
      'Consider geopolitical risks in long-term planning'
    ]
  },

  IN: {
    code: 'IN',
    name: 'India',
    region: 'South Asia',
    currency: { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    businessCulture: {
      communicationStyle: 'Indirect and relationship-focused. English widely used in business.',
      decisionMaking: 'Hierarchical. Senior approval often required. Family businesses have unique dynamics.',
      negotiationApproach: 'Relationship-based. Expect flexibility and patience. Price sensitivity high.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Flexible. Relationships may extend timelines. "Indian Standard Time" is a concept.',
      keyTips: [
        'Respect for elders and hierarchy is essential',
        'Personal relationships often precede business',
        'Expect negotiations on everything',
        'Regional, religious, and linguistic diversity matters'
      ]
    },
    regulations: {
      easeOfBusiness: 71,
      corporateTaxRate: 25,
      keyRegulations: ['GST compliance', 'FEMA (foreign exchange)', 'Companies Act', 'Labor codes'],
      complianceRisks: ['Bureaucratic complexity', 'State-level variations', 'Tax disputes', 'Infrastructure gaps'],
      laborLaws: 'Complex with recent reform attempts. State variations. Strong worker protections in formal sector.'
    },
    marketDynamics: {
      gdpGrowth: '6-7% average',
      inflation: 'Moderate (5-6%)',
      unemployment: 'Moderate (7-8%)',
      keyIndustries: ['IT Services', 'Pharma', 'Auto', 'Textiles', 'Agriculture'],
      emergingOpportunities: ['Digital payments', 'E-commerce', 'Renewable energy', 'Healthcare', 'Manufacturing (PLI schemes)'],
      marketChallenges: ['Infrastructure gaps', 'Skill mismatches', 'Regulatory complexity', 'Land acquisition'],
      competitiveLandscape: 'Large domestic market. Mix of conglomerates and dynamic startups.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Improving. Most sectors open. Some restrictions remain.',
      tradeAgreements: ['Various bilateral FTAs', 'Pursuing more actively'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Think long-term - India rewards patience',
      'Localize offerings for price sensitivity and preferences',
      'Build strong government relations for large projects',
      'Leverage the young, English-speaking workforce'
    ]
  },

  BR: {
    code: 'BR',
    name: 'Brazil',
    region: 'South America',
    currency: { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
    businessCulture: {
      communicationStyle: 'Warm, personal, and relationship-oriented. Physical proximity normal.',
      decisionMaking: 'Relationship-driven. Personal trust often trumps formal processes.',
      negotiationApproach: 'Flexible and personal. Build rapport first. Expect extended timelines.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible. Relationships valued over strict schedules.',
      keyTips: [
        'Personal relationships are essential - invest time',
        'Brazilians are tactile - handshakes, hugs are normal',
        'Learn Portuguese - it shows commitment',
        '"Jeitinho brasileiro" - flexible problem-solving is expected'
      ]
    },
    regulations: {
      easeOfBusiness: 59,
      corporateTaxRate: 34,
      keyRegulations: ['Complex tax system (ICMS, PIS, COFINS)', 'Labor laws (CLT)', 'Environmental licensing', 'Antitrust (CADE)'],
      complianceRisks: ['Tax complexity', 'Labor litigation', 'Bureaucratic delays', 'Corruption risks'],
      laborLaws: 'Strong CLT protections. Termination costly. Unionization common in some sectors.'
    },
    marketDynamics: {
      gdpGrowth: '2-3% average',
      inflation: 'Variable (4-6%)',
      unemployment: 'Moderate (8-10%)',
      keyIndustries: ['Agriculture', 'Mining', 'Oil & Gas', 'Financial Services', 'Aerospace'],
      emergingOpportunities: ['Agritech', 'Fintech', 'Renewable energy', 'E-commerce', 'Healthcare'],
      marketChallenges: ['Currency volatility', 'Political instability', 'Infrastructure gaps', 'Cost of doing business'],
      competitiveLandscape: 'Large domestic market. Strong local players. Fragmented distribution.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Open but complex. Incentives available.',
      tradeAgreements: ['Mercosur', 'Various bilateral agreements'],
      currencyVolatility: 'HIGH'
    },
    strategicAdvice: [
      'Partner with experienced local operators',
      'Budget for extensive legal and tax advisory',
      'Hedge currency exposure actively',
      'Be patient with bureaucratic processes'
    ]
  },

  AU: {
    code: 'AU',
    name: 'Australia',
    region: 'Asia-Pacific',
    currency: { code: 'AUD', symbol: '$', name: 'Australian Dollar' },
    businessCulture: {
      communicationStyle: 'Direct, informal, and egalitarian. Australians value authenticity.',
      decisionMaking: 'Collaborative with flat hierarchies. Merit-based discussions.',
      negotiationApproach: 'Fair and straightforward. Australians dislike aggressive tactics.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Punctual but relaxed. Work-life balance respected.',
      keyTips: [
        'Be genuine - Australians detect pretense quickly',
        '"Tall poppy syndrome" - humility valued over boasting',
        'Humor and informality are acceptable in business',
        'Respect for Indigenous culture increasingly important'
      ]
    },
    regulations: {
      easeOfBusiness: 81,
      corporateTaxRate: 30,
      keyRegulations: ['FIRB (foreign investment)', 'ASIC corporate regulations', 'Privacy Act', 'Modern Slavery Act'],
      complianceRisks: ['Foreign investment screening', 'Environmental regulations', 'Consumer protection', 'Employment law'],
      laborLaws: 'Fair Work Act. Strong minimum conditions. Unfair dismissal protections.'
    },
    marketDynamics: {
      gdpGrowth: '2.5% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (4%)',
      keyIndustries: ['Mining', 'Agriculture', 'Financial Services', 'Education', 'Tourism'],
      emergingOpportunities: ['Critical minerals', 'Renewable energy', 'AgriTech', 'Cybersecurity', 'Health tech'],
      marketChallenges: ['Geographic isolation', 'Small population', 'China trade dependency', 'Skills shortages'],
      competitiveLandscape: 'Concentrated markets with few large players. Strong regulatory environment.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Open with FIRB screening. Generally welcoming.',
      tradeAgreements: ['CPTPP', 'RCEP', 'Various bilateral FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Use Australia as Asia-Pacific regional hub',
      'Leverage free trade agreements for regional access',
      'Focus on critical minerals and energy transition opportunities',
      'Build relationships through industry associations'
    ]
  },

  CA: {
    code: 'CA',
    name: 'Canada',
    region: 'North America',
    currency: { code: 'CAD', symbol: '$', name: 'Canadian Dollar' },
    businessCulture: {
      communicationStyle: 'Polite, moderate, and consensus-seeking. Less aggressive than US.',
      decisionMaking: 'Consultative with stakeholder input. Measured approach.',
      negotiationApproach: 'Fair and principled. Avoid high-pressure tactics.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Punctual and organized. Respect for personal time.',
      keyTips: [
        'Bilingualism matters in Quebec and federal contexts',
        'Environmental and social governance highly valued',
        'Indigenous reconciliation is an important business consideration',
        'Regional differences (Ontario, Quebec, Western provinces) significant'
      ]
    },
    regulations: {
      easeOfBusiness: 82,
      corporateTaxRate: 26,
      keyRegulations: ['Investment Canada Act', 'PIPEDA (privacy)', 'Competition Act', 'Provincial variations'],
      complianceRisks: ['Provincial regulatory differences', 'Language requirements (Quebec)', 'Environmental reviews', 'Indigenous consultation'],
      laborLaws: 'Provincial jurisdiction. Generally balanced protections. Unionization varies by sector.'
    },
    marketDynamics: {
      gdpGrowth: '2% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (5-6%)',
      keyIndustries: ['Natural Resources', 'Financial Services', 'Real Estate', 'Tech', 'Agriculture'],
      emergingOpportunities: ['Clean tech', 'AI (Toronto, Montreal)', 'Critical minerals', 'Hydrogen', 'Life sciences'],
      marketChallenges: ['US dependency', 'Housing affordability', 'Productivity gap', 'Brain drain to US'],
      competitiveLandscape: 'Oligopolistic in key sectors (banking, telecom). Growing tech ecosystem.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Open with review for cultural and strategic sectors',
      tradeAgreements: ['USMCA', 'CPTPP', 'CETA'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Leverage USMCA for North American market access',
      'Consider Toronto/Montreal for tech talent',
      'Navigate provincial differences carefully',
      'ESG positioning increasingly important for market access'
    ]
  },

  KR: {
    code: 'KR',
    name: 'South Korea',
    region: 'Asia-Pacific',
    currency: { code: 'KRW', symbol: '₩', name: 'South Korean Won' },
    businessCulture: {
      communicationStyle: 'Hierarchical and formal. Respect for seniority essential.',
      decisionMaking: 'Top-down from senior leadership (chaebols set patterns).',
      negotiationApproach: 'Relationship-based but competitive. Speed valued.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Very fast-paced ("ppalli ppalli" culture). Quick execution expected.',
      keyTips: [
        'Age and seniority determine interaction protocols',
        'After-work drinking (hoesik) important for relationships',
        'Never pour your own drink - pour for others',
        'Exchange business cards with both hands, study them'
      ]
    },
    regulations: {
      easeOfBusiness: 84,
      corporateTaxRate: 25,
      keyRegulations: ['Fair Trade Act', 'Personal Information Protection Act', 'Labor Standards Act', 'Foreign Investment Promotion Act'],
      complianceRisks: ['Chaebol dominance', 'Intellectual property', 'Labor activism', 'Regulatory changes'],
      laborLaws: 'Strong protections. Powerful unions. 52-hour workweek.'
    },
    marketDynamics: {
      gdpGrowth: '2.5% average',
      inflation: 'Moderate (3%)',
      unemployment: 'Low (3%)',
      keyIndustries: ['Semiconductors', 'Electronics', 'Automotive', 'Shipbuilding', 'Petrochemicals'],
      emergingOpportunities: ['K-content', 'Batteries/EV', 'Biotech', 'Fintech', 'Defense'],
      marketChallenges: ['Demographic decline', 'Chaebol concentration', 'North Korea risk', 'Youth unemployment'],
      competitiveLandscape: 'Chaebol-dominated. Fierce domestic competition. Export-oriented.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Generally open. Government incentives available.',
      tradeAgreements: ['RCEP', 'Korea-US FTA', 'Korea-EU FTA'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Move fast - Korean business expects rapid execution',
      'Build relationships with key decision-makers',
      'Consider partnering with chaebols for market access',
      'Invest in Korean language and cultural training'
    ]
  },

  SG: {
    code: 'SG',
    name: 'Singapore',
    region: 'Southeast Asia',
    currency: { code: 'SGD', symbol: '$', name: 'Singapore Dollar' },
    businessCulture: {
      communicationStyle: 'Multicultural mix - direct but diplomatic. English standard.',
      decisionMaking: 'Efficient and pragmatic. Government sets tone.',
      negotiationApproach: 'Professional and straightforward. Contracts honored.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Very punctual. Efficiency valued. Kiasu (fear of losing out) drives pace.',
      keyTips: [
        'Multicultural sensitivities - Chinese, Malay, Indian, Western',
        'Government relationships matter but are transparent',
        'Excellent rule of law and contract enforcement',
        'Use Singapore as regional hub for ASEAN'
      ]
    },
    regulations: {
      easeOfBusiness: 86,
      corporateTaxRate: 17,
      keyRegulations: ['Companies Act', 'PDPA (data protection)', 'Employment Act', 'Banking Act'],
      complianceRisks: ['Strict compliance expectations', 'Work visa limitations', 'Limited natural resources', 'High costs'],
      laborLaws: 'Flexible labor market. EP/S Pass requirements for foreign workers.'
    },
    marketDynamics: {
      gdpGrowth: '3% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Very low (2%)',
      keyIndustries: ['Financial Services', 'Electronics', 'Biomedical', 'Logistics', 'Tourism'],
      emergingOpportunities: ['Fintech', 'Biotech', 'Green finance', 'Data centers', 'Sustainable solutions'],
      marketChallenges: ['Small domestic market', 'Talent constraints', 'High costs', 'Regional competition'],
      competitiveLandscape: 'Hub for MNCs. Excellent infrastructure. World-class governance.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Very open. Government actively supports investment.',
      tradeAgreements: ['RCEP', 'CPTPP', 'Numerous FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Use as ASEAN regional headquarters',
      'Leverage excellent IP protection for R&D',
      'Access government grants and incentives',
      'Build network through industry associations and chambers'
    ]
  },

  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    region: 'Middle East',
    currency: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
    businessCulture: {
      communicationStyle: 'Relationship-focused. Arabic hospitality important. Patience valued.',
      decisionMaking: 'Hierarchical with ruling family influence. Relationships key.',
      negotiationApproach: 'Relationship-based. Hospitality precedes business. Long-term view.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible. Inshallah ("God willing") reflects cultural approach to time.',
      keyTips: [
        'Build personal relationships before business',
        'Respect Islamic customs (prayer times, Ramadan)',
        'Decision-makers often not in initial meetings',
        'Free zones offer specific regulatory advantages'
      ]
    },
    regulations: {
      easeOfBusiness: 80,
      corporateTaxRate: 9,
      keyRegulations: ['Commercial Companies Law', 'Free Zone regulations', 'Federal Tax Authority', 'DIFC/ADGM regulations'],
      complianceRisks: ['Sponsorship/visa requirements', 'Cultural compliance', 'Sanctions screening', 'Evolving regulations'],
      laborLaws: 'Kafala system reformed. WPS for salary protection. Emiratization quotas.'
    },
    marketDynamics: {
      gdpGrowth: '4% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Very low (2-3%)',
      keyIndustries: ['Oil & Gas', 'Real Estate', 'Tourism', 'Financial Services', 'Logistics'],
      emergingOpportunities: ['Tech hub ambitions', 'Renewable energy', 'Healthcare', 'Fintech', 'Space industry'],
      marketChallenges: ['Regional geopolitics', 'Oil price dependency', 'Visa/labor requirements', 'Extreme seasonality'],
      competitiveLandscape: 'Government-linked entities dominant. Growing private sector.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Increasingly open. 100% foreign ownership now possible.',
      tradeAgreements: ['GCC agreements', 'India CEPA', 'Various bilateral FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Choose right free zone or mainland based on business needs',
      'Build strong local partner relationships',
      'Use UAE as gateway to Middle East and Africa',
      'Navigate Emiratization requirements proactively'
    ]
  },

  MX: {
    code: 'MX',
    name: 'Mexico',
    region: 'North America',
    currency: { code: 'MXN', symbol: '$', name: 'Mexican Peso' },
    businessCulture: {
      communicationStyle: 'Warm, personal, and relationship-oriented. Face-to-face preferred.',
      decisionMaking: 'Hierarchical. Senior relationships crucial.',
      negotiationApproach: 'Relationship-first. Flexibility expected. Personal trust essential.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible. Relationships take precedence over schedules.',
      keyTips: [
        'Personal relationships precede business deals',
        'Lunches are important relationship-building opportunities',
        'Family and personal topics appropriate in business',
        'Avoid aggressive deadlines - they backfire'
      ]
    },
    regulations: {
      easeOfBusiness: 72,
      corporateTaxRate: 30,
      keyRegulations: ['USMCA compliance', 'Labor reform', 'Energy sector regulations', 'Environmental laws'],
      complianceRisks: ['Security concerns', 'Regulatory unpredictability', 'Labor reform impacts', 'Customs delays'],
      laborLaws: 'Recent reforms strengthening worker rights. Outsourcing restricted. Unions empowered.'
    },
    marketDynamics: {
      gdpGrowth: '2.5% average',
      inflation: 'Moderate (4-5%)',
      unemployment: 'Low (3-4%)',
      keyIndustries: ['Automotive', 'Aerospace', 'Electronics', 'Agriculture', 'Tourism'],
      emergingOpportunities: ['Nearshoring', 'Renewable energy', 'E-commerce', 'Fintech', 'Manufacturing'],
      marketChallenges: ['Security issues', 'Infrastructure gaps', 'Energy policy uncertainty', 'Informal economy'],
      competitiveLandscape: 'Mix of multinationals and family businesses. Nearshoring driving growth.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Generally open. Some sectors (energy) more complex.',
      tradeAgreements: ['USMCA', 'EU FTA', 'Pacific Alliance'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Capitalize on nearshoring trend for manufacturing',
      'Build relationships with key family business groups',
      'Navigate security considerations in location decisions',
      'Leverage USMCA for North American supply chains'
    ]
  },

  NL: {
    code: 'NL',
    name: 'Netherlands',
    region: 'Europe',
    currency: { code: 'EUR', symbol: '€', name: 'Euro' },
    businessCulture: {
      communicationStyle: 'Very direct and egalitarian. Dutch are famously blunt.',
      decisionMaking: 'Consensus-oriented with flat hierarchies.',
      negotiationApproach: 'Straightforward and efficient. No-frills approach.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Very punctual and efficient. Time is respected.',
      keyTips: [
        'Be direct - Dutch appreciate honesty over diplomacy',
        'Egalitarianism is genuine - junior staff may challenge',
        'Work-life balance is sacred',
        'Cycling culture reflects practical Dutch mindset'
      ]
    },
    regulations: {
      easeOfBusiness: 82,
      corporateTaxRate: 25,
      keyRegulations: ['GDPR enforcement', 'Works council requirements', 'Dutch Corporate Governance Code', 'EU regulations'],
      complianceRisks: ['Substance requirements for holding companies', 'Tax treaty scrutiny', 'Environmental regulations', 'Labor protections'],
      laborLaws: 'Strong employee protections. Works councils required. Dismissal procedures strict.'
    },
    marketDynamics: {
      gdpGrowth: '2% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Very low (3.5%)',
      keyIndustries: ['Logistics', 'AgriFood', 'High-tech', 'Chemicals', 'Financial Services'],
      emergingOpportunities: ['Clean tech', 'Digital innovation', 'Life sciences', 'Sustainable food'],
      marketChallenges: ['Housing crisis', 'Nitrogen emissions regulations', 'Labor shortages', 'Infrastructure limits'],
      competitiveLandscape: 'Gateway to Europe. Strong logistics infrastructure. Innovative business culture.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Very open. Excellent business infrastructure.',
      tradeAgreements: ['EU Single Market', 'EU FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Excellent European headquarters location',
      'Leverage Rotterdam for logistics and distribution',
      'Navigate works council requirements proactively',
      'Be prepared for direct feedback culture'
    ]
  },

  CH: {
    code: 'CH',
    name: 'Switzerland',
    region: 'Europe',
    currency: { code: 'CHF', symbol: 'Fr.', name: 'Swiss Franc' },
    businessCulture: {
      communicationStyle: 'Precise, formal, and understated. Quality over quantity.',
      decisionMaking: 'Thorough and consensus-seeking. Speed sacrificed for correctness.',
      negotiationApproach: 'Fair, detailed, and reliable. Contracts honored precisely.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Extremely punctual. Swiss trains run on time, and so should you.',
      keyTips: [
        'Language varies by canton (German, French, Italian)',
        'Precision and quality are non-negotiable',
        'Privacy is deeply valued',
        'Modesty preferred over self-promotion'
      ]
    },
    regulations: {
      easeOfBusiness: 83,
      corporateTaxRate: 19,
      keyRegulations: ['Cantonal variations', 'Banking secrecy (reduced)', 'FINMA regulations', 'Swiss-EU bilateral agreements'],
      complianceRisks: ['Work permit requirements', 'Cantonal differences', 'EU relationship complexity', 'High standards'],
      laborLaws: 'Flexible compared to EU. Social partnership model. Skilled worker protection.'
    },
    marketDynamics: {
      gdpGrowth: '1.5% average',
      inflation: 'Very low (1-2%)',
      unemployment: 'Very low (2%)',
      keyIndustries: ['Pharmaceuticals', 'Finance', 'Luxury Goods', 'Machinery', 'Food'],
      emergingOpportunities: ['Biotech', 'Medtech', 'Fintech', 'Crypto/blockchain', 'Cleantech'],
      marketChallenges: ['High costs', 'Small domestic market', 'EU relations', 'Strong franc'],
      competitiveLandscape: 'Premium market position. Innovation clusters (Zurich, Basel, Geneva).'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Open but high-cost. Quality-focused investments preferred.',
      tradeAgreements: ['EFTA', 'Bilateral EU agreements'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Position for premium, quality-focused segments',
      'Navigate cantonal system for optimal tax/regulatory environment',
      'Build on Swiss reputation for precision and reliability',
      'Leverage innovation ecosystem for R&D'
    ]
  },

  SE: {
    code: 'SE',
    name: 'Sweden',
    region: 'Europe',
    currency: { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
    businessCulture: {
      communicationStyle: 'Understated, egalitarian, and consensus-seeking.',
      decisionMaking: 'Highly collaborative. Everyone\'s input valued. Takes time.',
      negotiationApproach: 'Fair and principled. Win-win orientation.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Punctual with respect for work-life balance.',
      keyTips: [
        'Fika (coffee break) is a cultural institution - participate',
        'Lagom (moderation) is a core value - avoid extremes',
        'Summer vacations are sacred (June-August)',
        'Gender equality is expected in all interactions'
      ]
    },
    regulations: {
      easeOfBusiness: 82,
      corporateTaxRate: 20,
      keyRegulations: ['GDPR', 'Co-determination Act', 'Environmental regulations', 'Gender equality requirements'],
      complianceRisks: ['High labor standards', 'Environmental compliance', 'Transparency requirements', 'Union negotiations'],
      laborLaws: 'Strong collective agreements. Co-determination. Parental leave generous.'
    },
    marketDynamics: {
      gdpGrowth: '2% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Moderate (7%)',
      keyIndustries: ['Tech/Gaming', 'Automotive', 'Pharmaceuticals', 'Forest Products', 'Financial Services'],
      emergingOpportunities: ['Gaming', 'Cleantech', 'Life sciences', 'Digital innovation', 'Sustainable fashion'],
      marketChallenges: ['Small domestic market', 'High costs', 'Integration challenges', 'Energy supply'],
      competitiveLandscape: 'Punches above weight in innovation. Strong startup ecosystem.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Very open. Innovation-friendly.',
      tradeAgreements: ['EU Single Market', 'EU FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Leverage Swedish innovation ecosystem for tech',
      'Embrace sustainability - it\'s expected',
      'Prepare for consensus-based decision-making',
      'Use Sweden as gateway to Nordic markets'
    ]
  },

  ZA: {
    code: 'ZA',
    name: 'South Africa',
    region: 'Africa',
    currency: { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
    businessCulture: {
      communicationStyle: 'Multicultural. English common. Relationship-building important.',
      decisionMaking: 'Mix of hierarchical and consultative depending on organization.',
      negotiationApproach: 'Relationship-based. Trust development essential.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Generally punctual in formal business. Ubuntu philosophy values relationships.',
      keyTips: [
        'B-BBEE (Black Economic Empowerment) compliance essential',
        'Ubuntu philosophy - interconnectedness valued',
        'Diverse cultural groups require sensitivity',
        'Load-shedding (power cuts) affects business planning'
      ]
    },
    regulations: {
      easeOfBusiness: 67,
      corporateTaxRate: 27,
      keyRegulations: ['B-BBEE Act', 'Companies Act', 'Labour Relations Act', 'Competition Act'],
      complianceRisks: ['B-BBEE compliance complexity', 'Labor disputes', 'Regulatory uncertainty', 'Infrastructure reliability'],
      laborLaws: 'Strong worker protections. Powerful unions. Complex dismissal procedures.'
    },
    marketDynamics: {
      gdpGrowth: '1.5% average',
      inflation: 'Moderate (5-6%)',
      unemployment: 'Very high (30%+)',
      keyIndustries: ['Mining', 'Financial Services', 'Manufacturing', 'Agriculture', 'Tourism'],
      emergingOpportunities: ['Fintech', 'Renewable energy', 'AgriTech', 'Tech services', 'Healthcare'],
      marketChallenges: ['Load-shedding', 'High unemployment', 'Crime', 'Infrastructure decline'],
      competitiveLandscape: 'Gateway to Africa. Sophisticated financial sector. Dual economy challenges.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Open but complex. B-BBEE requirements important.',
      tradeAgreements: ['AfCFTA', 'SADC', 'Various bilateral FTAs'],
      currencyVolatility: 'HIGH'
    },
    strategicAdvice: [
      'Partner for B-BBEE compliance from the start',
      'Use as platform for African expansion',
      'Plan for infrastructure challenges (power, logistics)',
      'Engage with transformation agenda authentically'
    ]
  },

  IL: {
    code: 'IL',
    name: 'Israel',
    region: 'Middle East',
    currency: { code: 'ILS', symbol: '₪', name: 'Israeli Shekel' },
    businessCulture: {
      communicationStyle: 'Very direct and informal. Chutzpah (boldness) valued.',
      decisionMaking: 'Fast and informal. Hierarchies flat. Challenging authority normal.',
      negotiationApproach: 'Direct and persistent. Expect robust discussion.',
      hierarchyLevel: 'LOW',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Flexible but fast-moving. Startup urgency pervades.',
      keyTips: [
        'Be prepared for direct questions and pushback',
        'Informality should not be mistaken for casualness',
        'Military service creates strong networks',
        'Friday afternoon and Saturday are Shabbat'
      ]
    },
    regulations: {
      easeOfBusiness: 76,
      corporateTaxRate: 23,
      keyRegulations: ['Securities Law', 'Companies Law', 'Privacy Protection Law', 'Defense exports'],
      complianceRisks: ['Geopolitical risk', 'Defense-related restrictions', 'Complex bureaucracy', 'Regional instability'],
      laborLaws: 'Moderate protections. Strong unions in some sectors. Collective agreements common.'
    },
    marketDynamics: {
      gdpGrowth: '4% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (4%)',
      keyIndustries: ['High-Tech', 'Cybersecurity', 'Biotech', 'Defense', 'Agriculture'],
      emergingOpportunities: ['Cybersecurity', 'AI', 'Digital health', 'AgriTech', 'Climate tech'],
      marketChallenges: ['Geopolitical risk', 'High costs', 'Small domestic market', 'Talent competition'],
      competitiveLandscape: '"Startup Nation" - exceptional innovation density. Global tech hub.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Very open for tech. Government support for R&D.',
      tradeAgreements: ['EU Association Agreement', 'US FTA', 'Various bilateral FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Leverage world-class tech talent and innovation',
      'Expect direct communication - embrace it',
      'Consider R&D centers for cutting-edge development',
      'Navigate geopolitical considerations carefully'
    ]
  },

  SA: {
    code: 'SA',
    name: 'Saudi Arabia',
    region: 'Middle East',
    currency: { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal' },
    businessCulture: {
      communicationStyle: 'Relationship-focused. Arabic hospitality essential. Formal respect expected.',
      decisionMaking: 'Hierarchical. Royal and government connections important.',
      negotiationApproach: 'Patient and relationship-based. Trust development crucial.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible. Relationships prioritized. Prayer times structure the day.',
      keyTips: [
        'Build relationships through hospitality and patience',
        'Respect Islamic customs (prayer, Ramadan, dress)',
        'Vision 2030 is transforming business environment',
        'Local partnerships often required'
      ]
    },
    regulations: {
      easeOfBusiness: 62,
      corporateTaxRate: 20,
      keyRegulations: ['Companies Law', 'Foreign Investment Law', 'Saudization requirements', 'Zakat and Tax'],
      complianceRisks: ['Nitaqat (Saudization) quotas', 'Cultural compliance', 'Regulatory evolution', 'Visa requirements'],
      laborLaws: 'Saudization requirements. Labor reforms ongoing. Kafala system modified.'
    },
    marketDynamics: {
      gdpGrowth: '3-4% (variable with oil)',
      inflation: 'Moderate (2-3%)',
      unemployment: 'Moderate (11%)',
      keyIndustries: ['Oil & Gas', 'Petrochemicals', 'Mining', 'Tourism (emerging)', 'Entertainment (emerging)'],
      emergingOpportunities: ['Vision 2030 projects', 'Tourism (NEOM, Red Sea)', 'Entertainment', 'Tech', 'Renewable energy'],
      marketChallenges: ['Oil dependency', 'Reform implementation', 'Regional tensions', 'Skills gaps'],
      competitiveLandscape: 'Government-led transformation. Massive investment in diversification.'
    },
    economicFactors: {
      stability: 'HIGH',
      foreignInvestmentClimate: 'Rapidly opening under Vision 2030',
      tradeAgreements: ['GCC agreements', 'Various bilateral FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Align with Vision 2030 priorities for opportunities',
      'Navigate Saudization requirements proactively',
      'Build relationships at senior levels',
      'Be patient - trust development takes time'
    ]
  },

  ID: {
    code: 'ID',
    name: 'Indonesia',
    region: 'Southeast Asia',
    currency: { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah' },
    businessCulture: {
      communicationStyle: 'Indirect and hierarchical. Saving face crucial. Bahasa Indonesia business language.',
      decisionMaking: 'Consensus-seeking but hierarchical. Senior approval essential.',
      negotiationApproach: 'Relationship-based. Patience required. Avoid confrontation.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Flexible. "Jam karet" (rubber time) is a concept. Relationships first.',
      keyTips: [
        'Never cause someone to lose face publicly',
        'Build relationships through socializing',
        'Islamic customs important (majority Muslim)',
        'Regional diversity (17,000 islands) matters'
      ]
    },
    regulations: {
      easeOfBusiness: 69,
      corporateTaxRate: 22,
      keyRegulations: ['Investment Law', 'Negative Investment List', 'Manpower Law', 'Environmental regulations'],
      complianceRisks: ['Bureaucratic complexity', 'Local content requirements', 'Land rights', 'Regulatory inconsistency'],
      laborLaws: 'Strong worker protections. Severance expensive. Omnibus Law reforms ongoing.'
    },
    marketDynamics: {
      gdpGrowth: '5% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Moderate (5-6%)',
      keyIndustries: ['Manufacturing', 'Mining', 'Agriculture', 'Financial Services', 'E-commerce'],
      emergingOpportunities: ['Digital economy', 'E-commerce', 'Fintech', 'Renewable energy', 'EV batteries (nickel)'],
      marketChallenges: ['Infrastructure gaps', 'Logistics (archipelago)', 'Skills gaps', 'Corruption risks'],
      competitiveLandscape: 'Large domestic market. Growing middle class. Conglomerate-dominated.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Improving with Omnibus Law reforms',
      tradeAgreements: ['RCEP', 'ASEAN', 'Various bilateral FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Partner with established local players',
      'Build for the massive domestic market opportunity',
      'Navigate bureaucracy with local expertise',
      'Plan for logistics challenges across the archipelago'
    ]
  },

  TH: {
    code: 'TH',
    name: 'Thailand',
    region: 'Southeast Asia',
    currency: { code: 'THB', symbol: '฿', name: 'Thai Baht' },
    businessCulture: {
      communicationStyle: 'Indirect and non-confrontational. Harmony valued. Thai used in local business.',
      decisionMaking: 'Hierarchical. Senior approval necessary. Face-saving essential.',
      negotiationApproach: 'Relationship-first. Indirect communication. Patience required.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Flexible. "Mai pen rai" (never mind) reflects relaxed approach.',
      keyTips: [
        'Respect for the monarchy is absolute and legally enforced',
        'Never show anger publicly - it causes loss of face',
        'Build relationships through hospitality',
        'Wai greeting shows respect'
      ]
    },
    regulations: {
      easeOfBusiness: 73,
      corporateTaxRate: 20,
      keyRegulations: ['Foreign Business Act', 'BOI incentives', 'Labor Protection Act', 'Land ownership restrictions'],
      complianceRisks: ['Foreign ownership limits', 'Political instability risk', 'Complex bureaucracy', 'IP enforcement'],
      laborLaws: 'Moderate protections. Minimum wage varies by province. Severance required.'
    },
    marketDynamics: {
      gdpGrowth: '3-4% average',
      inflation: 'Low-moderate (2-3%)',
      unemployment: 'Very low (1-2%)',
      keyIndustries: ['Automotive', 'Electronics', 'Tourism', 'Agriculture', 'Petrochemicals'],
      emergingOpportunities: ['EV manufacturing hub', 'Medical tourism', 'Digital economy', 'Sustainable agriculture', 'S-curve industries'],
      marketChallenges: ['Political uncertainty', 'Aging workforce', 'Skills gaps', 'Infrastructure outside Bangkok'],
      competitiveLandscape: 'Manufacturing hub for Asia. Strong automotive cluster. Growing tech scene.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Generally welcoming. BOI incentives attractive.',
      tradeAgreements: ['RCEP', 'ASEAN', 'Various bilateral FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Leverage BOI incentives for manufacturing investments',
      'Position for Thailand 4.0 priority industries',
      'Build relationships before pushing business agenda',
      'Use as regional manufacturing and export hub'
    ]
  },

  PL: {
    code: 'PL',
    name: 'Poland',
    region: 'Europe',
    currency: { code: 'PLN', symbol: 'zł', name: 'Polish Zloty' },
    businessCulture: {
      communicationStyle: 'Direct but formal. Polish preferred for relationship-building.',
      decisionMaking: 'Hierarchical but modernizing. Senior approval important.',
      negotiationApproach: 'Relationship-aware but increasingly business-focused.',
      hierarchyLevel: 'MEDIUM',
      relationshipImportance: 'MEDIUM',
      timeOrientation: 'Punctual. Professional approach to business meetings.',
      keyTips: [
        'Titles and formality still valued',
        'Strong work ethic - reliability appreciated',
        'EU membership has transformed business culture',
        'English increasingly common in business'
      ]
    },
    regulations: {
      easeOfBusiness: 76,
      corporateTaxRate: 19,
      keyRegulations: ['Commercial Companies Code', 'Labor Code', 'GDPR', 'Public Procurement Law'],
      complianceRisks: ['EU-rule of law tensions', 'Regulatory changes', 'Labor protections', 'Tax complexity'],
      laborLaws: 'Strong worker protections. Notice periods required. EU standards.'
    },
    marketDynamics: {
      gdpGrowth: '4% average',
      inflation: 'Variable (5-10%)',
      unemployment: 'Low (3-5%)',
      keyIndustries: ['Automotive', 'IT/BPO', 'Manufacturing', 'Financial Services', 'Gaming'],
      emergingOpportunities: ['IT/tech services', 'Shared services', 'E-commerce', 'Renewable energy', 'R&D centers'],
      marketChallenges: ['Inflation pressures', 'Skills shortages', 'EU tensions', 'Currency volatility'],
      competitiveLandscape: 'Fast-growing economy. Strong talent base. Manufacturing hub for Europe.'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Attractive for manufacturing and services',
      tradeAgreements: ['EU Single Market', 'EU FTAs'],
      currencyVolatility: 'MEDIUM'
    },
    strategicAdvice: [
      'Excellent location for European manufacturing/services',
      'Leverage strong tech talent pool',
      'Monitor EU relationship for regulatory implications',
      'Consider for shared services and IT operations'
    ]
  },

  TR: {
    code: 'TR',
    name: 'Turkey',
    region: 'Europe/Middle East',
    currency: { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
    businessCulture: {
      communicationStyle: 'Relationship-focused and hospitable. Turkish hospitality important.',
      decisionMaking: 'Hierarchical. Senior relationships crucial.',
      negotiationApproach: 'Relationship-based. Expect extended negotiations. Trust essential.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'CRITICAL',
      timeOrientation: 'Flexible. Relationship-building may extend meetings.',
      keyTips: [
        'Tea/coffee hospitality is essential - accept it',
        'Personal relationships precede business',
        'Family businesses dominate - understand dynamics',
        'Navigate cultural bridge between Europe and Middle East'
      ]
    },
    regulations: {
      easeOfBusiness: 69,
      corporateTaxRate: 25,
      keyRegulations: ['Commercial Code', 'Foreign Direct Investment Law', 'Labor Law', 'Data Protection Law'],
      complianceRisks: ['Regulatory unpredictability', 'Currency volatility', 'Political risk', 'Bureaucracy'],
      laborLaws: 'Strong worker protections. Severance obligations. Notice periods.'
    },
    marketDynamics: {
      gdpGrowth: 'Variable (3-5%)',
      inflation: 'Very high (40-80%)',
      unemployment: 'High (10%+)',
      keyIndustries: ['Automotive', 'Textiles', 'Agriculture', 'Tourism', 'Construction'],
      emergingOpportunities: ['Defense industry', 'Renewable energy', 'Tech startups', 'Healthcare', 'Logistics hub'],
      marketChallenges: ['Currency crisis', 'Inflation', 'Political instability', 'Regulatory changes'],
      competitiveLandscape: 'Large domestic market. Strategic location. Family conglomerates dominant.'
    },
    economicFactors: {
      stability: 'LOW',
      foreignInvestmentClimate: 'Open but volatile. Currency risk significant.',
      tradeAgreements: ['EU Customs Union', 'Various bilateral FTAs'],
      currencyVolatility: 'HIGH'
    },
    strategicAdvice: [
      'Hedge currency exposure aggressively',
      'Build strong local partnerships',
      'Strategic location between Europe and Middle East',
      'Young, dynamic workforce despite challenges'
    ]
  },

  NG: {
    code: 'NG',
    name: 'Nigeria',
    region: 'Africa',
    currency: { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
    businessCulture: {
      communicationStyle: 'Relationship-focused. English widespread. Warmth and hospitality valued.',
      decisionMaking: 'Hierarchical. Seniority and connections matter.',
      negotiationApproach: 'Relationship-based. Patience required. Personal connections important.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Flexible. "African time" is a concept. Relationships first.',
      keyTips: [
        'Build relationships through hospitality and socializing',
        'Regional and ethnic diversity requires sensitivity',
        'Religious considerations (Muslim north, Christian south)',
        'Persistence and patience are essential'
      ]
    },
    regulations: {
      easeOfBusiness: 56,
      corporateTaxRate: 30,
      keyRegulations: ['Companies and Allied Matters Act', 'Nigerian Content Act', 'FOREX regulations', 'Data Protection'],
      complianceRisks: ['FOREX availability', 'Bureaucratic complexity', 'Corruption challenges', 'Infrastructure gaps'],
      laborLaws: 'Moderate protections. Labour Act governs employment. Severance for redundancy.'
    },
    marketDynamics: {
      gdpGrowth: '2-3% average',
      inflation: 'High (15-25%)',
      unemployment: 'Very high (33%)',
      keyIndustries: ['Oil & Gas', 'Telecom', 'Banking', 'Agriculture', 'Entertainment (Nollywood)'],
      emergingOpportunities: ['Fintech', 'E-commerce', 'AgriTech', 'Solar energy', 'Entertainment tech'],
      marketChallenges: ['FOREX scarcity', 'Infrastructure gaps', 'Security issues', 'Power supply'],
      competitiveLandscape: 'Africa\'s largest economy. Young population. Dynamic entrepreneurship.'
    },
    economicFactors: {
      stability: 'LOW',
      foreignInvestmentClimate: 'Challenging but opportunities exist',
      tradeAgreements: ['AfCFTA', 'ECOWAS'],
      currencyVolatility: 'HIGH'
    },
    strategicAdvice: [
      'Partner with experienced local operators',
      'Plan for FOREX challenges creatively',
      'Leverage the massive consumer market opportunity',
      'Build for the long-term despite short-term challenges'
    ]
  },

  VN: {
    code: 'VN',
    name: 'Vietnam',
    region: 'Southeast Asia',
    currency: { code: 'VND', symbol: '₫', name: 'Vietnamese Dong' },
    businessCulture: {
      communicationStyle: 'Indirect and hierarchical. Face-saving important. Vietnamese used locally.',
      decisionMaking: 'Hierarchical. Party/government relationships matter.',
      negotiationApproach: 'Patient and relationship-focused. Trust development essential.',
      hierarchyLevel: 'HIGH',
      relationshipImportance: 'HIGH',
      timeOrientation: 'Flexible. Relationship-building takes precedence.',
      keyTips: [
        'Government relationships important in all sectors',
        'Age and seniority command respect',
        'Tet (Lunar New Year) is major holiday - business stops',
        'Face-saving is crucial in all interactions'
      ]
    },
    regulations: {
      easeOfBusiness: 70,
      corporateTaxRate: 20,
      keyRegulations: ['Enterprise Law', 'Investment Law', 'Labor Code', 'Cybersecurity Law'],
      complianceRisks: ['Bureaucratic complexity', 'Land use rights', 'IP enforcement', 'Regulatory interpretation'],
      laborLaws: 'Strong worker protections. Social insurance mandatory. Union presence.'
    },
    marketDynamics: {
      gdpGrowth: '6-7% average',
      inflation: 'Moderate (3-4%)',
      unemployment: 'Low (2-3%)',
      keyIndustries: ['Electronics Manufacturing', 'Textiles', 'Agriculture', 'Tourism', 'E-commerce'],
      emergingOpportunities: ['Electronics/tech manufacturing', 'E-commerce', 'Renewable energy', 'Digital economy', 'Fintech'],
      marketChallenges: ['Skills gaps', 'Infrastructure outside major cities', 'Bureaucracy', 'IP concerns'],
      competitiveLandscape: 'Rising manufacturing hub. Young workforce. Trade deal benefits (CPTPP, EVFTA).'
    },
    economicFactors: {
      stability: 'MEDIUM',
      foreignInvestmentClimate: 'Very welcoming. Government promotes FDI.',
      tradeAgreements: ['CPTPP', 'EVFTA', 'RCEP', 'Various bilateral FTAs'],
      currencyVolatility: 'LOW'
    },
    strategicAdvice: [
      'Excellent China+1 manufacturing alternative',
      'Leverage trade agreements (CPTPP, EVFTA) for market access',
      'Build government relationships for smooth operations',
      'Invest in workforce development'
    ]
  }
};

// Helper function to get country insight by code
export const getCountryInsight = (code: string): CountryInsight | null => {
  return countryInsights[code] || null;
};

// Helper to get strategic advice for a country
export const getStrategicAdvice = (code: string): string[] => {
  const insight = countryInsights[code];
  return insight?.strategicAdvice || [
    'Research local business customs and regulations',
    'Build relationships with local partners',
    'Understand the regulatory environment',
    'Consider cultural factors in your strategy'
  ];
};

// Helper to get business culture tips
export const getBusinessCultureTips = (code: string): string[] => {
  const insight = countryInsights[code];
  return insight?.businessCulture.keyTips || [
    'Be respectful of local customs',
    'Learn basic greetings in the local language',
    'Understand the business hierarchy',
    'Build relationships before pushing for deals'
  ];
};

// Helper to format country context for AI prompts
export const formatCountryContextForAI = (code: string): string => {
  const insight = countryInsights[code];
  if (!insight) return 'Standard international business environment';
  
  return `
Country: ${insight.name} (${insight.region})
Currency: ${insight.currency.name} (${insight.currency.symbol})
Ease of Business Score: ${insight.regulations.easeOfBusiness}/100
Corporate Tax Rate: ${insight.regulations.corporateTaxRate}%
Economic Stability: ${insight.economicFactors.stability}
GDP Growth: ${insight.marketDynamics.gdpGrowth}
Key Industries: ${insight.marketDynamics.keyIndustries.join(', ')}
Business Culture: ${insight.businessCulture.communicationStyle}
Hierarchy Level: ${insight.businessCulture.hierarchyLevel}
Relationship Importance: ${insight.businessCulture.relationshipImportance}
Key Challenges: ${insight.marketDynamics.marketChallenges.join(', ')}
Opportunities: ${insight.marketDynamics.emergingOpportunities.join(', ')}
`.trim();
};

export const SUPPORTED_COUNTRIES = Object.keys(countryInsights);
export const COUNTRY_COUNT = Object.keys(countryInsights).length;
