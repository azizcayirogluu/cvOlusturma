import { NextResponse } from "next/server";
import { getAIConfig } from "@/lib/ai/config";
import { mapProviderError } from "@/lib/ai/errors";
import { enforceRateLimit, getClientKey } from "@/lib/ai/rate-limit";
import { assertAIRequestHeaders, readAIRequestBody } from "@/lib/ai/request-guard";
import { AIService } from "@/lib/ai/service";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    assertAIRequestHeaders(request);
    const config = getAIConfig();
    enforceRateLimit(
      getClientKey(request),
      config.rateLimitMax,
      config.rateLimitWindowMs,
    );

    const body = await readAIRequestBody(request);
    const result = await AIService.matchJob(body);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const normalized = mapProviderError(error);
    return NextResponse.json(
      { error: normalized.message, code: normalized.code },
      { status: normalized.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
