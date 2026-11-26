"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Loader2 } from "lucide-react";
import { AiCareerRole, HubLocale, pickText } from "@/data/ai_career_roles";
import type {
  InterviewEvaluation,
  InterviewMode,
} from "@/app/api/interview-coach/route";

interface InterviewCoachPanelProps {
  role: AiCareerRole;
  locale: HubLocale;
  isPro?: boolean;
  freeRemaining: number;
  onFreeRunUsed: () => void;
  onRequirePro: () => void;
}

function buildStarterQuestion(
  role: AiCareerRole,
  mode: InterviewMode,
  lang: "de" | "en",
): string {
  const title = pickText(role.title, lang);
  const moatTask =
    role.tasks.find((t) => t.zone === "moat") || role.tasks[role.tasks.length - 1];
  const autoTask = role.tasks.find((t) => t.zone === "automate") || role.tasks[0];

  if (mode === "salary") {
    return lang === "en"
      ? `Our standard budget for this ${title} position is around ${role.dachSalaryCurrent}. Why should we approve ${role.dachSalaryAiReady} for you?`
      : `Unser reguläres Gehaltsband für diese Stelle als ${title} liegt bei rund ${role.dachSalaryCurrent}. Welche konkreten Ergebnisse rechtfertigen aus Ihrer Sicht ${role.dachSalaryAiReady}?`;
  }

  if (mode === "hr_dach") {
    return lang === "en"
      ? `In your first 60 days as ${title}, how would you balance fast AI-assisted delivery with reliability, GDPR compliance, and team alignment?`
      : `Wie stellen Sie in Ihren ersten 60 Tagen als ${title} sicher, dass schnelles KI-gestütztes Arbeiten nicht zulasten von Sorgfalt, Datenschutz und Team-Abstimmung geht?`;
  }

  return lang === "en"
    ? `Much of "${pickText(autoTask.label, "en")}" is now automated. How do you approach "${pickText(moatTask.label, "en")}" when stakes are high?`
    : `Vieles rund um „${pickText(autoTask.label, "de")}“ lässt sich heute automatisieren. Wie gehen Sie konkret bei „${pickText(moatTask.label, "de")}“ vor, wenn es kritisch wird?`;
}

