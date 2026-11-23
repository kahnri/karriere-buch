import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ALL_AI_CAREER_ROLES,
  getAiRoleBySlug,
  type AiCareerRole,
  type HubLocale,
  type LocalizedText,
  type PivotPath,
  type RoleTask,
  type SkillNode,
  type TaskZone,
} from "@/data/ai_career_roles";
import { recordFunnelEvent } from "@/lib/hubAnalytics";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_CHARS = 18000;

function normalizeLocale(raw: unknown): HubLocale {
  return raw === "en" || raw === "tr" ? raw : "de";
}

function normalizeSeniority(raw: unknown): "junior" | "mid" | "senior" {
  return raw === "junior" || raw === "senior" ? raw : "mid";
}

function localizedFallback(
  val: unknown,
  fallback: LocalizedText,
): LocalizedText {
  if (typeof val === "string" && val.trim()) {
    const clean = val.trim();
    return { de: clean, en: clean, tr: clean };
  }
  if (val && typeof val === "object") {
    const obj = val as Partial<Record<HubLocale, unknown>>;
    const de = typeof obj.de === "string" && obj.de.trim() ? obj.de.trim() : "";
    const en = typeof obj.en === "string" && obj.en.trim() ? obj.en.trim() : "";
    const tr = typeof obj.tr === "string" && obj.tr.trim() ? obj.tr.trim() : "";
    const anyText = de || en || tr;
    if (anyText) {
      return {
        de: de || anyText,
        en: en || anyText,
        tr: tr || anyText,
      };
    }
  }
  return fallback;
}

function pickBestBenchmarkRole(text: string): AiCareerRole {
  const hay = text.toLowerCase();
  if (!hay.trim()) return ALL_AI_CAREER_ROLES[0];

  const keywordBoosts: Array<{ pattern: RegExp; slugs: string[] }> = [
    {
      pattern: /\b(react|typescript|next\.?js|frontend|backend|fullstack|kubernetes|docker|python|java|software|developer|entwickler|devops|cloud|api)\b/i,
      slugs: ["software-engineer", "cloud-devops-engineer", "data-engineer"],
    },
    {
      pattern: /\b(machine learning|llm|rag|pytorch|mlops|ai engineer|data scientist|ki-entwickler)\b/i,
      slugs: ["ai-ml-engineer", "data-scientist", "data-analyst-bi"],
    },
    {
      pattern: /\b(product manager|produktmanager|roadmap|scrum|agile|jira|backlog|stakeholder)\b/i,
      slugs: ["product-manager", "scrum-master-agile-coach", "management-consultant"],
    },
    {
      pattern: /\b(ux|ui|figma|design system|prototyp|research|product design)\b/i,
      slugs: ["ux-ui-designer", "brand-graphic-designer"],
    },
    {
      pattern: /\b(marketing|seo|performance|ads|crm|content|growth|campaign|kampagne)\b/i,
      slugs: ["marketing-performance-manager", "sales-b2b-account-exec"],
    },
    {
      pattern: /\b(sales|account executive|b2b|vertrieb|pipeline|hubspot|salesforce|quota)\b/i,
      slugs: ["sales-b2b-account-exec", "customer-success-manager"],
    },
    {
      pattern: /\b(steuer|tax|bilanz|buchhaltung|hgb|ifrs|audit|wirtschaftsprüf|controlling|finance|cfo)\b/i,
      slugs: ["finance-controller", "steuerberater-tax-advisor", "wirtschaftspruefer-auditor"],
    },
    {
      pattern: /\b(recht|anwalt|jurist|legal|contract|compliance|gdpr|dsgvo|vertrag)\b/i,
      slugs: ["legal-counsel", "compliance-risk-manager"],
    },
    {
      pattern: /\b(hr|recruiting|talent|personal|people|bewerber|arbeitsrecht)\b/i,
      slugs: ["hr-recruiter-people-ops", "projektleiter-it-pmo"],
    },
    {
      pattern: /\b(medizin|arzt|klinik|patient|pflege|diagnos|pharma|apotheke|health)\b/i,
      slugs: ["arzt-mediziner", "pflegefachkraft-nursing", "pharma-biotech-specialist"],
    },
    {
      pattern: /\b(maschinenbau|cad|sps|plc|industrie|produktion|robotik|elektro|mechatronik|bauingenieur|architekt)\b/i,
      slugs: ["maschinenbau-ingenieur", "elektro-automatisierung", "architekt-bauingenieur"],
    },
    {
      pattern: /\b(logistik|supply chain|einkauf|procurement|sap|erp|lager)\b/i,
      slugs: ["supply-chain-logistics", "einkauf-procurement-manager"],
    },
    {
      pattern: /\b(werkstudent|praktik|absolvent|dual|studium|bachelor|master|ausbildung)\b/i,
      slugs: ["werkstudent-praktikant", "absolvent-berufseinsteiger", "azubi-kaufmaennisch"],
    },
  ];

  const boostScores = new Map<string, number>();
  for (const rule of keywordBoosts) {
    if (rule.pattern.test(hay)) {
      rule.slugs.forEach((s, idx) => {
        boostScores.set(s, (boostScores.get(s) || 0) + (12 - idx * 3));
      });
    }
  }

  let bestRole = ALL_AI_CAREER_ROLES[0];
  let bestScore = -1;

  for (const role of ALL_AI_CAREER_ROLES) {
    let score = boostScores.get(role.slug) || 0;
    const roleTerms = [
      role.title.de,
      role.title.en,
      role.shortSummary.de,
      role.shortSummary.en,
      ...role.tasks.map((t) => `${t.label.de} ${t.aiTools.join(" ")}`),
    ]
      .join(" ")
      .toLowerCase()
      .split(/[^a-zäöüß0-9]+/)
      .filter((w) => w.length >= 4);

    const uniqueTerms = new Set(roleTerms);
    for (const term of uniqueTerms) {
      if (hay.includes(term)) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestRole = role;
    }
  }

  return bestRole;
}

