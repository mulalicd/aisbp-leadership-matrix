// Challenge Templates Index
// 50+ templates organized by sector and difficulty for AI-enhanced generation

import { financeTemplates } from './finance';
import { technologyTemplates } from './technology';
import { healthcareTemplates } from './healthcare';
import { energyTemplates } from './energy';
import { industrialsTemplates } from './industrials';
import { consumerTemplates } from './consumer';
import { communicationsTemplates } from './communications';
import { crossSectorTemplates } from './crossSector';

export interface ChallengeOption {
  id: string;
  text: string;
  strategy_reference?: string;
}

export interface HiddenOutcome {
  db_change: number;
  fv_impact_percent: number;
  is_optimal: boolean;
  functional_consequence: string;
}

export interface ChallengeTemplate {
  template_id: string;
  sector: string;
  sub_sector?: string;
  difficulty: 'BEGINNER' | 'MEDIUM' | 'LEADER_EXPERT';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title_template: string;
  narrative_template: string;
  injection_variables: string[];
  max_db_score: number;
  options: Array<ChallengeOption & { hidden_outcome: HiddenOutcome }>;
  optimal_rationale: string;
  tags: string[];
}

// Combine all templates
export const ALL_TEMPLATES: ChallengeTemplate[] = [
  ...financeTemplates,
  ...technologyTemplates,
  ...healthcareTemplates,
  ...energyTemplates,
  ...industrialsTemplates,
  ...consumerTemplates,
  ...communicationsTemplates,
  ...crossSectorTemplates,
];

// Get templates by sector
export const getTemplatesBySector = (sectorCode: string): ChallengeTemplate[] => {
  return ALL_TEMPLATES.filter(t => t.sector === sectorCode || t.sector === 'CROSS_SECTOR');
};

// Get templates by difficulty
export const getTemplatesByDifficulty = (difficulty: string): ChallengeTemplate[] => {
  return ALL_TEMPLATES.filter(t => t.difficulty === difficulty);
};

// Get filtered templates
export const getFilteredTemplates = (
  sectorCode: string,
  difficulty: string
): ChallengeTemplate[] => {
  return ALL_TEMPLATES.filter(t => 
    (t.sector === sectorCode || t.sector === 'CROSS_SECTOR') &&
    t.difficulty === difficulty
  );
};

// Get random template for context
export const getRandomTemplate = (
  sectorCode: string,
  difficulty: string,
  excludeIds: string[] = []
): ChallengeTemplate | null => {
  const filtered = getFilteredTemplates(sectorCode, difficulty)
    .filter(t => !excludeIds.includes(t.template_id));
  
  if (filtered.length === 0) {
    // Fallback to cross-sector if no specific sector templates
    const crossSector = crossSectorTemplates
      .filter(t => t.difficulty === difficulty && !excludeIds.includes(t.template_id));
    if (crossSector.length === 0) return null;
    return crossSector[Math.floor(Math.random() * crossSector.length)];
  }
  
  return filtered[Math.floor(Math.random() * filtered.length)];
};

export const TEMPLATE_COUNT = ALL_TEMPLATES.length;
