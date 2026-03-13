

# Rotacioni sistem sa 8 free Gemini API ključeva

## Trenutno stanje
Aplikacija koristi **Lovable AI Gateway** (`LOVABLE_API_KEY`) za oba AI edge function-a:
- `generate-challenge` — generisanje challengeova
- `mr-morgan-coach` — Mr. Morgan coaching

## Predložena arhitektura

### Princip rada
Kreiramo **shared utility modul** (`supabase/functions/_shared/gemini-rotator.ts`) koji:
1. Čuva 8 ključeva kao Supabase secret (`GEMINI_KEYS` — JSON array)
2. Round-robin rotira između ključeva za svaki poziv
3. Automatski preskače ključ koji je rate-limited (429) i prelazi na sljedeći
4. Retry sa exponential backoff kada svi ključevi dobiju 429

```text
Request → rotator picks key #3 → 429? → try key #4 → 429? → try key #5 → OK ✓
                                                                          │
                                                          atomic counter ──┘
```

### Promjene

**1. Dodaj secret `GEMINI_KEYS`**
- JSON array sa 8 ključeva: `["AIza..1","AIza..2",...,"AIza..8"]`
- Koristiš `add_secret` tool za siguran unos

**2. Kreiraj `supabase/functions/_shared/gemini-rotator.ts`**
- `callGemini(messages, options)` — centralna funkcija
- Round-robin index čuvan u globalnoj varijabli (per-isolate)
- Na 429: rotira na sljedeći ključ, do 8 pokušaja (jedan po ključu)
- Na 402/500: bacit error odmah
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- Adaptira OpenAI-format messages u Gemini format

**3. Ažuriraj `generate-challenge/index.ts`**
- Zamijeni `callAI()` sa `callGemini()` iz shared modula
- Tool calling: Gemini podržava function calling nativno — koristimo isti `CHALLENGE_TOOL` schema
- Zadrži sav fallback/retry/parsing logiku

**4. Ažuriraj `mr-morgan-coach/index.ts`**
- Zamijeni Lovable Gateway poziv sa `callGemini()`
- Zadrži system prompt, context enrichment, error handling

### Gemini API format razlike

Trenutni OpenAI format:
```json
{ "model": "...", "messages": [...], "tools": [...] }
```

Gemini format:
```json
{
  "contents": [{ "role": "user", "parts": [{ "text": "..." }] }],
  "tools": [{ "functionDeclarations": [...] }],
  "generationConfig": { "temperature": 0.7, "maxOutputTokens": 4000 }
}
```

Rotator modul će automatski konvertovati format.

### Free tier limiti (per key)
- **15 RPM** (requests per minute)
- **1M TPM** (tokens per minute)  
- Sa 8 ključeva: efektivno **120 RPM** i **8M TPM**

### Fallback strategija
Ako svih 8 ključeva vrati 429 → koristi `LOVABLE_API_KEY` kao ultimate fallback → ako i to padne → koristi lokalne challenge template-ove.

## Sigurnosne napomene
- Ključevi nikad ne napuštaju edge function (server-side only)
- Klijent nikad ne zna koji ključ se koristi
- Svaki ključ bi trebao biti na zasebnom Google Cloud projektu za maksimalnu izolaciju rate limita

