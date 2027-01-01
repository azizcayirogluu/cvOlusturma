import "server-only";
import { GoogleGenAI, type Part } from "@google/genai";
import { getAIConfig, isGeminiConfigured } from "../config";
import { AIServiceError, mapProviderError } from "../errors";
import {
  parseAnalysisResponse,
  parseJobMatchResponse,
  parseRewriteText,
} from "../parser";
import type {
  AIAnalysisInput,
  AIAnalysisResult,
  AIJobMatchInput,
  AIJobMatchResult,
  AIProvider,
  AIRewriteRequest,
} from "../types";

function getClient(): GoogleGenAI {
  if (!isGeminiConfigured()) {
    throw new AIServiceError(
      "Gemini API anahtarı sunucuda tanımlı değil (GEMINI_API_KEY).",
      "NOT_CONFIGURED",
      503
    );
  }
  const { apiKey } = getAIConfig();
  return new GoogleGenAI({ apiKey });
}

function buildRewritePrompts(request: AIRewriteRequest): { system: string; user: string } {
  const isTr = request.language === "tr";
  const fieldLabels: Record<AIRewriteRequest["fieldType"], string> = {
    "professional-summary": isTr ? "özet" : "summary",
    "experience-description": isTr ? "iş deneyimi açıklaması" : "work experience description",
    "experience-bullets": isTr ? "iş deneyimi başarı maddeleri" : "work experience achievement bullets",
    "education-description": isTr ? "eğitim açıklaması" : "education description",
    "technical-skills": isTr ? "teknik yetkinlikler" : "technical skills",
    "project-description": isTr ? "proje açıklaması" : "project description",
    "certificate-description": isTr ? "sertifika açıklaması" : "certification description",
    "language-description": isTr ? "yabancı dil açıklaması" : "language proficiency description",
    "custom-section": isTr ? "özel CV bölümü" : "custom CV section",
  };
  const styleLabels: Record<AIRewriteRequest["style"], string> = {
    professional: isTr ? "daha profesyonel ve net" : "more professional and clear",
    concise: isTr ? "daha kısa ve etkili" : "more concise and impactful",
    corporate: isTr ? "daha kurumsal" : "more corporate",
    engaging: isTr ? "daha dikkat çekici ama ölçülü" : "more engaging but measured",
    bullets: isTr ? "anlamı koruyarak kısa maddeler" : "concise bullets preserving facts",
    "strong-verbs": isTr ? "daha güçlü eylem fiilleriyle" : "with stronger action verbs",
    achievements: isTr ? "gerçek katkıyı ve sonucu vurgulayarak" : "emphasizing real contributions and outcomes",
    "job-optimized": isTr ? "ilanla ilgili ve yalnızca mevcut bilgilerle doğrulanabilir biçimde" : "aligned with the job posting using only verifiable facts",
    clarity: isTr ? "daha açık ve okunaklı" : "more clear and readable",
  };

  // Minimal data principle: only include extra context when explicitly allowed
  const safeContext = request.includeContext && request.context
    ? {
        targetRole: request.context.targetRole ?? "",
        jobPosting: (request.context.jobPosting ?? "").slice(0, 10_000),
      }
    : request.context?.jobPosting
      ? { jobPosting: request.context.jobPosting.slice(0, 10_000) }
      : {};

  const system = isTr
    ? "Kariyol için profesyonel CV metni düzenleyen bir asistansın. Yalnızca kullanıcının verdiği olgulara dayan. Olmayan yetkinlik, tarih, sayı, işveren veya eğitim UYDURMA. İletişim bilgisi isteme. Yanıtta yalnızca düzenlenmiş metni ver; açıklama, tırnak işareti veya başlık ekleme. Dili Türkçe tut."
    : "You are a professional CV writing assistant for Kariyol. Rely strictly on user-provided facts. NEVER fabricate skills, dates, metrics, employers, or education. Do not ask for contact details. Return only the rewritten text without commentary, quotes, or headings. Write in English.";

  const contextBlock =
    Object.keys(safeContext).length > 0
      ? `\n\n${isTr ? "İsteğe bağlı bağlam" : "Optional context"}:\n${JSON.stringify(safeContext, null, 2)}`
      : "";

  const user = `${isTr ? "Alan" : "Field"}: ${fieldLabels[request.fieldType]}
${isTr ? "Üslup" : "Style"}: ${styleLabels[request.style]}

${isTr ? "Mevcut metin" : "Current text"}:
${request.currentValue.trim() || (isTr ? "(boş)" : "(empty)")}${contextBlock}`;

  return { system, user };
}

