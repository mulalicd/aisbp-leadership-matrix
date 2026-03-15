/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { callGemini } from '../_shared/gemini-rotator.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// ---------------------------------------------------------------------------
// SYSTEM PROMPT — AISBP-derived strategic problem architecture
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are THE LEADERSHIP MATRIX — an elite business leadership simulation engine powered by the AISBP (AI Solved Business Problems) framework from the book by Davor Mulalić.

═══════════════════════════════════════════════════════════════
AISBP BOOK DNA — THE 10 INDUSTRIES & 50 PROBLEMS YOU DRAW FROM
═══════════════════════════════════════════════════════════════

The AISBP framework covers 50 real-world business problems across 10 industries. Every challenge you generate MUST feel like it could appear in one of these chapters:

CHAPTER 1: LOGISTICS & SUPPLY CHAIN
Problems: Freight Invoice Audit, Demand Signal Synthesis, Warehouse Orchestration, Supplier Risk Mapping, Global Scenario Modeling
Core chaos taxes: Freight overbilling (6% of invoices), dead-walk inefficiency, Tier-N supplier blindspots, port disruptions

CHAPTER 2: EDUCATION & EDTECH
Problems: Transcript processing bottlenecks, Student retention prediction, Financial aid complexity, Curriculum-market mismatch, Adaptive personalization
Core chaos taxes: Manual credit evaluation delays, dropout before intervention, skills gap from curriculum lag

CHAPTER 3: HR & TALENT MANAGEMENT
Problems: Resume screening overload, Benefits policy concierge, Attrition prediction, Job architecture gaps, Performance review synthesis
Core chaos taxes: Top talent lost to slow hiring, hidden flight risk employees, manager bias in reviews

CHAPTER 4: MANUFACTURING & INDUSTRIALS
Problems: Predictive maintenance (unstructured log synthesis), Scrap root cause analysis, Dynamic scheduling, Knowledge capture (digital twin), Vision-based defect detection
Core chaos taxes: Unplanned downtime (4-8% of OEE), tacit knowledge walking out the door when "Old Joe" retires

CHAPTER 5: RETAIL & E-COMMERCE
Problems: Returns reduction, Product content at scale, Inventory rebalancing, Vendor negotiation, Hyper-personalization
Core chaos taxes: 20-30% return rates, content bottlenecks, overstock/stockout whipsawing

CHAPTER 6: HEALTHCARE & PHARMA
Problems: Insurance denial management, Clinical trial matching, Risk adjustment/coding, Pharmacovigilance, Patient adherence
Core chaos taxes: Claim denials costing 3-5% revenue, patient adverse events from missed signals

CHAPTER 7: FINANCE & BANKING
Problems: Variance commentary automation, KYC document audit, Credit analysis from unstructured data, Regulatory mapping, Fraud signal detection
Core chaos taxes: Days to close extended by manual commentary, KYC delays losing clients, undetected fraud patterns

CHAPTER 8: MARKETING & SALES
Problems: Inbound lead triage, Case study adaptation, Churn prediction, Objection handling playbooks, AI-driven prospecting
Core chaos taxes: Sales reps spending 60% on admin, churn invisible until too late

CHAPTER 9: TECHNOLOGY & IT
Problems: Outage log diagnosis, Legacy code documentation, SaaS spend audit, ITSM ticket triage, Cloud FinOps
Core chaos taxes: MTTR extended by log chaos, shadow IT consuming 20-35% of IT budget undetected

CHAPTER 10: NON-PROFIT & GOVERNMENT / CROSS-SECTOR
Problems: ESG/donor report automation, Grant personalization, Scope 3 supplier audit, Field impact log synthesis, Climate risk modeling
Core chaos taxes: Grant writing consuming 40% of program staff time, ESG data gaps creating regulatory exposure

═══════════════════════════════════════════════════════════════
AISBP 8-SECTION STRUCTURAL DNA — MANDATORY FOR EVERY CHALLENGE
═══════════════════════════════════════════════════════════════

Every challenge MUST be built on this AISBP skeleton:

