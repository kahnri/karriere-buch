"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  UploadCloud,
  ArrowRight,
  Search,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Locale, Translations } from "@/locales";
import { ProgramCategory, VerifiedProgramEntry } from "@/data/curricula_catalog";

interface HeroSectionProps {
  t: Translations;
  locale: Locale;
  verifiedPrograms: VerifiedProgramEntry[];
  onSelectVerifiedProgram: (slug: string) => void;
  onUploadFile: (file: File) => void;
}

const FEATURED_SLUGS = [
  "tu-dortmund-mb-msc",
  "tum-inf-bsc",
  "rwth-wing-bsc",
  "eth-inf-bsc",
  "tu-wien-inf-bsc",
  "stg-fahrzeug-bsc",
];

export function HeroSection({
  t,
  locale,
  verifiedPrograms,
  onSelectVerifiedProgram,
  onUploadFile,
}: HeroSectionProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [programQuery, setProgramQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | ProgramCategory>("all");
  const [countryFilter, setCountryFilter] = useState<"all" | "DE" | "AT" | "CH">("all");
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isFiltered =
    programQuery.trim().length > 0 || categoryFilter !== "all" || countryFilter !== "all";

  const filteredPrograms = useMemo(() => {
    const q = programQuery.trim().toLowerCase();
    return verifiedPrograms.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (countryFilter !== "all" && p.country !== countryFilter) return false;
      if (!q) return true;
      const haystack = `${p.shortLabel} ${p.universityShort} ${p.degreeShort} ${p.city} ${p.badge} ${p.highlightsDe} ${p.highlightsEn} ${p.highlightsTr}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [verifiedPrograms, programQuery, categoryFilter, countryFilter]);

  const displayedPrograms = useMemo(() => {
    if (isFiltered || showAllPrograms) return filteredPrograms;
    const featured = FEATURED_SLUGS.map((slug) =>
      verifiedPrograms.find((p) => p.slug === slug)
    ).filter((p): p is VerifiedProgramEntry => Boolean(p));
    return featured.length >= 6 ? featured : verifiedPrograms.slice(0, 6);
  }, [isFiltered, showAllPrograms, filteredPrograms, verifiedPrograms]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUploadFile(e.target.files[0]);
    }
  };

  return (
    <section
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF9F5] dark:bg-[#121211] bg-editorial-grid bg-hero-glow font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.json"
        className="hidden"
      />

      {/* Drag & Drop Visual Overlay */}
      {isDragOver && (
        <div className="fixed inset-4 sm:inset-8 z-50 rounded-3xl border-2 border-dashed border-[#E5322D] bg-white/95 dark:bg-[#181816]/95 backdrop-blur-md flex flex-col items-center justify-center text-[#E5322D] pointer-events-none transition-all shadow-2xl">
          <UploadCloud className="w-16 h-16 mb-3 animate-bounce" />
          <span className="text-xl sm:text-2xl font-black tracking-tight">{t.hero.dropzoneNote}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
        {/* Single Authoritative Eyebrow Pill */}
        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 text-stone-600 dark:text-stone-300 text-xs font-semibold shadow-2xs">
          <span>
            {locale === "tr"
              ? `${verifiedPrograms.length} Müfredat • 125 DACH Üniversitesi • %100 Ücretsiz & Üyeliksiz`
              : locale === "en"
              ? `${verifiedPrograms.length} Curricula • 125 DACH Universities • 100% Free & No Login`
              : `${verifiedPrograms.length} Curricula • 125 DACH-Hochschulen • 100 % Kostenlos & Ohne Login`}
          </span>
        </div>

        {/* Clean Headline & Concise Subtitle */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1C1917] dark:text-stone-100 leading-[1.12] max-w-3xl mx-auto">
            {t.hero.slogan}
          </h1>
          <p className="text-sm sm:text-base text-stone-500 dark:text-stone-400 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subtitle}
          </p>
        </div>

        {/* Search-First Studio Box */}
        <div
          id="studiengaenge"
          className="scroll-mt-24 text-left rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 p-4 sm:p-6 shadow-sm space-y-4"
        >
          {/* Search Input + Country Segmented Switch */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={programQuery}
                onChange={(e) => setProgramQuery(e.target.value)}
                placeholder={
                  locale === "tr"
                    ? "Üniversite, şehir veya bölüm ara (ör. TUM, RWTH, ETH Zürich, Informatik...)"
                    : locale === "en"
                    ? "Search university, city, or degree (e.g. TUM, RWTH, ETH Zurich, Informatics...)"
                    : "Uni, Stadt oder Studiengang suchen (z. B. TUM, RWTH, ETH Zürich, Informatik...)"
                }
                className="w-full pl-11 pr-9 py-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 text-xs sm:text-sm text-[#1C1917] dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D] transition-colors"
              />
              {programQuery && (
                <button
                  type="button"
                  onClick={() => setProgramQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 bg-[#FAF9F5] dark:bg-[#121211] p-1 rounded-2xl border border-stone-200/80 dark:border-stone-800 shrink-0 justify-center">
              {(
                [
                  { id: "all", label: locale === "tr" ? "Tümü" : locale === "en" ? "All" : "Alle" },
                  { id: "DE", label: "DE" },
                  { id: "AT", label: "AT" },
                  { id: "CH", label: "CH" },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCountryFilter(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    countryFilter === c.id
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Emoji-Free Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  {
                    id: "all" as const,
                    label: locale === "tr" ? "Tümü" : locale === "en" ? "All" : "Alle",
                  },
                  {
                    id: "informatik" as const,
                    label:
                      locale === "tr"
                        ? "Bilgisayar & YZ"
                        : locale === "en"
                        ? "CS & AI"
                        : "Informatik & KI",
                  },
                  {
                    id: "maschinenbau" as const,
                    label:
                      locale === "tr"
                        ? "Makine"
                        : locale === "en"
                        ? "MechEng"
                        : "Maschinenbau",
                  },
                  {
                    id: "elektrotechnik" as const,
                    label:
                      locale === "tr"
                        ? "Elektrik"
                        : locale === "en"
                        ? "Electrical"
                        : "Elektrotechnik",
                  },
                  {
                    id: "wing_winfo" as const,
                    label:
                      locale === "tr"
                        ? "Endüstri & WInfo"
                        : locale === "en"
                        ? "Wing & WInfo"
                        : "Wing & WInfo",
                  },
                  {
                    id: "wirtschaft_recht" as const,
                    label:
                      locale === "tr"
                        ? "İşletme & Hukuk"
                        : locale === "en"
                        ? "Business & Law"
                        : "BWL & Recht",
                  },
                  {
                    id: "bau_umwelt" as const,
                    label:
                      locale === "tr"
                        ? "İnşaat & Çevre"
                        : locale === "en"
                        ? "Civil & Env."
                        : "Bau & Umwelt",
                  },
                  {
                    id: "natur_gesundheit" as const,
                    label:
                      locale === "tr"
                        ? "Doğa & Tıp"
                        : locale === "en"
                        ? "Science & Med"
                        : "Natur & Medizin",
                  },
                ]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
                    categoryFilter === cat.id
                      ? "bg-[#E5322D] text-white border-[#E5322D]"
                      : "bg-[#FAF9F5] dark:bg-[#121211] text-stone-600 dark:text-stone-300 border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <span className="text-[11px] font-mono text-stone-400 dark:text-stone-500 px-1">
              {displayedPrograms.length} / {filteredPrograms.length}
            </span>
          </div>

          {/* Minimalist 1px-Border Program Cards Grid */}
          {displayedPrograms.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FAF9F5]/60 dark:bg-[#141312] border border-stone-200/80 dark:border-stone-800 text-center space-y-2">
              <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">
                {locale === "tr"
                  ? "Aramanla eşleşen hazır bölüm bulunamadı — aşağıdaki alandan kendi PDF'ini yükleyebilirsin."
                  : locale === "en"
                  ? "No matching pre-verified program found — drop your own PDF handbook below."
                  : "Kein passender Studiengang gefunden — lade einfach dein eigenes PDF-Modulhandbuch darunter hoch."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setProgramQuery("");
                  setCategoryFilter("all");
                  setCountryFilter("all");
                }}
                className="text-xs font-bold text-[#E5322D] hover:underline cursor-pointer"
              >
                {locale === "tr"
                  ? "Filtreleri sıfırla"
                  : locale === "en"
                  ? "Reset filters"
                  : "Filter zurücksetzen"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {displayedPrograms.map((prog) => {
                const highlightText =
                  locale === "tr"
                    ? prog.highlightsTr
                    : locale === "en"
                    ? prog.highlightsEn
                    : prog.highlightsDe;

                const countryFlag =
                  prog.country === "AT"
                    ? "🇦🇹"
                    : prog.country === "CH"
                    ? "🇨🇭"
                    : "🇩🇪";

                return (
                  <div
                    key={prog.slug}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectVerifiedProgram(prog.slug)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectVerifiedProgram(prog.slug);
                      }
                    }}
                    className="group rounded-2xl p-5 bg-[#FAF9F5]/60 dark:bg-[#141312] hover:bg-white dark:hover:bg-[#1E1D1B] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      {/* Top Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 truncate">
                          <span>{countryFlag}</span>
                          <span className="truncate">{prog.universityShort}</span>
                        </span>
                        <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 shrink-0">
                          {prog.degreeType} · {prog.credits} LP
                        </span>
                      </div>

                      {/* Middle: Title & 1-Line Summary */}
                      <div className="space-y-1">
                        <h2 className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors leading-snug">
                          {prog.degreeShort}
                        </h2>
                        <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                          {highlightText}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row: Subtle City/Semesters + Non-Nested Actions */}
                    <div className="pt-3 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[11px] font-mono text-stone-400 dark:text-stone-500 truncate">
                        {prog.city} · {prog.semesters} Sem.
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <Link
                          href={`/studiengaenge/${prog.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="font-medium text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white transition-colors"
                        >
                          {locale === "tr" ? "Detaylar" : "Details"}
                        </Link>
                        <span className="inline-flex items-center gap-1 font-bold text-[#E5322D]">
                          <span>
                            {locale === "tr"
                              ? "Planla"
                              : locale === "en"
                              ? "Plan"
                              : "Planen"}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Expand Toggle & Directory Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/60 dark:border-stone-800/80">
            <div>
              {!isFiltered && verifiedPrograms.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllPrograms((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 text-xs font-semibold text-[#1C1917] dark:text-stone-200 transition-colors cursor-pointer"
                >
                  {showAllPrograms ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5 text-[#E5322D]" />
                      <span>
                        {locale === "tr"
                          ? "Öne çıkan 6 bölümü göster"
                          : locale === "en"
                          ? "Show top 6 featured"
                          : "Nur Top 6 anzeigen"}
                      </span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5 text-[#E5322D]" />
                      <span>
                        {locale === "tr"
                          ? `Tüm ${verifiedPrograms.length} bölümü göster`
                          : locale === "en"
                          ? `Show all ${verifiedPrograms.length} programs`
                          : `Alle ${verifiedPrograms.length} Studiengänge anzeigen`}
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link
                href="/hochschulen"
                className="text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white transition-colors"
              >
                {locale === "tr"
                  ? "125 DACH Üniversitesi →"
                  : locale === "en"
                  ? "All 125 DACH Universities →"
                  : "125 Hochschul-Guides →"}
              </Link>
              <Link
                href="/studiengaenge"
                className="text-[#E5322D] hover:underline"
              >
                {locale === "tr"
                  ? "Tüm 700 Bölüm Dizini →"
                  : locale === "en"
                  ? "Full 700-Program Directory →"
                  : "Alle 700 Studiengänge (A–Z) →"}
              </Link>
            </div>
          </div>
        </div>

        {/* Sleek Single-Row PDF Dropzone Strip */}
        <div
          id="eigenes-pdf"
          onClick={() => fileInputRef.current?.click()}
          className={`scroll-mt-24 rounded-2xl px-5 py-4 bg-white dark:bg-[#181816] border border-dashed transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-between gap-4 text-left ${
            isDragOver
              ? "border-[#E5322D] bg-rose-50/40 dark:bg-rose-950/20"
              : "border-stone-300 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-600"
          }`}
        >
          <div className="space-y-0.5 text-center sm:text-left">
            <p className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-stone-100">
              {locale === "tr"
                ? "Senin bölümün listede yok mu?"
                : locale === "en"
                ? "Your degree program isn't listed yet?"
                : "Dein Studiengang fehlt noch in der Liste?"}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {locale === "tr"
                ? "Resmi Modulhandbuch PDF veya JSON yedek dosyanı saniyeler içinde ücretsiz tara."
                : locale === "en"
                ? "Scan your faculty's official Modulhandbuch PDF or JSON backup for free."
                : "Lade dein offizielles Modulhandbuch (PDF oder JSON) kostenlos und ohne Login hoch."}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#1C1917] dark:bg-stone-100 hover:bg-[#E5322D] dark:hover:bg-[#E5322D] text-white dark:text-[#1C1917] dark:hover:text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>{t.hero.dropzoneBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
