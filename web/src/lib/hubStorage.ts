import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import type { HubLocale } from "@/data/ai_career_roles";
import { SITE_URL } from "@/lib/siteConfig";

export interface PublicProfileArtifact {
  nodeId: string;
  title: string;
  artifact: string;
  phase: 1 | 2 | 3;
  proofUrl?: string;
  completedAt?: string;
}

export interface PublicProfilePayload {
  handle: string;
  displayName: string;
  roleSlug: string;
  roleTitle: string;
  targetAiReadyRole: string;
  currentRisk: number;
  targetRisk: number;
  completedCount: number;
  totalNodes: number;
  artifacts: PublicProfileArtifact[];
  locale: HubLocale;
  isPro?: boolean;
  updatedAt: string;
}

export interface RadarSubscriber {
  email: string;
  roleSlug: string;
  roleTitle: string;
  locale: HubLocale;
  unsubscribeToken: string;
  createdAt: string;
  updatedAt: string;
}

interface TmpStoreShape {
  profiles: Record<string, PublicProfilePayload>;
  subscribers: Record<string, RadarSubscriber>;
}

const TMP_STORE_PATH = path.join(os.tmpdir(), "karrierebuch_hub_storage_v1.json");
const KV_RADAR_HASH_KEY = "kb:radar:subscribers:v1";
const MAX_TOKEN_LENGTH = 8192;
const MAX_INFLATED_BYTES = 32768;

const RESERVED_HANDLES = new Set([
  "api",
  "hub",
  "berufe",
  "berufe-vergleich",
  "brutto-netto",
  "staedte",
  "visum-check",
  "preise",
  "impressum",
  "datenschutz",
  "agb",
  "kuendigen",
  "ops",
  "admin",
  "u",
  "static",
  "_next",
  "favicon",
  "robots",
  "sitemap",
]);

export function getKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function getStorageCapabilities(): {
  hasKv: boolean;
  hasResend: boolean;
} {
  return {
    hasKv: Boolean(getKvConfig()),
    hasResend: Boolean(process.env.RESEND_API_KEY),
  };
}

export async function kvCommand<T = unknown>(
  command: (string | number)[],
): Promise<T | null> {
  const cfg = getKvConfig();
  if (!cfg) return null;

  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: T; error?: string };
    if (data.error) return null;
    return data.result ?? null;
  } catch {
    return null;
  }
}

function readTmpStore(): TmpStoreShape {
  try {
    if (!fs.existsSync(TMP_STORE_PATH)) {
      return { profiles: {}, subscribers: {} };
    }
    const raw = fs.readFileSync(TMP_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<TmpStoreShape>;
    return {
      profiles: parsed.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {},
      subscribers:
        parsed.subscribers && typeof parsed.subscribers === "object"
          ? parsed.subscribers
          : {},
    };
  } catch {
    return { profiles: {}, subscribers: {} };
  }
}

function writeTmpStore(store: TmpStoreShape): boolean {
  try {
    fs.writeFileSync(TMP_STORE_PATH, JSON.stringify(store), "utf8");
    return true;
  } catch {
    return false;
  }
}

export function sanitizeHandle(raw: string): string {
  const ascii = raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-_]+|[-_]+$/g, "")
    .slice(0, 40);

  if (!ascii || RESERVED_HANDLES.has(ascii)) {
    return "karriere-profil";
  }
  return ascii;
}

export function sanitizeProofUrl(raw?: string): string | undefined {
  if (!raw || typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const u = new URL(trimmed);
    if (u.protocol === "https:" || u.protocol === "http:") {
      return u.toString().slice(0, 500);
    }
  } catch {
    return undefined;
  }
  return undefined;
}

interface CompactProfileToken {
  v: 1;
  h: string;
  n: string;
  rs: string;
  rt: string;
  tr: string;
  cr: number;
  tg: number;
  cc: number;
  tn: number;
  l: HubLocale;
  p?: 1;
  u: string;
  a: Array<[string, string, 1 | 2 | 3, string?]>;
}