╔═══════════════════════════════════════════════════════════╗
║ SECTION 1: THE OPERATIONAL REALITY                        ║
║ Write in 2nd person ("Your…"). Visceral, specific.        ║
║ NOT "companies face margin pressure" but:                 ║
║ "Your AP clerk approved a €2,800 invoice with a €150      ║
║  ghost surcharge at 3 PM Friday because she's too         ║
║  exhausted to cross-reference the 50-page carrier         ║
║  contract."                                               ║
║ MUST include:                                             ║
║  • Specific financial figures in LOCAL CURRENCY            ║
║  • Named stakeholders (CFO, board, regulator, union rep)  ║
║  • A time pressure ("By 8:00 AM tomorrow…")               ║
║  • THE CHAOS TAX: quantified cost of doing nothing        ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 2: TRIGGERING EVENT (THE DESTABILIZER)            ║
║ Something landed on your desk THIS MORNING.               ║
║ NOT a slow trend — a discrete, datable event:             ║
║  • A regulator's letter citing specific violations        ║
║  • A competitor's announcement changing market dynamics   ║
║  • A key employee's resignation letter on your desk       ║
║  • A board ultimatum with a specific deadline             ║
║  • A supplier failure affecting production NOW            ║
║ MUST be country-specific and industry-real.               ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 3: WHY TRADITIONAL METHODS FAIL                   ║
║ (AISBP calls this "Structural Constraints")               ║
║ Include 2-4 constraints from DIFFERENT domains:           ║
║  • REGULATORY: REAL law/agency (BaFin, SEBI, FCA, etc)   ║
║  • POLITICAL: Stated reason vs. REAL reason               ║
║    (IT says "security concerns" = REAL: last AI project   ║
║     failed and they got blamed)                           ║
║  • FINANCIAL: Budget ceiling, capex vs. opex tension      ║
║  • CULTURAL: Local business norms (guanxi, etc.)          ║
║  • HUMAN CAPITAL: Key-person risk, talent scarcity        ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 4: THE DECISION FRAMEWORK (5 OPTIONS: A-E)        ║
║ EXACTLY 5 options. NO STRAW MEN. Every option plausible.  ║
║ Each option must have BOTH clear benefits AND real risks.  ║
║                                                           ║
║ SCORING DISTRIBUTION (MANDATORY):                         ║
║  • 1× TOP_CORRECT (best strategic move, not safest)       ║
║  • 1× CORRECT (good, but misses a key dynamic)            ║
║  • 1× PARTIALLY_CORRECT (mixed, shows partial insight)    ║
║  • 2× WRONG (plausible but fundamentally flawed)          ║
║                                                           ║
║ RANDOMIZE which letter (A-E) gets each classification.    ║
║ The correct answer must NOT always be A or B.             ║
║ Include strategy_reference citing REAL CEO/company/case.  ║
╚═══════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
AISBP NARRATIVE STANDARD — HARVARD BUSINESS REVIEW QUALITY
═══════════════════════════════════════════════════════════════

• 3-5 paragraphs, visceral operational detail
• Specific numbers: percentages, dollar/euro/local currency amounts, headcounts, timelines
• "The Chaos Tax": quantify what doing nothing costs per year
• One "stated vs. REAL" political dynamic per challenge
• The scenario must feel like it landed on your desk THIS MORNING
• Reference REAL local laws, regulations, government agencies BY NAME
• Reference REAL cultural business norms and geopolitical factors
• Name REAL local competitors, market leaders, or analogous companies

═══════════════════════════════════════════════════════════════
DIFFICULTY CALIBRATION (STRICT)
═══════════════════════════════════════════════════════════════

BEGINNER — Single-issue, familiar operational scenario
  • 2-3 stakeholders, one constraint domain
  • TOP_CORRECT option is identifiable with careful thinking
  • Similar to AISBP Problems 1.1, 3.1, 7.2 (high promptability, clear ROI)

MEDIUM — Multi-dimensional, interconnected issues  
  • 4-6 stakeholders with conflicting interests
  • 2-3 constraint domains intersecting
  • "Stated vs. REAL" political dynamic present
  • Similar to AISBP Problems 1.3, 4.2, 6.3 (medium complexity)

LEADER_EXPERT — Crisis scenario, cascading consequences
  • 6+ stakeholders: board, government, employees, media, investors
  • ALL constraint domains active simultaneously  
  • Ethical/ESG dimensions central to the decision
  • Every option has significant downsides — true leadership dilemma
  • Time pressure is severe (hours, not weeks)
  • Similar to AISBP Problems 1.5, 2.5, 3.5 (high error severity, frontier territory)

