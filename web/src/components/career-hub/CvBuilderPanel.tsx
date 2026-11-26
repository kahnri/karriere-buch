"use client";

import React, { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";
import { AiCareerRole, HubLocale, pickText } from "@/data/ai_career_roles";
import type { StructuredCvDraft } from "@/app/api/cv-builder/route";
import { downloadStructuredCvPdf } from "@/lib/cvPdf";

interface CvBuilderPanelProps {
  role: AiCareerRole;
  locale: HubLocale;
  defaultName: string;
  email?: string;
  portfolioUrl?: string;
  completedArtifacts: string[];
  isPro?: boolean;
  freeRemaining: number;
  onFreeRunUsed: () => void;
  onRequirePro: () => void;
}

export function CvBuilderPanel({
  role,
  locale,
  defaultName,
  email,
  portfolioUrl,
  completedArtifacts,
  isPro = false,
  freeRemaining,
  onFreeRunUsed,
  onRequirePro,
}: CvBuilderPanelProps) {
  const [cvLang, setCvLang] = useState<"de" | "en">(
    locale === "en" ? "en" : "de",
  );
  const [fullName, setFullName] = useState(defaultName || "Alex Weber");
  const [locationLine, setLocationLine] = useState("München / Remote (DACH)");
  const [rawNotes, setRawNotes] = useState("");
  const [targetJobText, setTargetJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cvDraft, setCvDraft] = useState<StructuredCvDraft | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isPro && freeRemaining <= 0) {
      onRequirePro();
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/cv-builder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleSlug: role.slug,
          cvLang,
          fullName: fullName.trim(),
          locationLine: locationLine.trim(),
          rawNotes: rawNotes.trim(),
          targetJobText: targetJobText.trim(),
          completedArtifacts,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        cv?: StructuredCvDraft;
        error?: string;
      };
      if (!res.ok || !data.cv) {
        setError(data.error || "Fehler beim Erstellen.");
        return;
      }
      if (!isPro) onFreeRunUsed();
      setCvDraft(data.cv);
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
          ? "Mevcut özgeçmişini veya dağınık iş/okul notlarını (Türkçe, İngilizce veya Almanca) yapıştır: saniyeler içinde DACH ATS sistemleriyle %100 uyumlu, tek sayfa Almanca (Lebenslauf) veya İngilizce CV oluşturup A4 PDF indir."
          : locale === "en"
          ? "Paste your rough experience notes or existing resume (in any language): generate a clean, single-page, ATS-compliant German Lebenslauf or English CV and export to A4 PDF."
          : "Füge deine bisherigen Stationen oder Stichpunkte ein (auch auf Englisch oder Türkisch): Wir strukturieren daraus einen klaren, ATS-tauglichen einseitigen DACH-Lebenslauf inklusive A4-PDF-Export."}
      </p>

      <form
        onSubmit={handleGenerate}
        className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-5 space-y-1">
            <label className="text-xs font-medium block">
              {locale === "tr" ? "Ad Soyad" : locale === "en" ? "Full Name" : "Vor- & Nachname"}
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs"
            />
          </div>

          <div className="sm:col-span-4 space-y-1">
            <label className="text-xs font-medium block">
              {locale === "tr" ? "Şehir / Bölge" : locale === "en" ? "Location" : "Standort"}
            </label>
            <input
              type="text"
              value={locationLine}
              onChange={(e) => setLocationLine(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs"
            />
          </div>

          <div className="sm:col-span-3 space-y-1">
            <label className="text-xs font-medium block">
              {locale === "tr" ? "Çıktı Dili" : locale === "en" ? "CV Language" : "Sprache"}
            </label>
            <select
              value={cvLang}
              onChange={(e) => setCvLang(e.target.value === "en" ? "en" : "de")}
              className="w-full h-9 px-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs font-mono"
            >
              <option value="de">Deutsch (Lebenslauf)</option>
              <option value="en">English (ATS CV)</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium block">
            {locale === "tr"
              ? "Mevcut CV Metnin / Deneyim & Eğitim Notların (TR / EN / DE yazabilirsin)"
              : locale === "en"
              ? "Your Current CV Text / Raw Experience & Education Notes"
              : "Deine bisherigen Stationen, Projekte & Studium (Stichpunkte oder alter CV-Text)"}
          </label>
          <textarea
            rows={5}
            value={rawNotes}
            onChange={(e) => setRawNotes(e.target.value)}
            placeholder={
              locale === "tr"
                ? "Örn: 2022-2025 XYZ Teknoloji Backend Developer, Python/PostgreSQL, mikroservis geçişi... İTÜ Bilgisayar Müh. 2022..."
                : `z. B. 2023–heute ${pickText(role.title, "de")}, wichtigste Projekte, Tools, Hochschulabschluss...`
            }
            className="w-full p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs sm:text-sm focus:outline-none focus:border-[#141413]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-stone-500 block">
            {locale === "tr"
              ? "Opsiyonel: Hedef İş İlanı (CV maddelerini ilana göre hizalar)"
              : locale === "en"
              ? "Optional: Target Job Posting (aligns ATS keywords)"
              : "Optional: Ziel-Stellenanzeige (richtet Keywords exakt auf die Stelle aus)"}
          </label>
          <textarea
            rows={2}
            value={targetJobText}
            onChange={(e) => setTargetJobText(e.target.value)}
            placeholder="..."
            className="w-full p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-xs focus:outline-none focus:border-[#141413]"
          />
        </div>

        {error && <p className="text-xs font-medium text-[#D92D20]">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-stone-400">
            {isPro
              ? "PRO · Unbegrenzte Lebensläufe"
              : locale === "tr"
              ? `Ücretsiz kalan: ${freeRemaining} CV üretimi`
              : locale === "en"
              ? `Free remaining: ${freeRemaining} CV build`
              : `Kostenlos verbleibend: ${freeRemaining} Lebenslauf`}
          </span>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>
              {locale === "tr"
                ? "ATS Lebenslauf Oluştur"
                : locale === "en"
                ? "Build ATS Resume"
                : "DACH-Lebenslauf strukturieren"}
            </span>
          </button>
        </div>
      </form>

      {cvDraft && (
        <article className="bg-white dark:bg-[#171715] border-2 border-[#141413] dark:border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-5">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#141413] dark:text-white">
                {cvDraft.fullName}
              </h2>
              <p className="text-sm font-medium text-[#D92D20]">
                {cvDraft.targetHeadline}
              </p>
              <p className="font-mono text-xs text-stone-500 mt-1">
                {cvDraft.locationLine}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                downloadStructuredCvPdf({
                  cv: cvDraft,
                  email,
                  portfolioUrl,
                })
              }
              className="shrink-0 px-4 py-2.5 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>A4 PDF Export</span>
            </button>
          </div>

          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            {cvDraft.executiveSummary}
          </p>

          <div className="space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              {cvDraft.cvLang === "en" ? "Experience" : "Berufserfahrung"}
            </h3>
            {cvDraft.experiences.map((exp, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between gap-2 text-sm font-semibold">
                  <span>
                    {exp.role} {exp.company ? `· ${exp.company}` : ""}
                  </span>
                  <span className="font-mono text-xs text-stone-500">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                  {exp.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-xs space-y-1.5">
            <p>
              <strong>Skills:</strong> {cvDraft.coreSkills.join(" · ")}
            </p>
            <p>
              <strong>
                {cvDraft.cvLang === "en" ? "Languages" : "Sprachen"}:
              </strong>{" "}
              {cvDraft.languages.join(" · ")}
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
