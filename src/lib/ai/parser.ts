import { z } from "zod";
import { AIServiceError } from "./errors";
import type { AIAnalysisResult, AIJobMatchResult } from "./types";

const analysisOutputSchema = z.object({
  overallScore: z.number().min(0).max(100),
  atsScore: z.number().min(0).max(100),
  clarityScore: z.number().min(0).max(100),
  summary: z.string(),
  strengths: z.array(z.string()).default([]),
  missingInfo: z.array(z.string()).default([]),
  repetitions: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
  suggestions: z.array(z.string()).default([]),
});

const jobMatchOutputSchema = z.object({
  matchScore: z.number().min(0).max(100),
  roleTitle: z.string().default(""),
  summary: z.string(),
  matchedSkills: z.array(z.string()).default([]),
  missingRequirements: z.array(z.string()).default([]),
  suggestedUpdates: z
    .array(
      z.object({
        section: z.string(),
        suggestion: z.string(),
      })
    )
    .default([]),
  warning: z.string().default(""),
});

function extractJsonObject(raw: string): unknown {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("NO_JSON_OBJECT");
  }
}

export function parseRewriteText(raw: string, language: "tr" | "en"): string {
  const cleaned = raw
    .trim()
    .replace(/^["“”]+|["“”]+$/g, "")
    .trim();
  if (!cleaned) {
    throw new AIServiceError(
      language === "tr"
        ? "Model boş yanıt döndürdü. Lütfen tekrar deneyin."
        : "The model returned an empty response. Please try again.",
      "PARSE_ERROR",
      502
    );
  }
  return cleaned;
}

export function parseAnalysisResponse(
  raw: string,
  modelUsed: string,
  language: "tr" | "en"
): AIAnalysisResult {
  try {
    const decoded = extractJsonObject(raw);
    const parsed = analysisOutputSchema.parse(decoded);
    return {
      ...parsed,
      overallScore: Math.round(parsed.overallScore),
      atsScore: Math.round(parsed.atsScore),
      clarityScore: Math.round(parsed.clarityScore),
      modelUsed,
    };
  } catch {
    throw new AIServiceError(
      language === "tr"
        ? "AI analiz yanıtı beklenen biçimde okunamadı. Lütfen tekrar deneyin."
        : "The AI analysis response could not be parsed. Please try again.",
      "PARSE_ERROR",
      502
    );
  }
}

export function parseJobMatchResponse(
  raw: string,
  modelUsed: string,
  language: "tr" | "en",
  sourceNote?: string
): AIJobMatchResult {
  try {
    const decoded = extractJsonObject(raw);
    const parsed = jobMatchOutputSchema.parse(decoded);
    return {
      ...parsed,
      matchScore: Math.round(parsed.matchScore),
      ...(sourceNote ? { sourceNote } : {}),
      modelUsed,
    };
  } catch {
    throw new AIServiceError(
      language === "tr"
        ? "İş ilanı eşleştirme yanıtı okunamadı. Lütfen tekrar deneyin."
        : "The job match response could not be parsed. Please try again.",
      "PARSE_ERROR",
      502
    );
  }
}