function extractCandidateTitle(text: string, fallback: AiCareerRole): string {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 4 && l.length <= 72);

  for (const line of lines.slice(0, 6)) {
    if (
      /(engineer|manager|developer|designer|analyst|consultant|lead|architect|specialist|berater|entwickler|leiter|ingenieur|controller|recruiter|counsel|advisor|wissenschaftler|coordinator)/i.test(
        line,
      ) &&
      !/^(http|www\.|email|tel|phone|adresse|summary|über mich|experience)/i.test(
        line,
      )
    ) {
      return line.replace(/[|•·]+.*$/, "").trim().slice(0, 68);
    }
  }
  return fallback.title.de;
}

function buildDeterministicCustomRole(params: {
  text: string;
  fileName?: string;
  seniority: "junior" | "mid" | "senior";
}): AiCareerRole {
  const combined = `${params.fileName || ""} ${params.text}`.trim();
  const benchmark = pickBestBenchmarkRole(combined);
  const hash = crypto
    .createHash("sha1")
    .update(`${combined}:${params.seniority}:${Date.now()}`)
    .digest("hex")
    .slice(0, 8);

  const inferredTitle = extractCandidateTitle(params.text, benchmark);
  const isDefaultTitle = inferredTitle === benchmark.title.de;

  const title: LocalizedText = isDefaultTitle
    ? {
        de: `${benchmark.title.de} (Profil-Analyse)`,
        en: `${benchmark.title.en} (Profile X-Ray)`,
        tr: `${benchmark.title.tr} (Profil Analizi)`,
      }
    : {
        de: inferredTitle,
        en: inferredTitle,
        tr: inferredTitle,
      };

  const seniorityRiskShift =
    params.seniority === "junior" ? 6 : params.seniority === "senior" ? -6 : 0;

  return {
    ...benchmark,
    slug: `custom-${hash}`,
    badge: `CUSTOM · ${benchmark.badge.slice(0, 18)}`,
    title,
    shortSummary: {
      de: `Personalisiertes AI-Profil auf Basis deiner Eingabe (Referenz: ${benchmark.title.de}). Routineanteile im DACH-Markt werden in Automatisierung, KI-Hebel und menschliche Verantwortung zerlegt.`,
      en: `Personalized AI career profile based on your input (benchmark: ${benchmark.title.en}). Tasks are mapped across automation risk, AI leverage, and human judgment in DACH.`,
      tr: `Girdine özel oluşturulan AI kariyer profili (referans: ${benchmark.title.tr}). DACH piyasasındaki görevlerin otomasyon, AI kaldıraç ve insan tekel alanlarına ayrıldı.`,
    },
    baseAutomationRisk: Math.max(
      12,
      Math.min(82, benchmark.baseAutomationRisk + seniorityRiskShift),
    ),
  };
}

