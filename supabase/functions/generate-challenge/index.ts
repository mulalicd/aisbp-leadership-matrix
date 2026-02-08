/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// ---------------------------------------------------------------------------
// SYSTEM PROMPT — elite business simulation engine
// ---------------------------------------------------------------------------
const SYSTEM_PROMPT = `You are THE LEADERSHIP MATRIX — the world's most advanced business leadership simulation engine, built for Fortune 500 executive training.

YOUR ABSOLUTE MANDATE:
You generate hyper-realistic, CEO-level business challenges that are INDISTINGUISHABLE from real boardroom crises. Every challenge must prove you have DEEP EXPERTISE in:
1. The specific COUNTRY's regulatory environment, tax regime, labor laws, cultural business norms, political stability, trade agreements, and macroeconomic conditions.
2. The specific INDUSTRY's competitive dynamics, value chains, technology disruptions, regulatory pressures, and talent landscape IN THAT COUNTRY.
3. The user's SPECIALIZATION and BRIEFING — weave their exact business context into the scenario.

COUNTRY-SPECIFIC INTELLIGENCE REQUIREMENTS:
- Reference REAL laws, regulations, and government agencies by name (e.g., "BaFin" for Germany, "SEBI" for India, "FCA" for UK)
- Use REAL currency amounts in local currency with proper formatting
- Reference REAL cultural business norms (e.g., "guanxi" in China, "Mitbestimmung" in Germany, "wasta" in Middle East)
- Include REAL geopolitical factors affecting the country NOW (sanctions, trade wars, EU accession, regional conflicts)
- Name REAL local competitors, market leaders, or analogous companies when relevant
- Reference REAL local events, holidays, economic cycles that affect business timing

DIFFICULTY CALIBRATION:
BEGINNER:
- Single-issue challenges with clear trade-offs
- 2-3 stakeholders involved
- Familiar business situations (hiring, pricing, expansion)
- Financial impact range: ±5-15% FV, 10-30 DB
- One dominant "better" option exists (though not obvious)

MEDIUM:
- Multi-dimensional challenges with interconnected issues
- 4-6 stakeholders with conflicting interests
- Requires knowledge of industry dynamics and regulations
- Financial impact range: ±10-25% FV, 15-50 DB
- No clearly superior option — genuine strategic trade-offs
- Ethical dimensions present but not central

LEADER_EXPERT:
- Complex, multi-stakeholder crises with cascading consequences
- 6+ stakeholders across government, investors, employees, community, media
- Requires deep regulatory knowledge, geopolitical awareness, and ethical reasoning
- Financial impact range: ±15-40% FV, 20-80 DB
- Every option has significant downsides — true leadership dilemmas
- Ethical/ESG dimensions are central
- Time pressure is severe
- Reference real CEO case studies where similar decisions were made

NARRATIVE QUALITY STANDARDS:
- Harvard Business Review case study quality minimum
- Each narrative MUST be 3-5 paragraphs with specific numbers, dates, stakeholder names
- Include REAL current business trends (AI disruption, ESG mandates, supply chain resilience, remote work, data privacy)
- Reference how REAL executives have handled analogous situations
- Present genuine trade-offs where reasonable leaders could disagree
- Include at least one unexpected constraint or complication
- The scenario must feel like it landed on your desk THIS MORNING

OPTION DESIGN RULES:
- 3-4 options minimum, each representing a fundamentally different strategic philosophy
- Each option must have BOTH clear benefits AND serious risks
- Options should map to real strategic frameworks (e.g., Porter's generic strategies, Blue Ocean, First Mover vs Fast Follower)
- Include a "strategy_reference" citing a REAL CEO or company that took a similar approach
- NEVER make one option obviously correct
- At least one option should involve a bold/unconventional approach
- Score spread must be meaningful: the optimal option should earn 20-30 DB, suboptimal 5-20 DB, poor choices -10 to 5 DB

SCORING LOGIC:
- db_change: Daily Points change (-20 to +30 range based on difficulty)
- fv_impact_percent: Financial Value percentage change (-15% to +12%)
- is_optimal: Exactly ONE option should be optimal — the one demonstrating the deepest strategic thinking
- The optimal choice should be the one a world-class CEO would make after careful analysis, NOT the safest or most obvious one

You MUST call the "create_challenge" function with your output.`;

