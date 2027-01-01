import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { getAIConfig, isGeminiConfigured } from "./config";
import { AIServiceError, mapProviderError } from "./errors";
import { geminiProvider } from "./providers/gemini";
import {
  validateAnalysisRequest,
  validateJobMatchRequest,
  validateRewriteRequest,
} from "./validator";
import type {
  AIAnalysisResult,
  AIJobMatchResult,
  AIProvider,
  AIStatusResponse,
} from "./types";

function getActiveProvider(): AIProvider {
  // Extensible factory: future providers (e.g., OpenAI, Groq) plug in here
  return geminiProvider;
}

async function withTimeout<T>(
  task: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number,
  language: "tr" | "en"
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await task(controller.signal);
  } catch (error) {
    throw mapProviderError(error, language);
  } finally {
    clearTimeout(timer);
  }
}

export function assertSafeExternalUrl(rawUrl: string, language: "tr" | "en"): URL {
  const trimmed = rawUrl.trim();
  let parsed: URL;
  try {
    const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed);
    parsed = new URL(hasScheme ? trimmed : `https://${trimmed}`);
  } catch {
    throw new AIServiceError(
      language === "tr"
        ? "Geçerli bir iş ilanı bağlantısı girin veya ilan metnini yapıştırın."
        : "Enter a valid job posting URL or paste the job description.",
      "VALIDATION_ERROR",
      400
    );
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new AIServiceError(
      language === "tr"
        ? "Yalnızca http veya https bağlantıları desteklenir."
        : "Only http and https URLs are supported.",
      "VALIDATION_ERROR",
      400
    );
  }

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  const isBlockedHost =
    !host ||
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "metadata.google.internal" ||
    host === "metadata" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.startsWith("127.") ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(host) ||
    /^fc|^fd|^fe80:/i.test(host) ||
    /^0x[0-9a-f]+$/i.test(host) ||
    /^\d+$/.test(host);

  if (isBlockedHost) {
    throw new AIServiceError(
      language === "tr"
        ? "Güvenlik nedeniyle yerel veya özel ağ adreslerine erişilemez. İlan metnini doğrudan yapıştırın."
        : "Local or private network URLs are blocked for security. Paste the job text directly.",
      "VALIDATION_ERROR",
      400
    );
  }

  return parsed;
}

function isPrivateOrReservedAddress(address: string): boolean {
  const normalized = address.toLowerCase();
  if (normalized === "::1" || normalized === "0:0:0:0:0:0:0:1") return true;
  if (normalized === "::" || normalized === "0:0:0:0:0:0:0:0") return true;
  if (/^fe[89ab]/.test(normalized) || /^fec[0-9a-f]0?/.test(normalized)) return true;
  if (/^fc[0-9a-f]{2}:/.test(normalized) || /^fd[0-9a-f]{2}:/.test(normalized)) return true;
  if (/^::ffff:(\d{1,3}\.){3}\d{1,3}$/i.test(normalized)) {
    const ipv4 = normalized.replace(/^::ffff:/i, "");
    return isPrivateOrReservedAddress(ipv4);
  }
  if (isIP(normalized) === 4) {
    return (
      normalized === "0.0.0.0" ||
      /^10\./.test(normalized) ||
      /^127\./.test(normalized) ||
      /^169\.254\./.test(normalized) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(normalized) ||
      /^192\.168\./.test(normalized) ||
      /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(normalized)
    );
  }
  return false;
}

async function assertSafeResolvedHost(parsed: URL, language: "tr" | "en"): Promise<void> {
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (isIP(host)) {
    if (isPrivateOrReservedAddress(host)) {
      throw new AIServiceError(
        language === "tr"
          ? "Güvenlik nedeniyle yerel veya özel ağ adreslerine erişilemez."
          : "Local or private network addresses are blocked for security.",
        "VALIDATION_ERROR",
        400
      );
    }
    return;
  }

  try {
    const resolved = await lookup(host, { all: true, verbatim: true });
    if (
      resolved.length === 0 ||
      resolved.some((item) => isPrivateOrReservedAddress(item.address))
    ) {
      throw new AIServiceError(
        language === "tr"
          ? "Güvenlik nedeniyle bu adres özel veya erişilemez ağlara yönleniyor."
          : "For security, this address resolves to a private or unreachable network.",
        "VALIDATION_ERROR",
        400
      );
    }
  } catch (error) {
    if (error instanceof AIServiceError) throw error;
    throw new AIServiceError(
      language === "tr"
        ? "İlan adresinin ağı doğrulanamadı."
        : "Could not validate the job posting network address.",
      "VALIDATION_ERROR",
      400
    );
  }
}

