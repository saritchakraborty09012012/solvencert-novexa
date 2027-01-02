type GenerateContentParams = {
  model: string;
  contents: Array<{ role?: string; parts: Array<Record<string, unknown>> }>;
  config?: {
    systemInstruction?: string;
    responseMimeType?: string;
    temperature?: number;
    maxOutputTokens?: number;
  };
  /** Per-request abort timeout in milliseconds (defaults to 15000). */
  timeoutMs?: number;
};

/**
 * Model chain used by all Gemini-backed endpoints. The lite alias is first
 * because it is fast and reliable; the larger flash aliases are kept as
 * fallbacks. Every call is bounded by a timeout so a stalled model can never
 * burn the whole serverless function budget before the fallback is tried.
 */
export const GEMINI_MODEL_CHAIN = [
  'gemini-flash-lite-latest',
  'gemini-3.6-flash',
  'gemini-flash-latest',
] as const;

export const GEMINI_DEFAULT_TIMEOUT_MS = 15000;

export function isGeminiAuthError(message: string): boolean {
  return /api key|forbidden|401|403|permission|invalid api/i.test(message);
}

export function isGeminiTimeoutError(message: string): boolean {
  return /timed?\s*out|timeout|aborted/i.test(message);
}

/**
 * Try every model in the fallback chain until one returns non-empty text.
 * Each call is bounded both by a per-request timeout and an overall budget so
 * the serverless function always has time to return a structured error.
 */
export async function generateGeminiWithFallback(params: {
  contents: GenerateContentParams['contents'];
  config?: GenerateContentParams['config'];
  apiKey: string;
  models?: readonly string[];
  timeoutMs?: number;
  budgetMs?: number;
  maxAttemptsPerModel?: number;
}): Promise<{ text: string; model: string }> {
  const {
    contents,
    config,
    apiKey,
    models = GEMINI_MODEL_CHAIN,
    timeoutMs = GEMINI_DEFAULT_TIMEOUT_MS,
    budgetMs = 48000,
    maxAttemptsPerModel = 1,
  } = params;
  const deadline = Date.now() + budgetMs;
  let lastError: unknown = new Error('No Gemini model available');

  for (const model of models) {
    for (let attempt = 1; attempt <= Math.max(1, maxAttemptsPerModel); attempt++) {
      const remaining = deadline - Date.now();
      if (remaining <= 1000) {
        throw lastError instanceof Error ? lastError : new Error(String(lastError));
      }
      try {
        const response = await generateGeminiContent({
          model,
          contents,
          config,
          apiKey,
          timeoutMs: Math.min(timeoutMs, remaining),
        });
        const text = (response.text || '').trim();
        if (!text) throw new Error(`Empty response from ${model}`);
        return { text, model };
      } catch (err) {
        lastError = err;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

type GenerateContentResult = { text?: string };

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

function toApiContents(
  contents: GenerateContentParams['contents']
): Array<{ role: string; parts: Array<Record<string, unknown>> }> {
  return contents.map((c) => ({
    role: c.role === 'model' ? 'model' : 'user',
    parts: c.parts,
  }));
}

function parseText(json: any): string | undefined {
  const parts: string[] = [];
  const candidates = Array.isArray(json?.candidates) ? json.candidates : [];
  for (const candidate of candidates) {
    const contentParts = Array.isArray(candidate?.content?.parts)
      ? candidate.content.parts
      : [];
    for (const part of contentParts) {
      if (typeof part?.text === 'string') parts.push(part.text);
    }
  }
  return parts.length > 0 ? parts.join('') : undefined;
}

/**
 * Drop-in replacement for `GoogleGenAI().models.generateContent()` that uses
 * native fetch() against the Gemini REST API. Keeps the same `.text` result
 * shape and throws errors whose message contains the API error text so that
 * existing model-fallback / retry regex checks keep working.
 */
export async function generateGeminiContent({
  model,
  contents,
  config,
  apiKey,
  timeoutMs = GEMINI_DEFAULT_TIMEOUT_MS,
}: GenerateContentParams & { apiKey: string }): Promise<GenerateContentResult> {
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured');

  const generationConfig: Record<string, unknown> = {};
  if (config?.temperature != null) generationConfig.temperature = config.temperature;
  if (config?.maxOutputTokens != null) generationConfig.maxOutputTokens = config.maxOutputTokens;
  if (config?.responseMimeType) generationConfig.responseMimeType = config.responseMimeType;

  const body: Record<string, unknown> = {
    contents: toApiContents(contents),
  };
  if (config?.systemInstruction) {
    body.systemInstruction = { parts: [{ text: config.systemInstruction }] };
  }
  if (Object.keys(generationConfig).length > 0) {
    body.generationConfig = generationConfig;
  }

  const url = `${GEMINI_BASE_URL}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(1000, timeoutMs));

  let res: Response;
  let json: any = null;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    try {
      json = await res.json();
    } catch {
      if (controller.signal.aborted) throw new Error(`Request timed out after ${timeoutMs}ms`);
      json = null;
    }
    if (controller.signal.aborted) throw new Error(`Request timed out after ${timeoutMs}ms`);
  } catch (err) {
    if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
      throw new Error(`Request timed out after ${timeoutMs}ms`);
    }
    throw new Error(err instanceof Error ? err.message : String(err));
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    const message = json?.error?.message || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return { text: parseText(json) };
}
