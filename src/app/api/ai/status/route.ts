import { NextResponse } from "next/server";
import { AIService } from "@/lib/ai/service";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(AIService.getStatus(), {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