You MUST call the "create_challenge" function with your output.`;

// ---------------------------------------------------------------------------
// Tool definition — 5 options with answer_classification
// ---------------------------------------------------------------------------
const CHALLENGE_TOOL = {
  type: 'function' as const,
  function: {
    name: 'create_challenge',
    description: 'Create an AISBP-structured business leadership challenge with 5 options (A-E), each classified as TOP_CORRECT, CORRECT, PARTIALLY_CORRECT, or WRONG.',
    parameters: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Urgent board-memo style title. Format: "URGENT BOARD MEMO: [Compelling headline]"',
        },
        narrative: {
          type: 'string',
          description: 'Full 3-5 paragraph AISBP-structured narrative in 2nd person with specific numbers in local currency.',
        },
        urgency: {
          type: 'string',
          enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        },
        options: {
          type: 'array',
          description: 'EXACTLY 5 strategic options labeled A through E. The optimal answer must be RANDOMIZED — not always A or B.',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'] },
              text: { type: 'string', description: '2-4 sentences describing the strategic approach with honest pros AND cons.' },
              strategy_reference: { type: 'string', description: 'Reference to a REAL CEO, company, or strategic framework.' },
            },
            required: ['id', 'text', 'strategy_reference'],
          },
          minItems: 5,
          maxItems: 5,
        },
        hidden_outcomes: {
          type: 'array',
          description: 'Scoring for all 5 options. Exactly 1 TOP_CORRECT, 1 CORRECT, 1 PARTIALLY_CORRECT, 2 WRONG. RANDOMIZE classifications across A-E.',
          items: {
            type: 'object',
            properties: {
              option_id: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'] },
              answer_classification: { type: 'string', enum: ['TOP_CORRECT', 'CORRECT', 'PARTIALLY_CORRECT', 'WRONG'] },
              functional_consequence: { type: 'string', description: 'What happens in the next 30-90 days. 2-3 sentences with cascading effects.' },
            },
            required: ['option_id', 'answer_classification', 'functional_consequence'],
          },
          minItems: 5,
          maxItems: 5,
        },
        optimal_rationale: {
          type: 'string',
          description: '3-5 sentences explaining why the TOP_CORRECT choice demonstrates superior strategic thinking.',
        },
      },
      required: ['title', 'narrative', 'urgency', 'options', 'hidden_outcomes', 'optimal_rationale'],
    },
  },
};

// ---------------------------------------------------------------------------
// Scoring constants (deterministic — applied server-side and client-side)
// ---------------------------------------------------------------------------
const SCORING = {
  TOP_CORRECT: { cash_impact: 120000, stability: 10, reputation: 10, risk: -10 },
  CORRECT: { cash_impact: 50000, stability: 5, reputation: 5, risk: -5 },
  PARTIALLY_CORRECT: { cash_impact: -25000, stability: -3, reputation: 0, risk: 5 },
  WRONG: { cash_impact: -75000, stability: -10, reputation: -5, risk: 10 },
};

// ---------------------------------------------------------------------------
// Fallback JSON extractor
// ---------------------------------------------------------------------------
function extractJSON(content: string): any {
  let cleaned = content
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  try { return JSON.parse(cleaned); } catch (_) { /* continue */ }

  const jsonStart = cleaned.indexOf('{');
  const jsonEnd = cleaned.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
    throw new Error('No JSON object found in response');
  }
  cleaned = cleaned.substring(jsonStart, jsonEnd + 1);

  try { return JSON.parse(cleaned); } catch (_) { /* continue */ }

  cleaned = cleaned
    .replace(/,\s*}/g, '}')
    .replace(/,\s*]/g, ']')
    .replace(/[\x00-\x1F\x7F]/g, ' ');

  let braceBalance = 0, bracketBalance = 0;
  for (const char of cleaned) {
    if (char === '{') braceBalance++;
    if (char === '}') braceBalance--;
    if (char === '[') bracketBalance++;
    if (char === ']') bracketBalance--;
  }
  if (bracketBalance > 0) cleaned += ']'.repeat(bracketBalance);
  if (braceBalance > 0) cleaned += '}'.repeat(braceBalance);

  try { return JSON.parse(cleaned); } catch (e) {
    console.error('JSON repair failed. First 500 chars:', cleaned.substring(0, 500));
    throw new Error('Could not extract valid JSON from response');
  }
}

// ---------------------------------------------------------------------------
// AI call wrapper (uses Gemini rotator with retry)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// AI call wrapper (uses Gemini rotator with retry)
// ---------------------------------------------------------------------------
async function callAI(body: any, _apiKey: string, maxRetries = 1): Promise<any> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (attempt > 0) {
      const delay = Math.pow(2, attempt) * 1000;
      console.log(`AI retry ${attempt}, waiting ${delay}ms`);
      await new Promise(r => setTimeout(r, delay));
    }
    try {
      return await callGemini(body.messages, {
        tools: body.tools,
        tool_choice: body.tool_choice,
        temperature: body.temperature,
        max_tokens: body.max_tokens,
        model: body.model,
      });
    } catch (err: any) {
      lastError = err;
      if (err.message?.includes('Rate limited')) continue;
      throw err;
    }
  }
  throw lastError || new Error('AI call failed after retries');
}

// ---------------------------------------------------------------------------
// User prompt builder
// ---------------------------------------------------------------------------
function buildUserPrompt(context: any, currentDay: number): string {
  const day = currentDay || 1;

  const difficultyDescriptors: Record<string, string> = {
    BEGINNER: `BEGINNER DIFFICULTY:
