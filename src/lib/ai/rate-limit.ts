import { AIServiceError } from "./errors";

interface RateLimitBucket {
  timestamps: number[];
  windowMs: number;
}

const buckets = new Map<string, RateLimitBucket>();
const CLEANUP_INTERVAL_MS = 60_000;

export function cleanupExpiredRateLimitBuckets(now = Date.now()): number {
  let removed = 0;
  for (const [key, bucket] of buckets.entries()) {
    const fresh = bucket.timestamps.filter((ts) => ts > now - bucket.windowMs);
    if (fresh.length === 0) {
      buckets.delete(key);
      removed += 1;
    } else if (fresh.length !== bucket.timestamps.length) {
      buckets.set(key, { ...bucket, timestamps: fresh });
    }
  }
  return removed;
}

const cleanupTimer = setInterval(
  () => cleanupExpiredRateLimitBuckets(),
  CLEANUP_INTERVAL_MS
);
cleanupTimer.unref();

export function enforceRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  language: "tr" | "en" = "tr"
): void {
  const now = Date.now();
  const windowStart = now - windowMs;
  const bucket = buckets.get(key);
  const timestamps = (bucket?.timestamps ?? []).filter((ts) => ts > windowStart);

  if (timestamps.length >= maxRequests) {
    throw new AIServiceError(
      language === "tr"
        ? "Çok fazla AI isteği gönderildi. Lütfen kısa bir süre bekleyin."
        : "Too many AI requests. Please wait a moment and try again.",
      "RATE_LIMITED",
      429
    );
  }

  timestamps.push(now);
  buckets.set(key, { timestamps, windowMs });

  if (buckets.size > 500) {
    cleanupExpiredRateLimitBuckets(now);
  }
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local-client";
}