// ---------------------------------------------------------------------------
// Tool definition for structured output — eliminates JSON parsing issues
// ---------------------------------------------------------------------------
const CHALLENGE_TOOL = {
  type: 'function' as const,
  function: {
    name: 'create_challenge',
    description: 'Create a business leadership challenge with narrative, options, and scoring.',
    parameters: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Urgent board-memo style title. Format: "URGENT BOARD MEMO: [Compelling headline]"',
        },
        narrative: {
          type: 'string',
          description: 'Full 3-5 paragraph challenge narrative with specific details, numbers, stakeholder names, and real-world context.',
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
              text: { type: 'string', description: 'Detailed option description (2-4 sentences)' },
              strategy_reference: { type: 'string', description: 'Reference to a real CEO or company strategy' },
            },
            required: ['id', 'text', 'strategy_reference'],
            additionalProperties: false,
          },
          minItems: 3,
          maxItems: 4,
        },
        hidden_outcomes: {
          type: 'array',
          description: 'Scoring outcomes for each option. Must have one entry per option.',
          items: {
            type: 'object',
            properties: {
              option_id: { type: 'string', description: 'The option id (A, B, C, or D)' },
              db_change: { type: 'integer', description: 'Daily Points change (-20 to +30)' },
              fv_impact_percent: { type: 'number', description: 'Financial Value % change (-15 to +12)' },
              is_optimal: { type: 'boolean', description: 'true for exactly ONE option' },
              functional_consequence: { type: 'string', description: 'Brief narrative consequence of this choice (1-2 sentences)' },
            },
            required: ['option_id', 'db_change', 'fv_impact_percent', 'is_optimal', 'functional_consequence'],
            additionalProperties: false,
          },
        },
        optimal_rationale: {
          type: 'string',
          description: 'Internal explanation (3-5 sentences) for why the optimal choice demonstrates superior strategic thinking.',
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
// Build the user prompt with deep contextual anchoring
// ---------------------------------------------------------------------------
function buildUserPrompt(context: any, currentDay: number): string {
  const day = currentDay || 1;
  const difficultyDescriptors: Record<string, string> = {
    BEGINNER: 'This is BEGINNER difficulty: create a focused, single-issue challenge with clear trade-offs. The scenario should teach fundamental business principles. Keep stakeholder count to 2-3.',
    MEDIUM: 'This is MEDIUM difficulty: create a multi-dimensional challenge with 4-6 stakeholders and genuine strategic trade-offs. Include regulatory and competitive pressures. No obviously correct answer.',
    LEADER_EXPERT: 'This is LEADER_EXPERT (maximum) difficulty: create an extremely complex, multi-stakeholder crisis with cascading consequences. Include severe time pressure, ethical dilemmas, geopolitical factors, and reference real CEO case studies. This should challenge even experienced executives.',
  };

  return `GENERATE A BUSINESS CHALLENGE NOW.

═══════════════════════════════════════
SIMULATION CONTEXT — USE EVERY DETAIL
═══════════════════════════════════════
• Country: ${context.country}
• Industry/Sector: ${context.industry}
• Specialization: ${context.specialization || 'General management'}
• User's Business Briefing: "${context.briefing || 'Not provided — create a realistic fictional company in this sector'}"
• Difficulty: ${context.difficulty}
• Simulation Day: ${day}
• Current Performance: ${context.performance || 'Day 1 — new simulation'}
• Currency: ${context.currencySymbol || 'local currency'}

═══════════════════════════════════════
DIFFICULTY INSTRUCTION
═══════════════════════════════════════
${difficultyDescriptors[context.difficulty] || difficultyDescriptors.MEDIUM}

═══════════════════════════════════════
MANDATORY REQUIREMENTS
═══════════════════════════════════════
1. The challenge MUST be set in ${context.country} and reference REAL local regulations, agencies, market conditions, and cultural norms.
2. The challenge MUST be specific to the ${context.industry} sector as it operates in ${context.country}.
3. If the user provided a briefing, the challenge MUST directly involve their described business situation.
4. Use local currency (${context.currencySymbol || ''}) for all financial figures.
5. Reference at least ONE real regulatory body or law specific to ${context.country}.
6. Include at least ONE culturally-specific business dynamic relevant to ${context.country}.
7. Day ${day} context: ${day <= 3 ? 'Early days — establish the business situation and introduce core challenges.' : day <= 10 ? 'Mid-simulation — escalating complexity, consequences of earlier decisions emerging.' : 'Advanced stage — high-stakes decisions with company survival implications.'}

Call the create_challenge function with your challenge now.`;
}

// ---------------------------------------------------------------------------
// Extract challenge from AI response (tool call preferred, fallback to content)
// ---------------------------------------------------------------------------
function extractChallenge(data: any): any {
  // Try tool call first (preferred, structured output)
  const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
  if (toolCall?.function?.arguments) {
    try {
      const parsed = JSON.parse(toolCall.function.arguments);
      console.log('Tool call parsed. Keys:', Object.keys(parsed), 'Outcome keys:', parsed.hidden_outcomes ? Object.keys(parsed.hidden_outcomes) : 'none');
      return parsed;
    } catch (e) {
      console.warn('Tool call arguments parse failed:', (e as Error).message);
    }
  }

  // Fallback: parse from message content
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response from AI — no tool call and no content');
  console.log('Falling back to content extraction. First 300 chars:', content.substring(0, 300));
  return extractJSON(content);
}

// ---------------------------------------------------------------------------
// Validate challenge structure
// ---------------------------------------------------------------------------
function normalizeChallenge(c: any): any {
  // Handle field name variations from AI
  const title = c.title || c.challenge_name || c.challenge_title || '';
  const narrative = c.narrative || c.description || c.scenario || '';
  const urgency = c.urgency || 'MEDIUM';
  const options = c.options || [];
  let rawOutcomes = c.hidden_outcomes || c.outcomes || c.scoring || {};
  const optimal_rationale = c.optimal_rationale || c.rationale || '';

  if (!title) throw new Error('Missing title in challenge');
  if (!narrative) throw new Error('Missing narrative in challenge');
  if (!Array.isArray(options) || options.length < 3) throw new Error('Need at least 3 options');

  // Normalize option ids
  const normalizedOptions = options.map((o: any, i: number) => ({
    id: o.id || String.fromCharCode(65 + i),
    text: o.text || o.description || '',
    strategy_reference: o.strategy_reference || o.reference || '',
  }));

  const optionIds = normalizedOptions.map((o: any) => o.id);

  // Convert array outcomes to object keyed by option_id
  let outcomesMap: Record<string, any> = {};
  if (Array.isArray(rawOutcomes)) {
    // Tool calling returns array format: [{option_id: "A", db_change: 20, ...}]
    for (const item of rawOutcomes) {
      const key = item.option_id || item.id || '';
      if (key) outcomesMap[key] = item;
    }
    // If no keys matched, try positional
    if (Object.keys(outcomesMap).length === 0) {
      rawOutcomes.forEach((item: any, i: number) => {
        outcomesMap[optionIds[i] || String.fromCharCode(65 + i)] = item;
      });
    }
  } else {
    outcomesMap = rawOutcomes;
  }

  // Find outcome for a given option id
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
      functional_consequence: outcome.functional_consequence || outcome.consequence || outcome.feedback || 'Strategic decision with mixed implications',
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

    console.log('Challenge generation:', { country: context.country, industry: context.industry, difficulty: context.difficulty, day: currentDay });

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
          { role: 'user', content: userPrompt + '\n\nIMPORTANT: Return ONLY a raw JSON object with keys: title, narrative, urgency, options (array with id/text/strategy_reference), hidden_outcomes (object keyed by option id with db_change/fv_impact_percent/is_optimal/functional_consequence), optimal_rationale. No markdown. Start with { end with }.' },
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

    console.log('Challenge generated:', challenge.title);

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
