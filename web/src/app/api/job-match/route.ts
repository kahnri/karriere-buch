import { NextRequest, NextResponse } from "next/server";
import {
  ALL_AI_CAREER_ROLES,
  getAiRoleBySlug,
  pickText,
  type AiCareerRole,
  type HubLocale,
} from "@/data/ai_career_roles";
import { generateGeminiText } from "@/lib/geminiClient";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import type { JobMatchResult } from "@/lib/jobMatchTypes";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_CHARS = 14000;

function normalizeLocale(raw: unknown): HubLocale {
  return raw === "en" || raw === "tr" ? raw : "de";
}

const ERRORS: Record<
  HubLocale,
  { missingJob: string; tooLarge: string; badType: string; failed: string }
> = {
  de: {
    missingJob:
      "Bitte füge eine Stellenanzeige ein (mindestens 30 Zeichen) oder lade sie als PDF/TXT hoch.",
    tooLarge: "Die Datei überschreitet das Limit von 10 MB.",
    badType: "Unterstützt werden PDF- und Textdateien (.pdf, .txt, .md).",
    failed: "Stellenabgleich konnte nicht abgeschlossen werden.",
  },
  en: {
    missingJob:
      "Please paste a job description (at least 30 characters) or upload it as PDF/TXT.",
    tooLarge: "Uploaded file exceeds the 10 MB limit.",
    badType: "Only PDF and plain-text (.pdf, .txt, .md) files are supported.",
    failed: "Could not complete job match analysis.",
  },
  tr: {
    missingJob:
      "Lütfen hedef iş ilanını yapıştır (en az 30 karakter) veya PDF/TXT olarak yükle.",
    tooLarge: "Yüklenen dosya 10 MB sınırını aşıyor.",
    badType: "Yalnızca PDF ve düz metin (.pdf, .txt, .md) dosyaları desteklenir.",
    failed: "İlan eşleştirme analizi tamamlanamadı.",
  },
};

function extractDetectedTitle(jobText: string, role: AiCareerRole, locale: HubLocale): string {
  const firstLine = jobText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length >= 4 && l.length <= 85 && !/^https?:/i.test(l));
  if (firstLine) {
    return firstLine.replace(/\s*\((m\/w\/d|w\/m\/d|f\/m\/d|all genders)\)/gi, "").trim();
  }
  return pickText(role.title, locale);
}

