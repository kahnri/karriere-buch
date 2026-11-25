import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { getKvConfig, kvCommand } from "@/lib/hubStorage";

export const FUNNEL_EVENTS = [
  "home_view",
  "xray_catalog_run",
  "xray_custom_run",
  "xray_custom_gemini",
  "xray_custom_fallback",
  "hub_launch",
  "hub_view",
  "mission_complete",
  "radar_subscribe",
  "profile_publish",
  "public_profile_view",
  "berufe_report_view",
  "job_match_run",
  "dossier_pdf_download",
  "linkedin_share_click",
  "pro_modal_open",
  "pro_checkout_start",
  "pro_upgrade_success",
] as const;

export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];

const EVENT_SET = new Set<string>(FUNNEL_EVENTS);
const TMP_METRICS_PATH = path.join(os.tmpdir(), "karrierebuch_metrics_v1.json");
const KV_TOTAL_KEY = "kb:metrics:total:v1";
const KV_ROLES_KEY = "kb:metrics:roles:v1";

interface TmpMetricsShape {
  totals: Record<string, number>;
  days: Record<string, Record<string, number>>;
  roles: Record<string, number>;
}

export interface FunnelSnapshot {
  storage: "kv" | "tmp";
  totals: Record<string, number>;
  last7Days: Array<{ date: string; counts: Record<string, number> }>;
  topRoles: Array<{ roleSlug: string; count: number }>;
  conversionRates: {
    xrayToHubPct: number;
    hubToMissionPct: number;
    hubToRadarPct: number;
    hubToProfilePct: number;
  };
}

export function isValidFunnelEvent(value: unknown): value is FunnelEvent {
  return typeof value === "string" && EVENT_SET.has(value);
}

function sanitizeRoleSlug(roleSlug?: string): string | null {
  if (!roleSlug || typeof roleSlug !== "string") return null;
  const clean = roleSlug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return clean || null;
}

function todayKey(offsetDays = 0): string {
  const d = new Date(Date.now() - offsetDays * 86_400_000);
  return d.toISOString().slice(0, 10);
}

function readTmpMetrics(): TmpMetricsShape {
  try {
    if (!fs.existsSync(TMP_METRICS_PATH)) {
      return { totals: {}, days: {}, roles: {} };
    }
    const raw = fs.readFileSync(TMP_METRICS_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<TmpMetricsShape>;
    return {
      totals: parsed.totals && typeof parsed.totals === "object" ? parsed.totals : {},
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
      roles: parsed.roles && typeof parsed.roles === "object" ? parsed.roles : {},
    };
  } catch {
    return { totals: {}, days: {}, roles: {} };
  }
}

function writeTmpMetrics(data: TmpMetricsShape): void {
  try {
    // Keep only last 14 days in tmp store so it stays tiny
    const dayKeys = Object.keys(data.days).sort().reverse().slice(0, 14);
    const prunedDays: Record<string, Record<string, number>> = {};
    for (const k of dayKeys) {
      prunedDays[k] = data.days[k];
    }
    data.days = prunedDays;
    fs.writeFileSync(TMP_METRICS_PATH, JSON.stringify(data), "utf8");
  } catch {
    // ignore read-only FS failures
  }
}

function parseKvHashNumbers(
  raw: string[] | Record<string, string | number> | null,
): Record<string, number> {
  const out: Record<string, number> = {};
  if (!raw) return out;
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) {
      const k = String(raw[i]);
      const v = Number(raw[i + 1]);
      if (Number.isFinite(v)) out[k] = v;
    }
    return out;
  }
  if (typeof raw === "object") {
    for (const [k, val] of Object.entries(raw)) {
      const n = Number(val);
      if (Number.isFinite(n)) out[k] = n;
    }
  }
  return out;
}

