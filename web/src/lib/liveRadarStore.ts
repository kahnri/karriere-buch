import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type {
  LocalizedText,
  RadarItem,
  RoleCategoryId,
} from "@/data/ai_career_roles";
import { generateGeminiText } from "@/lib/geminiClient";
import { getKvConfig, kvCommand } from "@/lib/hubStorage";

export interface LiveRadarStorePayload {
  weekLabel: string;
  updatedAt: string;
  model?: string;
  byCategory: Partial<Record<RoleCategoryId, RadarItem[]>>;
}

const KV_LIVE_RADAR_KEY = "kb:radar:live:v1";
const TMP_LIVE_RADAR_PATH = path.join(
  os.tmpdir(),
  "karrierebuch_live_radar_v1.json",
);

const ALL_CATEGORIES: RoleCategoryId[] = [
  "tech",
  "engineering",
  "finance_law",
  "business_design",
  "health_education",
  "early_career",
];

export function computeCurrentIsoWeekLabel(date = new Date()): string {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
  );
  return `KW ${String(weekNo).padStart(2, "0")} · ${d.getUTCFullYear()}`;
}

function safeLocalized(val: unknown, fallback: string): LocalizedText {
  if (val && typeof val === "object") {
    const o = val as Record<string, unknown>;
    const de = typeof o.de === "string" && o.de.trim() ? o.de.trim() : fallback;
    const en = typeof o.en === "string" && o.en.trim() ? o.en.trim() : de;
    const tr = typeof o.tr === "string" && o.tr.trim() ? o.tr.trim() : de;
    return { de, en, tr };
  }
  return { de: fallback, en: fallback, tr: fallback };
}

export async function loadLiveRadarStore(): Promise<LiveRadarStorePayload | null> {
  if (getKvConfig()) {
    const raw = await kvCommand<string>(["GET", KV_LIVE_RADAR_KEY]);
    if (typeof raw === "string" && raw.trim().startsWith("{")) {
      try {
        return JSON.parse(raw) as LiveRadarStorePayload;
      } catch {
        // ignore
      }
    }
  }

  try {
    if (fs.existsSync(TMP_LIVE_RADAR_PATH)) {
      const raw = fs.readFileSync(TMP_LIVE_RADAR_PATH, "utf8");
      return JSON.parse(raw) as LiveRadarStorePayload;
    }
  } catch {
    // ignore
  }
  return null;
}

export async function loadLiveRadarForCategory(
  category: RoleCategoryId,
): Promise<{ weekLabel: string; updatedAt: string; items: RadarItem[] } | null> {
  const store = await loadLiveRadarStore();
  const items = store?.byCategory?.[category];
  if (!store || !Array.isArray(items) || items.length === 0) {
    return null;
  }
  return {
    weekLabel: store.weekLabel,
    updatedAt: store.updatedAt,
    items,
  };
}

export async function refreshLiveWeeklyRadar(): Promise<{
  ok: boolean;
  weekLabel: string;
  categoriesUpdated: number;
  model?: string;
}> {
  const weekLabel = computeCurrentIsoWeekLabel();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { ok: false, weekLabel, categoriesUpdated: 0 };
  }

  const prompt = `Generate fresh, calm, realistic DACH labor-market AI shifts for ${weekLabel} across 6 career categories:
tech, engineering, finance_law, business_design, health_education, early_career.
For EACH category return 1 high-signal weekly radar item with trilingual fields (de, en, tr) and a concrete 15-minute hands-on move.
Return strict JSON only:
{
  "tech": [
    {
      "tag": "AI Engineering",
      "impactLevel": "Hoch",
      "title": { "de": "...", "en": "...", "tr": "..." },
      "summary": { "de": "...", "en": "...", "tr": "..." },
      "action15Min": { "de": "...", "en": "...", "tr": "..." }
    }
  ],
  "engineering": [ ... ],
  "finance_law": [ ... ],
  "business_design": [ ... ],
  "health_education": [ ... ],
  "early_career": [ ... ]
}`;

  const gen = await generateGeminiText({
    apiKey,
    parts: [{ text: prompt }],
    jsonMode: true,
    preferFastJson: true,
    temperature: 0.3,
    timeoutMs: 25000,
    minimalThinking: true,
  });

  if (!gen.ok || !gen.text) {
    return { ok: false, weekLabel, categoriesUpdated: 0 };
  }

  try {
    const cleaned = gen.text
      .replace(/^```json\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    const byCategory: Partial<Record<RoleCategoryId, RadarItem[]>> = {};
    let categoriesUpdated = 0;

    for (const cat of ALL_CATEGORIES) {
      const arr = parsed[cat];
      if (!Array.isArray(arr) || arr.length === 0) continue;
      const items: RadarItem[] = arr.slice(0, 2).map((raw, idx) => {
        const obj = (raw && typeof raw === "object" ? raw : {}) as Record<
          string,
          unknown
        >;
        const lvl = obj.impactLevel;
        const impactLevel: RadarItem["impactLevel"] =
          lvl === "Kritisch" || lvl === "Chance" ? lvl : "Hoch";
        return {
          id: `live-${cat}-${weekLabel.replace(/\s+/g, "")}-${idx + 1}`,
          weekLabel,
          tag:
            typeof obj.tag === "string" && obj.tag.trim()
              ? obj.tag.trim().slice(0, 32)
              : "DACH Live",
          impactLevel,
          title: safeLocalized(obj.title, "Wöchentliches KI-Signal"),
          summary: safeLocalized(obj.summary, ""),
          action15Min: safeLocalized(obj.action15Min, ""),
        };
      });
      if (items.length > 0) {
        byCategory[cat] = items;
        categoriesUpdated += 1;
      }
    }

    if (categoriesUpdated === 0) {
      return { ok: false, weekLabel, categoriesUpdated: 0 };
    }

    const payload: LiveRadarStorePayload = {
      weekLabel,
      updatedAt: new Date().toISOString(),
      model: gen.model,
      byCategory,
    };

    if (getKvConfig()) {
      await kvCommand(["SET", KV_LIVE_RADAR_KEY, JSON.stringify(payload)]);
    }
    try {
      fs.writeFileSync(TMP_LIVE_RADAR_PATH, JSON.stringify(payload), "utf8");
    } catch {
      // ignore
    }

    return {
      ok: true,
      weekLabel,
      categoriesUpdated,
      model: gen.model,
    };
  } catch {
    return { ok: false, weekLabel, categoriesUpdated: 0 };
  }
}