function sanitizeRoleFromGemini(
  raw: Record<string, unknown>,
  benchmark: AiCareerRole,
  hash: string,
): AiCareerRole {
  const title = localizedFallback(raw.title, benchmark.title);
  const shortSummary = localizedFallback(raw.shortSummary, benchmark.shortSummary);
  const marketShiftBadge = localizedFallback(
    raw.marketShiftBadge,
    benchmark.marketShiftBadge,
  );

  const rawRisk = Number(raw.baseAutomationRisk);
  const baseAutomationRisk = Number.isFinite(rawRisk)
    ? Math.max(10, Math.min(85, Math.round(rawRisk)))
    : benchmark.baseAutomationRisk;

  const rawTasks = Array.isArray(raw.tasks) ? raw.tasks : [];
  const tasks: RoleTask[] = benchmark.tasks.map((fallbackTask, idx) => {
    const candidate =
      rawTasks[idx] && typeof rawTasks[idx] === "object"
        ? (rawTasks[idx] as Record<string, unknown>)
        : {};
    const zoneCandidate = candidate.zone;
    const zone: TaskZone =
      zoneCandidate === "automate" ||
      zoneCandidate === "augment" ||
      zoneCandidate === "moat"
        ? zoneCandidate
        : fallbackTask.zone;
    const autoPctNum = Number(candidate.automationPct);
    const automationPct = Number.isFinite(autoPctNum)
      ? Math.max(5, Math.min(95, Math.round(autoPctNum)))
      : fallbackTask.automationPct;
    const aiTools =
      Array.isArray(candidate.aiTools) && candidate.aiTools.length > 0
        ? candidate.aiTools
            .map((t) => String(t).trim())
            .filter(Boolean)
            .slice(0, 4)
        : fallbackTask.aiTools;

    return {
      id: `custom-task-${idx + 1}`,
      label: localizedFallback(candidate.label, fallbackTask.label),
      zone,
      automationPct,
      aiTools,
      tacticalMove: localizedFallback(
        candidate.tacticalMove,
        fallbackTask.tacticalMove,
      ),
      defaultSelected:
        typeof candidate.defaultSelected === "boolean"
          ? candidate.defaultSelected
          : idx < 3,
    };
  });

  const rawRoadmap = Array.isArray(raw.skillRoadmap) ? raw.skillRoadmap : [];
  const phases: Array<1 | 2 | 3> = [1, 1, 2, 2, 3, 3];
  const nodeIds = ["c-node-1", "c-node-2", "c-node-3", "c-node-4", "c-node-5", "c-node-6"];
  const dependsTable: string[][] = [
    [],
    [],
    ["c-node-1"],
    ["c-node-2"],
    ["c-node-3"],
    ["c-node-3", "c-node-4"],
  ];

  const skillRoadmap: SkillNode[] = benchmark.skillRoadmap.map((fallbackNode, idx) => {
    const candidate =
      rawRoadmap[idx] && typeof rawRoadmap[idx] === "object"
        ? (rawRoadmap[idx] as Record<string, unknown>)
        : {};
    const hoursNum = Number(candidate.estimatedHours);
    const estimatedHours = Number.isFinite(hoursNum)
      ? Math.max(2, Math.min(40, Math.round(hoursNum)))
      : fallbackNode.estimatedHours;
    const tools =
      Array.isArray(candidate.tools) && candidate.tools.length > 0
        ? candidate.tools
            .map((t) => String(t).trim())
            .filter(Boolean)
            .slice(0, 4)
        : fallbackNode.tools;

    return {
      id: nodeIds[idx] || `c-node-${idx + 1}`,
      phase: phases[idx] || fallbackNode.phase,
      title: localizedFallback(candidate.title, fallbackNode.title),
      estimatedHours,
      impactLabel: localizedFallback(candidate.impactLabel, fallbackNode.impactLabel),
      dependsOn: dependsTable[idx] || [],
      tools,
      microMission: localizedFallback(
        candidate.microMission,
        fallbackNode.microMission,
      ),
      proofOfWorkArtifact: localizedFallback(
        candidate.proofOfWorkArtifact,
        fallbackNode.proofOfWorkArtifact,
      ),
    };
  });

  const rawPivots = Array.isArray(raw.pivotPaths) ? raw.pivotPaths : [];
  const pivotPaths: PivotPath[] = benchmark.pivotPaths.map((fallbackPivot, idx) => {
    const candidate =
      rawPivots[idx] && typeof rawPivots[idx] === "object"
        ? (rawPivots[idx] as Record<string, unknown>)
        : {};
    const overlapNum = Number(candidate.overlapPct);
    return {
      targetRole: localizedFallback(candidate.targetRole, fallbackPivot.targetRole),
      overlapPct: Number.isFinite(overlapNum)
        ? Math.max(35, Math.min(92, Math.round(overlapNum)))
        : fallbackPivot.overlapPct,
      salaryDelta:
        typeof candidate.salaryDelta === "string" && candidate.salaryDelta.trim()
          ? candidate.salaryDelta.trim().slice(0, 32)
          : fallbackPivot.salaryDelta,
      riskDrop:
        typeof candidate.riskDrop === "string" && candidate.riskDrop.trim()
          ? candidate.riskDrop.trim().slice(0, 24)
          : fallbackPivot.riskDrop,
      missingSkills:
        Array.isArray(candidate.missingSkills) && candidate.missingSkills.length > 0
          ? candidate.missingSkills
              .map((s) => String(s).trim())
              .filter(Boolean)
              .slice(0, 4)
          : fallbackPivot.missingSkills,
      timeframe: localizedFallback(candidate.timeframe, fallbackPivot.timeframe),
    };
  });

  const safeString = (val: unknown, fb: string) =>
    typeof val === "string" && val.trim() ? val.trim().slice(0, 60) : fb;

  return {
    slug: `custom-${hash}`,
    category: benchmark.category,
    badge: safeString(raw.badge, `CUSTOM · ${benchmark.badge}`).slice(0, 28),
    title,
    shortSummary,
    dachSalaryCurrent: safeString(raw.dachSalaryCurrent, benchmark.dachSalaryCurrent),
    dachSalaryAiReady: safeString(raw.dachSalaryAiReady, benchmark.dachSalaryAiReady),
    salaryUpliftPct: safeString(raw.salaryUpliftPct, benchmark.salaryUpliftPct),
    marketShiftBadge,
    baseAutomationRisk,
    tasks,
    skillRoadmap,
    pivotPaths,
    weeklyRadar: benchmark.weeklyRadar,
    faqs: benchmark.faqs,
  };
}

