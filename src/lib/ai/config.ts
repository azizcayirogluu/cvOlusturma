import "server-only";

export interface AIConfig {
  provider: "gemini";
  apiKey: string;
  fastModel: string;
  complexModel: string;
  timeoutMs: number;
  rateLimitMax: number;
  rateLimitWindowMs: number;
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getAIConfig(): AIConfig {
  return {
    provider: "gemini",
    apiKey: (process.env.GEMINI_API_KEY ?? "").trim(),
    fastModel: (process.env.GEMINI_MODEL ?? "").trim() || "gemini-3.5-flash-lite",
    complexModel:
      (process.env.GEMINI_COMPLEX_MODEL ?? "").trim() || "gemini-2.5-flash",
    timeoutMs: parsePositiveInt(process.env.AI_TIMEOUT_MS, 45_000),
    rateLimitMax: parsePositiveInt(process.env.AI_RATE_LIMIT_MAX, 20),
    rateLimitWindowMs: parsePositiveInt(process.env.AI_RATE_LIMIT_WINDOW_MS, 60_000),
  };
}

export function isGeminiConfigured(): boolean {
  const { apiKey } = getAIConfig();
  return Boolean(apiKey && apiKey !== "your_api_key_here");
}
