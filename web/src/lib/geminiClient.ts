export interface GeminiAttempt {
  model: string;
  status: number | null;
  errorSnippet?: string;
}

export interface GeminiTextResult {
  ok: boolean;
  text?: string;
  model?: string;
  attempts: GeminiAttempt[];
  discoveredModels?: string[];
}

const STATIC_FLASH_MODELS = [
  "gemini-flash-latest",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
];

const EXCLUDED_MODEL_RE =
  /(tts|image|audio|live|embedding|robotics|computer-use|vision|exp-03)/i;

let cachedDiscovery: { models: string[]; cachedAt: number } | null = null;
const DISCOVERY_TTL_MS = 30 * 60 * 1000;

function sanitizeErrorText(raw: string, apiKey: string): string {
  const redacted = apiKey ? raw.split(apiKey).join("[REDACTED]") : raw;
  return redacted.replace(/\s+/g, " ").trim().slice(0, 180);
}

function modelSortScore(name: string): number {
  let score = 0;
  if (name === "gemini-flash-latest") score += 1000;
  const verMatch = name.match(/gemini-(\d+(?:\.\d+)?)/);
  if (verMatch) {
    score += parseFloat(verMatch[1]) * 100;
  }
  if (!name.includes("lite")) score += 20;
  if (!name.includes("preview") && !name.includes("exp")) score += 10;
  if (name === "gemini-flash-lite-latest") score += 50;
  return score;
}

export async function discoverActiveFlashModels(
  apiKey: string,
): Promise<string[]> {
  if (!apiKey) return [];

  if (
    cachedDiscovery &&
    Date.now() - cachedDiscovery.cachedAt < DISCOVERY_TTL_MS &&
    cachedDiscovery.models.length > 0
  ) {
    return cachedDiscovery.models;
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}&pageSize=100`,
      {
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      },
    );
    if (!res.ok) return [];

    const data = (await res.json()) as {
      models?: Array<{
        name?: string;
        supportedGenerationMethods?: string[];
      }>;
    };

    const candidates = (data.models || [])
      .filter((m) => {
        const methods = m.supportedGenerationMethods || [];
        const shortName = String(m.name || "").replace(/^models\//, "");
        return (
          methods.includes("generateContent") &&
          shortName.includes("flash") &&
          !EXCLUDED_MODEL_RE.test(shortName)
        );
      })
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .sort((a, b) => modelSortScore(b) - modelSortScore(a));

    const unique = Array.from(new Set(candidates));
    if (unique.length > 0) {
      cachedDiscovery = { models: unique, cachedAt: Date.now() };
    }
    return unique;
  } catch {
    return [];
  }
}

export async function generateGeminiText(params: {
  apiKey: string;
  parts: Array<Record<string, unknown>>;
  jsonMode?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
  timeoutMs?: number;
}): Promise<GeminiTextResult> {
  const { apiKey } = params;
  const attempts: GeminiAttempt[] = [];
  const tried = new Set<string>();

  const staticCandidates = Array.from(
    new Set(
      [process.env.GEMINI_MODEL, ...STATIC_FLASH_MODELS].filter(
        (m): m is string => Boolean(m && m.trim()),
      ),
    ),
  );

  const tryModel = async (
    model: string,
  ): Promise<{ ok: true; text: string } | { ok: false }> => {
    tried.add(model);
    try {
      const generationConfig: Record<string, unknown> = {
        temperature: params.temperature ?? 0.2,
      };
      if (params.jsonMode) {
        generationConfig.responseMimeType = "application/json";
      }
      if (params.maxOutputTokens) {
        generationConfig.maxOutputTokens = params.maxOutputTokens;
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: params.parts }],
            generationConfig,
          }),
          signal: AbortSignal.timeout(params.timeoutMs ?? 25000),
          cache: "no-store",
        },
      );

      if (!res.ok) {
        const rawErr = await res.text().catch(() => "");
        let parsedMsg = rawErr;
        try {
          const j = JSON.parse(rawErr) as { error?: { message?: string } };
          if (j?.error?.message) parsedMsg = j.error.message;
        } catch {
          // keep text
        }
        attempts.push({
          model,
          status: res.status,
          errorSnippet: sanitizeErrorText(parsedMsg || `HTTP ${res.status}`, apiKey),
        });
        return { ok: false };
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text =
        data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text || "")
          .join("")
          .trim() || "";

      if (!text) {
        attempts.push({
          model,
          status: res.status,
          errorSnippet: "Empty candidate text",
        });
        return { ok: false };
      }

      attempts.push({ model, status: res.status });
      return { ok: true, text };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Request failed";
      attempts.push({
        model,
        status: null,
        errorSnippet: sanitizeErrorText(msg, apiKey),
      });
      return { ok: false };
    }
  };

  for (const model of staticCandidates) {
    const outcome = await tryModel(model);
    if (outcome.ok) {
      return { ok: true, text: outcome.text, model, attempts };
    }
  }

  const discovered = await discoverActiveFlashModels(apiKey);
  const extraModels = discovered.filter((m) => !tried.has(m)).slice(0, 3);

  for (const model of extraModels) {
    const outcome = await tryModel(model);
    if (outcome.ok) {
      return {
        ok: true,
        text: outcome.text,
        model,
        attempts,
        discoveredModels: discovered,
      };
    }
  }

  return {
    ok: false,
    attempts,
    discoveredModels: discovered,
  };
}