export function encodeProfileSnapshot(payload: PublicProfilePayload): string {
  const compact: CompactProfileToken = {
    v: 1,
    h: sanitizeHandle(payload.handle),
    n: payload.displayName.slice(0, 80),
    rs: payload.roleSlug.slice(0, 80),
    rt: payload.roleTitle.slice(0, 100),
    tr: payload.targetAiReadyRole.slice(0, 100),
    cr: Math.max(0, Math.min(100, Math.round(payload.currentRisk))),
    tg: Math.max(0, Math.min(100, Math.round(payload.targetRisk))),
    cc: Math.max(0, Math.min(50, Math.round(payload.completedCount))),
    tn: Math.max(1, Math.min(50, Math.round(payload.totalNodes))),
    l: payload.locale === "en" || payload.locale === "tr" ? payload.locale : "de",
    ...(payload.isPro ? { p: 1 as const } : {}),
    u: payload.updatedAt.slice(0, 40),
    a: payload.artifacts.slice(0, 12).map((item) => {
      const safeProof = sanitizeProofUrl(item.proofUrl);
      const tuple: [string, string, 1 | 2 | 3, string?] = [
        item.title.slice(0, 120),
        item.artifact.slice(0, 220),
        item.phase === 2 || item.phase === 3 ? item.phase : 1,
      ];
      if (safeProof) tuple.push(safeProof);
      return tuple;
    }),
  };

  const json = JSON.stringify(compact);
  const deflated = zlib.deflateRawSync(Buffer.from(json, "utf8"), { level: 9 });
  return deflated.toString("base64url");
}

export function decodeProfileSnapshot(token?: string | null): PublicProfilePayload | null {
  if (!token || typeof token !== "string" || token.length > MAX_TOKEN_LENGTH) {
    return null;
  }

  try {
    const compressed = Buffer.from(token, "base64url");
    if (compressed.length === 0) return null;
    const inflated = zlib.inflateRawSync(compressed, {
      maxOutputLength: MAX_INFLATED_BYTES,
    });
    const parsed = JSON.parse(inflated.toString("utf8")) as Partial<
      CompactProfileToken & PublicProfilePayload
    >;

    if (parsed && parsed.v === 1 && typeof parsed.rt === "string") {
      const artifacts: PublicProfileArtifact[] = Array.isArray(parsed.a)
        ? parsed.a.slice(0, 12).map((entry, idx) => ({
            nodeId: `node-${idx + 1}`,
            title: String(entry[0] || "").slice(0, 120),
            artifact: String(entry[1] || "").slice(0, 220),
            phase: entry[2] === 2 || entry[2] === 3 ? entry[2] : 1,
            proofUrl: sanitizeProofUrl(entry[3]),
          }))
        : [];

      return {
        handle: sanitizeHandle(String(parsed.h || "karriere-profil")),
        displayName: String(parsed.n || "AI-Ready Profil").slice(0, 80),
        roleSlug: String(parsed.rs || "software-engineer").slice(0, 80),
        roleTitle: String(parsed.rt || "Karriere-Profil").slice(0, 100),
        targetAiReadyRole: String(parsed.tr || "AI-Ready Specialist").slice(0, 100),
        currentRisk: Number.isFinite(parsed.cr) ? Number(parsed.cr) : 50,
        targetRisk: Number.isFinite(parsed.tg) ? Number(parsed.tg) : 25,
        completedCount: Number.isFinite(parsed.cc)
          ? Number(parsed.cc)
          : artifacts.length,
        totalNodes: Number.isFinite(parsed.tn) ? Number(parsed.tn) : 6,
        artifacts,
        locale:
          parsed.l === "en" || parsed.l === "tr" ? parsed.l : "de",
        isPro: parsed.p === 1,
        updatedAt: String(parsed.u || new Date().toISOString()),
      };
    }

    if (parsed && typeof parsed.roleTitle === "string") {
      return {
        handle: sanitizeHandle(String(parsed.handle || "karriere-profil")),
        displayName: String(parsed.displayName || "AI-Ready Profil").slice(0, 80),
        roleSlug: String(parsed.roleSlug || "software-engineer").slice(0, 80),
        roleTitle: String(parsed.roleTitle).slice(0, 100),
        targetAiReadyRole: String(
          parsed.targetAiReadyRole || "AI-Ready Specialist",
        ).slice(0, 100),
        currentRisk: Number(parsed.currentRisk ?? 50),
        targetRisk: Number(parsed.targetRisk ?? 25),
        completedCount: Number(parsed.completedCount ?? 0),
        totalNodes: Number(parsed.totalNodes ?? 6),
        artifacts: Array.isArray(parsed.artifacts) ? parsed.artifacts.slice(0, 12) : [],
        locale:
          parsed.locale === "en" || parsed.locale === "tr"
            ? parsed.locale
            : "de",
        updatedAt: String(parsed.updatedAt || new Date().toISOString()),
      };
    }

    return null;
  } catch {
    return null;
  }
}

