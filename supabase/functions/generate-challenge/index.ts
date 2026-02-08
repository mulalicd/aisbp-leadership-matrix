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
  // Step 1: Remove markdown code blocks
  let cleaned = content
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  // Step 2: Try direct parse
  try {
    return JSON.parse(cleaned);
  } catch (_) { /* continue */ }

  // Step 3: Find JSON boundaries
  const jsonStart = cleaned.indexOf('{');
  const jsonEnd = cleaned.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
    throw new Error('No JSON object found in response');
  }
  cleaned = cleaned.substring(jsonStart, jsonEnd + 1);

  // Step 4: Try parse the extracted object
  try {
    return JSON.parse(cleaned);
  } catch (_) { /* continue */ }

  // Step 5: Repair common issues
  cleaned = cleaned
    .replace(/,\s*}/g, '}')       // trailing commas in objects
    .replace(/,\s*]/g, ']')       // trailing commas in arrays
    .replace(/[\x00-\x1F\x7F]/g, ' '); // control characters -> spaces

  // Step 6: Fix truncated JSON by balancing braces/brackets
  let braceBalance = 0;
  let bracketBalance = 0;
  for (const char of cleaned) {
    if (char === '{') braceBalance++;
    if (char === '}') braceBalance--;
    if (char === '[') bracketBalance++;
    if (char === ']') bracketBalance--;
  }
  if (bracketBalance > 0) cleaned += ']'.repeat(bracketBalance);
  if (braceBalance > 0) cleaned += '}'.repeat(braceBalance);

  try {
    return JSON.parse(cleaned);
  } catch (finalError) {
    console.error('JSON repair failed. First 500 chars:', cleaned.substring(0, 500));
    throw new Error('Could not extract valid JSON from response after repair attempts');
  }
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

    console.log('Raw AI response (first 300 chars):', content.substring(0, 300));

    let challenge: any;
    try {
      challenge = extractJSON(content);
    } catch (firstErr) {
      // Retry once with a very strict prompt
      console.warn('First parse failed, retrying with strict prompt:', (firstErr as Error).message);
      const retryData = await callAIWithRetry({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: CHALLENGE_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
          { role: 'assistant', content: content },
          { role: 'user', content: 'Your previous response was not valid JSON. Please respond with ONLY a raw JSON object, no markdown, no explanation, no text before or after. Start with { and end with }.' },
        ],
        temperature: 0.5,
        max_tokens: 2048,
      }, LOVABLE_API_KEY);

      const retryContent = retryData.choices?.[0]?.message?.content;
      if (!retryContent) throw new Error('Empty retry response from AI');
      console.log('Retry AI response (first 300 chars):', retryContent.substring(0, 300));
      challenge = extractJSON(retryContent);
    }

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