async function tryFetchJobTextFromUrl(
  rawUrl: string,
  language: "tr" | "en"
): Promise<{ text: string; note?: string }> {
  let currentUrl = assertSafeExternalUrl(rawUrl, language);
  await assertSafeResolvedHost(currentUrl, language);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);
  try {
    let response: Response | null = null;
    for (let hop = 0; hop < 3; hop += 1) {
      response = await fetch(currentUrl.toString(), {
        signal: controller.signal,
        headers: {
          "User-Agent": "KariyolBot/1.0 (+job-posting-reader)",
          Accept: "text/html,text/plain",
        },
        redirect: "manual",
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) throw new Error("REDIRECT_NO_LOCATION");
        currentUrl = assertSafeExternalUrl(
          new URL(location, currentUrl).toString(),
          language
        );
        await assertSafeResolvedHost(currentUrl, language);
        continue;
      }
      break;
    }

    if (!response || !response.ok) {
      throw new Error(`HTTP_${response?.status ?? 0}`);
    }
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html") && !contentType.includes("text/plain")) {
      throw new Error("UNSUPPORTED_CONTENT_TYPE");
    }
    const MAX_JOB_RESPONSE_BYTES = 1_000_000;
    const reader = response.body?.getReader();
    if (!reader) throw new Error("NO_RESPONSE_BODY");
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_JOB_RESPONSE_BYTES) {
        reader.cancel();
        throw new Error("RESPONSE_TOO_LARGE");
      }
      chunks.push(value);
    }
    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const html = new TextDecoder("utf-8", { fatal: false }).decode(body);
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 14_000);
    if (text.length < 80) {
      throw new Error("TOO_SHORT");
    }
    return {
      text,
      note:
        language === "tr"
          ? `Bağlantıdan ilan metni okundu (${currentUrl.hostname}).`
          : `Job text extracted from ${currentUrl.hostname}.`,
    };
  } catch (error) {
    if (error instanceof AIServiceError) throw error;
    throw new AIServiceError(
      language === "tr"
        ? "Bu bağlantıya doğrudan erişilemedi (bot koruması veya giriş ekranı olabilir). Lütfen ilan metnini kopyalayıp yapıştırın veya ekran görüntüsü yükleyin."
        : "Could not read this URL directly (it may block bots or require sign-in). Please paste the job description or upload a screenshot.",
      "URL_UNREACHABLE",
      422
    );
  } finally {
    clearTimeout(timer);
  }
}

export const AIService = {
  getStatus(): AIStatusResponse {
    const config = getAIConfig();
    return {
      provider: config.provider,
      configured: isGeminiConfigured(),
      models: {
        fast: config.fastModel,
        complex: config.complexModel,
      },
    };
  },

  async rewrite(payload: unknown): Promise<{ text: string; modelUsed: string }> {
    const request = validateRewriteRequest(payload);
    const config = getAIConfig();
    const provider = getActiveProvider();

    const rawJobPosting = (request.context?.jobPosting ?? "").trim();
    const isOnlyUrl = /^https?:\/\/\S+$/i.test(rawJobPosting);
    let effectiveRequest = request;

    if (isOnlyUrl) {
      if (request.style === "job-optimized") {
        const fetched = await tryFetchJobTextFromUrl(rawJobPosting, request.language);
        effectiveRequest = {
          ...request,
          context: {
            ...request.context,
            jobPosting: fetched.text,
          },
        };
      } else {
        // Don't let an unrelated saved URL block general style rewrites
        effectiveRequest = {
          ...request,
          context: {
            ...request.context,
            jobPosting: "",
          },
        };
      }
    }

    return withTimeout(
      (signal) => provider.rewrite(effectiveRequest, signal),
      config.timeoutMs,
      request.language
    );
  },

  async analyzeCV(payload: unknown): Promise<AIAnalysisResult> {
    const input = validateAnalysisRequest(payload);
    const config = getAIConfig();
    const provider = getActiveProvider();
    return withTimeout(
      (signal) => provider.analyzeCV(input, signal),
      config.timeoutMs,
      input.language
    );
  },

  async matchJob(payload: unknown): Promise<AIJobMatchResult> {
    const input = validateJobMatchRequest(payload);
    const config = getAIConfig();
    const provider = getActiveProvider();

    let jobText = (input.jobText ?? "").trim();
    let sourceNote: string | undefined;

    if (!jobText && !input.jobImage && input.jobUrl?.trim()) {
      const fetched = await tryFetchJobTextFromUrl(input.jobUrl.trim(), input.language);
      jobText = fetched.text;
      sourceNote = fetched.note;
    }

    const result = await withTimeout(
      (signal) =>
        provider.matchJob(
          {
            ...input,
            jobText,
          },
          signal
        ),
      config.timeoutMs,
      input.language
    );

    return sourceNote ? { ...result, sourceNote } : result;
  },
};