export async function savePublicProfile(
  input: PublicProfilePayload,
  baseUrl = SITE_URL,
): Promise<{
  handle: string;
  token: string;
  relativePath: string;
  shareUrl: string;
  persistedToKv: boolean;
}> {
  const handle = sanitizeHandle(input.handle || input.displayName || input.roleSlug);
  const sanitized: PublicProfilePayload = {
    ...input,
    handle,
    displayName: (input.displayName || "AI-Ready Karriere-Profil").trim().slice(0, 80),
    roleSlug: (input.roleSlug || "software-engineer").trim().slice(0, 80),
    roleTitle: (input.roleTitle || "Karriere-Profil").trim().slice(0, 100),
    targetAiReadyRole: (input.targetAiReadyRole || "AI-Ready Specialist")
      .trim()
      .slice(0, 100),
    currentRisk: Math.max(5, Math.min(95, Math.round(input.currentRisk))),
    targetRisk: Math.max(5, Math.min(90, Math.round(input.targetRisk))),
    completedCount: Math.max(0, Math.min(50, Math.round(input.completedCount))),
    totalNodes: Math.max(1, Math.min(50, Math.round(input.totalNodes))),
    artifacts: (input.artifacts || []).slice(0, 12).map((a, idx) => ({
      nodeId: String(a.nodeId || `node-${idx + 1}`).slice(0, 60),
      title: String(a.title || "").slice(0, 120),
      artifact: String(a.artifact || "").slice(0, 220),
      phase: a.phase === 2 || a.phase === 3 ? a.phase : 1,
      proofUrl: sanitizeProofUrl(a.proofUrl),
      completedAt: a.completedAt?.slice(0, 40),
    })),
    locale: input.locale === "en" || input.locale === "tr" ? input.locale : "de",
    updatedAt: input.updatedAt || new Date().toISOString(),
  };

  const kvKey = `kb:profile:v1:${handle}`;
  const kvRes = await kvCommand(["SET", kvKey, JSON.stringify(sanitized)]);
  const persistedToKv = kvRes === "OK" || kvRes !== null;

  const store = readTmpStore();
  store.profiles[handle] = sanitized;
  writeTmpStore(store);

  const token = encodeProfileSnapshot(sanitized);
  const relativePath = persistedToKv
    ? `/u/${handle}`
    : `/u/${handle}?p=${token}`;
  const cleanBase = baseUrl.replace(/\/+$/, "");

  return {
    handle,
    token,
    relativePath,
    shareUrl: `${cleanBase}${relativePath}`,
    persistedToKv,
  };
}

export async function loadPublicProfile(
  handle: string,
  token?: string | null,
): Promise<{ profile: PublicProfilePayload | null; source: "token" | "kv" | "tmp" | "none" }> {
  const fromToken = decodeProfileSnapshot(token);
  if (fromToken) {
    return { profile: fromToken, source: "token" };
  }

  const cleanHandle = sanitizeHandle(handle);
  const kvKey = `kb:profile:v1:${cleanHandle}`;
  const kvRaw = await kvCommand<string>(["GET", kvKey]);
  if (typeof kvRaw === "string" && kvRaw.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(kvRaw) as PublicProfilePayload;
      if (parsed && parsed.roleTitle) {
        return { profile: parsed, source: "kv" };
      }
    } catch {
      // ignore malformed entry
    }
  }

  const store = readTmpStore();
  const fromTmp = store.profiles[cleanHandle];
  if (fromTmp) {
    return { profile: fromTmp, source: "tmp" };
  }

  return { profile: null, source: "none" };
}

