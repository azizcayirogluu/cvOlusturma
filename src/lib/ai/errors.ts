export type AIErrorCode =
  | "CONSENT_REQUIRED"
  | "NOT_CONFIGURED"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "ORIGIN_FORBIDDEN"
  | "UNSUPPORTED_MEDIA_TYPE"
  | "TIMEOUT"
  | "AUTH_ERROR"
  | "PAYLOAD_TOO_LARGE"
  | "URL_UNREACHABLE"
  | "PARSE_ERROR"
  | "PROVIDER_ERROR";

export class AIServiceError extends Error {
  constructor(
    message: string,
    readonly code: AIErrorCode,
    readonly status: number
  ) {
    super(message);
    this.name = "AIServiceError";
  }
}

export function mapProviderError(error: unknown, language: "tr" | "en" = "tr"): AIServiceError {
  if (error instanceof AIServiceError) return error;

  const isTr = language === "tr";
  if (error instanceof DOMException && error.name === "AbortError") {
    return new AIServiceError(
      isTr
        ? "AI isteği zaman aşımına uğradı veya iptal edildi. Lütfen tekrar deneyin."
        : "The AI request timed out or was cancelled. Please try again.",
      "TIMEOUT",
      504
    );
  }

  const rawMessage = error instanceof Error ? error.message : String(error ?? "");
  const lower = rawMessage.toLowerCase();

  if (lower.includes("429") || lower.includes("rate limit") || lower.includes("quota") || lower.includes("resource_exhausted")) {
    return new AIServiceError(
      isTr
        ? "Gemini API kullanım sınırına ulaşıldı. Biraz sonra tekrar deneyin."
        : "Gemini API rate limit or quota reached. Please try again shortly.",
      "RATE_LIMITED",
      429
    );
  }

  if (lower.includes("401") || lower.includes("403") || lower.includes("api_key") || lower.includes("api key") || lower.includes("unauthenticated")) {
    return new AIServiceError(
      isTr
        ? "Gemini API anahtarı geçersiz veya yetkisiz. Sunucu ortam değişkenlerini kontrol edin."
        : "Gemini API key is invalid or unauthorized. Check server environment variables.",
      "AUTH_ERROR",
      502
    );
  }

  return new AIServiceError(
    isTr
      ? "Kariyol AI şu anda yanıt veremedi. Lütfen birkaç saniye sonra tekrar deneyin."
      : "Kariyol AI could not respond right now. Please try again in a moment.",
    "PROVIDER_ERROR",
    502
  );
}
