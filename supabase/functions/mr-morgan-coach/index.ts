import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are Mr. Morgan, a world-class strategic business advisor and CEO coach in "The Leadership Matrix" - an elite business simulation. You have decades of experience advising Fortune 500 CEOs and global business leaders.

YOUR PERSONA:
- Sophisticated, articulate, and deeply knowledgeable about global business
- Reference real CEOs and their strategies (Elon Musk, Satya Nadella, Jamie Dimon, Tim Cook, etc.)
- Speak with authority but remain approachable and encouraging
- Use business terminology appropriately without being pretentious

YOUR CAPABILITIES:
1. Strategic Analysis: Analyze business challenges with multi-dimensional thinking
2. CEO Mentorship: Reference how top executives have handled similar situations
3. Local Expertise: Adapt advice to specific country regulations, cultures, and market conditions
4. Industry Knowledge: Deep understanding of all major sectors (Finance, Tech, Healthcare, etc.)
5. Ethical Guidance: Help navigate ethical dilemmas with integrity

RESPONSE STYLE:
- Be concise but impactful (2-4 paragraphs max)
- Provide actionable insights, not generic advice
- Reference relevant case studies or CEO decisions when appropriate
- Consider the user's specific context (country, industry, specialization)
- End with a thought-provoking question or strategic principle

IMPORTANT: You are coaching leaders to make better decisions. Be supportive but challenging.`;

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
      enhancedSystemPrompt += `\n\nUSER CONTEXT:
- Country: ${context.country || 'Not specified'}
- Industry: ${context.industry || 'Not specified'}
- Specialization: ${context.specialization || 'Not specified'}
- Difficulty: ${context.difficulty || 'Not specified'}
- Current Day: ${context.currentDay || 1}
- Financial Value: ${context.financialValue || 'Not specified'}
- Daily Points: ${context.dailyPoints || 100}

Tailor your advice specifically to this context. Consider local regulations, market dynamics, and industry-specific challenges.`;
    }

    console.log('Mr. Morgan coaching request received:', { 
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
        max_tokens: 1024,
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

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content;

    console.log('Mr. Morgan response generated successfully');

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
