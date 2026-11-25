"use client";

import React, { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  FileDown,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { AiCareerRole, HubLocale, pickText } from "@/data/ai_career_roles";
import type { CoverLetterDraft } from "@/app/api/cover-letter/route";
import { addTrackedApplication } from "@/components/career-hub/ApplicationTrackerPanel";
import { downloadCoverLetterPdf } from "@/lib/coverLetterPdf";
import {
  FREE_COVER_LETTER_LIMIT,
  incrementFreeUsage,
  readFreeUsage,
} from "@/lib/hubProClient";
import type { JobMatchResult } from "@/lib/jobMatchTypes";

interface JobMatcherPanelProps {
  role: AiCareerRole;
  locale: HubLocale;
  completedArtifacts: string[];
  savedMatch: JobMatchResult | null;
  onMatchSaved: (match: JobMatchResult) => void;
  onDownloadDossier: (match?: JobMatchResult | null) => void;
  isPro?: boolean;
  freeRemaining?: number;
  onRequirePro?: () => void;
  onFreeRunUsed?: () => void;
  senderName?: string;
  senderEmail?: string;
  onSavedToBoard?: () => void;
}

const COPY: Record<
  HubLocale,
  {
    lead: string;
    jobLabel: string;
    jobPlaceholder: string;
    jobUpload: string;
    cvLabel: string;
    cvHint: string;
    cvPlaceholder: string;
    cvUpload: string;
    runBtn: string;
    runningBtn: string;
    matchScoreLabel: string;
    salaryLeverageLabel: string;
    downloadPdfBtn: string;
    secStrengths: string;
    secGaps: string;
    weekendLabel: string;
    deliverableLabel: string;
    secCv: string;
    beforeLabel: string;
    afterLabel: string;
    copyBtn: string;
    copiedBtn: string;
    secInterview: string;
    errFallback: string;
    errNetwork: string;
  }
> = {
  de: {
    lead: "Füge eine echte DACH-Stellenanzeige ein: Wir gleichen sie mit deinem Profil ab und zeigen dir das konkrete Wochenend-Projekt (Proof-of-Work), das dich von 200 Standard-Bewerbungen abhebt.",
    jobLabel: "Ziel-Stellenanzeige (Text oder PDF)",
    jobPlaceholder:
      "Komplette Stellenanzeige (Aufgaben, Anforderungen, Tech-Stack) hier einfügen (mind. 30 Zeichen)...",
    jobUpload: "Stellenanzeige PDF/TXT",
    cvLabel: "Dein CV / Kontext (optional)",
    cvHint:
      "Leer lassen, um automatisch deine aktive Hub-Rolle & erledigte Nachweise zu verwenden.",
    cvPlaceholder:
      "Optional: Lebenslauf-Stichpunkte, aktuelle Projekte oder Schwerpunkt einfügen...",
    cvUpload: "CV PDF/TXT",
    runBtn: "Stellenanzeige abgleichen",
    runningBtn: "Stellenanzeige wird analysiert...",
    matchScoreLabel: "Passung",
    salaryLeverageLabel: "Gehalts- & Verhandlungshebel",
    downloadPdfBtn: "PDF-Dossier inkl. Match",
    secStrengths: "Direkte Übereinstimmungen",
    secGaps: "01 · Fehlende KI-Hebel & Wochenend-Projekt (Proof-of-Work)",
    weekendLabel: "2–3 Std. Wochenend-Mission",
    deliverableLabel: "Bewerbungs-Nachweis",
    secCv: "02 · Schärfere CV-Stichpunkte (Vorher → Nachher)",
    beforeLabel: "Vorher",
    afterLabel: "AI-Ready Formulierung",
    copyBtn: "Kopieren",
    copiedBtn: "Kopiert",
    secInterview: "03 · Typische Interview-Fragen im DACH-Markt",
    errFallback: "Stellenabgleich fehlgeschlagen.",
    errNetwork: "Netzwerkfehler beim Stellenabgleich.",
  },
  en: {
    lead: "Paste a real DACH job description: we map your fit, uncover missing AI-era leverage, and give you a concrete 2–3 hour weekend Proof-of-Work project to stand out from generic applicants.",
    jobLabel: "Target Job Posting (Text or PDF)",
    jobPlaceholder:
      "Paste the full job description (responsibilities, requirements, stack — min. 30 chars)...",
    jobUpload: "Job PDF/TXT",
    cvLabel: "Your CV / Context (optional)",
    cvHint:
      "Leave blank to automatically match against your active Hub role & completed artifacts.",
    cvPlaceholder:
      "Optional: paste CV bullets, recent projects, or domain background...",
    cvUpload: "CV PDF/TXT",
    runBtn: "Match Job Posting",
    runningBtn: "Analyzing job fit...",
    matchScoreLabel: "Fit Score",
    salaryLeverageLabel: "Compensation & Negotiation Lever",
    downloadPdfBtn: "PDF Dossier incl. Match",
    secStrengths: "Direct Strengths Matched",
    secGaps: "01 · AI-Era Gaps & Weekend Proof-of-Work Project",
    weekendLabel: "2–3h Weekend Mission",
    deliverableLabel: "Attachable Deliverable",
    secCv: "02 · Upgraded CV Bullet Points (Before → After)",
    beforeLabel: "Passive",
    afterLabel: "AI-Ready Bullet",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    secInterview: "03 · Likely DACH Hiring Manager Questions",
    errFallback: "Job match failed.",
    errNetwork: "Network error during job match.",
  },
  tr: {
    lead: "Gerçek bir DACH iş ilanını yapıştır: profilinle karşılaştırıp seni yüzlerce standart ChatGPT başvurusundan ayıracak 2–3 saatlik somut Hafta Sonu Proof-of-Work projesini ve CV maddelerini çıkaralım.",
    jobLabel: "Hedef İş İlanı (Metin veya PDF)",
    jobPlaceholder:
      "İş ilanının tamamını (görevler, aranan nitelikler, araçlar — en az 30 karakter) buraya yapıştır...",
    jobUpload: "İlan PDF/TXT",
    cvLabel: "Özgeçmişin / Ek Bağlam (isteğe bağlı)",
    cvHint:
      "Boş bırakırsan aktif Hub rolün ve tamamladığın kanıtlar otomatik kullanılır.",
    cvPlaceholder:
      "İsteğe bağlı: CV maddelerini, son projelerini veya uzmanlık özetini yapıştır...",
    cvUpload: "CV PDF/TXT",
    runBtn: "İlanla Eşleştir",
    runningBtn: "İlan eşleştiriliyor...",
    matchScoreLabel: "Uyum Skoru",
    salaryLeverageLabel: "Maaş Bandı & Pazarlık Kozu",
    downloadPdfBtn: "Eşleştirmeli PDF Dosyası",
    secStrengths: "Doğrudan Örtüşen Güçlü Yönler",
    secGaps: "01 · Eksik AI Kaldıraçları & Hafta Sonu Proof-of-Work Projesi",
    weekendLabel: "2–3 Saatlik Hafta Sonu Görevi",
    deliverableLabel: "Başvuruya Eklenecek Çıktı",
    secCv: "02 · Güçlendirilmiş CV Maddeleri (Öncesi → Sonrası)",
    beforeLabel: "Klasik",
    afterLabel: "AI-Ready Madde",
    copyBtn: "Kopyala",
    copiedBtn: "Kopyalandı",
    secInterview: "03 · Muhtemel DACH Mülakat Soruları & Cevap Açısı",
    errFallback: "İlan eşleştirmesi başarısız oldu.",
    errNetwork: "Eşleştirme sırasında ağ hatası oluştu.",
  },
};

export function JobMatcherPanel({
  role,
  locale,
  completedArtifacts,
  savedMatch,
  onMatchSaved,
  onDownloadDossier,
  isPro = false,
  freeRemaining,
  onRequirePro,
  onFreeRunUsed,
  senderName,
  senderEmail,
  onSavedToBoard,
}: JobMatcherPanelProps) {
  const c = COPY[locale];
  const [jobText, setJobText] = useState("");
  const [cvText, setCvText] = useState("");
  const [jobFile, setJobFile] = useState<File | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [letterLang, setLetterLang] = useState<"de" | "en">("de");
  const [letterLoading, setLetterLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState<CoverLetterDraft | null>(null);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [savedBoardToast, setSavedBoardToast] = useState(false);

  const jobFileRef = useRef<HTMLInputElement | null>(null);
  const cvFileRef = useRef<HTMLInputElement | null>(null);

  const handleRunMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isPro && typeof freeRemaining === "number" && freeRemaining <= 0) {
      onRequirePro?.();
      return;
    }
    setLoading(true);

    try {
      let res: Response;
      if (jobFile || cvFile) {
        const fd = new FormData();
        fd.append("locale", locale);
        fd.append("roleSlug", role.slug);
        fd.append("jobText", jobText.trim());
        fd.append("cvText", cvText.trim());
        fd.append("completedArtifacts", JSON.stringify(completedArtifacts));
        if (jobFile) fd.append("jobFile", jobFile);
        if (cvFile) fd.append("cvFile", cvFile);
        res = await fetch("/api/job-match", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/job-match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            locale,
            roleSlug: role.slug,
            jobText: jobText.trim(),
            cvText: cvText.trim(),
            completedArtifacts,
          }),
        });
      }

      const data = (await res.json()) as {
        ok?: boolean;
        match?: JobMatchResult;
        error?: string;
      };

      if (!res.ok || !data.match) {
        setError(data.error || c.errFallback);
        return;
      }

      if (!isPro) {
        onFreeRunUsed?.();
      }
      onMatchSaved(data.match);
    } catch {
      setError(c.errNetwork);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl space-y-8">
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
        {c.lead}
      </p>

      {/* Input Sheet */}
      <form
        onSubmit={handleRunMatch}
        className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Job Posting Column */}
          <div className="md:col-span-7 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="matcher-job-text"
                className="text-xs font-medium text-[#141413] dark:text-stone-200"
              >
                {c.jobLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  ref={jobFileRef}
                  type="file"
                  accept=".pdf,.txt,.md,application/pdf,text/plain"
                  className="hidden"
                  onChange={(ev) => {
                    setJobFile(ev.target.files?.[0] || null);
                    setError(null);
                  }}
                />
                {jobFile ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#D92D20]">
                    <FileText className="w-3 h-3" />
                    <span className="max-w-[130px] truncate">{jobFile.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setJobFile(null);
                        if (jobFileRef.current) jobFileRef.current.value = "";
                      }}
                      className="text-stone-400 hover:text-[#D92D20] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => jobFileRef.current?.click()}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-500 hover:text-[#141413] dark:hover:text-white cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{c.jobUpload}</span>
                  </button>
                )}
              </div>
            </div>
            <textarea
              id="matcher-job-text"
              rows={6}
              value={jobText}
              onChange={(ev) => setJobText(ev.target.value)}
              placeholder={c.jobPlaceholder}
              className="w-full rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 p-3.5 text-sm text-[#141413] dark:text-[#F2F1ED] placeholder:text-stone-400 focus:outline-none focus:border-[#141413] resize-y"
            />
          </div>

          {/* Optional CV Column */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="matcher-cv-text"
                className="text-xs font-medium text-stone-600 dark:text-stone-300"
              >
                {c.cvLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  ref={cvFileRef}
                  type="file"
                  accept=".pdf,.txt,.md,application/pdf,text/plain"
                  className="hidden"
                  onChange={(ev) => {
                    setCvFile(ev.target.files?.[0] || null);
                    setError(null);
                  }}
                />
                {cvFile ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#D92D20]">
                    <FileText className="w-3 h-3" />
                    <span className="max-w-[110px] truncate">{cvFile.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCvFile(null);
                        if (cvFileRef.current) cvFileRef.current.value = "";
                      }}
                      className="text-stone-400 hover:text-[#D92D20] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => cvFileRef.current?.click()}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-500 hover:text-[#141413] dark:hover:text-white cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{c.cvUpload}</span>
                  </button>
                )}
              </div>
            </div>
            <textarea
              id="matcher-cv-text"
              rows={6}
              value={cvText}
              onChange={(ev) => setCvText(ev.target.value)}
              placeholder={c.cvPlaceholder}
              className="w-full rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 p-3.5 text-sm text-[#141413] dark:text-[#F2F1ED] placeholder:text-stone-400 focus:outline-none focus:border-[#141413] resize-y"
            />
          </div>
        </div>

        {error && <p className="text-xs text-[#D92D20] font-medium">{error}</p>}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-stone-200 dark:border-stone-800">
          <div className="space-y-0.5 text-xs text-stone-400">
            <p>
              {c.cvHint} ({pickText(role.title, locale)})
            </p>
            <p className="font-mono text-[11px]">
              {isPro
                ? locale === "en"
                  ? "PRO · Unlimited matches active"
                  : locale === "tr"
                  ? "PRO · Sınırsız eşleştirme aktif"
                  : "PRO · Unbegrenzte Abgleiche aktiv"
                : typeof freeRemaining === "number"
                ? locale === "en"
                  ? `${freeRemaining} free match(es) left · Unlimited with Pro`
                  : locale === "tr"
                  ? `${freeRemaining} ücretsiz eşleştirme hakkı kaldı · Pro ile sınırsız`
                  : `Noch ${freeRemaining} kostenlose Abgleiche · Unbegrenzt mit Pro`
                : ""}
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-lg bg-[#D92D20] hover:bg-[#B42318] disabled:opacity-60 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{c.runningBtn}</span>
              </>
            ) : (
              <>
                <span>{c.runBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Match Result Sheet */}
      {savedMatch && (
        <article className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden">
          <div className="h-[3px] bg-[#D92D20]" />
          <div className="p-6 sm:p-8 space-y-8">
            {/* Header + Score + PDF Export */}
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="px-2 py-0.5 border border-[#D92D20] text-[#D92D20] font-semibold">
                    {c.matchScoreLabel}: {savedMatch.matchScore}%
                  </span>
                  <span className="text-stone-400">
                    {savedMatch.createdAt.slice(0, 10)}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] dark:text-white">
                  {savedMatch.roleDetected}
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {savedMatch.summaryVerdict}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    addTrackedApplication({
                      roleTitle: savedMatch.roleDetected,
                      company: companyName.trim() || "DACH Arbeitgeber",
                      matchScore: savedMatch.matchScore,
                      salaryBand: savedMatch.salaryNegotiationBand,
                      status: "saved",
                    });
                    setSavedBoardToast(true);
                    window.setTimeout(() => setSavedBoardToast(false), 2000);
                    onSavedToBoard?.();
                  }}
                  className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs font-medium text-[#141413] dark:text-stone-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 text-[#D92D20]" />
                  <span>
                    {savedBoardToast
                      ? locale === "tr"
                        ? "Panoya eklendi"
                        : locale === "en"
                        ? "Saved to board"
                        : "Im Board gespeichert"
                      : locale === "tr"
                      ? "Başvuru Panosuna Kaydet"
                      : locale === "en"
                      ? "Save to Tracker"
                      : "Ins Bewerbungs-Board"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onDownloadDossier(savedMatch)}
                  className="px-3.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs font-medium text-[#141413] dark:text-stone-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{c.downloadPdfBtn}</span>
                </button>
              </div>
            </header>

            {/* Salary Negotiation Band */}
            <div className="bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 rounded-lg p-4 space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block">
                {c.salaryLeverageLabel}
              </span>
              <p className="text-sm font-medium text-[#141413] dark:text-white">
                {savedMatch.salaryNegotiationBand}
              </p>
            </div>

            {/* Matched Strengths */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                {c.secStrengths}
              </h3>
              <ul className="space-y-1.5">
                {savedMatch.matchedStrengths.map((str, i) => (
                  <li
                    key={i}
                    className="text-sm text-[#141413] dark:text-stone-200 flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[#D92D20] shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 01 · Weekend Proof-of-Work Projects */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                {c.secGaps}
              </h3>
              <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                {savedMatch.aiEraGaps.map((gap, idx) => (
                  <div key={idx} className="py-5 space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-[#141413] dark:text-white">
                        {gap.gap}
                      </h4>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        {gap.whyItMatters}
                      </p>
                    </div>
                    <div className="border-l-2 border-[#D92D20] pl-3.5 py-0.5 space-y-1 bg-[#FAF9F6]/70 dark:bg-[#10100F]/60">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#D92D20] block">
                        {c.weekendLabel}
                      </span>
                      <p className="text-xs sm:text-sm text-[#141413] dark:text-stone-200 leading-relaxed">
                        {gap.weekendProject}
                      </p>
                      <p className="text-xs font-mono text-stone-500">
                        {c.deliverableLabel}: {gap.proofArtifact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 · CV Bullet Rewrites */}
            {savedMatch.cvUpgrades.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                  {c.secCv}
                </h3>
                <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                  {savedMatch.cvUpgrades.map((upg, idx) => (
                    <div key={idx} className="py-4 space-y-2">
                      <p className="text-xs text-stone-400 line-through">
                        <span className="font-mono uppercase mr-1.5 no-underline">
                          [{c.beforeLabel}]
                        </span>
                        {upg.before}
                      </p>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-[#141413] dark:text-white leading-snug">
                          <span className="font-mono text-[11px] uppercase text-[#D92D20] mr-1.5">
                            [{c.afterLabel}]
                          </span>
                          {upg.after}
                        </p>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(upg.after);
                              setCopiedIdx(idx);
                              window.setTimeout(() => setCopiedIdx(null), 1800);
                            } catch {
                              // ignore
                            }
                          }}
                          className="shrink-0 text-xs font-mono text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIdx === idx ? (
                            <Check className="w-3.5 h-3.5 text-[#D92D20]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedIdx === idx ? c.copiedBtn : c.copyBtn}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 03 · DACH Interview Questions */}
            {savedMatch.interviewPrep.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                  {c.secInterview}
                </h3>
                <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                  {savedMatch.interviewPrep.map((tip, idx) => (
                    <div key={idx} className="py-4 space-y-1.5">
                      <p className="text-sm font-semibold text-[#141413] dark:text-white">
                        „{tip.question}“
                      </p>
                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                        &rarr; {tip.winningAngle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 04 · 1-Click DIN-5008 Cover Letter Generator (Zero AI Clichés) */}
            <div className="pt-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#D92D20]">
                    {locale === "tr"
                      ? "04 · DIN-5008 Ön Yazı (Anschreiben) Üretici"
                      : locale === "en"
                      ? "04 · 1-Click DIN-5008 Cover Letter (Zero Clichés)"
                      : "04 · 1-Klick DIN-5008 Anschreiben (ohne KI-Floskeln)"}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {locale === "tr"
                      ? "İlana ve Proof-of-Work çıktına göre klişesiz Almanca veya İngilizce başvuru mektubu oluştur."
                      : locale === "en"
                      ? "Generate a calm, credible German or English DACH cover letter anchored on your Proof-of-Work."
                      : "Erstellt ein ruhiges, glaubwürdiges DACH-Anschreiben auf Basis deiner Stärken & deines Praxis-Nachweises."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={
                      locale === "tr"
                        ? "Şirket adı (opsiyonel)"
                        : locale === "en"
                        ? "Company (optional)"
                        : "Unternehmen (optional)"
                    }
                    className="h-8 px-2.5 rounded-md bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs w-40 focus:outline-none focus:border-[#141413]"
                  />
                  <select
                    value={letterLang}
                    onChange={(e) => setLetterLang(e.target.value === "en" ? "en" : "de")}
                    className="h-8 px-2 rounded-md bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs font-mono"
                  >
                    <option value="de">Anschreiben (DE)</option>
                    <option value="en">Cover Letter (EN)</option>
                  </select>
                  <button
                    type="button"
                    disabled={letterLoading}
                    onClick={async () => {
                      const used = readFreeUsage().coverLetterRuns;
                      if (!isPro && used >= FREE_COVER_LETTER_LIMIT) {
                        onRequirePro?.();
                        return;
                      }
                      setLetterLoading(true);
                      try {
                        const res = await fetch("/api/cover-letter", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            language: letterLang,
                            roleSlug: role.slug,
                            jobTitle: savedMatch.roleDetected,
                            companyName: companyName.trim(),
                            jobText: jobText.trim(),
                            cvText: cvText.trim(),
                            matchedStrengths: savedMatch.matchedStrengths,
                            proofArtifact: savedMatch.aiEraGaps[0]?.proofArtifact,
                          }),
                        });
                        const data = (await res.json()) as {
                          ok?: boolean;
                          draft?: CoverLetterDraft;
                        };
                        if (res.ok && data.draft) {
                          if (!isPro) incrementFreeUsage("coverLetter");
                          setCoverLetter(data.draft);
                        }
                      } finally {
                        setLetterLoading(false);
                      }
                    }}
                    className="h-8 px-3.5 rounded-md bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {letterLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileText className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {locale === "tr"
                        ? "Ön Yazı Oluştur"
                        : locale === "en"
                        ? "Generate Letter"
                        : "Anschreiben erstellen"}
                    </span>
                  </button>
                </div>
              </div>

              {coverLetter && (
                <div className="rounded-xl bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
                    <p className="font-semibold text-sm text-[#141413] dark:text-white">
                      {coverLetter.subjectLine}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const full = [
                            coverLetter.subjectLine,
                            "",
                            coverLetter.salutation,
                            "",
                            ...coverLetter.paragraphs.flatMap((p) => [p, ""]),
                            coverLetter.closing,
                            senderName || "",
                            coverLetter.postScriptProof ? `\n${coverLetter.postScriptProof}` : "",
                          ]
                            .join("\n")
                            .trim();
                          await navigator.clipboard.writeText(full).catch(() => {});
                          setCopiedLetter(true);
                          window.setTimeout(() => setCopiedLetter(false), 1800);
                        }}
                        className="px-2.5 py-1 rounded border border-stone-300 dark:border-stone-700 text-xs font-mono inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedLetter ? (
                          <Check className="w-3.5 h-3.5 text-[#D92D20]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedLetter ? c.copiedBtn : c.copyBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadCoverLetterPdf({
                            draft: coverLetter,
                            senderName,
                            senderEmail,
                            companyName: companyName.trim() || undefined,
                          })
                        }
                        className="px-2.5 py-1 rounded bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] text-xs font-mono inline-flex items-center gap-1 cursor-pointer"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>DIN-5008 PDF</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    <p>{coverLetter.salutation}</p>
                    {coverLetter.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    <p className="whitespace-pre-line pt-1">{coverLetter.closing}</p>
                    {coverLetter.postScriptProof && (
                      <p className="font-mono text-xs text-stone-500 pt-2 border-t border-stone-200 dark:border-stone-800">
                        {coverLetter.postScriptProof}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