function getHmacSecret(): string {
  return (
    process.env.RADAR_UNSUBSCRIBE_SECRET ||
    process.env.CRON_SECRET ||
    process.env.GEMINI_API_KEY ||
    "karrierebuch-radar-hmac-key-2026"
  );
}

export function signUnsubscribeToken(email: string): string {
  const cleanEmail = email.trim().toLowerCase();
  return crypto
    .createHmac("sha256", getHmacSecret())
    .update(cleanEmail)
    .digest("base64url");
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  if (!email || !token) return false;
  const expected = signUnsubscribeToken(email);
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(token.trim(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function saveRadarSubscriber(input: {
  email: string;
  roleSlug: string;
  roleTitle: string;
  locale: HubLocale;
}): Promise<{ subscriber: RadarSubscriber; persistedToKv: boolean; persistedLocally: boolean }> {
  const cleanEmail = input.email.trim().toLowerCase();
  const now = new Date().toISOString();
  const subscriber: RadarSubscriber = {
    email: cleanEmail,
    roleSlug: input.roleSlug.trim().slice(0, 80),
    roleTitle: input.roleTitle.trim().slice(0, 120),
    locale: input.locale === "en" || input.locale === "tr" ? input.locale : "de",
    unsubscribeToken: signUnsubscribeToken(cleanEmail),
    createdAt: now,
    updatedAt: now,
  };

  const kvRes = await kvCommand<number>([
    "HSET",
    KV_RADAR_HASH_KEY,
    cleanEmail,
    JSON.stringify(subscriber),
  ]);
  const persistedToKv = kvRes !== null;

  const store = readTmpStore();
  if (store.subscribers[cleanEmail]?.createdAt) {
    subscriber.createdAt = store.subscribers[cleanEmail].createdAt;
  }
  store.subscribers[cleanEmail] = subscriber;
  const persistedLocally = writeTmpStore(store);

  return { subscriber, persistedToKv, persistedLocally };
}

export async function removeRadarSubscriber(email: string): Promise<boolean> {
  const cleanEmail = email.trim().toLowerCase();
  const kvRes = await kvCommand<number>(["HDEL", KV_RADAR_HASH_KEY, cleanEmail]);

  const store = readTmpStore();
  const existedLocally = Boolean(store.subscribers[cleanEmail]);
  if (existedLocally) {
    delete store.subscribers[cleanEmail];
    writeTmpStore(store);
  }

  return Boolean(kvRes && kvRes > 0) || existedLocally;
}

export async function listRadarSubscribers(): Promise<RadarSubscriber[]> {
  const kvRaw = await kvCommand<string[] | Record<string, string>>([
    "HGETALL",
    KV_RADAR_HASH_KEY,
  ]);

  const byEmail = new Map<string, RadarSubscriber>();

  if (Array.isArray(kvRaw)) {
    for (let i = 0; i + 1 < kvRaw.length; i += 2) {
      const jsonStr = kvRaw[i + 1];
      try {
        const sub = JSON.parse(jsonStr) as RadarSubscriber;
        if (sub?.email) byEmail.set(sub.email.toLowerCase(), sub);
      } catch {
        // skip
      }
    }
  } else if (kvRaw && typeof kvRaw === "object") {
    for (const val of Object.values(kvRaw)) {
      try {
        const sub = JSON.parse(val) as RadarSubscriber;
        if (sub?.email) byEmail.set(sub.email.toLowerCase(), sub);
      } catch {
        // skip
      }
    }
  }

  const store = readTmpStore();
  for (const sub of Object.values(store.subscribers)) {
    if (sub?.email && !byEmail.has(sub.email.toLowerCase())) {
      byEmail.set(sub.email.toLowerCase(), sub);
    }
  }

  return Array.from(byEmail.values());
}
