import { NextRequest, NextResponse } from "next/server";
import { isValidFunnelEvent, recordFunnelEvent } from "@/lib/hubAnalytics";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body || !isValidFunnelEvent(body.event)) {
      return NextResponse.json(
        { ok: false, error: "Invalid funnel event" },
        { status: 400 },
      );
    }

    const roleSlug =
      typeof body.roleSlug === "string" ? body.roleSlug : undefined;

    await recordFunnelEvent(body.event, roleSlug);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
