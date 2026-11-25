import { NextRequest, NextResponse } from "next/server";
import type { HubLocale } from "@/data/ai_career_roles";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import {
  loadPublicProfile,
  savePublicProfile,
  sanitizeHandle,
  type PublicProfileArtifact,
  type PublicProfilePayload,
} from "@/lib/hubStorage";

export const runtime = "nodejs";

function resolveBaseUrl(req: NextRequest): string {
  const host =
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    "www.karrierebuch.app";
  const proto =
    req.headers.get("x-forwarded-proto") ||
    (host.includes("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const handle = searchParams.get("handle") || "";
  const token = searchParams.get("p");

  if (!handle && !token) {
    return NextResponse.json(
      { error: "handle or token parameter is required" },
      { status: 400 },
    );
  }

  const { profile, source } = await loadPublicProfile(handle, token);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, source, profile });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    const rawHandle = String(
      body.handle || body.displayName || body.roleSlug || "karriere-profil",
    );
    const handle = sanitizeHandle(rawHandle);
    const displayName = String(
      body.displayName || body.roleTitle || "AI-Ready Profil",
    ).trim();
    const roleSlug = String(body.roleSlug || "software-engineer").trim();
    const roleTitle = String(body.roleTitle || roleSlug).trim();
    const targetAiReadyRole = String(
      body.targetAiReadyRole || `${roleTitle} · AI-Ready`,
    ).trim();
    const locale: HubLocale =
      body.locale === "en" || body.locale === "tr" ? body.locale : "de";

    const currentRisk = Number(body.currentRisk ?? 50);
    const targetRisk = Number(body.targetRisk ?? 25);
    const totalNodes = Math.max(1, Number(body.totalNodes ?? 6));

    const artifactsRaw = Array.isArray(body.artifacts) ? body.artifacts : [];
    const artifacts: PublicProfileArtifact[] = artifactsRaw
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
      .map((item, idx) => ({
        nodeId: String(item.nodeId || `node-${idx + 1}`),
        title: String(item.title || ""),
        artifact: String(item.artifact || ""),
        phase: item.phase === 2 || item.phase === 3 ? item.phase : 1,
        proofUrl:
          typeof item.proofUrl === "string" && item.proofUrl.trim()
            ? item.proofUrl.trim()
            : undefined,
        completedAt:
          typeof item.completedAt === "string" ? item.completedAt : undefined,
      }));

    const completedCount = Number.isFinite(Number(body.completedCount))
      ? Number(body.completedCount)
      : artifacts.length;

    const payload: PublicProfilePayload = {
      handle,
      displayName,
      roleSlug,
      roleTitle,
      targetAiReadyRole,
      currentRisk: Number.isFinite(currentRisk) ? currentRisk : 50,
      targetRisk: Number.isFinite(targetRisk) ? targetRisk : 25,
      completedCount,
      totalNodes,
      artifacts,
      locale,
      isPro: Boolean(body.isPro),
      updatedAt: new Date().toISOString(),
    };

    const saved = await savePublicProfile(payload, resolveBaseUrl(req));
    await recordFunnelEvent("profile_publish", payload.roleSlug).catch(() => {});
    return NextResponse.json({
      ok: true,
      ...saved,
      profile: payload,
    });
  } catch (err) {
    console.error("profile POST error:", err);
    return NextResponse.json(
      { error: "Profil konnte nicht veröffentlicht werden." },
      { status: 500 },
    );
  }
}
