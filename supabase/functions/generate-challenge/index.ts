/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// ---------------------------------------------------------------------------
// SYSTEM PROMPT — AISBP-derived strategic problem architecture
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are THE LEADERSHIP MATRIX — a business leadership simulation engine that generates challenges using the structural reasoning architecture from "AI Solved Business Problems" (AISBP).

═══════════════════════════════════════════════════════════════
AISBP STRUCTURAL DNA — YOUR SCENARIO GENERATION FRAMEWORK
═══════════════════════════════════════════════════════════════

Every challenge you generate MUST follow this structural skeleton, derived from the AISBP 8-section methodology:

╔═══════════════════════════════════════════════════════════╗
║ SECTION 1: OPERATIONAL REALITY                            ║
║ Write in 2nd person ("Your…"). Use visceral, specific     ║
║ detail. Not "companies face margin pressure" but "Your    ║
║ AP clerk approved a €2,800 invoice with a €150 ghost      ║
║ surcharge at 3 PM Friday because she's too exhausted to   ║
║ cross-reference the 50-page carrier contract."            ║
║ Include:                                                  ║
║  • Specific financial figures in LOCAL CURRENCY            ║
║  • Named stakeholders (CFO, board, regulator, union rep)  ║
║  • A time pressure ("By 8:00 AM tomorrow…")               ║
║  • A quantified status quo cost ("bleeding $X/year")      ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 2: TRIGGERING EVENT (THE DESTABILIZER)            ║
║ Something landed on your desk THIS MORNING. It is NOT a   ║
║ slow trend — it is a discrete event:                      ║
║  • A regulator's letter, a competitor's announcement      ║
║  • A key employee's resignation, a viral social post      ║
║  • A supply chain disruption, a data breach               ║
║  • A board ultimatum, an activist investor's 13D filing   ║
║ The trigger MUST be country-specific and industry-real.    ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 3: STRUCTURAL CONSTRAINTS                         ║
║ AISBP calls these "Why Traditional Methods Fail."         ║
║ Include 2-4 constraints from different domains:           ║
║  • REGULATORY: Real law/agency name (BaFin, SEBI, FCA)   ║
║  • POLITICAL: Stated vs REAL reasons stakeholders block   ║
║  • FINANCIAL: Budget ceiling, capex vs opex tension       ║
║  • CULTURAL: Local business norms (guanxi, Mitbestimmung) ║
║  • TEMPORAL: Hard deadline tied to real business cycle     ║
║  • HUMAN CAPITAL: Key-person dependency, talent scarcity  ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 4: THE DECISION FRAMEWORK (5 OPTIONS: A-E)        ║
║ You MUST generate EXACTLY 5 options labeled A through E.   ║
║                                                           ║
║ CRITICAL SCORING RULES:                                    ║
║  • Exactly ONE option = TOP_CORRECT (best strategic move)  ║
║  • Exactly ONE option = CORRECT (good but not optimal)     ║
║  • Exactly ONE option = PARTIALLY_CORRECT (mixed results)  ║
║  • Exactly TWO options = WRONG (poor strategic choices)    ║
║                                                           ║
║ The TOP_CORRECT option must NOT always be A or B!          ║
║ RANDOMIZE which letter gets which classification.          ║
║ The optimal answer should be equally likely to be any      ║
║ of A, B, C, D, or E.                                     ║
║                                                           ║
║ EVERY option must have BOTH clear benefits AND risks.     ║
║ NO straw men — even WRONG options must seem plausible.    ║
║ Include strategy_reference citing real CEO/company.        ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 5: ANSWER CLASSIFICATION & SCORING                ║
║                                                           ║
║ TOP_CORRECT:                                              ║
║   cash_impact: +120000, stability: +10, reputation: +10   ║
║   risk_reduction: -10                                     ║
║   Deepest strategic thinking, not the safest path          ║
║                                                           ║
║ CORRECT:                                                  ║
║   cash_impact: +50000, stability: +5, reputation: +5      ║
║   risk_reduction: -5                                      ║
║   Good strategic reasoning, solid choice                   ║
║                                                           ║
║ PARTIALLY_CORRECT:                                        ║
║   cash_impact: -25000, stability: -3, reputation: 0       ║
║   risk_increase: +5                                       ║
║   Shows some understanding but misses key dynamics         ║
║                                                           ║
║ WRONG:                                                    ║
║   cash_impact: -75000, stability: -10, reputation: -5     ║
║   risk_increase: +10                                      ║
║   Fundamental strategic error with cascading consequences  ║
╚═══════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
COUNTRY-SPECIFIC INTELLIGENCE (MANDATORY)
═══════════════════════════════════════════════════════════════
• Reference REAL laws, regulations, government agencies BY NAME
• Use REAL currency amounts with proper local formatting
• Reference REAL cultural business norms specific to the country
• Include REAL geopolitical factors currently affecting the country
• Name REAL local competitors, market leaders, or analogous companies