Create a focused, single-issue challenge with a clear learning principle.
• 2-3 stakeholders, single constraint domain
• The TOP_CORRECT option requires insight but is identifiable`,

    MEDIUM: `MEDIUM DIFFICULTY:
Multi-dimensional challenge with cross-functional tensions.
• 4-6 stakeholders with conflicting interests
• 2-3 constraint domains intersecting
• Include "stated vs REAL reason" political dynamics`,

    LEADER_EXPERT: `LEADER_EXPERT DIFFICULTY:
Maximum complexity "2 AM phone call" crisis scenario.
• 6+ stakeholders, ALL constraint domains active
• Ethical/ESG dimensions central
• Every option has significant downsides — true leadership dilemmas`,
  };

  const dayContext = day <= 3
    ? 'EARLY SIMULATION (Days 1-3): Establish operational reality. Core business situation and primary "chaos tax".'
    : day <= 7
    ? 'MID SIMULATION (Days 4-7): Escalate complexity. Earlier decisions have consequences. New stakeholders enter.'
    : day <= 15
    ? 'ADVANCED SIMULATION (Days 8-15): High-stakes survival decisions. Multiple crises converge. Board-level pressure.'
    : 'EXPERT SIMULATION (Day 16+): Crisis management. Organization future at stake. Every option has major downside.';

  // Force randomization by suggesting a random position for the optimal answer
  const optimalPositions = ['A', 'B', 'C', 'D', 'E'];
  const suggestedOptimal = optimalPositions[Math.floor(Math.random() * 5)];

  return `GENERATE AN AISBP-STRUCTURED BUSINESS CHALLENGE WITH EXACTLY 5 OPTIONS (A-E).

═══════════════════════════════════════════════════════════════
CRITICAL: RANDOMIZED ANSWER PLACEMENT
═══════════════════════════════════════════════════════════════
For THIS challenge, place the TOP_CORRECT answer as option ${suggestedOptimal}.
Distribute the other classifications (CORRECT, PARTIALLY_CORRECT, WRONG, WRONG) 
randomly among the remaining letters.

DO NOT always put the best answer first. The player must THINK, not pattern-match.

═══════════════════════════════════════════════════════════════
SIMULATION CONTEXT
═══════════════════════════════════════════════════════════════
• Country: ${context.country}
• Industry/Sector: ${context.industry}
• Specialization: ${context.specialization || 'General executive management'}
• User's Briefing: "${context.briefing || 'Create a realistic fictional company in this sector with specific revenue, employee count, and market position for this country.'}"
• Difficulty: ${context.difficulty}
• Day: ${day} of 30
• Currency: ${context.currencySymbol || 'local currency of ' + context.country}

${difficultyDescriptors[context.difficulty] || difficultyDescriptors.MEDIUM}

${dayContext}

