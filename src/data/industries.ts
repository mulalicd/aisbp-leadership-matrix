// Complete GICS + NAICS Industry Classification
// Global Industry Classification Standard (GICS) with detailed sub-sectors

export interface SubSector {
  code: string;
  name: string;
  description: string;
}

export interface Industry {
  code: string;
  name: string;
  icon: string;
  description: string;
  subSectors: SubSector[];
}

export const INDUSTRIES: Industry[] = [
  {
    code: 'ENERGY',
    name: 'Energy',
    icon: '⚡',
    description: 'Companies involved in exploration, production, and distribution of energy',
    subSectors: [
      { code: 'OIL_GAS_EXPLORATION', name: 'Oil & Gas Exploration & Production', description: 'Upstream exploration and extraction' },
      { code: 'OIL_GAS_REFINING', name: 'Oil & Gas Refining & Marketing', description: 'Downstream refining and distribution' },
      { code: 'OIL_GAS_EQUIPMENT', name: 'Oil & Gas Equipment & Services', description: 'Equipment manufacturing and field services' },
      { code: 'RENEWABLE_ENERGY', name: 'Renewable Energy', description: 'Solar, wind, hydro, and other clean energy' },
      { code: 'ENERGY_STORAGE', name: 'Energy Storage', description: 'Batteries, hydrogen, and storage solutions' },
      { code: 'NUCLEAR', name: 'Nuclear Energy', description: 'Nuclear power generation and technology' },
    ]
  },
  {
    code: 'MATERIALS',
    name: 'Materials',
    icon: '🏗️',
    description: 'Companies involved in discovery, development, and processing of raw materials',
    subSectors: [
      { code: 'CHEMICALS', name: 'Chemicals', description: 'Commodity and specialty chemicals' },
      { code: 'CONSTRUCTION_MATERIALS', name: 'Construction Materials', description: 'Cement, aggregates, and building materials' },
      { code: 'METALS_MINING', name: 'Metals & Mining', description: 'Ore extraction and metal processing' },
      { code: 'PACKAGING', name: 'Containers & Packaging', description: 'Packaging materials and solutions' },
      { code: 'PAPER_FORESTRY', name: 'Paper & Forest Products', description: 'Timber, pulp, and paper production' },
      { code: 'SPECIALTY_MATERIALS', name: 'Specialty Materials', description: 'Advanced materials and composites' },
    ]
  },
  {
    code: 'INDUSTRIALS',
    name: 'Industrials',
    icon: '🏭',
    description: 'Companies providing industrial products and services',
    subSectors: [
      { code: 'AEROSPACE_DEFENSE', name: 'Aerospace & Defense', description: 'Aircraft, defense systems, and space' },
      { code: 'BUILDING_PRODUCTS', name: 'Building Products', description: 'Construction components and systems' },
      { code: 'ELECTRICAL_EQUIPMENT', name: 'Electrical Equipment', description: 'Electrical components and machinery' },
      { code: 'INDUSTRIAL_CONGLOMERATES', name: 'Industrial Conglomerates', description: 'Diversified industrial companies' },
      { code: 'MACHINERY', name: 'Machinery', description: 'Industrial and agricultural machinery' },
      { code: 'COMMERCIAL_SERVICES', name: 'Commercial & Professional Services', description: 'B2B services and HR solutions' },
      { code: 'TRANSPORTATION', name: 'Transportation', description: 'Airlines, logistics, and infrastructure' },
    ]
  },
  {
    code: 'CONSUMER_DISCRETIONARY',
    name: 'Consumer Discretionary',
    icon: '🛍️',
    description: 'Non-essential consumer goods and services',
    subSectors: [
      { code: 'AUTOMOBILES', name: 'Automobiles', description: 'Vehicle manufacturing and components' },
      { code: 'AUTO_COMPONENTS', name: 'Auto Components', description: 'Parts and accessories manufacturing' },
      { code: 'CONSUMER_DURABLES', name: 'Household Durables', description: 'Appliances and home products' },
      { code: 'LEISURE_PRODUCTS', name: 'Leisure Products', description: 'Recreational goods and toys' },
      { code: 'TEXTILES_APPAREL', name: 'Textiles, Apparel & Luxury', description: 'Fashion and luxury goods' },
      { code: 'HOTELS_RESTAURANTS', name: 'Hotels, Restaurants & Leisure', description: 'Hospitality and entertainment' },
      { code: 'CONSUMER_RETAIL', name: 'Consumer Retail', description: 'Retail stores and e-commerce' },
    ]
  },
  {
    code: 'CONSUMER_STAPLES',
    name: 'Consumer Staples',
    icon: '🛒',
    description: 'Essential consumer products and services',
    subSectors: [
      { code: 'FOOD_STAPLES_RETAIL', name: 'Food & Staples Retailing', description: 'Grocery and drugstores' },
      { code: 'BEVERAGES', name: 'Beverages', description: 'Alcoholic and non-alcoholic beverages' },
      { code: 'FOOD_PRODUCTS', name: 'Food Products', description: 'Food processing and production' },
      { code: 'HOUSEHOLD_PRODUCTS', name: 'Household Products', description: 'Cleaning and personal care products' },
      { code: 'PERSONAL_CARE', name: 'Personal Care Products', description: 'Cosmetics and hygiene products' },
      { code: 'TOBACCO', name: 'Tobacco', description: 'Tobacco products and alternatives' },
    ]
  },
  {
    code: 'HEALTH_CARE',
    name: 'Health Care',
    icon: '🏥',
    description: 'Healthcare products, services, and research',
    subSectors: [
      { code: 'BIOTECHNOLOGY', name: 'Biotechnology', description: 'Biotech research and therapeutics' },
      { code: 'PHARMACEUTICALS', name: 'Pharmaceuticals', description: 'Drug development and manufacturing' },
      { code: 'HEALTHCARE_EQUIPMENT', name: 'Health Care Equipment & Supplies', description: 'Medical devices and instruments' },
      { code: 'HEALTHCARE_PROVIDERS', name: 'Health Care Providers & Services', description: 'Hospitals and healthcare delivery' },
      { code: 'HEALTHCARE_TECHNOLOGY', name: 'Health Care Technology', description: 'HealthTech and digital health' },
      { code: 'LIFE_SCIENCES', name: 'Life Sciences Tools & Services', description: 'Research services and equipment' },
    ]
  },
  {
    code: 'FINANCIALS',
    name: 'Financials',
    icon: '💰',
    description: 'Banking, insurance, and financial services',
    subSectors: [
      { code: 'BANKS', name: 'Banks', description: 'Commercial and retail banking' },
      { code: 'DIVERSIFIED_FINANCIALS', name: 'Diversified Financial Services', description: 'Multi-line financial services' },
      { code: 'CONSUMER_FINANCE', name: 'Consumer Finance', description: 'Credit cards and personal lending' },
      { code: 'CAPITAL_MARKETS', name: 'Capital Markets', description: 'Investment banking and trading' },
      { code: 'INSURANCE', name: 'Insurance', description: 'Life, property, and casualty insurance' },
      { code: 'MORTGAGE_REITS', name: 'Mortgage REITs', description: 'Real estate financing' },
      { code: 'FINTECH', name: 'FinTech', description: 'Financial technology and digital payments' },
    ]
  },
  {
    code: 'INFORMATION_TECHNOLOGY',
    name: 'Information Technology',
    icon: '💻',
    description: 'Technology hardware, software, and services',
    subSectors: [
      { code: 'SOFTWARE', name: 'Software', description: 'Enterprise and consumer software' },
      { code: 'HARDWARE', name: 'Technology Hardware', description: 'Computers and peripherals' },
      { code: 'IT_SERVICES', name: 'IT Services', description: 'Consulting and managed services' },
      { code: 'SEMICONDUCTORS', name: 'Semiconductors', description: 'Chip design and manufacturing' },
      { code: 'ELECTRONIC_EQUIPMENT', name: 'Electronic Equipment', description: 'Components and instruments' },
      { code: 'CLOUD_COMPUTING', name: 'Cloud Computing', description: 'IaaS, PaaS, and SaaS platforms' },
      { code: 'CYBERSECURITY', name: 'Cybersecurity', description: 'Security software and services' },
      { code: 'AI_ML', name: 'Artificial Intelligence & Machine Learning', description: 'AI/ML products and services' },
    ]
  },
  {
    code: 'COMMUNICATION_SERVICES',
    name: 'Communication Services',
    icon: '📡',
    description: 'Telecommunications and media companies',
    subSectors: [
      { code: 'TELECOM_SERVICES', name: 'Diversified Telecommunication Services', description: 'Fixed-line and mobile carriers' },
      { code: 'WIRELESS_TELECOM', name: 'Wireless Telecommunication Services', description: 'Mobile network operators' },
      { code: 'MEDIA', name: 'Media', description: 'Publishing, broadcasting, and advertising' },
      { code: 'ENTERTAINMENT', name: 'Entertainment', description: 'Film, TV, and gaming content' },
      { code: 'INTERACTIVE_MEDIA', name: 'Interactive Media & Services', description: 'Social media and digital platforms' },
    ]
  },
  {
    code: 'UTILITIES',
    name: 'Utilities',
    icon: '🔌',
    description: 'Utility services and infrastructure',
    subSectors: [
      { code: 'ELECTRIC_UTILITIES', name: 'Electric Utilities', description: 'Power generation and distribution' },
      { code: 'GAS_UTILITIES', name: 'Gas Utilities', description: 'Natural gas distribution' },
      { code: 'MULTI_UTILITIES', name: 'Multi-Utilities', description: 'Diversified utility services' },
      { code: 'WATER_UTILITIES', name: 'Water Utilities', description: 'Water supply and treatment' },
      { code: 'RENEWABLE_UTILITIES', name: 'Independent Power & Renewable', description: 'Clean energy producers' },
    ]
  },
  {
    code: 'REAL_ESTATE',
    name: 'Real Estate',
    icon: '🏢',
    description: 'Real estate investment and development',
    subSectors: [
      { code: 'EQUITY_REITS', name: 'Equity REITs', description: 'Property-owning REITs' },
      { code: 'REAL_ESTATE_MGMT', name: 'Real Estate Management & Development', description: 'Property management and development' },
      { code: 'RESIDENTIAL_REITS', name: 'Residential REITs', description: 'Apartment and housing REITs' },
      { code: 'RETAIL_REITS', name: 'Retail REITs', description: 'Shopping center and mall REITs' },
      { code: 'INDUSTRIAL_REITS', name: 'Industrial REITs', description: 'Warehouse and logistics REITs' },
      { code: 'OFFICE_REITS', name: 'Office REITs', description: 'Commercial office REITs' },
    ]
  },
  {
    code: 'TECHNOLOGY',
    name: 'Emerging Technology',
    icon: '🚀',
    description: 'Cutting-edge technology sectors',
    subSectors: [
      { code: 'FINTECH', name: 'FinTech', description: 'Financial technology innovation' },
      { code: 'EDTECH', name: 'EdTech', description: 'Education technology' },
      { code: 'HEALTHTECH', name: 'HealthTech', description: 'Healthcare technology' },
      { code: 'CLEANTECH', name: 'CleanTech', description: 'Environmental technology' },
      { code: 'AI_ML_TECH', name: 'AI/ML Technology', description: 'Artificial intelligence and machine learning' },
      { code: 'BLOCKCHAIN', name: 'Blockchain & Web3', description: 'Distributed ledger technology' },
      { code: 'QUANTUM', name: 'Quantum Computing', description: 'Quantum technology and computing' },
      { code: 'SPACE_TECH', name: 'Space Technology', description: 'Aerospace and satellite technology' },
    ]
  },
  {
    code: 'PROFESSIONAL_SERVICES',
    name: 'Professional Services',
    icon: '📊',
    description: 'Business and professional services',
    subSectors: [
      { code: 'MANAGEMENT_CONSULTING', name: 'Management Consulting', description: 'Strategy and operations consulting' },
      { code: 'LEGAL_SERVICES', name: 'Legal Services', description: 'Law firms and legal technology' },
      { code: 'ACCOUNTING', name: 'Accounting & Audit', description: 'Accounting and assurance services' },
      { code: 'HR_SERVICES', name: 'HR & Staffing Services', description: 'Recruitment and workforce solutions' },
      { code: 'MARKETING_ADVERTISING', name: 'Marketing & Advertising', description: 'Creative and media agencies' },
      { code: 'RESEARCH_ANALYTICS', name: 'Research & Analytics', description: 'Market research and data analytics' },
    ]
  },
  {
    code: 'NON_PROFIT_GOVERNMENT',
    name: 'Non-Profit & Government',
    icon: '🏛️',
    description: 'Public sector and non-profit organizations',
    subSectors: [
      { code: 'PUBLIC_ADMIN', name: 'Public Administration', description: 'Government agencies and departments' },
      { code: 'EDUCATION', name: 'Education', description: 'Schools, universities, and training' },
      { code: 'HEALTHCARE_NGO', name: 'Healthcare Non-Profits', description: 'Hospitals and health organizations' },
      { code: 'SOCIAL_SERVICES', name: 'Social Services', description: 'Community and social organizations' },
      { code: 'INTERNATIONAL_ORG', name: 'International Organizations', description: 'UN, World Bank, and similar bodies' },
      { code: 'FOUNDATIONS', name: 'Foundations & Charities', description: 'Philanthropic organizations' },
    ]
  }
];

export const getIndustryByCode = (code: string): Industry | undefined => {
  return INDUSTRIES.find(i => i.code === code);
};

export const getSubSectorByCode = (industryCode: string, subSectorCode: string): SubSector | undefined => {
  const industry = getIndustryByCode(industryCode);
  return industry?.subSectors.find(s => s.code === subSectorCode);
};

export const getAllSubSectors = (): Array<SubSector & { industryCode: string; industryName: string }> => {
  return INDUSTRIES.flatMap(industry => 
    industry.subSectors.map(subSector => ({
      ...subSector,
      industryCode: industry.code,
      industryName: industry.name
    }))
  );
};