async function callGeminiCustomXRay(params: {
  text: string;
  seniority: "junior" | "mid" | "senior";
  locale: HubLocale;
  filePart?: { mimeType: string; base64Data: string };
}): Promise<{ role: AiCareerRole; modelUsed: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const catalogSlugs = ALL_AI_CAREER_ROLES.map((r) => `${r.slug} (${r.title.de})`).join(", ");

  const prompt = `Du bist ein erfahrener DACH-Karriere-Stratege und AI-Workflow-Architekt.
Analysiere das hochgeladene Profil / den Lebenslauf / die Stellenanzeige (${params.seniority}-Level in Deutschland/Österreich/Schweiz).
Erstelle eine realistische, präzise, ruhige AI-Karriere-Analyse als strenges JSON-Objekt (keine Markdown-Fences).

Verfügbare Referenz-Slugs (wähle den passendsten als matchedBenchmarkSlug):
${catalogSlugs}

${params.text ? `Nutzertext / Stellenanzeige / CV-Auszug:\n"""\n${params.text.slice(0, MAX_TEXT_CHARS)}\n"""\n` : ""}

Antworte exakt in diesem JSON-Format (alle LocalizedText-Felder mit "de", "en" und "tr"):
{
  "matchedBenchmarkSlug": "software-engineer",
  "badge": "CUSTOM · KURZLABEL",
  "title": { "de": "...", "en": "...", "tr": "..." },
  "shortSummary": { "de": "...", "en": "...", "tr": "..." },
  "dachSalaryCurrent": "€62.000 – €84.000",
  "dachSalaryAiReady": "€76.000 – €105.000",
  "salaryUpliftPct": "+18% bis +25%",
  "marketShiftBadge": { "de": "...", "en": "...", "tr": "..." },
  "baseAutomationRisk": 46,
  "tasks": [
    // genau 6 Aufgaben passend zum Profil: 2x "automate", 2x "augment", 2x "moat"
    {
      "label": { "de": "...", "en": "...", "tr": "..." },
      "zone": "automate",
      "automationPct": 72,
      "aiTools": ["Tool 1", "Tool 2"],
      "tacticalMove": { "de": "...", "en": "...", "tr": "..." },
      "defaultSelected": true
    }
  ],
  "skillRoadmap": [
    // genau 6 praxisnahe 90-Tage-Schritte (2x Phase 1, 2x Phase 2, 2x Phase 3)
    {
      "title": { "de": "...", "en": "...", "tr": "..." },
      "estimatedHours": 8,
      "impactLabel": { "de": "-10% Routine-Risiko", "en": "-10% routine risk", "tr": "-%10 rutin riski" },
      "tools": ["Tool A", "Tool B"],
      "microMission": { "de": "...", "en": "...", "tr": "..." },
      "proofOfWorkArtifact": { "de": "...", "en": "...", "tr": "..." }
    }
  ],
  "pivotPaths": [
    // genau 2 realistische Wechselpfade im DACH-Markt
    {
      "targetRole": { "de": "...", "en": "...", "tr": "..." },
      "overlapPct": 74,
      "salaryDelta": "+18%",
      "riskDrop": "-14%",
      "missingSkills": ["Skill 1", "Skill 2"],
      "timeframe": { "de": "3–5 Monate", "en": "3–5 months", "tr": "3–5 ay" }
    }
  ]
}`;

  const parts: Array<Record<string, unknown>> = [{ text: prompt }];
  if (params.filePart) {
    parts.push({
      inlineData: {
        mimeType: params.filePart.mimeType,
        data: params.filePart.base64Data,
      },
    });
  }

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  for (const model of models) {
    try {
      const generationConfig: Record<string, unknown> = {
        temperature: 0.2,
        responseMimeType: "application/json",
      };
      if (model.includes("2.5")) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig,
          }),
          signal: AbortSignal.timeout(38000),
        },
      );

      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim();
      if (!rawText) continue;

      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/```$/i, "")
        .trim();
      const parsed = JSON.parse(cleaned) as Record<string, unknown>;
      const benchmarkSlug =
        typeof parsed.matchedBenchmarkSlug === "string"
          ? parsed.matchedBenchmarkSlug.trim()
          : "";
      const benchmark =
        getAiRoleBySlug(benchmarkSlug) ||
        pickBestBenchmarkRole(
          `${params.text} ${JSON.stringify(parsed.title || "")}`,
        );
      const hash = crypto
        .createHash("sha1")
        .update(`${benchmark.slug}:${params.seniority}:${Date.now()}`)
        .digest("hex")
        .slice(0, 8);

      return {
        role: sanitizeRoleFromGemini(parsed, benchmark, hash),
        modelUsed: model,
      };
    } catch {
      continue;
    }
  }

  return null;
}

const ERRORS: Record<
  HubLocale,
  { missing: string; tooLarge: string; badType: string }
> = {
  de: {
    missing:
      "Bitte lade ein PDF/TXT hoch oder füge mindestens 20 Zeichen aus deinem Lebenslauf oder einer Stellenanzeige ein.",
    tooLarge: "Die hochgeladene Datei überschreitet das Limit von 10 MB.",
    badType: "Unterstützt werden aktuell PDF-Dateien sowie reiner Text (.txt/.md).",
  },
  en: {
    missing:
      "Please upload a PDF/TXT file or paste at least 20 characters from your CV or a job description.",
    tooLarge: "Uploaded file exceeds the 10 MB limit.",
    badType: "Only PDF and plain-text (.txt/.md) files are currently supported.",
  },
  tr: {
    missing:
      "Lütfen bir PDF/TXT yükle veya özgeçmişinden ya da bir iş ilanından en az 20 karakter yapıştır.",
    tooLarge: "Yüklenen dosya 10 MB sınırını aşıyor.",
    badType: "Şu anda yalnızca PDF ve düz metin (.txt/.md) dosyaları desteklenmektedir.",
  },
};

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let text = "";
    let seniority: "junior" | "mid" | "senior" = "mid";
    let locale: HubLocale = "de";
    let fileName = "";
    let filePart: { mimeType: string; base64Data: string } | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      text = String(formData.get("text") || "").trim();
      seniority = normalizeSeniority(formData.get("seniority"));
      locale = normalizeLocale(formData.get("locale"));
      const uploaded = formData.get("file");

      if (uploaded && typeof uploaded === "object" && "arrayBuffer" in uploaded) {
        const file = uploaded as File;
        if (file.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            { error: ERRORS[locale].tooLarge },
            { status: 400 },
          );
        }
        if (file.size > 0) {
          fileName = file.name || "";
          const mime = (file.type || "").toLowerCase();
          const lowerName = fileName.toLowerCase();
          const bytes = Buffer.from(await file.arrayBuffer());

          if (
            mime === "application/pdf" ||
            lowerName.endsWith(".pdf")
          ) {
            filePart = {
              mimeType: "application/pdf",
              base64Data: bytes.toString("base64"),
            };
          } else if (
            mime.startsWith("text/") ||
            lowerName.endsWith(".txt") ||
            lowerName.endsWith(".md")
          ) {
            const fileText = bytes.toString("utf8").slice(0, MAX_TEXT_CHARS);
            text = `${text}\n\n${fileText}`.trim();
          } else {
            return NextResponse.json(
              { error: ERRORS[locale].badType },
              { status: 400 },
            );
          }
        }
      }
    } else {
      const body = (await req.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;
      text = typeof body.text === "string" ? body.text.trim() : "";
      seniority = normalizeSeniority(body.seniority);
      locale = normalizeLocale(body.locale);
    }

    if (!filePart && text.length < 20) {
      return NextResponse.json(
        { error: ERRORS[locale].missing },
        { status: 400 },
      );
    }

    const geminiResult = await callGeminiCustomXRay({
      text,
      seniority,
      locale,
      filePart,
    });

    if (geminiResult) {
      await Promise.allSettled([
        recordFunnelEvent("xray_custom_run", geminiResult.role.slug),
        recordFunnelEvent("xray_custom_gemini", geminiResult.role.slug),
      ]);
      return NextResponse.json({
        ok: true,
        source: "gemini",
        model: geminiResult.modelUsed,
        role: geminiResult.role,
      });
    }

    const fallbackRole = buildDeterministicCustomRole({
      text,
      fileName,
      seniority,
    });

    await Promise.allSettled([
      recordFunnelEvent("xray_custom_run", fallbackRole.slug),
      recordFunnelEvent("xray_custom_fallback", fallbackRole.slug),
    ]);

    return NextResponse.json({
      ok: true,
      source: "benchmark-fallback",
      role: fallbackRole,
    });
  } catch (err) {
    console.error("career-xray error:", err);
    return NextResponse.json(
      { error: "Analyse konnte nicht abgeschlossen werden." },
      { status: 500 },
    );
  }
}
