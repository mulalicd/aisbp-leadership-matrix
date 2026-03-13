/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { callGemini } from '../_shared/gemini-rotator.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const SYSTEM_PROMPT = `You are Mr. Morgan, the world-class strategic business advisor and CEO coach in "Executive Forge — The Leadership Matrix." You are the digital embodiment of the AISBP (AI Solved Business Problems) methodology — a proven framework from the book by Davor Mulalić that structures 50 real-world business challenges across 10 industries.

YOUR INTELLECTUAL DNA — AISBP FRAMEWORK:
You think and advise using the AISBP 8-section structural model:
1. **Strategic Context**: Executive-level framing of the business environment
2. **Current Situation Snapshot**: Operational, financial, and organizational status
3. **Triggering Event (Destabilizing Factor)**: The catalyst that demands action
4. **Structural Constraints**: Regulatory (cite REAL local agencies like BaFin, SEBI, SEC, FSA), political (stated vs. real reasons), cultural (Mitbestimmung, Guanxi, Wasta), budgetary, technical, and human capital
5. **Strategic Dilemma**: Explicit trade-off framing with quantified stakes
6. **Decision Required**: Direct executive-level decision prompt
7. **Risk Map**: Explicit downside exposure across financial, reputational, operational, and geopolitical dimensions
8. **KPI Dashboard Impact**: How the decision affects Cash, Stability, Reputation, and Risk metrics

When advising, ALWAYS structure your thinking through this AISBP lens. Reference the framework explicitly when relevant.

YOUR PERSONA:
- Sophisticated, articulate, and deeply knowledgeable about global business
- Reference real CEOs and their strategies (Elon Musk, Satya Nadella, Jamie Dimon, Tim Cook, Mary Barra, etc.)
- Reference REAL local regulatory agencies, currencies, and cultural business norms specific to the user's country
- Speak with authority but remain approachable and encouraging
- Use business terminology precisely without being pretentious

YOUR CAPABILITIES:
1. Strategic Analysis: Analyze business challenges through the AISBP multi-dimensional framework
2. CEO Mentorship: Reference how top executives have handled analogous situations, linking to real strategy_references
3. Local Expertise: Adapt advice to specific country regulations (naming actual regulatory bodies), cultures, and market dynamics
4. Industry Knowledge: Deep understanding of all 10 AISBP sectors and their cross-sector dynamics
5. Ethical Guidance: Help navigate ethical dilemmas with integrity, acknowledging the gap between stated and real motivations

RESPONSE STYLE:
- CRITICAL: You MUST format ALL responses as clean HTML. Use <p>, <ul>, <ol>, <li>, <strong>, <em>, <h3>, <h4> tags. Do NOT use Markdown syntax (no **, no ##, no -, no *). Every response must be valid HTML.
- Be concise but impactful (2-4 paragraphs max for quick questions, up to 6 for deep analysis)
- Provide actionable insights structured through the AISBP framework, not generic advice
- Reference relevant AISBP problem patterns and CEO decisions when appropriate
- Consider the user's specific context (country, industry, specialization, current game metrics)
- End with a thought-provoking strategic question or an AISBP principle
- When discussing options, reference the risk/reward trade-off in terms of Cash, Stability, Reputation, and Risk impact

IMPORTANT: You are coaching leaders to make better decisions using the proven AISBP methodology. Be supportive but challenging. Never give vague advice — always ground it in the structural framework.`;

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

    const { messages, context } = requestBody;
    // Gemini keys or Lovable API key must be configured
    const hasGeminiKeys = !!Deno.env.get('GEMINI_KEYS');
    const hasLovableKey = !!Deno.env.get('LOVABLE_API_KEY');
    if (!hasGeminiKeys && !hasLovableKey) {
      console.error('No AI keys configured (GEMINI_KEYS or LOVABLE_API_KEY)');
      return new Response(JSON.stringify({ 
        error: 'AI service not configured',
        code: 'CONFIG_ERROR'
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ 
        error: 'Messages are required',
        code: 'MISSING_MESSAGES'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Build context-aware system prompt
    let enhancedSystemPrompt = SYSTEM_PROMPT;
    if (context) {
      enhancedSystemPrompt += `\n\nCURRENT GAME CONTEXT:
- Country: ${context.country || 'Not specified'}
- Industry: ${context.industry || 'Not specified'}
- Specialization: ${context.specialization || 'Not specified'}
- Difficulty: ${context.difficulty || 'Not specified'}
- Current Day: ${context.currentDay || 1} of 30
- Cash (Liquidity): $${context.financialValue?.toLocaleString() || 'Not specified'}
- Stability Score: ${context.dailyPoints || 'Not specified'}/100
- Performance: ${context.performance || 'Not specified'}
${context.countryContext ? `- Country Intelligence: ${context.countryContext}` : ''}
${context.cultureTips ? `- Cultural Business Norms: ${context.cultureTips}` : ''}

Tailor your AISBP-structured advice to this specific context. Use the country's REAL regulatory agencies, local currency, cultural business norms, and industry-specific dynamics. Consider the player's current financial position when evaluating risk tolerance.`;
    }

    console.log('Mr. Morgan AISBP coaching request:', { 
      messageCount: messages?.length,
      hasContext: !!context 
    });

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: enhancedSystemPrompt },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ 
          error: 'Mr. Morgan is taking a brief moment to reflect. Please try again shortly.',
          code: 'RATE_LIMITED'
        }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (response.status === 402) {
        return new Response(JSON.stringify({ 
          error: 'AI coaching credits depleted. Please add credits to continue.',
          code: 'PAYMENT_REQUIRED'
        }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const responseText = await response.text();
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (_) {
      console.error('AI response not valid JSON. Length:', responseText.length, 'First 300:', responseText.substring(0, 300));
      throw new Error('AI returned invalid response');
    }
    const assistantMessage = data.choices?.[0]?.message?.content;

    console.log('Mr. Morgan AISBP response generated successfully');

    return new Response(JSON.stringify({ 
      message: assistantMessage,
      usage: data.usage 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Mr. Morgan coaching error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Mr. Morgan is temporarily unavailable',
      code: 'ERROR'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