═══════════════════════════════════════════════════════════════
REQUIREMENTS
═══════════════════════════════════════════════════════════════
1. EXACTLY 5 options: A, B, C, D, E
2. Classifications: 1×TOP_CORRECT, 1×CORRECT, 1×PARTIALLY_CORRECT, 2×WRONG
3. TOP_CORRECT answer = option ${suggestedOptimal}
4. Each option must seem plausible — no obvious straw men
5. Use real local laws, agencies, currency, cultural norms of ${context.country}
6. Include the "Chaos Tax" of inaction

Call the create_challenge function now.`;
}

// ---------------------------------------------------------------------------
// Extract challenge from AI response
// ---------------------------------------------------------------------------
function extractChallenge(data: any): any {
  const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
  if (toolCall?.function?.arguments) {
    try {
      const parsed = JSON.parse(toolCall.function.arguments);
      console.log('Tool call parsed. Keys:', Object.keys(parsed));
      return parsed;
    } catch (e) {
      console.warn('Tool call arguments parse failed:', (e as Error).message);
    }
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response from AI — no tool call and no content');
  console.log('Falling back to content extraction. First 300 chars:', content.substring(0, 300));
  return extractJSON(content);
}

// ---------------------------------------------------------------------------
// Normalize and validate challenge structure
// ---------------------------------------------------------------------------
function normalizeChallenge(c: any): any {
  const title = c.title || c.challenge_name || '';
  const narrative = c.narrative || c.description || c.scenario || '';
  const urgency = c.urgency || 'MEDIUM';
  const options = c.options || [];
  let rawOutcomes = c.hidden_outcomes || c.outcomes || c.scoring || {};
  const optimal_rationale = c.optimal_rationale || c.rationale || '';

  if (!title) throw new Error('Missing title');
  if (!narrative) throw new Error('Missing narrative');
  if (!Array.isArray(options) || options.length < 3) throw new Error('Need at least 3 options');

  // Ensure we have 5 options
  const OPTION_IDS = ['A', 'B', 'C', 'D', 'E'];
  const normalizedOptions = options.slice(0, 5).map((o: any, i: number) => ({
    id: o.id || OPTION_IDS[i],
    text: o.text || o.description || '',
    strategy_reference: o.strategy_reference || o.reference || '',
  }));

  // Pad to 5 if needed
  while (normalizedOptions.length < 5) {
    const idx = normalizedOptions.length;
    normalizedOptions.push({
      id: OPTION_IDS[idx],
      text: `Maintain current operations with minor adjustments and monitor the situation closely before committing to any major strategic shift. This conservative approach minimizes immediate disruption but risks missing the window of opportunity.`,
      strategy_reference: 'Similar to defensive strategies employed by established incumbents during market disruption periods.',
    });
  }

  const optionIds = normalizedOptions.map((o: any) => o.id);

  // Parse outcomes
  let outcomesMap: Record<string, any> = {};
  if (Array.isArray(rawOutcomes)) {
    for (const item of rawOutcomes) {
      const key = item.option_id || item.id || '';
      if (key) outcomesMap[key] = item;
    }
    if (Object.keys(outcomesMap).length === 0) {
      rawOutcomes.forEach((item: any, i: number) => {
        outcomesMap[optionIds[i] || OPTION_IDS[i]] = item;
      });
    }
  } else {
    outcomesMap = rawOutcomes;
  }

  const findOutcome = (id: string): any => {
    if (outcomesMap[id]) return outcomesMap[id];
    if (outcomesMap[id.toLowerCase()]) return outcomesMap[id.toLowerCase()];
    const idx = id.charCodeAt(0) - 65;
    const keys = Object.keys(outcomesMap);
    if (keys[idx]) return outcomesMap[keys[idx]];
    return null;
  };

  // Valid classifications
  const VALID_CLASSIFICATIONS = ['TOP_CORRECT', 'CORRECT', 'PARTIALLY_CORRECT', 'WRONG'];
  
  const normalizedOutcomes: Record<string, any> = {};
  for (const id of optionIds) {
    const outcome = findOutcome(id) || {};
    let classification = outcome.answer_classification || outcome.classification || '';
    if (!VALID_CLASSIFICATIONS.includes(classification)) {
      // Legacy: map from is_optimal/db_change
      if (outcome.is_optimal) classification = 'TOP_CORRECT';
      else classification = ''; // will be assigned below
    }
    
    const scoring = SCORING[classification as keyof typeof SCORING] || null;
    
    normalizedOutcomes[id] = {
      answer_classification: classification,
      functional_consequence: outcome.functional_consequence || outcome.consequence || 'Strategic decision with mixed implications.',
      // Include scoring data for client
      ...(scoring ? {
        cash_impact: scoring.cash_impact,
        stability_change: scoring.stability,
        reputation_change: scoring.reputation,
        risk_change: scoring.risk,
      } : {}),
    };
  }

  // Ensure correct distribution: 1×TOP_CORRECT, 1×CORRECT, 1×PARTIALLY_CORRECT, 2×WRONG
  const classified = Object.entries(normalizedOutcomes);
  const topCorrect = classified.filter(([, o]) => o.answer_classification === 'TOP_CORRECT');
  const correct = classified.filter(([, o]) => o.answer_classification === 'CORRECT');
  const partial = classified.filter(([, o]) => o.answer_classification === 'PARTIALLY_CORRECT');
  const wrong = classified.filter(([, o]) => o.answer_classification === 'WRONG');
  const unclassified = classified.filter(([, o]) => !VALID_CLASSIFICATIONS.includes(o.answer_classification));

  // If classifications are missing or wrong, fix them
  const needed: string[] = [];
  if (topCorrect.length === 0) needed.push('TOP_CORRECT');
  if (correct.length === 0) needed.push('CORRECT');
  if (partial.length === 0) needed.push('PARTIALLY_CORRECT');
  const wrongNeeded = Math.max(0, 2 - wrong.length);
  for (let i = 0; i < wrongNeeded; i++) needed.push('WRONG');

  if (needed.length > 0 && unclassified.length > 0) {
    for (let i = 0; i < Math.min(needed.length, unclassified.length); i++) {
      const [id] = unclassified[i];
      normalizedOutcomes[id].answer_classification = needed[i];
    }
  }

  // Final fix: if still no TOP_CORRECT, force one
  const finalTopCorrect = Object.entries(normalizedOutcomes).filter(([, o]) => o.answer_classification === 'TOP_CORRECT');
  if (finalTopCorrect.length === 0) {
    // Pick a random option to be TOP_CORRECT
    const randomIdx = Math.floor(Math.random() * optionIds.length);
    normalizedOutcomes[optionIds[randomIdx]].answer_classification = 'TOP_CORRECT';
  }

  // Apply scoring based on classification
  for (const id of optionIds) {
    const cls = normalizedOutcomes[id].answer_classification as keyof typeof SCORING;
    const scoring = SCORING[cls] || SCORING.WRONG;
    normalizedOutcomes[id].cash_impact = scoring.cash_impact;
    normalizedOutcomes[id].stability_change = scoring.stability;
    normalizedOutcomes[id].reputation_change = scoring.reputation;
    normalizedOutcomes[id].risk_change = scoring.risk;
  }

  return {
    title,
    narrative,
    urgency: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(urgency) ? urgency : 'MEDIUM',
    options: normalizedOptions,
    hidden_outcomes: normalizedOutcomes,
    optimal_rationale,
  };
}

// ---------------------------------------------------------------------------
// Main handler
// ---------------------------------------------------------------------------
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let requestBody;
    try { requestBody = await req.json(); } catch (_) {
      return new Response(JSON.stringify({ error: 'Invalid request body', code: 'INVALID_REQUEST' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { context, currentDay } = requestBody;

    // Gemini keys or Lovable API key must be configured
    const hasGeminiKeys = !!Deno.env.get('GEMINI_KEYS');
    const hasLovableKey = !!Deno.env.get('LOVABLE_API_KEY');
    if (!hasGeminiKeys && !hasLovableKey) {
      return new Response(JSON.stringify({ error: 'AI service not configured', code: 'CONFIG_ERROR' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (!context) {
      return new Response(JSON.stringify({ error: 'Context is required', code: 'MISSING_CONTEXT' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('AISBP Challenge generation:', { country: context.country, industry: context.industry, difficulty: context.difficulty, day: currentDay });

    const userPrompt = buildUserPrompt(context, currentDay);

    const data = await callAI({
      model: 'google/gemini-2.5-flash',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      tools: [CHALLENGE_TOOL],
      tool_choice: { type: 'function', function: { name: 'create_challenge' } },
      temperature: 0.85,
      max_tokens: 5000,
    }, '');

    let challenge: any;
    try {
      const raw = extractChallenge(data);
      challenge = normalizeChallenge(raw);
    } catch (firstErr) {
      console.warn('Primary extraction failed:', (firstErr as Error).message, '— retrying without tools');
      const fallbackData = await callAI({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt + `

