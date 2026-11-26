import { NextRequest, NextResponse } from "next/server";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug, pickText } from "@/data/ai_career_roles";
import { generateGeminiText } from "@/lib/geminiClient";

export const runtime = "nodejs";
export const maxDuration = 60;

export type InterviewMode = "technical" | "hr_dach" | "salary";

export interface InterviewEvaluation {
  score: number;
  verdict: string;
  strengths: string[];
  improvements: string[];
  upgradedAnswer: string;
  followUpQuestion: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      roleSlug?: string;
      mode?: InterviewMode;
      practiceLang?: "de" | "en";
      uiLocale?: "de" | "en" | "tr";
      question?: string;
      answer?: string;
    };

    const practiceLang: "de" | "en" = body.practiceLang === "en" ? "en" : "de";
    const uiLocale: "de" | "en" | "tr" =
      body.uiLocale === "en" || body.uiLocale === "tr" ? body.uiLocale : "de";
    const mode: InterviewMode =
      body.mode === "hr_dach" || body.mode === "salary" ? body.mode : "technical";

    const role =
      getAiRoleBySlug(String(body.roleSlug || "")) || ALL_AI_CAREER_ROLES[0];
    const roleTitle = pickText(role.title, practiceLang);
    const question = String(body.question || "").trim().slice(0, 800);
    const answer = String(body.answer || "").trim().slice(0, 4000);

    if (answer.length < 15) {
      return NextResponse.json(
        {
          ok: false,
          error:
            uiLocale === "tr"
              ? "Lütfen en az 1–2 cümlelik bir yanıt yaz."
              : uiLocale === "en"
              ? "Please enter at least 1–2 sentences for evaluation."
              : "Bitte gib mindestens 1–2 Sätze als Antwort ein.",
        },
        { status: 400 },
      );
    }

    const prompt = `You are a demanding, constructive DACH hiring manager & compensation negotiator coaching a candidate for "${roleTitle}" (DACH salary benchmark: ${role.dachSalaryCurrent} -> AI-Ready ${role.dachSalaryAiReady}).

INTERVIEW MODE: ${mode}
QUESTION ASKED: ${question}
CANDIDATE ANSWER: ${answer}

INSTRUCTIONS:
1. Write "verdict", "strengths", and "improvements" in ${
      uiLocale === "tr" ? "Turkish (Türkçe)" : uiLocale === "en" ? "English" : "German (Deutsch)"
    }.
2. Write "upgradedAnswer" (a calm, concise, high-authority spoken answer of 4-6 sentences with concrete proof/metrics and zero buzzword fluff) and "followUpQuestion" in ${
      practiceLang === "en" ? "English" : "German (Deutsch)"
    }.
3. Score realistically from 35 to 96 based on specificity, DACH business culture, and measurable proof.
4. Return STRICT JSON ONLY:
{
  "score": 78,
  "verdict": "1 concise sentence assessment",
  "strengths": ["point 1", "point 2"],
  "improvements": ["specific gap 1", "specific gap 2"],
  "upgradedAnswer": "executive spoken rewrite in ${practiceLang}",
  "followUpQuestion": "sharp follow-up question in ${practiceLang}"
}`;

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
        const parsed = JSON.parse(cleaned) as Partial<InterviewEvaluation>;
        if (typeof parsed.score === "number" && parsed.upgradedAnswer) {
          return NextResponse.json({
            ok: true,
            evaluation: {
              score: Math.max(25, Math.min(98, Math.round(parsed.score))),
              verdict: String(parsed.verdict || "").slice(0, 260),
              strengths: Array.isArray(parsed.strengths)
                ? parsed.strengths.slice(0, 3).map(String)
                : [],
              improvements: Array.isArray(parsed.improvements)
                ? parsed.improvements.slice(0, 3).map(String)
                : [],
              upgradedAnswer: String(parsed.upgradedAnswer).slice(0, 1500),
              followUpQuestion: String(parsed.followUpQuestion || "").slice(0, 400),
            } satisfies InterviewEvaluation,
            source: "gemini",
          });
        }
      } catch {
        // fall through to deterministic evaluation
      }
    }

    // Deterministic fallback
    const hasNumbers = /\d+%|\d+\s*(std|h|tag|woche|euro|€|ms|x)/i.test(answer);
    const score = Math.min(88, 62 + (answer.length > 160 ? 10 : 0) + (hasNumbers ? 12 : 0));
    const artifact = pickText(role.skillRoadmap[0].proofOfWorkArtifact, practiceLang);

    const fallback: InterviewEvaluation = {
      score,
      verdict:
        uiLocale === "tr"
          ? "Temel çerçeve doğru; yanıtını somut sayısal etki ve doğrulanabilir iş çıktısıyla keskinleştirebilirsin."
          : uiLocale === "en"
          ? "Solid structure; sharpen your leverage with concrete metrics and a verifiable deliverable."
          : "Solide Grundstruktur – mit klaren Kennzahlen und einem konkreten Arbeitsnachweis erhöhst du deine Überzeugungskraft deutlich.",
      strengths: [
        uiLocale === "tr"
          ? "Rolün sorumluluk alanına doğrudan temas eden net başlangıç"
          : uiLocale === "en"
          ? "Direct relevance to core role expectations"
          : "Direkter Bezug zu den Kernanforderungen der Rolle",
      ],
      improvements: [
        uiLocale === "tr"
          ? "Zaman tasarrufu, hata azalması veya gelir etkisini rakamla belirt"
          : uiLocale === "en"
          ? "Quantify time saved, defect reduction, or business impact"
          : "Zeitgewinn, Qualitätssteigerung oder Euro-Effekt konkret beziffern",
      ],
      upgradedAnswer:
        practiceLang === "en"
          ? `In my work as ${roleTitle}, I separate repetitive execution from high-judgment decisions. By standardizing recurring steps with clear quality gates, I cut turnaround time by roughly 30% while keeping full accountability for edge cases and compliance. Happy to walk you through my ${artifact} as a concrete example.`
          : `In meiner Praxis als ${roleTitle} trenne ich konsequent zwischen automatisierbarer Routine und verantwortungsvoller Fachentscheidung. Durch klare Qualitäts-Checks beschleunige ich wiederkehrende Abläufe messbar um rund 30 %, ohne Abstriche bei Sorgfalt oder Datenschutz zu machen. Als konkretes Arbeitsbeispiel habe ich dazu "${artifact}" aufgebaut.`,
      followUpQuestion:
        practiceLang === "en"
          ? "Walk me through one situation where an automated or AI-assisted output was subtly wrong — how did you catch it?"
          : "Beschreiben Sie einen konkreten Fall, in dem ein KI- oder Standard-Ergebnis fachlich fehlerhaft war – woran haben Sie es gemerkt?",
    };

    return NextResponse.json({ ok: true, evaluation: fallback, source: "fallback" });
  } catch (error) {
    console.error("Interview coach error:", error);
    return NextResponse.json(
      { ok: false, error: "Antwort konnte nicht ausgewertet werden." },
      { status: 500 },
    );
  }
}
