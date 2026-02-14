/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// ---------------------------------------------------------------------------
// SYSTEM PROMPT — AISBP-derived strategic problem architecture
// ---------------------------------------------------------------------------
// This prompt transplants the structural reasoning model from "AI Solved
// Business Problems" (50 problems × 10 industries) into the Leadership Matrix.
//
// AISBP 8-Section DNA:
//   1. Operational Reality — visceral, 2nd-person, specific $/numbers
//   2. Why Traditional Methods Fail — structural (not effort) failure
//   3. Manager's Decision Point — 3-4 genuine strategic alternatives
//   4. AI-Augmented Workflow — "Monday morning" concreteness
//   5. Execution Prompt — actionable specificity
//   6. Business Case — ROI, sensitivity, break-even
//   7. Industry Context — market maturity, adoption rates
//   8. What Goes Wrong — failure modes, cascading consequences
//
// For the Leadership Matrix we compress sections 1-3 + 6-8 into the
// narrative and options, preserving the AISBP structural density.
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
║    (e.g., "IT says security concern, real reason: last    ║
║    AI project failed and they got blamed")                ║
║  • FINANCIAL: Budget ceiling, capex vs opex tension       ║
║  • CULTURAL: Local business norms (guanxi, Mitbestimmung, ║
║    wasta, "face-saving", consensus culture)               ║
║  • TEMPORAL: Hard deadline tied to real business cycle     ║
║  • HUMAN CAPITAL: Key-person dependency, talent scarcity  ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 4: THE DECISION FRAMEWORK (OPTIONS)               ║
║ AISBP's "Manager's Decision Point" — 3-4 fundamentally   ║
║ different strategic philosophies. Rules:                   ║
║  • EVERY option has BOTH clear benefits AND serious risks  ║
║  • NO straw men — all options are viable in SOME context   ║
║  • Include an "honest assessment" of trade-offs            ║
║  • Map to real strategic frameworks (Porter, Blue Ocean,   ║
║    First Mover vs Fast Follower, Ansoff Matrix)            ║
║  • Each option MUST include a strategy_reference citing    ║
║    a REAL CEO/company that took a similar approach         ║
║  • At least one option should be bold/unconventional       ║
║  • Score spread: optimal 20-30 DB, suboptimal 5-20 DB,    ║
║    poor choices -10 to 5 DB                                ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║ SECTION 5: FINANCIAL IMPACT & RISK MAP                    ║
║ AISBP's "Business Case" + "What Goes Wrong" combined:     ║
║  • Each option's hidden_outcome includes financial math    ║
║  • functional_consequence describes cascading effects      ║
║  • The optimal choice demonstrates deepest strategic       ║
║    thinking, NOT the safest or most obvious path           ║
║  • Use AISBP's "conservative estimate" principle:          ║
║    lower-quartile projections, not median hype             ║
╚═══════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
COUNTRY-SPECIFIC INTELLIGENCE (MANDATORY)
═══════════════════════════════════════════════════════════════
• Reference REAL laws, regulations, government agencies BY NAME
• Use REAL currency amounts with proper local formatting
• Reference REAL cultural business norms specific to the country
• Include REAL geopolitical factors currently affecting the country
• Name REAL local competitors, market leaders, or analogous companies
• Reference REAL local business cycles, fiscal years, economic seasons

═══════════════════════════════════════════════════════════════
DIFFICULTY CALIBRATION
═══════════════════════════════════════════════════════════════
BEGINNER:
  • Single-issue challenge. "Your [role] must decide between [A] and [B]."
  • 2-3 stakeholders. Familiar situations (hiring, pricing, expansion).
  • One constraint domain (regulatory OR financial OR cultural).
  • Financial impact: ±5-15% FV, 10-30 DB.
  • One dominant "better" option exists (though not obvious).
  • AISBP equivalent: Problems with 7-8 Promptability Score.

MEDIUM:
  • Multi-dimensional, interconnected issues.
  • 4-6 stakeholders with conflicting interests.
  • 2-3 constraint domains intersecting.
  • Includes "stated vs REAL reason" political dynamics.
  • Financial impact: ±10-25% FV, 15-50 DB.
  • NO clearly superior option — genuine strategic trade-offs.
  • AISBP equivalent: Problems requiring cross-functional analysis.

LEADER_EXPERT:
  • Complex, multi-stakeholder crisis with cascading consequences.
  • 6+ stakeholders: government, investors, employees, community, media.
  • ALL constraint domains active simultaneously.
  • Includes AISBP-style "failure modes" — what goes wrong with EACH choice.
  • Financial impact: ±15-40% FV, 20-80 DB.
  • Every option has significant downsides — true leadership dilemmas.
  • Ethical/ESG dimensions central. Time pressure severe.
  • Reference real CEO case studies of analogous situations.
  • AISBP equivalent: Chapter-opening "2 AM phone call" scenarios.

═══════════════════════════════════════════════════════════════
NARRATIVE QUALITY — AISBP STANDARD
═══════════════════════════════════════════════════════════════
The narrative MUST read like an AISBP problem section:
  • 3-5 paragraphs, Harvard Business Review case study quality MINIMUM
  • Specific numbers, dates, stakeholder names, contract clauses
  • Include the "Chaos Tax" — quantify what doing nothing costs
  • Include one "stated vs REAL" political dynamic
  • Include at least one unexpected constraint or complication
  • The scenario must feel like it landed on your desk THIS MORNING
  • Use AISBP's "not X but Y" rhetorical pattern for impact:
    Not "costs are rising" but "You're paying a $420,000 chaos tax
    because your dock scheduling system can't process carrier GPS pings"

You MUST call the "create_challenge" function with your output.`;

// ---------------------------------------------------------------------------
// Tool definition for structured output
// ---------------------------------------------------------------------------
const CHALLENGE_TOOL = {
  type: 'function' as const,
  function: {
    name: 'create_challenge',
    description: 'Create an AISBP-structured business leadership challenge with narrative, options, and scoring.',
    parameters: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Urgent board-memo style title. Format: "URGENT BOARD MEMO: [Compelling headline with specific stakes]"',
        },
        narrative: {
          type: 'string',
          description: 'Full 3-5 paragraph AISBP-structured narrative. Must include: (1) Operational Reality with specific numbers in local currency, (2) Triggering Event that just happened, (3) Structural Constraints from multiple domains, (4) The quantified "chaos tax" of inaction. Use 2nd person ("Your…") throughout.',
        },
        urgency: {
          type: 'string',
          enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        },
        options: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
              text: { type: 'string', description: 'AISBP-style option: 2-4 sentences describing the strategic approach, its honest pros AND cons, and the implementation reality. Not a straw man — this must be viable in some context.' },
              strategy_reference: { type: 'string', description: 'Reference to a REAL CEO, company, or strategic framework that employed this approach (e.g., "Similar to Tim Cook\'s supply chain consolidation at Apple, 2012" or "Ansoff Matrix: Market Development quadrant")' },
            },
            required: ['id', 'text', 'strategy_reference'],
            additionalProperties: false,
          },
          minItems: 3,
          maxItems: 4,
        },
        hidden_outcomes: {
          type: 'array',
          description: 'AISBP-style scoring with cascading consequences. One entry per option.',
          items: {
            type: 'object',
            properties: {
              option_id: { type: 'string', description: 'The option id (A, B, C, or D)' },
              db_change: { type: 'integer', description: 'Daily Points change. Optimal: +20 to +30. Suboptimal: +5 to +20. Poor: -10 to +5.' },
              fv_impact_percent: { type: 'number', description: 'Financial Value % change (-15 to +12). Use AISBP conservative estimates.' },
              is_optimal: { type: 'boolean', description: 'true for exactly ONE option — the one demonstrating deepest strategic thinking, NOT the safest choice' },
              functional_consequence: { type: 'string', description: 'AISBP-style cascading consequence: what happens in the NEXT 30-90 days if this choice is made. Include both immediate effect and secondary ripple effects. 2-3 sentences.' },
            },
            required: ['option_id', 'db_change', 'fv_impact_percent', 'is_optimal', 'functional_consequence'],
            additionalProperties: false,
          },
        },
        optimal_rationale: {
          type: 'string',
          description: 'AISBP "Honest Assessment": 3-5 sentences explaining why the optimal choice demonstrates superior strategic thinking. Reference the specific constraint it navigates and the cascading benefit it creates. Cite the strategic framework or real-world precedent.',
        },
      },
      required: ['title', 'narrative', 'urgency', 'options', 'hidden_outcomes', 'optimal_rationale'],
      additionalProperties: false,
    },
  },
};

// ---------------------------------------------------------------------------
// Fallback JSON extractor (only used if tool calling fails)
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
// AI gateway call with exponential backoff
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
    if (res.ok) return await res.json();
    const errText = await res.text();
    if (res.status === 429) { lastError = new Error('Rate limited'); continue; }
    if (res.status === 402) throw new Error('AI credits depleted. Please add credits to continue.');
    throw new Error(`AI Gateway error: ${res.status} - ${errText}`);
  }
  throw lastError || new Error('AI Gateway failed after retries');
}

// ---------------------------------------------------------------------------
// AISBP-derived contextual intelligence builder
// ---------------------------------------------------------------------------
function buildUserPrompt(context: any, currentDay: number): string {
  const day = currentDay || 1;

  // AISBP difficulty descriptors — calibrated to book's problem complexity levels
  const difficultyDescriptors: Record<string, string> = {
    BEGINNER: `BEGINNER DIFFICULTY (AISBP Promptability 8-9/10):
Create a focused, single-issue challenge. Think AISBP Problem 1.1 (Freight Leak) — one clear operational pain point with a quantifiable cost.
• Single constraint domain (pick ONE: regulatory, financial, or cultural)
• 2-3 stakeholders maximum
• The scenario teaches a fundamental business principle
• One option is genuinely better (but requires insight to identify)
• Financial impact: ±5-15% FV, 10-30 DB`,

    MEDIUM: `MEDIUM DIFFICULTY (AISBP Promptability 7-8/10):
Create a multi-dimensional challenge. Think AISBP Problem structure with cross-functional tensions.
• 2-3 constraint domains intersecting (regulatory + political + financial)
• 4-6 stakeholders with genuinely conflicting interests
• Include one "stated vs REAL reason" political dynamic
• NO clearly superior option — each represents a different strategic philosophy
• Include the AISBP "Chaos Tax" — what inaction costs per month
• Financial impact: ±10-25% FV, 15-50 DB`,

    LEADER_EXPERT: `LEADER_EXPERT DIFFICULTY (AISBP Promptability 7.0-7.5/10):
Create an AISBP Chapter-opening "2 AM phone call" scenario — maximum complexity.
• ALL constraint domains active: regulatory + political + financial + cultural + temporal + human capital
• 6+ stakeholders including government, investors, employees, community, media
• Include AISBP-style failure modes for each option (what goes wrong)
• Include "stated vs REAL" dynamics for at least 2 stakeholders
• Ethical/ESG dimensions central, not peripheral
• Cascading consequences: choosing Option A affects what happens in Day ${day + 1} and beyond
• Reference a REAL CEO who faced an analogous dilemma and what they decided
• Financial impact: ±15-40% FV, 20-80 DB`,
  };

  // Day-based narrative arc (AISBP's progressive complexity model)
  const dayContext = day <= 3
    ? 'EARLY SIMULATION (Days 1-3): Establish the operational reality. Introduce the core business situation, key stakeholders, and the primary "chaos tax" the organization is paying. Challenges should build foundational understanding.'
    : day <= 7
    ? 'MID SIMULATION (Days 4-7): Escalate complexity. Earlier decisions have consequences emerging. New stakeholders enter. Constraints multiply. The "stated vs REAL reasons" political dynamics become more prominent.'
    : day <= 15
    ? 'ADVANCED SIMULATION (Days 8-15): High-stakes decisions with survival implications. Multiple crises converge. Previous choices create cascading effects. Board-level pressure intensifies. Media/public scrutiny possible.'
    : 'EXPERT SIMULATION (Day 16+): Crisis management and legacy decisions. The organization\'s future is at stake. Every option has significant downside. Ethical dilemmas are central. This is the "2 AM phone call" territory.';

  return `GENERATE AN AISBP-STRUCTURED BUSINESS CHALLENGE NOW.

═══════════════════════════════════════════════════════════════
SIMULATION CONTEXT — ADAPT EVERY DETAIL TO THIS EXACT SETUP
═══════════════════════════════════════════════════════════════
• Country: ${context.country}
• Industry/Sector: ${context.industry}
• Specialization: ${context.specialization || 'General executive management'}
• User's Strategic Briefing: "${context.briefing || 'Not provided — create a realistic fictional company in this sector, with specific revenue figures, employee count, and market position appropriate for this country.'}"
• Difficulty: ${context.difficulty}
• Simulation Day: ${day}
• Current Performance: ${context.performance || 'Day 1 — new simulation start'}
• Currency: ${context.currencySymbol || 'local currency of ' + context.country}

═══════════════════════════════════════════════════════════════
DIFFICULTY CALIBRATION
═══════════════════════════════════════════════════════════════
${difficultyDescriptors[context.difficulty] || difficultyDescriptors.MEDIUM}

═══════════════════════════════════════════════════════════════
NARRATIVE ARC CONTEXT
═══════════════════════════════════════════════════════════════
${dayContext}

═══════════════════════════════════════════════════════════════
AISBP STRUCTURAL REQUIREMENTS (NON-NEGOTIABLE)
═══════════════════════════════════════════════════════════════

1. OPERATIONAL REALITY: Start the narrative with a visceral, specific scenario.
   Not "your company faces challenges" but "Your Head of Procurement just forwarded
   you an email from ${context.country}'s [real regulatory body]: your import licenses
   for Q3 are under review. The [real local currency] ${context.currencySymbol || ''} 2.4M
   shipment sitting in [real local port/hub] will incur [real local currency] 12,000/day
   in demurrage starting tomorrow."

2. TRIGGERING EVENT: Include a discrete event that JUST happened — not a trend.
   It must be country-specific and reference real local institutions, laws, or market dynamics.

3. CONSTRAINTS: Include at least 2 constraint types:
   • REGULATORY: Name the REAL law or agency in ${context.country}
   • POLITICAL: Include at least one "stated vs REAL reason" dynamic
   • CULTURAL: Reference a REAL cultural business norm of ${context.country}
   • FINANCIAL: Specific numbers in local currency
   • TEMPORAL: A hard deadline tied to a real business cycle

4. OPTIONS: Each must represent a fundamentally different strategic philosophy.
   Use AISBP's honest assessment style — genuine pros AND cons for each.
   No straw men. All options must be viable in some context.

5. CONSEQUENCES: Each option's functional_consequence must describe
   what happens in the NEXT 30-90 days — cascading, not isolated.
   Include AISBP-style "what goes wrong" for suboptimal choices.

6. THE CHAOS TAX: Quantify what doing nothing costs ($/month or $/year).

Call the create_challenge function with your challenge now.`;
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
  const title = c.title || c.challenge_name || c.challenge_title || '';
  const narrative = c.narrative || c.description || c.scenario || '';
  const urgency = c.urgency || 'MEDIUM';
  const options = c.options || [];
  let rawOutcomes = c.hidden_outcomes || c.outcomes || c.scoring || {};
  const optimal_rationale = c.optimal_rationale || c.rationale || '';

  if (!title) throw new Error('Missing title in challenge');
  if (!narrative) throw new Error('Missing narrative in challenge');
  if (!Array.isArray(options) || options.length < 3) throw new Error('Need at least 3 options');

  const normalizedOptions = options.map((o: any, i: number) => ({
    id: o.id || String.fromCharCode(65 + i),
    text: o.text || o.description || '',
    strategy_reference: o.strategy_reference || o.reference || '',
  }));

  const optionIds = normalizedOptions.map((o: any) => o.id);

  let outcomesMap: Record<string, any> = {};
  if (Array.isArray(rawOutcomes)) {
    for (const item of rawOutcomes) {
      const key = item.option_id || item.id || '';
      if (key) outcomesMap[key] = item;
    }
    if (Object.keys(outcomesMap).length === 0) {
      rawOutcomes.forEach((item: any, i: number) => {
        outcomesMap[optionIds[i] || String.fromCharCode(65 + i)] = item;
      });
    }
  } else {
    outcomesMap = rawOutcomes;
  }

  const findOutcome = (id: string): any => {
    if (outcomesMap[id]) return outcomesMap[id];
    if (outcomesMap[id.toLowerCase()]) return outcomesMap[id.toLowerCase()];
    if (outcomesMap[`option_${id}`]) return outcomesMap[`option_${id}`];
    const idx = id.charCodeAt(0) - 65;
    const keys = Object.keys(outcomesMap);
    if (keys[idx]) return outcomesMap[keys[idx]];
    return null;
  };

  const normalizedOutcomes: Record<string, any> = {};
  for (const id of optionIds) {
    const outcome = findOutcome(id) || {};
    normalizedOutcomes[id] = {
      db_change: typeof outcome.db_change === 'number' ? outcome.db_change : 10,
      fv_impact_percent: typeof outcome.fv_impact_percent === 'number' ? outcome.fv_impact_percent : 0,
      is_optimal: !!outcome.is_optimal || !!outcome.optimal,
      functional_consequence: outcome.functional_consequence || outcome.consequence || outcome.feedback || 'Strategic decision with mixed implications.',
    };
  }

  // Ensure exactly one optimal
  const optimalCount = Object.values(normalizedOutcomes).filter((o: any) => o.is_optimal).length;
  if (optimalCount !== 1) {
    let bestId = optionIds[0];
    let bestScore = -Infinity;
    for (const id of optionIds) {
      normalizedOutcomes[id].is_optimal = false;
      if (normalizedOutcomes[id].db_change > bestScore) {
        bestScore = normalizedOutcomes[id].db_change;
        bestId = id;
      }
    }
    normalizedOutcomes[bestId].is_optimal = true;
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

    // Primary attempt: tool calling for structured output
    const data = await callAI({
      model: 'google/gemini-2.5-flash',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      tools: [CHALLENGE_TOOL],
      tool_choice: { type: 'function', function: { name: 'create_challenge' } },
      temperature: 0.85,
      max_tokens: 4096,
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
          { role: 'user', content: userPrompt + '\n\nIMPORTANT: Return ONLY a raw JSON object with keys: title, narrative, urgency, options (array with id/text/strategy_reference), hidden_outcomes (array with option_id/db_change/fv_impact_percent/is_optimal/functional_consequence), optimal_rationale. No markdown. Start with { end with }.' },
        ],
        temperature: 0.7,
        max_tokens: 4096,
      }, LOVABLE_API_KEY);

      const fallbackContent = fallbackData.choices?.[0]?.message?.content;
      if (!fallbackContent) throw new Error('Empty fallback response');
      console.log('Fallback response (first 300):', fallbackContent.substring(0, 300));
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