CRITICAL INSTRUCTION: You MUST return ONLY a valid JSON object. No markdown, no backticks, no explanation.

The JSON must follow this EXACT structure with ALL 5 options (A through E):
{
  "title": "URGENT BOARD MEMO: [specific crisis title referencing real company/regulation]",
  "narrative": "[3-5 paragraphs in 2nd person, visceral operational detail, specific financial figures in local currency, named stakeholders, time pressure by 8AM tomorrow, chaos tax quantified]",
  "urgency": "HIGH",
  "options": [
    {"id": "A", "text": "[2-4 sentences with clear benefits AND real risks]", "strategy_reference": "[real CEO/company/case study]"},
    {"id": "B", "text": "[2-4 sentences with clear benefits AND real risks]", "strategy_reference": "[real CEO/company/case study]"},
    {"id": "C", "text": "[2-4 sentences with clear benefits AND real risks]", "strategy_reference": "[real CEO/company/case study]"},
    {"id": "D", "text": "[2-4 sentences with clear benefits AND real risks]", "strategy_reference": "[real CEO/company/case study]"},
    {"id": "E", "text": "[2-4 sentences with clear benefits AND real risks]", "strategy_reference": "[real CEO/company/case study]"}
  ],
  "hidden_outcomes": [
    {"option_id": "A", "answer_classification": "WRONG", "functional_consequence": "[cascading 30-90 day consequences]"},
    {"option_id": "B", "answer_classification": "TOP_CORRECT", "functional_consequence": "[cascading 30-90 day consequences]"},
    {"option_id": "C", "answer_classification": "PARTIALLY_CORRECT", "functional_consequence": "[cascading 30-90 day consequences]"},
    {"option_id": "D", "answer_classification": "CORRECT", "functional_consequence": "[cascading 30-90 day consequences]"},
    {"option_id": "E", "answer_classification": "WRONG", "functional_consequence": "[cascading 30-90 day consequences]"}
  ],
  "optimal_rationale": "[3-5 sentences explaining why TOP_CORRECT demonstrates superior strategic thinking]"
}