export async function recordFunnelEvent(
  event: FunnelEvent,
  roleSlug?: string,
): Promise<void> {
  const cleanRole = sanitizeRoleSlug(roleSlug);
  const dateStr = todayKey(0);

  if (getKvConfig()) {
    const ops: Array<Promise<unknown>> = [
      kvCommand(["HINCRBY", KV_TOTAL_KEY, event, 1]),
      kvCommand(["HINCRBY", `kb:metrics:day:${dateStr}`, event, 1]),
    ];
    if (cleanRole) {
      ops.push(kvCommand(["HINCRBY", KV_ROLES_KEY, cleanRole, 1]));
    }
    await Promise.allSettled(ops);
  }

  const tmp = readTmpMetrics();
  tmp.totals[event] = (tmp.totals[event] || 0) + 1;
  if (!tmp.days[dateStr]) tmp.days[dateStr] = {};
  tmp.days[dateStr][event] = (tmp.days[dateStr][event] || 0) + 1;
  if (cleanRole) {
    tmp.roles[cleanRole] = (tmp.roles[cleanRole] || 0) + 1;
  }
  writeTmpMetrics(tmp);
}

export async function pingKv(): Promise<{
  configured: boolean;
  reachable: boolean;
}> {
  if (!getKvConfig()) {
    return { configured: false, reachable: false };
  }
  const pong = await kvCommand<string>(["PING"]);
  return {
    configured: true,
    reachable: typeof pong === "string" && pong.toUpperCase() === "PONG",
  };
}

export async function getFunnelSnapshot(): Promise<FunnelSnapshot> {
  const hasKv = Boolean(getKvConfig());
  let totals: Record<string, number> = {};
  let roles: Record<string, number> = {};
  const last7Days: Array<{ date: string; counts: Record<string, number> }> = [];
  let storage: "kv" | "tmp" = "tmp";

  if (hasKv) {
    const [rawTotals, rawRoles, ...rawDays] = await Promise.all([
      kvCommand<string[] | Record<string, string>>(["HGETALL", KV_TOTAL_KEY]),
      kvCommand<string[] | Record<string, string>>(["HGETALL", KV_ROLES_KEY]),
      ...Array.from({ length: 7 }, (_, i) =>
        kvCommand<string[] | Record<string, string>>([
          "HGETALL",
          `kb:metrics:day:${todayKey(i)}`,
        ]),
      ),
    ]);

    if (rawTotals !== null || rawRoles !== null) {
      storage = "kv";
      totals = parseKvHashNumbers(rawTotals);
      roles = parseKvHashNumbers(rawRoles);
      for (let i = 0; i < 7; i += 1) {
        const counts = parseKvHashNumbers(rawDays[i] ?? null);
        if (Object.keys(counts).length > 0) {
          last7Days.push({ date: todayKey(i), counts });
        }
      }
    }
  }

  if (storage === "tmp") {
    const tmp = readTmpMetrics();
    totals = tmp.totals;
    roles = tmp.roles;
    for (let i = 0; i < 7; i += 1) {
      const dateStr = todayKey(i);
      const counts = tmp.days[dateStr];
      if (counts && Object.keys(counts).length > 0) {
        last7Days.push({ date: dateStr, counts });
      }
    }
  }

  const topRoles = Object.entries(roles)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([roleSlug, count]) => ({ roleSlug, count }));

  const xrayRuns =
    (totals.xray_catalog_run || 0) + (totals.xray_custom_run || 0);
  const hubViews = totals.hub_view || 0;

  return {
    storage,
    totals,
    last7Days,
    topRoles,
    conversionRates: {
      xrayToHubPct:
        xrayRuns > 0
          ? Math.round(((totals.hub_launch || 0) / xrayRuns) * 100)
          : 0,
      hubToMissionPct:
        hubViews > 0
          ? Math.round(((totals.mission_complete || 0) / hubViews) * 100)
          : 0,
      hubToRadarPct:
        hubViews > 0
          ? Math.round(((totals.radar_subscribe || 0) / hubViews) * 100)
          : 0,
      hubToProfilePct:
        hubViews > 0
          ? Math.round(((totals.profile_publish || 0) / hubViews) * 100)
          : 0,
    },
  };
}
