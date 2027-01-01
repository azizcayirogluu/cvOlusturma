// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
  validateAnalysisRequest,
  validateJobMatchRequest,
  validateRewriteRequest,
} from "@/lib/ai/validator";
import {
  parseAnalysisResponse,
  parseJobMatchResponse,
  parseRewriteText,
} from "@/lib/ai/parser";
import { AIServiceError, mapProviderError } from "@/lib/ai/errors";
import {
  assertAIRequestHeaders,
  readAIRequestBody,
} from "@/lib/ai/request-guard";
import {
  cleanupExpiredRateLimitBuckets,
  enforceRateLimit,
} from "@/lib/ai/rate-limit";

describe("Gemini AI architecture (validator, parser, errors, rate-limit)", () => {
  it("rejects rewrite/analysis/job-match requests without explicit consent", () => {
    expect(() =>
      validateRewriteRequest({
        fieldType: "professional-summary",
        currentValue: "Experienced software engineer.",
        language: "en",
        style: "professional",
        consent: false,
      })
    ).toThrow(/consent/i);

    expect(() =>
      validateAnalysisRequest({
        language: "tr",
        summary: "Deneyimli mühendis",
        consent: false,
      })
    ).toThrow(/onay/i);

    expect(() =>
      validateJobMatchRequest({
        language: "en",
        jobText: "Looking for a React engineer.",
        cv: { targetRole: "Engineer", summary: "React dev", experience: [], education: [], skills: [], projects: [] },
        consent: false,
      })
    ).toThrow(/consent/i);
  });

  it("accepts valid requests with explicit consent", () => {
    const req = validateRewriteRequest({
      fieldType: "professional-summary",
      currentValue: "Frontend developer with 5 years experience.",
      language: "en",
      style: "concise",
      consent: true,
    });
    expect(req.consent).toBe(true);
    expect(req.includeContext).toBeUndefined();
  });

  it("rejects empty content on rewrite and analysis", () => {
    expect(() =>
      validateRewriteRequest({
        fieldType: "professional-summary",
        currentValue: "   ",
        language: "tr",
        style: "professional",
        consent: true,
      })
    ).toThrow();

    expect(() =>
      validateAnalysisRequest({
        language: "en",
        summary: "",
        experience: [],
        education: [],
        skills: [],
        projects: [],
        consent: true,
      })
    ).toThrow();
  });

  it("parses structured JSON responses safely and strips code fences", () => {
    const analysis = parseAnalysisResponse(
      '```json\n{"overallScore": 84.4, "atsScore": 88, "clarityScore": 81, "summary": "Solid CV", "strengths": ["Clear impact"], "missingInfo": [], "repetitions": [], "keywords": ["TypeScript"], "suggestions": ["Add metrics"]}\n```',
      "gemini-3.8-flash",
      "en"
    );
    expect(analysis.overallScore).toBe(84);
    expect(analysis.modelUsed).toBe("gemini-3.8-flash");

    const match = parseJobMatchResponse(
      '{"matchScore": 76.6, "roleTitle": "Senior Frontend", "summary": "Good match", "matchedSkills": ["React"], "missingRequirements": ["GraphQL"], "suggestedUpdates": [], "warning": "Do not fabricate missing skills."}',
      "gemini-3.8-flash",
      "en",
      "Job text pasted"
    );
    expect(match.matchScore).toBe(77);
    expect(match.sourceNote).toBe("Job text pasted");

    expect(parseRewriteText('  "Strong summary."  ', "en")).toBe("Strong summary.");
  });

  it("maps provider errors without leaking secrets", () => {
    const rateErr = mapProviderError(new Error("429 RESOURCE_EXHAUSTED"), "en");
    expect(rateErr.code).toBe("RATE_LIMITED");
    expect(rateErr.status).toBe(429);

    const authErr = mapProviderError(new Error("401 invalid API_KEY secret-xyz"), "en");
    expect(authErr.code).toBe("AUTH_ERROR");
    expect(authErr.message).not.toContain("secret-xyz");
  });

  it("enforces per-client rate limiting", () => {
    const key = `test-client-${Date.now()}`;
    enforceRateLimit(key, 2, 60_000, "en");
    enforceRateLimit(key, 2, 60_000, "en");
    expect(() => enforceRateLimit(key, 2, 60_000, "en")).toThrow(/Too many AI requests/i);
  });

  it("removes expired client buckets from process memory", () => {
    cleanupExpiredRateLimitBuckets(Date.now() + 1_000_000);
    const key = `cleanup-client-${Date.now()}`;
    enforceRateLimit(key, 1, 1_000);

    expect(cleanupExpiredRateLimitBuckets(Date.now() + 1_001)).toBe(1);
  });

  it("requires a same-origin JSON request for AI endpoints", () => {
    const sameOrigin = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      headers: {
        origin: "https://kariyol.example",
        "content-type": "application/json; charset=utf-8",
      },
      body: "{}",
    });
    expect(() => assertAIRequestHeaders(sameOrigin)).not.toThrow();

    const crossOrigin = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      headers: {
        origin: "https://attacker.example",
        "content-type": "application/json",
      },
      body: "{}",
    });
    expect(() => assertAIRequestHeaders(crossOrigin)).toThrow(AIServiceError);

    const missingOrigin = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    expect(() => assertAIRequestHeaders(missingOrigin)).toThrow(AIServiceError);

    const simpleRequest = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      headers: {
        origin: "https://kariyol.example",
        "content-type": "text/plain",
      },
      body: "{}",
    });
    expect(() => assertAIRequestHeaders(simpleRequest)).toThrow(AIServiceError);
  });

  it("reads valid JSON and rejects malformed or oversized AI request bodies", async () => {
    const validRequest = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      body: '{"consent":true}',
    });
    await expect(readAIRequestBody(validRequest)).resolves.toEqual({ consent: true });

    const malformedRequest = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      body: "{",
    });
    await expect(readAIRequestBody(malformedRequest)).rejects.toMatchObject({
      code: "VALIDATION_ERROR",
      status: 400,
    });

    const oversizedRequest = new Request("https://kariyol.example/api/ai/rewrite", {
      method: "POST",
      headers: {
        origin: "https://kariyol.example",
        "content-type": "application/json",
      },
      body: "x".repeat(6_000_001),
    });
    await expect(readAIRequestBody(oversizedRequest)).rejects.toMatchObject({
      code: "PAYLOAD_TOO_LARGE",
      status: 413,
    });
  });
});