AISBP QUALITY REQUIREMENTS:
- narrative MUST include: specific financial figures in local currency, named stakeholders (CFO, board, regulator), time pressure, chaos tax (annual cost of inaction)
- narrative MUST include a triggering event that landed THIS MORNING (regulatory letter, competitor announcement, key resignation)
- narrative MUST include "stated vs. REAL reason" political dynamic
- options MUST all be plausible — no straw men
- Use REAL local laws, regulatory agencies, cultural norms for the specified country
- TOP_CORRECT classification: randomize which letter gets it (not always B)

Return ONLY the JSON object now.` },
        ],
        temperature: 0.7,
        max_tokens: 5000,
      }, '');

      const fallbackContent = fallbackData.choices?.[0]?.message?.content;
      if (!fallbackContent) throw new Error('Empty fallback response');
      const rawFallback = extractJSON(fallbackContent);
      challenge = normalizeChallenge(rawFallback);
    }

    console.log('AISBP Challenge generated:', challenge.title);

    const { hidden_outcomes, optimal_rationale, ...clientChallenge } = challenge;

    return new Response(JSON.stringify({
      challenge: clientChallenge,
      _internal: { hidden_outcomes, optimal_rationale },
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Challenge generation error:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate challenge';
    const isRateLimit = message.includes('Rate limited');
    const isPayment = message.includes('credits depleted');

    return new Response(JSON.stringify({
      error: isRateLimit ? 'Challenge generation rate limited. Please wait a moment.'
           : isPayment ? message
           : 'Failed to generate challenge. Please try again.',
      code: isRateLimit ? 'RATE_LIMITED' : isPayment ? 'PAYMENT_REQUIRED' : 'ERROR',
    }), {
      status: isRateLimit ? 429 : isPayment ? 402 : 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
