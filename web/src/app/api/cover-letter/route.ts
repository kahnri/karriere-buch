import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug, pickText } from "@/data/ai_career_roles";
import { generateGeminiText } from "@/lib/geminiClient";

export const runtime = "nodejs";
export const maxDuration = 60;

export interface CoverLetterDraft {
  subjectLine: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  postScriptProof: string;
  language: "de" | "en";
}

function buildFallbackDraft(params: {
  language: "de" | "en";
  roleTitle: string;
  companyName: string;
  strengths: string[];
  proofArtifact: string;
}): CoverLetterDraft {
  const { language, roleTitle, companyName, strengths, proofArtifact } = params;
  const company = companyName || (language === "de" ? "Ihr Team" : "your team");
  const s1 = strengths[0] || (language === "de" ? "strukturierte Umsetzung komplexer Fachaufgaben" : "structured delivery of complex domain workflows");
  const s2 = strengths[1] || (language === "de" ? "messbare Prozessbeschleunigung durch moderne KI-Workflows" : "measurable workflow acceleration with modern AI tooling");

  if (language === "en") {
    return {
      subjectLine: `Application — ${roleTitle}${companyName ? ` (${companyName})` : ""}`,
      salutation: companyName ? `Dear Hiring Team at ${companyName},` : "Dear Hiring Team,",
      paragraphs: [
        `Scaling ${roleTitle} output without sacrificing quality gates or compliance requires hands-on workflow ownership rather than generic tooling. That combination of domain rigor and pragmatic execution is why I am applying to ${company}.`,
        `In my recent work, I focused directly on ${s1.toLowerCase()} as well as ${s2.toLowerCase()}. Instead of treating AI as a black box, I pair fast automation of repetitive steps with strict verification and clear stakeholder documentation.`,
        `In my first 60 days, my priority would be mapping your highest-friction recurring workflows, establishing reproducible quality checks, and freeing up team capacity for high-judgment decisions.`,
      ],
      closing: "I look forward to discussing how I can contribute to your team.\n\nKind regards,",
      postScriptProof: proofArtifact
        ? `P.S. Concrete Proof-of-Work prepared for this role: ${proofArtifact}`
        : "",
      language: "en",
    };
  }

  return {
    subjectLine: `Bewerbung als ${roleTitle}${companyName ? ` — ${companyName}` : ""}`,
    salutation: companyName
      ? `Sehr geehrtes Recruiting-Team bei ${companyName},`
      : "Sehr geehrte Damen und Herren,",
    paragraphs: [
      `in der ausgeschriebenen Position als ${roleTitle} entscheidet heute nicht mehr allein die formale Qualifikation, sondern wie zuverlässig man Fachwissen, saubere Qualitätskontrolle und moderne KI-gestützte Arbeitsabläufe im Alltag verbindet. Genau mit diesem Anspruch möchte ich ${company} verstärken.`,
      `Schwerpunktmäßig bringe ich praktische Erfahrung in folgenden Bereichen mit: ${s1} sowie ${s2}. Wiederkehrende Routineaufgaben strukturiere ich so, dass mehr Zeit für belastbare Fachentscheidungen, Abstimmung mit Stakeholdern und saubere Ergebnisse bleibt.`,
      `Gerne erläutere ich Ihnen im persönlichen Gespräch anhand eines konkreten Arbeitsbeispiels, wie ich mich in den ersten Wochen schnell und messbar in Ihre bestehenden Abläufe einbringe.`,
    ],
    closing: "Über die Einladung zu einem Gespräch freue ich mich.\n\nMit freundlichen Grüßen",
    postScriptProof: proofArtifact
      ? `P.S. Konkreter Praxis-Nachweis (Proof-of-Work) passend zur Stelle: ${proofArtifact}`
      : "",
    language: "de",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      language?: "de" | "en";
      roleSlug?: string;
      jobTitle?: string;
      companyName?: string;
      jobText?: string;
      cvText?: string;
      matchedStrengths?: string[];
      proofArtifact?: string;
    };

    const language: "de" | "en" = body.language === "en" ? "en" : "de";
    const baseRole =
      getAiRoleBySlug(String(body.roleSlug || "")) || ALL_AI_CAREER_ROLES[0];
    const roleTitle =
      String(body.jobTitle || "").trim() ||
      pickText(baseRole.title, language === "en" ? "en" : "de");
    const companyName = String(body.companyName || "").trim().slice(0, 90);
    const jobText = String(body.jobText || "").trim().slice(0, 6000);
    const cvText = String(body.cvText || "").trim().slice(0, 5000);
    const strengths = Array.isArray(body.matchedStrengths)
      ? body.matchedStrengths.map((s) => String(s)).slice(0, 4)
      : [];
    const proofArtifact =
      String(body.proofArtifact || "").trim() ||
      pickText(baseRole.skillRoadmap[0].proofOfWorkArtifact, language === "en" ? "en" : "de");

    const prompt = `You are an elite DACH executive career editor. Write a crisp, credible, zero-cliché DIN-5008 application cover letter (${
      language === "de" ? "German / Deutsch" : "English"
    }) tailored to this job.

STRICT STYLE RULES:
- NEVER start with clichés like "Hiermit bewerbe ich mich", "mit großem Interesse habe ich Ihre Anzeige gelesen", "I am writing to express my enthusiastic interest", or "hochmotiviert".
- Open directly with a calm, substantive observation about the core challenge of the role and why your concrete experience fits.
- Keep it concise (3 short paragraphs, max ~210 words total) in calm Swiss/German business prose.
- Reference concrete strengths and, in a 1-line postScriptProof, the candidate's verifiable Proof-of-Work deliverable.
- Return STRICT JSON ONLY matching this exact schema:
{
  "subjectLine": "string",
  "salutation": "string",
  "paragraphs": ["paragraph 1", "paragraph 2", "paragraph 3"],
  "closing": "string",
  "postScriptProof": "string"
}

TARGET ROLE: ${roleTitle}
COMPANY: ${companyName || "DACH Employer"}
MATCHED STRENGTHS: ${strengths.join(" | ") || "Domain execution + AI workflow rigor"}
PROOF OF WORK DELIVERABLE: ${proofArtifact}
JOB POSTING EXCERPT:
${jobText || roleTitle}

CANDIDATE CV / CONTEXT:
${cvText || "Active 90-day Career OS roadmap & DACH domain background"}`;

    const apiKey = process.env.GEMINI_API_KEY || "";
    const aiRes = apiKey
      ? await generateGeminiText({
          apiKey,
          parts: [{ text: prompt }],
          temperature: 0.25,
          maxOutputTokens: 1400,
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
        const parsed = JSON.parse(cleaned) as Partial<CoverLetterDraft>;
        if (
          parsed.subjectLine &&
          Array.isArray(parsed.paragraphs) &&
          parsed.paragraphs.length >= 2
        ) {
          return NextResponse.json({
            ok: true,
            draft: {
              subjectLine: String(parsed.subjectLine).slice(0, 160),
              salutation:
                String(parsed.salutation || "").slice(0, 120) ||
                (language === "de" ? "Sehr geehrte Damen und Herren," : "Dear Hiring Team,"),
              paragraphs: parsed.paragraphs.slice(0, 4).map((p) => String(p).trim()),
              closing:
                String(parsed.closing || "").slice(0, 160) ||
                (language === "de" ? "Mit freundlichen Grüßen" : "Kind regards,"),
              postScriptProof: String(parsed.postScriptProof || "").slice(0, 240),
              language,
            } satisfies CoverLetterDraft,
            source: "gemini",
          });
        }
      } catch {
        // fall through to deterministic draft
      }
    }

    return NextResponse.json({
      ok: true,
      draft: buildFallbackDraft({
        language,
        roleTitle,
        companyName,
        strengths,
        proofArtifact,
      }),
      source: "fallback",
    });
  } catch (error) {
    console.error("Cover letter error:", error);
    return NextResponse.json(
      { ok: false, error: "Anschreiben konnte nicht erstellt werden." },
      { status: 500 },
    );
  }
}