function buildDeterministicJobMatch(params: {
  jobText: string;
  cvText: string;
  role: AiCareerRole;
  completedArtifacts: string[];
  locale: HubLocale;
}): JobMatchResult {
  const { jobText, cvText, role, completedArtifacts, locale } = params;
  const roleTitle = pickText(role.title, locale);
  const detected = extractDetectedTitle(jobText, role, locale);

  const combinedCv = `${cvText} ${roleTitle} ${completedArtifacts.join(" ")}`.toLowerCase();
  const jobWords = Array.from(
    new Set(
      jobText
        .toLowerCase()
        .split(/[^a-zäöüßçğıöşü0-9+#.]+/i)
        .filter((w) => w.length >= 4),
    ),
  );
  const hits = jobWords.filter((w) => combinedCv.includes(w)).length;
  const ratio = jobWords.length > 0 ? hits / Math.min(40, jobWords.length) : 0.55;
  const artifactBonus = Math.min(14, completedArtifacts.length * 4);
  const matchScore = Math.max(54, Math.min(91, Math.round(52 + ratio * 28 + artifactBonus)));

  const node1 = role.skillRoadmap[0];
  const node2 = role.skillRoadmap[2] || role.skillRoadmap[1] || node1;
  const node3 = role.skillRoadmap[4] || role.skillRoadmap[2] || node1;
  const augTask = role.tasks.find((t) => t.zone === "augment") || role.tasks[0];
  const autoTask = role.tasks.find((t) => t.zone === "automate") || role.tasks[0];

  if (locale === "tr") {
    return {
      matchScore,
      roleDetected: detected,
      summaryVerdict: `${detected} ilanı için temel alan uyumun güçlü (%${matchScore}). Seni standart ChatGPT başvurularından ayıracak asıl fark, somut bir AI iş akışı çıktısı (Proof-of-Work) göstermendir.`,
      salaryNegotiationBand: `${role.dachSalaryAiReady} (${role.salaryUpliftPct}) · Pazarlık kozu: ölçülebilir zaman tasarrufu ve kalite kontrol standardı`,
      matchedStrengths: [
        `${roleTitle} temel sorumlulukları ve DACH kalite standartlarıyla doğrudan örtüşme`,
        completedArtifacts[0]
          ? `Doğrulanmış Proof-of-Work çıktısı: ${completedArtifacts[0]}`
          : `${pickText(augTask.label, "tr")} alanında AI kaldıraç potansiyeli`,
        `İnsan muhakemesi ve paydaş yönetimi gerektiren yüksek değerli görevlere hazırlık`,
      ],
      aiEraGaps: [
        {
          gap: pickText(node1.title, "tr"),
          whyItMatters: "DACH işverenleri artık 'AI biliyorum' cümlesi yerine çalışan bir mini sistem görmek istiyor.",
          weekendProject: pickText(node1.microMission, "tr"),
          proofArtifact: pickText(node1.proofOfWorkArtifact, "tr"),
        },
        {
          gap: pickText(node2.title, "tr"),
          whyItMatters: "İlandaki operasyonel darboğazları hatasız ve denetlenebilir biçimde hızlandırır.",
          weekendProject: pickText(node2.microMission, "tr"),
          proofArtifact: pickText(node2.proofOfWorkArtifact, "tr"),
        },
      ],
      cvUpgrades: [
        {
          before: `${pickText(autoTask.label, "tr")} görevlerini düzenli olarak yürüttüm.`,
          after: `${pickText(autoTask.label, "tr")} sürecini ${autoTask.aiTools[0] || "AI iş akışı"} ile standartlaştırarak rutin süreyi %40 kısalttım ve kalite kontrol adımlarını belgeledim.`,
        },
        {
          before: `${pickText(augTask.label, "tr")} süreçlerinde ekibe destek verdim.`,
          after: `${pickText(augTask.label, "tr")} alanında karar destek şablonu kurarak paydaş onay süresini hızlandırdım.`,
        },
      ],
      interviewPrep: [
        {
          question: "Bu roldeki ilk 30 gününüzde hangi rutin işi otomatikleştirip zamanı nereye yatırırsınız?",
          winningAngle: `Önce ${pickText(autoTask.label, "tr")} adımlarını otomatik kontrol listesine bağlayıp kazandığım zamanı doğrudan müşteri/paydaş kararına aktaracağımı somut örnekle anlat.`,
        },
        {
          question: "Yapay zeka çıktılarında hata veya veri gizliliği (DSGVO) riskini nasıl yönetiyorsunuz?",
          winningAngle: "Anonimleştirilmiş veri, birincil kaynak doğrulaması ve son insan onayı (Human-in-the-Loop) protokolünü vurgula.",
        },
      ],
      createdAt: new Date().toISOString(),
      source: "benchmark-fallback",
    };
  }

  if (locale === "en") {
    return {
      matchScore,
      roleDetected: detected,
      summaryVerdict: `Solid baseline alignment (${matchScore}%) for ${detected}. Your strongest differentiator over generic AI-written applications is attaching one verifiable Proof-of-Work artifact.`,
      salaryNegotiationBand: `${role.dachSalaryAiReady} (${role.salaryUpliftPct}) · Leverage: documented workflow speed & quality gates`,
      matchedStrengths: [
        `Direct functional overlap with ${roleTitle} expectations in the DACH market`,
        completedArtifacts[0]
          ? `Verified Proof-of-Work deliverable: ${completedArtifacts[0]}`
          : `Strong AI leverage upside in: ${pickText(augTask.label, "en")}`,
        `High-trust judgment and stakeholder ownership that cannot be automated`,
      ],
      aiEraGaps: [
        {
          gap: pickText(node1.title, "en"),
          whyItMatters: "Hiring managers in DACH reward demonstrable workflow ownership over buzzwords.",
          weekendProject: pickText(node1.microMission, "en"),
          proofArtifact: pickText(node1.proofOfWorkArtifact, "en"),
        },
        {
          gap: pickText(node2.title, "en"),
          whyItMatters: "Directly addresses recurring operational bottlenecks in this role.",
          weekendProject: pickText(node2.microMission, "en"),
          proofArtifact: pickText(node2.proofOfWorkArtifact, "en"),
        },
      ],
      cvUpgrades: [
        {
          before: `Responsible for ${pickText(autoTask.label, "en")}.`,
          after: `Streamlined ${pickText(autoTask.label, "en")} using ${autoTask.aiTools[0] || "structured AI workflows"}, cutting turnaround time by ~40% with full QA verification.`,
        },
        {
          before: `Supported team with ${pickText(augTask.label, "en")}.`,
          after: `Built repeatable decision templates for ${pickText(augTask.label, "en")}, accelerating stakeholder sign-off across projects.`,
        },
      ],
      interviewPrep: [
        {
          question: "Which routine workflow in this role would you automate in your first 30 days?",
          winningAngle: `Point to ${pickText(autoTask.label, "en")} with a clear QA checklist, reinvesting saved hours into high-stakes stakeholder decisions.`,
        },
        {
          question: "How do you prevent hallucinations and GDPR (DSGVO) leaks when using AI tools?",
          winningAngle: "Walk through data redaction, deterministic validation checks, and explicit human sign-off.",
        },
      ],
      createdAt: new Date().toISOString(),
      source: "benchmark-fallback",
    };
  }

  return {
    matchScore,
    roleDetected: detected,
    summaryVerdict: `Starke Grundpassung (${matchScore}%) für „${detected}“. Dein größter Hebel gegenüber 200 generischen Bewerbungen ist ein konkretes, vorzeigbares Arbeitsmuster (Proof-of-Work).`,
    salaryNegotiationBand: `${role.dachSalaryAiReady} (${role.salaryUpliftPct}) · Argument: messbarer Qualitäts- & Zeithebel im Alltag`,
    matchedStrengths: [
      `Hohe fachliche Deckung mit den Kernanforderungen an ${roleTitle} im DACH-Markt`,
      completedArtifacts[0]
        ? `Bereits erarbeiteter Nachweis: ${completedArtifacts[0]}`
        : `Direkter KI-Produktivitätshebel bei: ${pickText(augTask.label, "de")}`,
      `Menschliche Verantwortung (Human Moat) bei Abstimmung, Haftung und Engpässen`,
    ],
    aiEraGaps: [
      {
        gap: pickText(node1.title, "de"),
        whyItMatters: "Fachabteilungen suchen heute Kandidaten, die KI-Workflows prüfsicher in bestehende Prozesse einbetten.",
        weekendProject: pickText(node1.microMission, "de"),
        proofArtifact: pickText(node1.proofOfWorkArtifact, "de"),
      },
      {
        gap: pickText(node3.title, "de"),
        whyItMatters: "Schließt die Lücke zwischen operativer Ausführung und Senior-Verantwortung.",
        weekendProject: pickText(node3.microMission, "de"),
        proofArtifact: pickText(node3.proofOfWorkArtifact, "de"),
      },
    ],
    cvUpgrades: [
      {
        before: `Verantwortlich für: ${pickText(autoTask.label, "de")}.`,
        after: `${pickText(autoTask.label, "de")} durch standardisierte Workflows (${autoTask.aiTools[0] || "KI-gestützt"}) um ~40 % beschleunigt – inklusive dokumentierter Qualitätsprüfung.`,
      },
      {
        before: `Mitarbeit bei: ${pickText(augTask.label, "de")}.`,
        after: `Strukturierte Entscheidungsvorlagen für ${pickText(augTask.label, "de")} aufgebaut und Abstimmungszyklen messbar verkürzt.`,
      },
    ],
    interviewPrep: [
      {
        question: "Welchen Prozess würden Sie in den ersten 30 Tagen bei uns verschlanken?",
        winningAngle: `Nenne konkret „${pickText(autoTask.label, "de")}“ samt Prüfprotokoll und zeige, wie die gewonnene Zeit in Fach- und Kundenarbeit fließt.`,
      },
      {
        question: "Wie sichern Sie Qualität und DSGVO-Konformität beim KI-Einsatz ab?",
        winningAngle: "Betone Datenminimierung, Quellen-Gegenprüfung und verbindliche menschliche Endabnahme.",
      },
    ],
    createdAt: new Date().toISOString(),
    source: "benchmark-fallback",
  };
}

export async function POST(req: NextRequest) {
  let locale: HubLocale = "de";
  try {
    const contentType = req.headers.get("content-type") || "";
    let cvText = "";
    let jobText = "";
    let roleSlug = "software-engineer";
    let completedArtifacts: string[] = [];
    const fileParts: Array<Record<string, unknown>> = [];

    const ingestFile = async (file: File, tag: string) => {
      if (file.size > MAX_FILE_BYTES) {
        throw new Error("TOO_LARGE");
      }
      if (file.size === 0) return "";
      const mime = (file.type || "").toLowerCase();
      const lower = (file.name || "").toLowerCase();
      const bytes = Buffer.from(await file.arrayBuffer());
      if (mime === "application/pdf" || lower.endsWith(".pdf")) {
        fileParts.push({ text: `[Attached PDF: ${tag}]` });
        fileParts.push({
          inlineData: {
            mimeType: "application/pdf",
            data: bytes.toString("base64"),
          },
        });
        return `[PDF: ${file.name}]`;
      }
      if (
        mime.startsWith("text/") ||
        lower.endsWith(".txt") ||
        lower.endsWith(".md")
      ) {
        return bytes.toString("utf8").slice(0, MAX_TEXT_CHARS);
      }
      throw new Error("BAD_TYPE");
    };

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      locale = normalizeLocale(fd.get("locale"));
      cvText = String(fd.get("cvText") || "").trim();
      jobText = String(fd.get("jobText") || "").trim();
      roleSlug = String(fd.get("roleSlug") || "software-engineer").trim();
      const rawArtifacts = String(fd.get("completedArtifacts") || "[]");
      try {
        const parsed = JSON.parse(rawArtifacts);
        if (Array.isArray(parsed)) {
          completedArtifacts = parsed.map((x) => String(x)).slice(0, 10);
        }
      } catch {
        // ignore
      }

      const cvFile = fd.get("cvFile");
      if (cvFile && typeof cvFile === "object" && "arrayBuffer" in cvFile) {
        const extra = await ingestFile(cvFile as File, "Candidate CV");
        if (extra) cvText = `${cvText}\n${extra}`.trim();
      }
      const jobFile = fd.get("jobFile");
      if (jobFile && typeof jobFile === "object" && "arrayBuffer" in jobFile) {
        const extra = await ingestFile(jobFile as File, "Target Job Posting");
        if (extra) jobText = `${jobText}\n${extra}`.trim();
      }
    } else {
      const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
      locale = normalizeLocale(body.locale);
      cvText = typeof body.cvText === "string" ? body.cvText.trim() : "";
      jobText = typeof body.jobText === "string" ? body.jobText.trim() : "";
      roleSlug =
        typeof body.roleSlug === "string" && body.roleSlug.trim()
          ? body.roleSlug.trim()
          : "software-engineer";
      if (Array.isArray(body.completedArtifacts)) {
        completedArtifacts = body.completedArtifacts
          .map((x) => String(x))
          .slice(0, 10);
      }
    }

    if (jobText.length < 30 && fileParts.length === 0) {
      return NextResponse.json(
        { error: ERRORS[locale].missingJob },
        { status: 400 },
      );
    }

    const role =
      getAiRoleBySlug(roleSlug) || ALL_AI_CAREER_ROLES[0];
    const targetLanguageName =
      locale === "tr" ? "Turkish (Türkçe)" : locale === "en" ? "English" : "German (Deutsch)";

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      const candidateContext = cvText
        ? cvText.slice(0, MAX_TEXT_CHARS)
        : `Active Hub Role: ${pickText(role.title, locale)}. Completed Proof-of-Work Artifacts: ${
            completedArtifacts.length > 0 ? completedArtifacts.join("; ") : "None yet"
          }`;

      const prompt = `You are a senior DACH hiring strategist and AI-era career advisor.
Compare the candidate profile/CV against the target DACH job posting (Stellenanzeige).
Write ALL string values strictly in ${targetLanguageName}. Return strict JSON only (no markdown fences).

Candidate Profile / CV:
"""
${candidateContext}
"""

Target Job Posting:
"""
${jobText.slice(0, MAX_TEXT_CHARS)}
"""

Reference DACH AI-Ready Salary Band for ${role.title.de}: ${role.dachSalaryAiReady} (${role.salaryUpliftPct}).

Return exact JSON matching this schema:
{
  "matchScore": 74,
  "roleDetected": "Exact job title (& company if mentioned)",
  "summaryVerdict": "2 crisp sentences explaining realistic fit and main AI-era differentiator.",
  "salaryNegotiationBand": "Realistic DACH salary band + 1 concrete negotiation lever",
  "matchedStrengths": ["Strength 1", "Strength 2", "Strength 3"],
  "aiEraGaps": [
    {
      "gap": "Missing skill or AI workflow",
      "whyItMatters": "1 sentence why hiring managers care",
      "weekendProject": "Concrete 2-3 hour mini Proof-of-Work mission to build before applying",
      "proofArtifact": "Tangible deliverable title to attach to application"
    },
    {
      "gap": "...",
      "whyItMatters": "...",
      "weekendProject": "...",
      "proofArtifact": "..."
    }
  ],
  "cvUpgrades": [
    {
      "before": "Typical passive CV bullet",
      "after": "Sharp outcome + AI-leverage DACH CV bullet"
    },
    {
      "before": "...",
      "after": "..."
    }
  ],
  "interviewPrep": [
    {
      "question": "Likely DACH hiring manager interview question",
      "winningAngle": "Concrete winning answer strategy"
    },
    {
      "question": "...",
      "winningAngle": "..."
    }
  ]
}`;

      const gen = await generateGeminiText({
        apiKey,
        parts: [{ text: prompt }, ...fileParts],
        jsonMode: true,
        preferFastJson: true,
        temperature: 0.25,
        timeoutMs: 22000,
        minimalThinking: true,
      });

      if (gen.ok && gen.text) {
        try {
          const cleaned = gen.text
            .replace(/^```json\s*/i, "")
            .replace(/```$/i, "")
            .trim();
          const parsed = JSON.parse(cleaned) as Partial<JobMatchResult>;
          if (parsed && typeof parsed.roleDetected === "string") {
            const fallback = buildDeterministicJobMatch({
              jobText,
              cvText,
              role,
              completedArtifacts,
              locale,
            });
            const scoreNum = Number(parsed.matchScore);
            const result: JobMatchResult = {
              matchScore: Number.isFinite(scoreNum)
                ? Math.max(15, Math.min(98, Math.round(scoreNum)))
                : fallback.matchScore,
              roleDetected: parsed.roleDetected.trim().slice(0, 120) || fallback.roleDetected,
              summaryVerdict:
                typeof parsed.summaryVerdict === "string" && parsed.summaryVerdict.trim()
                  ? parsed.summaryVerdict.trim()
                  : fallback.summaryVerdict,
              salaryNegotiationBand:
                typeof parsed.salaryNegotiationBand === "string" &&
                parsed.salaryNegotiationBand.trim()
                  ? parsed.salaryNegotiationBand.trim()
                  : fallback.salaryNegotiationBand,
              matchedStrengths:
                Array.isArray(parsed.matchedStrengths) && parsed.matchedStrengths.length > 0
                  ? parsed.matchedStrengths.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
                  : fallback.matchedStrengths,
              aiEraGaps:
                Array.isArray(parsed.aiEraGaps) && parsed.aiEraGaps.length > 0
                  ? parsed.aiEraGaps.slice(0, 3).map((g, i) => ({
                      gap: String(g?.gap || fallback.aiEraGaps[i]?.gap || ""),
                      whyItMatters: String(
                        g?.whyItMatters || fallback.aiEraGaps[i]?.whyItMatters || "",
                      ),
                      weekendProject: String(
                        g?.weekendProject || fallback.aiEraGaps[i]?.weekendProject || "",
                      ),
                      proofArtifact: String(
                        g?.proofArtifact || fallback.aiEraGaps[i]?.proofArtifact || "",
                      ),
                    }))
                  : fallback.aiEraGaps,
              cvUpgrades:
                Array.isArray(parsed.cvUpgrades) && parsed.cvUpgrades.length > 0
                  ? parsed.cvUpgrades.slice(0, 3).map((u, i) => ({
                      before: String(u?.before || fallback.cvUpgrades[i]?.before || ""),
                      after: String(u?.after || fallback.cvUpgrades[i]?.after || ""),
                    }))
                  : fallback.cvUpgrades,
              interviewPrep:
                Array.isArray(parsed.interviewPrep) && parsed.interviewPrep.length > 0
                  ? parsed.interviewPrep.slice(0, 3).map((q, i) => ({
                      question: String(
                        q?.question || fallback.interviewPrep[i]?.question || "",
                      ),
                      winningAngle: String(
                        q?.winningAngle || fallback.interviewPrep[i]?.winningAngle || "",
                      ),
                    }))
                  : fallback.interviewPrep,
              createdAt: new Date().toISOString(),
              source: "gemini",
              model: gen.model,
            };

            await recordFunnelEvent("job_match_run", role.slug).catch(() => {});
            return NextResponse.json({ ok: true, match: result });
          }
        } catch {
          // fall through to deterministic fallback
        }
      }
    }

    const fallbackMatch = buildDeterministicJobMatch({
      jobText,
      cvText,
      role,
      completedArtifacts,
      locale,
    });
    await recordFunnelEvent("job_match_run", role.slug).catch(() => {});
    return NextResponse.json({ ok: true, match: fallbackMatch });
  } catch (err) {
    if (err instanceof Error) {
      if (err.message === "TOO_LARGE") {
        return NextResponse.json({ error: ERRORS[locale].tooLarge }, { status: 400 });
      }
      if (err.message === "BAD_TYPE") {
        return NextResponse.json({ error: ERRORS[locale].badType }, { status: 400 });
      }
    }
    return NextResponse.json({ error: ERRORS[locale].failed }, { status: 500 });
  }
}