export function InterviewCoachPanel({
  role,
  locale,
  isPro = false,
  freeRemaining,
  onFreeRunUsed,
  onRequirePro,
}: InterviewCoachPanelProps) {
  const [mode, setMode] = useState<InterviewMode>("technical");
  const [practiceLang, setPracticeLang] = useState<"de" | "en">(
    locale === "en" ? "en" : "de",
  );
  const defaultQuestion = useMemo(
    () => buildStarterQuestion(role, mode, practiceLang),
    [role, mode, practiceLang],
  );
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCustomQuestion(null);
    setEvaluation(null);
  }, [role.slug, mode, practiceLang]);

  const activeQuestion = customQuestion || defaultQuestion;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isPro && freeRemaining <= 0) {
      onRequirePro();
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/interview-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleSlug: role.slug,
          mode,
          practiceLang,
          uiLocale: locale,
          question: activeQuestion,
          answer: answer.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        evaluation?: InterviewEvaluation;
        error?: string;
      };
      if (!res.ok || !data.evaluation) {
        setError(data.error || "Auswertung fehlgeschlagen.");
        return;
      }
      if (!isPro) onFreeRunUsed();
      setEvaluation(data.evaluation);
    } catch {
      setError("Netzwerkfehler.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl space-y-6">
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
        {locale === "tr"
          ? "Gerçek bir DACH yöneticisi karşısında teknik mülakat, İK görüşmesi veya maaş pazarlığı pratiği yap. Yanıtını Almanca veya İngilizce yaz; anında puan, eksik analizi ve üst düzey revizyon al."
          : locale === "en"
          ? "Practice realistic DACH technical interviews, HR culture checks, and salary negotiations in German or English — with instant scoring and an executive-grade answer rewrite."
          : "Trainiere reale DACH-Fachfragen, Personalgespräche und deine Gehaltsverhandlung auf Deutsch oder Englisch – inklusive Punktzahl, Schwachstellen-Check und souveräner Muster-Formulierung."}
      </p>

      <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
        {/* Mode + Practice Language */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone-200 dark:border-stone-800">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                {
                  id: "technical",
                  label:
                    locale === "tr"
                      ? "Teknik / Alan"
                      : locale === "en"
                      ? "Domain & AI"
                      : "Fachinterview",
                },
                {
                  id: "hr_dach",
                  label:
                    locale === "tr"
                      ? "DACH İK & Kültür"
                      : locale === "en"
                      ? "DACH HR Fit"
                      : "Personalgespräch",
                },
                {
                  id: "salary",
                  label:
                    locale === "tr"
                      ? `Maaş Pazarlığı (${role.dachSalaryAiReady})`
                      : locale === "en"
                      ? `Salary (${role.dachSalaryAiReady})`
                      : `Gehaltsverhandlung (${role.dachSalaryAiReady})`,
                },
              ] as Array<{ id: InterviewMode; label: string }>
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                  mode === m.id
                    ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100 font-medium"
                    : "border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase text-stone-400">
              {locale === "tr" ? "Mülakat Dili:" : locale === "en" ? "Practice:" : "Sprache:"}
            </span>
            {(["de", "en"] as const).map((lng) => (
              <button
                key={lng}
                type="button"
                onClick={() => setPracticeLang(lng)}
                className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                  practiceLang === lng
                    ? "border-[#D92D20] text-[#D92D20] font-semibold"
                    : "border-stone-200 dark:border-stone-800 text-stone-500"
                }`}
              >
                {lng.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Question Box */}
        <div className="space-y-2 border-l-2 border-[#D92D20] pl-4 py-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 block">
            {locale === "tr"
              ? "Yönetici Sorusu"
              : locale === "en"
              ? "Hiring Manager Prompt"
              : "Frage im Gespräch"}
          </span>
          <p className="font-serif text-lg sm:text-xl text-[#141413] dark:text-white leading-snug">
            „{activeQuestion}“
          </p>
        </div>

        {/* Candidate Answer Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={
              practiceLang === "en"
                ? "Type how you would answer in the interview (2–5 sentences)..."
                : "Schreibe deine konkrete Antwort wie im echten Gespräch (2–5 Sätze)..."
            }
            className="w-full p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
          />

          {error && <p className="text-xs font-medium text-[#D92D20]">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-stone-400">
              {isPro
                ? "PRO · Unbegrenzte Auswertungen"
                : locale === "tr"
                ? `Ücretsiz kalan: ${freeRemaining} değerlendirme`
                : locale === "en"
                ? `Free remaining: ${freeRemaining} evaluations`
                : `Kostenlos verbleibend: ${freeRemaining} Auswertungen`}
            </span>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {locale === "tr"
                  ? "Yanıtı Değerlendir & Güçlendir"
                  : locale === "en"
                  ? "Score & Upgrade Answer"
                  : "Antwort bewerten & schärfen"}
              </span>
            </button>
          </div>
        </form>

        {/* Evaluation Result */}
        {evaluation && (
          <div className="pt-6 border-t border-stone-200 dark:border-stone-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm font-medium text-[#141413] dark:text-white">
                {evaluation.verdict}
              </p>
              <span className="font-mono text-2xl font-semibold text-[#D92D20] shrink-0">
                {evaluation.score}/100
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 space-y-1.5">
                <span className="font-mono uppercase text-[10px] text-stone-400 block">
                  {locale === "tr" ? "Güçlü Noktalar" : locale === "en" ? "Strengths" : "Stärken"}
                </span>
                {evaluation.strengths.map((s, i) => (
                  <p key={i} className="text-stone-700 dark:text-stone-300">
                    ✓ {s}
                  </p>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 space-y-1.5">
                <span className="font-mono uppercase text-[10px] text-[#D92D20] block">
                  {locale === "tr"
                    ? "Pazarlık / İkna Eksiği"
                    : locale === "en"
                    ? "Missing Leverage"
                    : "Schärfungs-Hebel"}
                </span>
                {evaluation.improvements.map((imp, i) => (
                  <p key={i} className="text-stone-700 dark:text-stone-300">
                    → {imp}
                  </p>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D92D20]">
                  {locale === "tr"
                    ? "Örnek Üst Düzey Yanıt"
                    : locale === "en"
                    ? "Executive-Grade Answer"
                    : "Souveräne DACH-Formulierung"}
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard
                      .writeText(evaluation.upgradedAnswer)
                      .catch(() => {});
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1600);
                  }}
                  className="font-mono text-xs text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#D92D20]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? "OK" : "Copy"}</span>
                </button>
              </div>
              <p className="text-sm text-[#141413] dark:text-stone-100 leading-relaxed">
                „{evaluation.upgradedAnswer}“
              </p>
            </div>

            {evaluation.followUpQuestion && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-stone-500">
                  <strong>Follow-up:</strong> {evaluation.followUpQuestion}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCustomQuestion(evaluation.followUpQuestion);
                    setAnswer("");
                    setEvaluation(null);
                  }}
                  className="shrink-0 text-xs font-medium text-[#D92D20] inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>
                    {locale === "tr"
                      ? "Bu soruyu yanıtla"
                      : locale === "en"
                      ? "Practice follow-up"
                      : "Rückfrage trainieren"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
