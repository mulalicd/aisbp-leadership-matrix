import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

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

OUTPUT FORMAT (JSON):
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

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let requestBody;
    try {
      requestBody = await req.json();
    } catch (parseErr) {
      console.error('Failed to parse request body:', parseErr);
      return new Response(JSON.stringify({ 
        error: 'Invalid request body',
        code: 'INVALID_REQUEST'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { context, currentDay } = requestBody;
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(JSON.stringify({ 
        error: 'AI service not configured',
        code: 'CONFIG_ERROR'
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!context) {
      return new Response(JSON.stringify({ 
        error: 'Context is required for challenge generation',
        code: 'MISSING_CONTEXT'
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
- Country: ${context.country} (include local regulations, economic conditions, cultural factors)
- Industry: ${context.industry}
- Specialization: ${context.specialization || 'General'}
- User's Business Context: ${context.briefing || 'Not provided'}
- Difficulty Level: ${context.difficulty}
- Simulation Day: ${currentDay || 1}
- Previous Performance: ${context.performance || 'New simulation'}

REQUIREMENTS:
- Make the challenge HIGHLY SPECIFIC to the user's country and industry
- Include current 2024-2025 business trends relevant to their sector
- Reference how global CEOs have handled similar challenges
- Create 3-4 strategic options with genuine trade-offs
- Set urgency based on the situation (more critical = higher stakes)

Generate the challenge now in the specified JSON format.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: CHALLENGE_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.8,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ 
          error: 'Challenge generation rate limited. Please wait a moment.',
          code: 'RATE_LIMITED'
        }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    // Parse the JSON response
    let challenge;
    try {
      // Extract JSON from potential markdown code blocks
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/) || 
                       content.match(/```\n?([\s\S]*?)\n?```/) ||
                       [null, content];
      challenge = JSON.parse(jsonMatch[1] || content);
    } catch (parseError) {
      console.error('Failed to parse challenge JSON:', parseError);
      console.error('Raw content:', content);
      throw new Error('Failed to parse challenge response');
    }

    console.log('Challenge generated successfully:', challenge.title);

    // Separate hidden outcomes from the response to client
    const { hidden_outcomes, optimal_rationale, ...clientChallenge } = challenge;

    return new Response(JSON.stringify({ 
      challenge: clientChallenge,
      _internal: { hidden_outcomes, optimal_rationale } // For backend processing only
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Challenge generation error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Failed to generate challenge',
      code: 'ERROR'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
