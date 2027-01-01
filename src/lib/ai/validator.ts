import { z } from "zod";
import { AIServiceError } from "./errors";
import type {
  AIAnalysisInput,
  AIJobMatchInput,
  AIRewriteRequest,
} from "./types";

const MAX_FIELD_TEXT = 6_000;
const MAX_JOB_TEXT = 16_000;
const MAX_IMAGE_BASE64_LENGTH = 5_600_000; // ~4 MB decoded

const fieldTypeSchema = z.enum([
  "professional-summary",
  "experience-description",
  "experience-bullets",
  "education-description",
  "technical-skills",
  "project-description",
  "certificate-description",
  "language-description",
  "custom-section",
]);

const styleSchema = z.enum([
  "professional",
  "concise",
  "corporate",
  "engaging",
  "bullets",
  "strong-verbs",
  "achievements",
  "job-optimized",
  "clarity",
]);

const contextSchema = z
  .object({
    targetRole: z.string().max(240).optional(),
    summary: z.string().max(MAX_FIELD_TEXT).optional(),
    experience: z.array(z.string().max(2_500)).max(12).optional(),
    education: z.array(z.string().max(1_500)).max(8).optional(),
    skills: z.array(z.string().max(120)).max(50).optional(),
    projects: z.array(z.string().max(1_500)).max(8).optional(),
    jobPosting: z.string().max(MAX_JOB_TEXT).optional(),
  })
  .optional();

export const rewriteRequestSchema = z.object({
  fieldType: fieldTypeSchema,
  currentValue: z.string().max(MAX_FIELD_TEXT),
  language: z.enum(["tr", "en"]),
  style: styleSchema,
  consent: z.boolean(),
  includeContext: z.boolean().optional(),
  context: contextSchema,
});

export const analysisRequestSchema = z.object({
  language: z.enum(["tr", "en"]),
  targetRole: z.string().max(240).default(""),
  summary: z.string().max(MAX_FIELD_TEXT).default(""),
  experience: z.array(z.string().max(2_500)).max(15).default([]),
  education: z.array(z.string().max(1_500)).max(10).default([]),
  skills: z.array(z.string().max(120)).max(60).default([]),
  languages: z.array(z.string().max(240)).max(15).default([]),
  certifications: z.array(z.string().max(400)).max(20).default([]),
  projects: z.array(z.string().max(1_500)).max(12).default([]),
  customSections: z.array(z.string().max(2_000)).max(10).default([]),
  consent: z.boolean(),
});

export const jobMatchRequestSchema = z.object({
  language: z.enum(["tr", "en"]),
  jobText: z.string().max(MAX_JOB_TEXT).optional(),
  jobUrl: z.string().max(1_000).optional(),
  jobImage: z
    .object({
      mimeType: z.enum(["image/png", "image/jpeg", "image/webp"]),
      base64Data: z.string().min(16).max(MAX_IMAGE_BASE64_LENGTH),
    })
    .optional(),
  cv: z.object({
    targetRole: z.string().max(240).default(""),
    summary: z.string().max(MAX_FIELD_TEXT).default(""),
    experience: z.array(z.string().max(2_500)).max(15).default([]),
    education: z.array(z.string().max(1_500)).max(10).default([]),
    skills: z.array(z.string().max(120)).max(60).default([]),
    projects: z.array(z.string().max(1_500)).max(12).default([]),
  }),
  consent: z.boolean(),
});

function assertConsent(consent: boolean, language: "tr" | "en"): void {
  if (!consent) {
    throw new AIServiceError(
      language === "tr"
        ? "CV içeriğini Gemini API'ye göndermeden önce açık kullanıcı onayı gereklidir."
        : "Explicit user consent is required before sending CV content to the Gemini API.",
      "CONSENT_REQUIRED",
      403
    );
  }
}

