/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const CHALLENGE_SYSTEM_PROMPT = `You are THE WORLD'S MOST SOPHISTICATED BUSINESS SIMULATION ENGINE for "The Leadership Matrix" - an elite leadership simulation.

YOUR MISSION: Generate hyper-realistic, CEO-level business challenges that test strategic thinking, ethical reasoning, and leadership capabilities.

CHALLENGE QUALITY STANDARDS:
- Harvard Business Review case study quality
- Incorporate REAL current business trends (AI disruption, ESG requirements, supply chain resilience)
- Reference actual business cases and how top CEOs handled similar situations
- Include ethical dimensions and stakeholder considerations
- Present genuine trade-offs with no obviously "correct" answer

CHALLENGE STRUCTURE:
1. Title: Urgent, attention-grabbing headline (like a board memo)
2. Narrative: 3-4 paragraphs describing the situation with:
   - Specific context tied to user's country, industry, and specialization
   - Real constraints (regulatory, financial, competitive, human)
   - Stakeholder pressures (board, employees, customers, regulators)
   - Time pressure or urgency factor
3. Options: 3-4 strategic choices, each with:
   - Clear action description
   - Implied trade-offs
   - Reference to real CEO strategies when relevant

IMPORTANT RULES:
- NEVER reveal which option is "best" - make it genuinely ambiguous
- Each option should have plausible benefits AND risks
- Incorporate country-specific regulations and cultural considerations
- Reference the user's specific context and specialization
- Make challenges progressively harder based on difficulty level

OUTPUT FORMAT (strict JSON, no markdown wrapping):
{
  "title": "URGENT BOARD MEMO: [Title]",
  "narrative": "Full challenge narrative...",
  "urgency": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
  "options": [
    {
      "id": "A",
      "text": "Option description...",
      "strategy_reference": "Similar to how [CEO name] approached [situation]"
    }
  ],
  "hidden_outcomes": {
    "A": { "db_change": 15, "fv_impact_percent": 5.5, "is_optimal": false },
    "B": { "db_change": 25, "fv_impact_percent": 8.2, "is_optimal": true },
    "C": { "db_change": -10, "fv_impact_percent": -3.0, "is_optimal": false }
  },
  "optimal_rationale": "Internal explanation for why the optimal choice works..."
}`;

function extractJSON(content: string): any {
  // Try direct parse first
  try {
    return JSON.parse(content);
  } catch (_) { /* continue */ }

  // Try extracting from markdown code blocks
  const codeBlockMatch = content.match(/```(?:json)?\s*\n?([\s\S]*?)\n?\s*```/);
  if (codeBlockMatch) {
    try {
      return JSON.parse(codeBlockMatch[1].trim());
    } catch (_) { /* continue */ }
  }

  // Try finding JSON object boundaries
  const firstBrace = content.indexOf('{');
  const lastBrace = content.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      return JSON.parse(content.substring(firstBrace, lastBrace + 1));
    } catch (_) { /* continue */ }
  }

  throw new Error('Could not extract valid JSON from response');
}

async function callAIWithRetry(body: any, apiKey: string, maxRetries = 2): Promise<any> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (attempt > 0) {
      const delay = Math.pow(2, attempt) * 1000; // 2s, 4s
      console.log(`AI Gateway retry attempt ${attempt}, waiting ${delay}ms`);
      await new Promise(r => setTimeout(r, delay));
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return await response.json();
    }

    const errorText = await response.text();

    if (response.status === 429) {
      console.warn(`AI Gateway rate limited (attempt ${attempt}):`, errorText);
      lastError = new Error('Rate limited');
      continue; // retry
    }

    // Non-retryable error
    throw new Error(`AI Gateway error: ${response.status} - ${errorText}`);
  }

  throw lastError || new Error('AI Gateway failed after retries');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let requestBody;
    try {
      requestBody = await req.json();
    } catch (_) {
      return new Response(JSON.stringify({ 
        error: 'Invalid request body', code: 'INVALID_REQUEST'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { context, currentDay } = requestBody;
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ 
        error: 'AI service not configured', code: 'CONFIG_ERROR'
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!context) {
      return new Response(JSON.stringify({ 
        error: 'Context is required', code: 'MISSING_CONTEXT'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Challenge generation request:', { 
      country: context.country,
      industry: context.industry,
      difficulty: context.difficulty,
      currentDay
    });

    const userPrompt = `Generate a CEO-level business challenge for:

CONTEXT:
- Country: ${context.country}
- Industry: ${context.industry}
- Specialization: ${context.specialization || 'General'}
- User's Business Context: ${context.briefing || 'Not provided'}
- Difficulty Level: ${context.difficulty}
- Simulation Day: ${currentDay || 1}
- Previous Performance: ${context.performance || 'New simulation'}

Generate the challenge now. Return ONLY valid JSON, no markdown.`;

    const data = await callAIWithRetry({
      model: 'google/gemini-2.5-flash',
      messages: [
        { role: 'system', content: CHALLENGE_SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 2048,
    }, LOVABLE_API_KEY);

    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('Empty response from AI');
    }

    const challenge = extractJSON(content);

    console.log('Challenge generated successfully:', challenge.title);

    const { hidden_outcomes, optimal_rationale, ...clientChallenge } = challenge;

    return new Response(JSON.stringify({ 
      challenge: clientChallenge,
      _internal: { hidden_outcomes, optimal_rationale }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Challenge generation error:', error);
    
    const message = error instanceof Error ? error.message : 'Failed to generate challenge';
    const isRateLimit = message.includes('Rate limited');
    
    return new Response(JSON.stringify({ 
      error: isRateLimit ? 'Challenge generation rate limited. Please wait a moment.' : message,
      code: isRateLimit ? 'RATE_LIMITED' : 'ERROR'
    }), {
      status: isRateLimit ? 429 : 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
