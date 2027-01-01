import { AIServiceError } from "./errors";

const MAX_AI_REQUEST_BYTES = 6_000_000;

export function assertAIRequestHeaders(request: Request): void {
  const origin = request.headers.get("origin");
  let requestOrigin: string;
  try {
    requestOrigin = new URL(request.url).origin;
  } catch {
    throw new AIServiceError("İstek kaynağı doğrulanamadı.", "ORIGIN_FORBIDDEN", 403);
  }

  if (!origin || origin !== requestOrigin) {
    throw new AIServiceError("İstek kaynağı doğrulanamadı.", "ORIGIN_FORBIDDEN", 403);
  }

  const mediaType = request.headers
    .get("content-type")
    ?.split(";")[0]
    ?.trim()
    .toLowerCase();
  if (mediaType !== "application/json") {
    throw new AIServiceError("Yalnızca JSON istekleri desteklenir.", "UNSUPPORTED_MEDIA_TYPE", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_AI_REQUEST_BYTES) {
    throw new AIServiceError("AI isteği izin verilen boyutu aşıyor.", "PAYLOAD_TOO_LARGE", 413);
  }
}

export async function readAIRequestBody(request: Request): Promise<unknown> {
  if (!request.body) {
    throw new AIServiceError("Geçersiz JSON gövdesi.", "VALIDATION_ERROR", 400);
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_AI_REQUEST_BYTES) {
        throw new AIServiceError(
          "AI isteği izin verilen boyutu aşıyor.",
          "PAYLOAD_TOO_LARGE",
          413
        );
      }
      chunks.push(value);
    }
  } catch (error) {
    if (error instanceof AIServiceError) throw error;
    throw new AIServiceError("JSON gövdesi okunamadı.", "VALIDATION_ERROR", 400);
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
  } catch {
    throw new AIServiceError("Geçersiz JSON gövdesi.", "VALIDATION_ERROR", 400);
  }
}