export function validateRewriteRequest(payload: unknown): AIRewriteRequest {
  const parsed = rewriteRequestSchema.safeParse(payload);
  if (!parsed.success) {
    throw new AIServiceError(
      "Geçersiz AI düzenleme isteği.",
      "VALIDATION_ERROR",
      400
    );
  }
  assertConsent(parsed.data.consent, parsed.data.language);

  const hasText = parsed.data.currentValue.trim().length > 0;
  const hasRole = Boolean(parsed.data.context?.targetRole?.trim());
  const hasJob = Boolean(parsed.data.context?.jobPosting?.trim());
  const hasExp = Boolean(parsed.data.context?.experience?.length);
  if (!hasText && !hasRole && !hasJob && !hasExp) {
    throw new AIServiceError(
      parsed.data.language === "tr"
        ? "İyileştirme yapabilmek için önce metin girin veya ilgili CV bilgilerini ekleyin."
        : "Enter text or relevant CV details before requesting an AI rewrite.",
      "VALIDATION_ERROR",
      400
    );
  }

  return parsed.data;
}

export function validateAnalysisRequest(payload: unknown): AIAnalysisInput {
  const parsed = analysisRequestSchema.safeParse(payload);
  if (!parsed.success) {
    throw new AIServiceError(
      "Geçersiz CV analiz isteği.",
      "VALIDATION_ERROR",
      400
    );
  }
  assertConsent(parsed.data.consent, parsed.data.language);

  const hasContent =
    Boolean(parsed.data.summary.trim()) ||
    parsed.data.experience.length > 0 ||
    parsed.data.education.length > 0 ||
    parsed.data.skills.length > 0 ||
    parsed.data.projects.length > 0;
  if (!hasContent) {
    throw new AIServiceError(
      parsed.data.language === "tr"
        ? "Analiz için CV'nizde en az bir içerik bölümü dolu olmalıdır."
        : "Add at least one content section to your CV before running analysis.",
      "VALIDATION_ERROR",
      400
    );
  }
  return parsed.data;
}

function hasValidImageSignature(
  mimeType: "image/png" | "image/jpeg" | "image/webp",
  base64Data: string
): boolean {
  try {
    const clean = base64Data.replace(/\s+/g, "");
    const header = Buffer.from(clean.slice(0, 24), "base64");
    if (header.length < 12) return false;

    if (mimeType === "image/png") {
      return (
        header[0] === 0x89 &&
        header[1] === 0x50 &&
        header[2] === 0x4e &&
        header[3] === 0x47 &&
        header[4] === 0x0d &&
        header[5] === 0x0a &&
        header[6] === 0x1a &&
        header[7] === 0x0a
      );
    }
    if (mimeType === "image/jpeg") {
      return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
    }
    if (mimeType === "image/webp") {
      return (
        header.subarray(0, 4).toString("ascii") === "RIFF" &&
        header.subarray(8, 12).toString("ascii") === "WEBP"
      );
    }
    return false;
  } catch {
    return false;
  }
}

export function validateJobMatchRequest(payload: unknown): AIJobMatchInput {
  const parsed = jobMatchRequestSchema.safeParse(payload);
  if (!parsed.success) {
    throw new AIServiceError(
      "Geçersiz iş ilanı eşleştirme isteği.",
      "VALIDATION_ERROR",
      400
    );
  }
  assertConsent(parsed.data.consent, parsed.data.language);

  if (
    parsed.data.jobImage &&
    !hasValidImageSignature(
      parsed.data.jobImage.mimeType,
      parsed.data.jobImage.base64Data
    )
  ) {
    throw new AIServiceError(
      parsed.data.language === "tr"
        ? "Yüklenen görselin dosya imzası geçerli bir PNG, JPEG veya WebP değil."
        : "The uploaded file signature does not match a valid PNG, JPEG, or WebP image.",
      "VALIDATION_ERROR",
      400
    );
  }

  const hasJobInput =
    Boolean(parsed.data.jobText?.trim()) ||
    Boolean(parsed.data.jobUrl?.trim()) ||
    Boolean(parsed.data.jobImage);

  if (!hasJobInput) {
    throw new AIServiceError(
      parsed.data.language === "tr"
        ? "İş ilanı metni, bağlantısı veya ekran görüntüsü ekleyin."
        : "Provide job posting text, a URL, or a screenshot.",
      "VALIDATION_ERROR",
      400
    );
  }

  return parsed.data;
}
