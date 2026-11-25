import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { getKvConfig, kvCommand } from "@/lib/hubStorage";

export type ProTierKey = "pro_monthly" | "sprint_90d" | "pro";

export interface ProEntitlementRecord {
  email: string;
  tier: ProTierKey;
  planName: string;
  active: boolean;
  sessionId?: string;
  customerId?: string;
  expiresAt?: string | null;
  updatedAt: string;
}

const KV_PRO_HASH_KEY = "kb:pro:entitlements:v1";
const TMP_PRO_PATH = path.join(os.tmpdir(), "karrierebuch_pro_entitlements_v1.json");

const DEVELOPER_PRO_EMAILS = new Set([
  "kaganbgd@gmail.com",
  "kagan@kaganbagdemir.de",
]);

function readTmpEntitlements(): Record<string, ProEntitlementRecord> {
  try {
    if (!fs.existsSync(TMP_PRO_PATH)) return {};
    const raw = fs.readFileSync(TMP_PRO_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeTmpEntitlements(map: Record<string, ProEntitlementRecord>): void {
  try {
    fs.writeFileSync(TMP_PRO_PATH, JSON.stringify(map), "utf8");
  } catch {
    // ignore serverless read-only errors outside tmpdir
  }
}

export function isEntitlementCurrentlyActive(rec: ProEntitlementRecord | null): boolean {
  if (!rec || !rec.active) return false;
  if (rec.expiresAt) {
    const expMs = Date.parse(rec.expiresAt);
    if (Number.isFinite(expMs) && expMs < Date.now()) {
      return false;
    }
  }
  return true;
}

export async function saveServerProEntitlement(input: {
  email: string;
  tier: ProTierKey;
  planName: string;
  active?: boolean;
  sessionId?: string;
  customerId?: string;
  expiresAt?: string | null;
}): Promise<ProEntitlementRecord | null> {
  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes("@")) return null;

  const defaultExpiry =
    input.tier === "sprint_90d" && input.expiresAt === undefined
      ? new Date(Date.now() + 90 * 86_400_000).toISOString()
      : (input.expiresAt ?? null);

  const record: ProEntitlementRecord = {
    email: cleanEmail,
    tier: input.tier,
    planName: input.planName,
    active: input.active ?? true,
    sessionId: input.sessionId,
    customerId: input.customerId,
    expiresAt: defaultExpiry,
    updatedAt: new Date().toISOString(),
  };

  if (getKvConfig()) {
    await kvCommand([
      "HSET",
      KV_PRO_HASH_KEY,
      cleanEmail,
      JSON.stringify(record),
    ]);
  }

  const tmp = readTmpEntitlements();
  tmp[cleanEmail] = record;
  writeTmpEntitlements(tmp);

  return record;
}

export async function getServerProEntitlementByEmail(
  email: string,
): Promise<ProEntitlementRecord | null> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes("@")) return null;

  if (DEVELOPER_PRO_EMAILS.has(cleanEmail)) {
    return {
      email: cleanEmail,
      tier: "pro_monthly",
      planName: "KarriereBuch PRO (Developer Lifetime)",
      active: true,
      expiresAt: null,
      updatedAt: new Date().toISOString(),
    };
  }

  if (getKvConfig()) {
    const raw = await kvCommand<string>(["HGET", KV_PRO_HASH_KEY, cleanEmail]);
    if (typeof raw === "string" && raw.trim().startsWith("{")) {
      try {
        const parsed = JSON.parse(raw) as ProEntitlementRecord;
        if (isEntitlementCurrentlyActive(parsed)) {
          return parsed;
        }
      } catch {
        // ignore
      }
    }
  }

  const tmp = readTmpEntitlements();
  const localHit = tmp[cleanEmail] || null;
  return isEntitlementCurrentlyActive(localHit) ? localHit : null;
}