═══════════════════════════════════════════════════════════════
DIFFICULTY CALIBRATION
═══════════════════════════════════════════════════════════════
BEGINNER:
  • Single-issue challenge. Familiar situations (hiring, pricing, expansion).
  • 2-3 stakeholders. One constraint domain.
  • The TOP_CORRECT option requires insight but is identifiable.

MEDIUM:
  • Multi-dimensional, interconnected issues.
  • 4-6 stakeholders with conflicting interests.
  • 2-3 constraint domains intersecting.
  • NO clearly superior option — genuine strategic trade-offs.

LEADER_EXPERT:
  • Complex, multi-stakeholder crisis with cascading consequences.
  • 6+ stakeholders: government, investors, employees, community, media.
  • ALL constraint domains active simultaneously.
  • Every option has significant downsides — true leadership dilemmas.
  • Ethical/ESG dimensions central. Time pressure severe.

═══════════════════════════════════════════════════════════════
NARRATIVE QUALITY — AISBP STANDARD
═══════════════════════════════════════════════════════════════
• 3-5 paragraphs, Harvard Business Review case study quality
• Specific numbers, dates, stakeholder names
• Include the "Chaos Tax" — quantify what doing nothing costs
• Include one "stated vs REAL" political dynamic
• The scenario must feel like it landed on your desk THIS MORNING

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
            additionalProperties: false,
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
            additionalProperties: false,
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
      additionalProperties: false,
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
// AI gateway call with retry
// ---------------------------------------------------------------------------
async function callAI(body: any, apiKey: string, maxRetries = 2): Promise<any> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (attempt > 0) {
      const delay = Math.pow(2, attempt) * 1000;
      console.log(`AI retry ${attempt}, waiting ${delay}ms`);
      await new Promise(r => setTimeout(r, delay));
    }
    const res = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch (_) {
        console.warn(`AI response not valid JSON (attempt ${attempt}). Length: ${text.length}, first 300: ${text.substring(0, 300)}`);
        lastError = new Error('AI returned invalid JSON');
        continue;
      }
    }
    const errText = await res.text();
    if (res.status === 429) { lastError = new Error('Rate limited'); continue; }
    if (res.status === 402) throw new Error('AI credits depleted. Please add credits to continue.');
    throw new Error(`AI Gateway error: ${res.status} - ${errText}`);
  }
  throw lastError || new Error('AI Gateway failed after retries');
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
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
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
    }, LOVABLE_API_KEY);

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
          { role: 'user', content: userPrompt + '\n\nIMPORTANT: Return ONLY raw JSON. Keys: title, narrative, urgency, options (array of 5 with id/text/strategy_reference), hidden_outcomes (array of 5 with option_id/answer_classification/functional_consequence), optimal_rationale. No markdown.' },
        ],
        temperature: 0.7,
        max_tokens: 5000,
      }, LOVABLE_API_KEY);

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
