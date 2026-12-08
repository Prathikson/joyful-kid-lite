import { NextResponse } from "next/server";
import { payOptions } from "@/lib/pay-config";

export const dynamic = "force-dynamic";

/** Answers: which payment options does THIS visitor get? Uses Vercel's country header and the env settings. */
export async function GET(req: Request) {
  return NextResponse.json(await payOptions(req), { headers: { "Cache-Control": "no-store", Vary: "x-vercel-ip-country" } });
}
