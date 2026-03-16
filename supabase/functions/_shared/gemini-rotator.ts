/**
 * Gemini API Key Rotator — Round-robin rotation across multiple free Gemini API keys
 * with automatic 429 handling. Keys are NEVER exhausted — the system waits for
 * cooldowns to expire and retries automatically.
 */

const GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}`;

// Global round-robin counter (per isolate)
let keyIndex = 0;

// Cooldown map: key index → timestamp when it becomes available again
const cooldownUntil: Map<number, number> = new Map();

// ---------------------------------------------------------------------------
// Key Management
// ---------------------------------------------------------------------------

function getKeys(): string[] {
  const raw = Deno.env.get('GEMINI_KEYS');
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch (_) { /* ignore */ }
  return [];
}

function pickNextKey(keys: string[]): { key: string; index: number } | null {
  const now = Date.now();
  const total = keys.length;

  // Try each key starting from current index
  for (let i = 0; i < total; i++) {
    const idx = (keyIndex + i) % total;
    const cd = cooldownUntil.get(idx);
    if (!cd || now >= cd) {
      keyIndex = (idx + 1) % total;
      return { key: keys[idx], index: idx };
    }
  }
  return null; // All keys on cooldown — caller must wait
}

/** Returns the shortest wait time (ms) until any key becomes available */
function getEarliestCooldownMs(): number {
  const now = Date.now();
  let earliest = Infinity;
  for (const [, until] of cooldownUntil) {
    const remaining = until - now;
    if (remaining < earliest) earliest = remaining;
  }
  return Math.max(0, earliest);
}

function cooldownKey(index: number, durationMs = 60_000) {
  cooldownUntil.set(index, Date.now() + durationMs);
}

// ---------------------------------------------------------------------------
// OpenAI → Gemini format conversion
// ---------------------------------------------------------------------------

interface OpenAIMessage {
  role: string;
  content: string;
}

interface GeminiContent {
  role: string;
  parts: Array<{ text: string }>;
}

function convertMessages(messages: OpenAIMessage[]): {
  systemInstruction?: { parts: Array<{ text: string }> };
  contents: GeminiContent[];
} {
  let systemInstruction: { parts: Array<{ text: string }> } | undefined;
  const contents: GeminiContent[] = [];

  for (const msg of messages) {
    if (msg.role === 'system') {
      systemInstruction = { parts: [{ text: msg.content }] };
    } else {
      contents.push({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      });
    }
  }

  // Gemini requires at least one content entry
  if (contents.length === 0) {
    contents.push({ role: 'user', parts: [{ text: 'Hello' }] });
  }

  return { systemInstruction, contents };
}

function convertTools(tools?: any[]): any[] | undefined {
  if (!tools || tools.length === 0) return undefined;

  const functionDeclarations = tools
    .filter((t: any) => t.type === 'function')
    .map((t: any) => ({
      name: t.function.name,
      description: t.function.description,
      parameters: t.function.parameters,
    }));

  return functionDeclarations.length > 0
    ? [{ functionDeclarations }]
    : undefined;
}

function convertToolChoice(toolChoice?: any): any | undefined {
  if (!toolChoice) return undefined;

  if (typeof toolChoice === 'string') {
    if (toolChoice === 'auto') return { functionCallingConfig: { mode: 'AUTO' } };
    if (toolChoice === 'none') return { functionCallingConfig: { mode: 'NONE' } };
    if (toolChoice === 'required') return { functionCallingConfig: { mode: 'ANY' } };
  }

  if (toolChoice?.type === 'function' && toolChoice?.function?.name) {
    return {
      functionCallingConfig: {
        mode: 'ANY',
        allowedFunctionNames: [toolChoice.function.name],
      },
    };
  }

  return undefined;
}

// ---------------------------------------------------------------------------
// Gemini → OpenAI response conversion
// ---------------------------------------------------------------------------

function convertResponse(geminiData: any): any {
  const candidate = geminiData.candidates?.[0];
  if (!candidate) {
    throw new Error('No candidates in Gemini response');
  }

  const parts = candidate.content?.parts || [];
  
  // Check for function calls
  const functionCallPart = parts.find((p: any) => p.functionCall);
  if (functionCallPart) {
    return {
      choices: [{
        message: {
          role: 'assistant',
          content: null,
          tool_calls: [{
            id: `call_${Date.now()}`,
            type: 'function',
            function: {
              name: functionCallPart.functionCall.name,
              arguments: JSON.stringify(functionCallPart.functionCall.args),
            },
          }],
        },
        finish_reason: 'tool_calls',
      }],
      usage: geminiData.usageMetadata ? {
        prompt_tokens: geminiData.usageMetadata.promptTokenCount || 0,
        completion_tokens: geminiData.usageMetadata.candidatesTokenCount || 0,
        total_tokens: geminiData.usageMetadata.totalTokenCount || 0,
      } : undefined,
    };
  }

  // Text response
  const textContent = parts
    .filter((p: any) => p.text)
    .map((p: any) => p.text)
    .join('');

  return {
    choices: [{
      message: {
        role: 'assistant',
        content: textContent,
      },
      finish_reason: candidate.finishReason === 'STOP' ? 'stop' : candidate.finishReason?.toLowerCase() || 'stop',
    }],
    usage: geminiData.usageMetadata ? {
      prompt_tokens: geminiData.usageMetadata.promptTokenCount || 0,
      completion_tokens: geminiData.usageMetadata.candidatesTokenCount || 0,
      total_tokens: geminiData.usageMetadata.totalTokenCount || 0,
    } : undefined,
  };
}

// ---------------------------------------------------------------------------
// Core Gemini call (single key)
// ---------------------------------------------------------------------------

async function callGeminiWithKey(
  apiKey: string,
  messages: OpenAIMessage[],
  options: {
    tools?: any[];
    tool_choice?: any;
    temperature?: number;
    max_tokens?: number;
  } = {},
): Promise<any> {
  const { systemInstruction, contents } = convertMessages(messages);
  const geminiTools = convertTools(options.tools);
  const toolConfig = convertToolChoice(options.tool_choice);

  const body: any = {
    contents,
    generationConfig: {
      temperature: options.temperature ?? 0.7,
      maxOutputTokens: options.max_tokens ?? 4000,
    },
  };

  if (systemInstruction) body.systemInstruction = systemInstruction;
  if (geminiTools) body.tools = geminiTools;
  if (toolConfig) body.toolConfig = toolConfig;

  const url = `${GEMINI_ENDPOINT}:generateContent?key=${apiKey}`;
  
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    if (res.status === 429) {
      throw Object.assign(new Error('Rate limited'), { status: 429 });
    }
    throw Object.assign(new Error(`Gemini API error: ${res.status} - ${errText.substring(0, 200)}`), { status: res.status });
  }

  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch (_) {
    throw new Error(`Gemini returned invalid JSON. Length: ${text.length}`);
  }

  // Check for blocked content
  if (data.candidates?.[0]?.finishReason === 'SAFETY') {
    throw new Error('Response blocked by safety filters');
  }

  return convertResponse(data);
}

// ---------------------------------------------------------------------------
// Lovable AI Gateway fallback
// ---------------------------------------------------------------------------

async function callLovableGateway(
  messages: OpenAIMessage[],
  options: {
    tools?: any[];
    tool_choice?: any;
    temperature?: number;
    max_tokens?: number;
    model?: string;
  } = {},
): Promise<any> {
  const apiKey = Deno.env.get('LOVABLE_API_KEY');
  if (!apiKey) throw new Error('No fallback API key available');

  console.log('⚡ Falling back to Lovable AI Gateway');

  const res = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: options.model || 'google/gemini-2.5-flash',
      messages,
      ...(options.tools ? { tools: options.tools } : {}),
      ...(options.tool_choice ? { tool_choice: options.tool_choice } : {}),
      temperature: options.temperature ?? 0.7,
      max_tokens: options.max_tokens ?? 4000,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw Object.assign(new Error(`Lovable Gateway error: ${res.status}`), { status: res.status });
  }

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (_) {
    throw new Error('Lovable Gateway returned invalid JSON');
  }
}

// ---------------------------------------------------------------------------
// Public API — callGemini with rotation + fallback
// ---------------------------------------------------------------------------

export interface CallGeminiOptions {
  tools?: any[];
  tool_choice?: any;
  temperature?: number;
  max_tokens?: number;
  model?: string; // used only for Lovable fallback
}

export async function callGemini(
  messages: OpenAIMessage[],
  options: CallGeminiOptions = {},
): Promise<any> {
  const keys = getKeys();

  if (keys.length === 0) {
    console.log('No GEMINI_KEYS configured, using Lovable AI Gateway directly');
    return callLovableGateway(messages, options);
  }

  // With N keys we can cycle through all of them, and if all are on cooldown,
  // we WAIT for the earliest one to recover instead of giving up.
  // Max 3 full rounds (to handle edge cases) before final Lovable fallback.
  const MAX_ROUNDS = 3;
  let lastError: Error | null = null;

  for (let round = 0; round < MAX_ROUNDS; round++) {
    // Try every key in the pool
    for (let i = 0; i < keys.length; i++) {
      const picked = pickNextKey(keys);

      if (!picked) {
        // All keys on cooldown — wait for the earliest one to recover
        const waitMs = getEarliestCooldownMs();
        console.log(`⏳ All keys on cooldown, waiting ${waitMs}ms for next available key (round ${round + 1}/${MAX_ROUNDS})`);
        await new Promise(r => setTimeout(r, waitMs + 100)); // +100ms buffer
        // After waiting, break inner loop to retry from the outer round
        break;
      }

      try {
        console.log(`🔑 Gemini key #${picked.index + 1}/${keys.length} (round ${round + 1})`);
        const result = await callGeminiWithKey(picked.key, messages, options);
        return result;
      } catch (err: any) {
        lastError = err;
        if (err.status === 429) {
          console.warn(`🔄 Key #${picked.index + 1} rate-limited, rotating...`);
          cooldownKey(picked.index, 62_000); // 62s cooldown (just over 1 min)
          continue; // try next key
        }
        if (err.status === 500 || err.status === 503) {
          // Transient Gemini server error — rotate to next key instead of giving up
          console.warn(`🔄 Key #${picked.index + 1} transient error (${err.status}), rotating to next key...`);
          cooldownKey(picked.index, 5_000); // short 5s cooldown
          continue; // try next key
        }
        // Non-retryable Gemini error — try Lovable fallback
        console.error(`❌ Key #${picked.index + 1} non-retryable error:`, err.message);
        try {
          return await callLovableGateway(messages, options);
        } catch (fallbackErr) {
          throw err; // throw original error
        }
      }
    }
  }

  // Safety net: should practically never reach here with 8 keys
  console.warn('⚠️ Gemini rotation exhausted all rounds, trying Lovable Gateway');
  try {
    return await callLovableGateway(messages, options);
  } catch (fallbackErr) {
    throw lastError || fallbackErr;
  }
}
