// src/lib/gemini.ts -- TypeScript / shared Gemini JSON caller with automatic Flash failover & timeout

const DEFAULT_MODEL_CHAIN = [
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
  'gemini-3-flash-preview',
];

async function tryModel<T>(
  apiKey: string,
  model: string,
  prompt: string,
  temperature: number
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 11000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature,
          },
        }),
      }
    );

    if (!res.ok) return null;

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const cleaned = rawText
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function callGeminiJson<T>(
  prompt: string,
  temperature = 0.45
): Promise<T | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const configured = process.env.GEMINI_MODEL?.trim();
  const models = Array.from(
    new Set([...(configured ? [configured] : []), ...DEFAULT_MODEL_CHAIN])
  );

  for (const model of models) {
    const parsed = await tryModel<T>(apiKey, model, prompt, temperature);
    if (parsed !== null) return parsed;
  }

  return null;
}