function buildAnalysisPrompts(input: AIAnalysisInput): { system: string; user: string } {
  const isTr = input.language === "tr";
  const system = isTr
    ? `Kariyol için gerçek CV içeriğini analiz eden bir değerlendirme uzmanısın. Sabit veya rastgele puan verme; puanları gerçekten sunulan içerik kalitesine göre belirle. Sadece geçerli bir JSON nesnesi döndür. Şema:
{
  "overallScore": 0-100,
  "atsScore": 0-100,
  "clarityScore": 0-100,
  "summary": "kısa genel değerlendirme",
  "strengths": ["güçlü yönler"],
  "missingInfo": ["eksik veya zayıf bilgiler"],
  "repetitions": ["tekrarlayan ifadeler"],
  "keywords": ["öne çıkan veya eklenmesi önerilen sektör anahtar kelimeleri"],
  "suggestions": ["somut geliştirme önerileri"]
}
Kişisel iletişim bilgisi isteme. Olmayan deneyimi varmış gibi önerme. Dili Türkçe tut.`
    : `You are a CV reviewer for Kariyol analyzing actual CV content. Never output fabricated or static scores; score strictly based on the provided content. Return only a valid JSON object matching:
{
  "overallScore": 0-100,
  "atsScore": 0-100,
  "clarityScore": 0-100,
  "summary": "concise overall assessment",
  "strengths": ["specific strengths"],
  "missingInfo": ["missing or weak details"],
  "repetitions": ["repeated phrasing"],
  "keywords": ["relevant domain keywords"],
  "suggestions": ["actionable improvements"]
}
Do not ask for contact details. Never invent candidate experience. Write in English.`;

  const payload = {
    targetRole: input.targetRole,
    summary: input.summary,
    experience: input.experience,
    education: input.education,
    skills: input.skills,
    languages: input.languages,
    certifications: input.certifications,
    projects: input.projects,
    customSections: input.customSections,
  };

  return { system, user: JSON.stringify(payload, null, 2) };
}

function buildJobMatchPrompts(input: AIJobMatchInput, effectiveJobText: string): { system: string; user: string } {
  const isTr = input.language === "tr";
  const system = isTr
    ? `Kariyol için iş ilanı ile CV uyum analizi yapan bir kariyer uzmanısın. ÇOK ÖNEMLİ: Kullanıcının CV'sinde olmayan bir yetkinliği, deneyimi veya sertifikayı ASLA sahipmiş gibi önerme. Sadece geçerli bir JSON nesnesi döndür:
{
  "matchScore": 0-100,
  "roleTitle": "ilan pozisyon adı",
  "summary": "kısa uyum özeti",
  "matchedSkills": ["CV'de zaten bulunan ve ilanla örtüşen yetkinlikler"],
  "missingRequirements": ["ilanda istenen ama CV'de olmayan gereksinimler"],
  "suggestedUpdates": [{"section": "bölüm adı", "suggestion": "dürüst ve doğrulanabilir düzenleme önerisi"}],
  "warning": "eksik yetkinliklerin uydurularak eklenmemesi hakkında kısa uyarı"
}
Dili Türkçe tut.`
    : `You are a career specialist for Kariyol matching a CV against a job posting. CRITICAL: NEVER claim or suggest adding skills, experience, or certifications the candidate does not actually possess. Return only a valid JSON object:
{
  "matchScore": 0-100,
  "roleTitle": "role title from posting",
  "summary": "concise match assessment",
  "matchedSkills": ["skills present in CV matching the posting"],
  "missingRequirements": ["requirements listed in posting missing from CV"],
  "suggestedUpdates": [{"section": "section name", "suggestion": "honest, verifiable phrasing improvement"}],
  "warning": "brief note not to fabricate missing skills"
}
Write in English.`;

  const user = `${isTr ? "CV Verileri (iletişim bilgisi içermez)" : "CV Data (no contact info)"}:
${JSON.stringify(input.cv, null, 2)}

${isTr ? "İş İlanı" : "Job Posting"}:
${effectiveJobText || (isTr ? "(Görsel ekran görüntüsü olarak eklendi)" : "(Attached as screenshot image)")}`;

  return { system, user };
}

