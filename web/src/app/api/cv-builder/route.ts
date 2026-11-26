import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug, pickText } from "@/data/ai_career_roles";
import { generateGeminiText } from "@/lib/geminiClient";

export const runtime = "nodejs";
export const maxDuration = 60;

export interface StructuredCvExperience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface StructuredCvDraft {
  fullName: string;
  targetHeadline: string;
  locationLine: string;
  executiveSummary: string;
  experiences: StructuredCvExperience[];
  education: Array<{ degree: string; institution: string; year: string }>;
  coreSkills: string[];
  aiLeverageProof: string[];
  languages: string[];
  cvLang: "de" | "en";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      roleSlug?: string;
      cvLang?: "de" | "en";
      fullName?: string;
      locationLine?: string;
      rawNotes?: string;
      targetJobText?: string;
      completedArtifacts?: string[];
    };

    const cvLang: "de" | "en" = body.cvLang === "en" ? "en" : "de";
    const role =
      getAiRoleBySlug(String(body.roleSlug || "")) || ALL_AI_CAREER_ROLES[0];
    const roleTitle = pickText(role.title, cvLang);
    const fullName = String(body.fullName || "Alex Weber").trim().slice(0, 80);
    const locationLine =
      String(body.locationLine || "Deutschland (DACH)").trim().slice(0, 100);
    const rawNotes = String(body.rawNotes || "").trim().slice(0, 7000);
    const targetJobText = String(body.targetJobText || "").trim().slice(0, 4000);
    const artifacts = Array.isArray(body.completedArtifacts)
      ? body.completedArtifacts.slice(0, 5).map(String)
      : [];

    const prompt = `You are a senior DACH executive resume writer & ATS specialist. Transform the candidate's raw background notes (which may be in German, English, or Turkish) into a clean, single-page, ATS-optimized DACH CV / Lebenslauf in ${
      cvLang === "en" ? "English" : "German (Deutsch)"
    } tailored for "${roleTitle}".

RULES:
- NEVER invent fake employers or fake degrees not implied by the notes; if notes are brief, structure realistic, honest role entries based on the provided experience and clearly frame quantified impact where supported.
- Every experience bullet must start with a strong action verb and emphasize outcomes, quality, and AI-augmented efficiency without buzzword fluff.
- Return STRICT JSON ONLY matching this exact schema:
{
  "targetHeadline": "string",
  "executiveSummary": "2-3 crisp sentences",
  "experiences": [
    {
      "role": "string",
      "company": "string",
      "period": "e.g. 2023 – Heute",
      "bullets": ["bullet 1", "bullet 2", "bullet 3"]
    }
  ],
  "education": [
    { "degree": "string", "institution": "string", "year": "string" }
  ],
  "coreSkills": ["skill 1", "skill 2", "skill 3", "skill 4", "skill 5", "skill 6"],
  "aiLeverageProof": ["proof 1", "proof 2"],
  "languages": ["Deutsch (Fließend)", "Englisch (Verhandlungssicher)"]
}

TARGET ROLE: ${roleTitle}
COMPLETED PROOF-OF-WORK ARTIFACTS: ${
      artifacts.join(" | ") || pickText(role.skillRoadmap[0].proofOfWorkArtifact, cvLang)
    }
OPTIONAL TARGET JOB POSTING:
${targetJobText || "Standard DACH market expectations"}

CANDIDATE RAW CV / NOTES:
${rawNotes || `Experienced specialist preparing for ${roleTitle} in the DACH region.`}`;

    const apiKey = process.env.GEMINI_API_KEY || "";
    const aiRes = apiKey
      ? await generateGeminiText({
          apiKey,
          parts: [{ text: prompt }],
          temperature: 0.2,
          maxOutputTokens: 1800,
          jsonMode: true,
          preferFastJson: true,
        })
      : { ok: false as const, text: undefined, attempts: [] };

    if (aiRes.ok && aiRes.text) {
      try {
        const cleaned = aiRes.text
          .replace(/^```json\s*/i, "")
          .replace(/```\s*$/i, "")
          .trim();
        const parsed = JSON.parse(cleaned) as Partial<StructuredCvDraft>;
        if (parsed.executiveSummary && Array.isArray(parsed.experiences)) {
          return NextResponse.json({
            ok: true,
            cv: {
              fullName,
              targetHeadline: String(parsed.targetHeadline || roleTitle).slice(0, 120),
              locationLine,
              executiveSummary: String(parsed.executiveSummary).slice(0, 650),
              experiences: parsed.experiences.slice(0, 4).map((exp) => ({
                role: String(exp.role || roleTitle).slice(0, 100),
                company: String(exp.company || "").slice(0, 100),
                period: String(exp.period || "2024 – 2026").slice(0, 50),
                bullets: Array.isArray(exp.bullets)
                  ? exp.bullets.slice(0, 4).map((b) => String(b).slice(0, 260))
                  : [],
              })),
              education: Array.isArray(parsed.education)
                ? parsed.education.slice(0, 3).map((ed) => ({
                    degree: String(ed.degree || "").slice(0, 100),
                    institution: String(ed.institution || "").slice(0, 100),
                    year: String(ed.year || "").slice(0, 40),
                  }))
                : [],
              coreSkills: Array.isArray(parsed.coreSkills)
                ? parsed.coreSkills.slice(0, 10).map(String)
                : role.skillRoadmap.map((s) => pickText(s.title, cvLang)).slice(0, 6),
              aiLeverageProof: Array.isArray(parsed.aiLeverageProof)
                ? parsed.aiLeverageProof.slice(0, 4).map(String)
                : [pickText(role.skillRoadmap[0].proofOfWorkArtifact, cvLang)],
              languages: Array.isArray(parsed.languages)
                ? parsed.languages.slice(0, 4).map(String)
                : cvLang === "en"
                ? ["German (Professional)", "English (Fluent)"]
                : ["Deutsch (Verhandlungssicher)", "Englisch (Fließend)"],
              cvLang,
            } satisfies StructuredCvDraft,
            source: "gemini",
          });
        }
      } catch {
        // fall through
      }
    }

    // Deterministic fallback
    const fallback: StructuredCvDraft = {
      fullName,
      targetHeadline: roleTitle,
      locationLine,
      executiveSummary:
        cvLang === "en"
          ? `Results-driven ${roleTitle} combining deep DACH quality standards with modern AI-augmented workflows and documented quality gates.`
          : `Ergebnisorientierte Fachkraft im Bereich ${roleTitle} mit Fokus auf belastbare DACH-Qualitätsstandards, strukturierte Prozessautomatisierung und dokumentierte Arbeitsergebnisse.`,
      experiences: [
        {
          role: roleTitle,
          company: cvLang === "en" ? "Current / Recent Role" : "Aktuelle / Letzte Praxisstation",
          period: "2024 – 2026",
          bullets: [
            pickText(role.tasks[2]?.tacticalMove || role.tasks[0].tacticalMove, cvLang),
            pickText(role.tasks[4]?.tacticalMove || role.tasks[1].tacticalMove, cvLang),
          ],
        },
      ],
      education: [
        {
          degree: cvLang === "en" ? "Academic / Vocational Qualification" : "Studium / Fachqualifikation",
          institution: "DACH",
          year: "",
        },
      ],
      coreSkills: role.skillRoadmap.slice(0, 6).map((n) => pickText(n.title, cvLang)),
      aiLeverageProof:
        artifacts.length > 0
          ? artifacts
          : [pickText(role.skillRoadmap[0].proofOfWorkArtifact, cvLang)],
      languages:
        cvLang === "en"
          ? ["German (Professional)", "English (Fluent)"]
          : ["Deutsch (Verhandlungssicher)", "Englisch (Fließend)"],
      cvLang,
    };

    return NextResponse.json({ ok: true, cv: fallback, source: "fallback" });
  } catch (error) {
    console.error("CV builder error:", error);
    return NextResponse.json(
      { ok: false, error: "Lebenslauf konnte nicht generiert werden." },
      { status: 500 },
    );
  }
}