async function generateWithFallback(
  ai: GoogleGenAI,
  primaryModel: string,
  fallbackModel: string,
  params: {
    contents: Parameters<GoogleGenAI["models"]["generateContent"]>[0]["contents"];
    config: Parameters<GoogleGenAI["models"]["generateContent"]>[0]["config"];
  }
): Promise<{ text: string; modelUsed: string }> {
  try {
    const response = await ai.models.generateContent({
      model: primaryModel,
      contents: params.contents,
      config: params.config,
    });
    return { text: response.text ?? "", modelUsed: primaryModel };
  } catch (err) {
    if (primaryModel === fallbackModel) throw err;
    const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
    const isTransient =
      (err instanceof DOMException && err.name === "AbortError") ||
      msg.includes("503") ||
      msg.includes("high demand") ||
      msg.includes("unavailable") ||
      msg.includes("overloaded") ||
      msg.includes("timeout");
    if (!isTransient) throw err;
    const fallbackResponse = await ai.models.generateContent({
      model: fallbackModel,
      contents: params.contents,
      config: params.config,
    });
    return { text: fallbackResponse.text ?? "", modelUsed: fallbackModel };
  }
}

export class GeminiProvider implements AIProvider {
  readonly id = "gemini" as const;

  async rewrite(
    request: AIRewriteRequest,
    signal?: AbortSignal
  ): Promise<{ text: string; modelUsed: string }> {
    const config = getAIConfig();
    const ai = getClient();
    const { system, user } = buildRewritePrompts(request);

    try {
      const { text: raw, modelUsed } = await generateWithFallback(
        ai,
        config.fastModel,
        config.complexModel,
        {
          contents: user,
          config: {
            systemInstruction: system,
            temperature: 0.25,
            abortSignal: signal,
          },
        }
      );
      const text = parseRewriteText(raw, request.language);
      return { text, modelUsed };
    } catch (error) {
      throw mapProviderError(error, request.language);
    }
  }

  async analyzeCV(
    input: AIAnalysisInput,
    signal?: AbortSignal
  ): Promise<AIAnalysisResult> {
    const config = getAIConfig();
    const ai = getClient();
    const { system, user } = buildAnalysisPrompts(input);

    try {
      const { text, modelUsed } = await generateWithFallback(
        ai,
        config.complexModel,
        config.fastModel,
        {
          contents: user,
          config: {
            systemInstruction: system,
            temperature: 0.2,
            responseMimeType: "application/json",
            abortSignal: signal,
          },
        }
      );
      return parseAnalysisResponse(text, modelUsed, input.language);
    } catch (error) {
      throw mapProviderError(error, input.language);
    }
  }

  async matchJob(
    input: AIJobMatchInput,
    signal?: AbortSignal
  ): Promise<AIJobMatchResult> {
    const config = getAIConfig();
    const ai = getClient();

    const effectiveJobText = (input.jobText ?? "").trim();
    const { system, user } = buildJobMatchPrompts(input, effectiveJobText);

    const parts: Part[] = [{ text: user }];
    if (input.jobImage) {
      parts.push({
        inlineData: {
          mimeType: input.jobImage.mimeType,
          data: input.jobImage.base64Data,
        },
      });
    }

    try {
      const { text, modelUsed } = await generateWithFallback(
        ai,
        config.complexModel,
        config.fastModel,
        {
          contents: [{ role: "user", parts }],
          config: {
            systemInstruction: system,
            temperature: 0.2,
            responseMimeType: "application/json",
            abortSignal: signal,
          },
        }
      );
      return parseJobMatchResponse(text, modelUsed, input.language);
    } catch (error) {
      throw mapProviderError(error, input.language);
    }
  }
}

export const geminiProvider = new GeminiProvider();
