"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  UploadCloud,
  CheckCircle,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  BookOpen,
  AlertCircle,
  GraduationCap,
  Search,
  X,
  MapPin,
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
  const [activePreviewStep, setActivePreviewStep] = useState<number>(1);
  const [programQuery, setProgramQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | ProgramCategory>("all");
  const [countryFilter, setCountryFilter] = useState<"all" | "DE" | "AT" | "CH">("all");
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categoryCounts = useMemo(() => {
    return {
      all: verifiedPrograms.length,
      informatik: verifiedPrograms.filter((p) => p.category === "informatik").length,
      elektrotechnik: verifiedPrograms.filter((p) => p.category === "elektrotechnik").length,
      maschinenbau: verifiedPrograms.filter((p) => p.category === "maschinenbau").length,
      wing_winfo: verifiedPrograms.filter((p) => p.category === "wing_winfo").length,
      bau_umwelt: verifiedPrograms.filter((p) => p.category === "bau_umwelt").length,
      wirtschaft_recht: verifiedPrograms.filter((p) => p.category === "wirtschaft_recht").length,
      natur_gesundheit: verifiedPrograms.filter((p) => p.category === "natur_gesundheit").length,
    };
  }, [verifiedPrograms]);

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
      className="relative pt-10 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] bg-editorial-grid bg-hero-glow font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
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
        <div className="fixed inset-4 sm:inset-8 z-50 rounded-3xl border-3 border-dashed border-[#E5322D] bg-white/95 dark:bg-[#1A1918]/95 backdrop-blur-md flex flex-col items-center justify-center text-[#E5322D] pointer-events-none transition-all shadow-2xl">
          <UploadCloud className="w-16 h-16 sm:w-20 sm:h-20 mb-3 animate-bounce" />
          <span className="text-xl sm:text-3xl font-black tracking-tight">{t.hero.dropzoneNote}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
        {/* Top Community Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-xs font-extrabold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1C1917] dark:text-white leading-[1.12] max-w-4xl mx-auto">
          {t.hero.slogan}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] max-w-2xl mx-auto leading-relaxed font-normal">
          {t.hero.subtitle}
        </p>

        {/* Editorial Key-Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-3xl mx-auto pt-1">
          {[
            {
              value: `${verifiedPrograms.length}`,
              label:
                locale === "tr"
                  ? "Doğrulanmış Müfredat"
                  : locale === "en"
                  ? "Verified Curricula"
                  : "Verifizierte Curricula",
              accent: "text-[#E5322D]",
            },
            {
              value: "125",
              label:
                locale === "tr"
                  ? "DACH Üniversitesi"
                  : locale === "en"
                  ? "DACH Universities"
                  : "DACH-Hochschulen (DE/AT/CH)",
              accent: "text-[#1C1917] dark:text-white",
            },
            {
              value: "9",
              label:
                locale === "tr"
                  ? "Ücretsiz Öğrenci Aracı"
                  : locale === "en"
                  ? "Free Student Tools"
                  : "Kostenlose Studientools",
              accent: "text-amber-600 dark:text-amber-400",
            },
            {
              value: "0,00 €",
              label:
                locale === "tr"
                  ? "Üyeliksiz & Reklamsız"
                  : locale === "en"
                  ? "No Login & Ad-Free"
                  : "Ohne Login & Werbefrei",
              accent: "text-emerald-600 dark:text-emerald-400",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="px-3 py-2.5 rounded-2xl bg-white/90 dark:bg-[#1A1918]/90 border border-stone-200/90 dark:border-stone-800 shadow-2xs backdrop-blur-xs text-center"
            >
              <p className={`font-mono text-lg sm:text-xl font-black tracking-tight ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 truncate mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* PRIMARY CENTERPIECE: Instant Pre-Verified Programs (0 Sek. Wait!) */}
        <div id="studiengaenge" className="pt-2 text-left space-y-4 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-white">
              <GraduationCap className="w-4 h-4 text-[#E5322D]" />
              <span>
                {locale === "tr"
                  ? `${verifiedPrograms.length} Doğrulanmış Hazır Bölüm — Tıkla ve 0 Saniyede Planla`
                  : locale === "en"
                  ? `${verifiedPrograms.length} Pre-Verified Programs — Click & Plan in 0 Seconds`
                  : `${verifiedPrograms.length} Verifizierte Studiengänge — Klick & 0 Sek. Direktstart`}
              </span>
            </div>
            <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              {locale === "tr"
                ? "✓ Güncel Modulhandbuch & PO kuralları doğrulandı"
                : locale === "en"
                ? "✓ Up-to-date Modulhandbuch & PO rules verified"
                : "✓ Aktuelle Modulhandbücher & PO-Regeln verifiziert"}
            </span>
          </div>

          {/* Search & Filter Controls */}
          <div className="p-3 sm:p-4 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                  className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-[#1C1917] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D]"
                />
                {programQuery && (
                  <button
                    type="button"
                    onClick={() => setProgramQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Country Pills */}
              <div className="flex items-center gap-1 bg-[#FAF9F5] dark:bg-[#141312] p-1 rounded-2xl border border-stone-200 dark:border-stone-700 shrink-0 justify-center">
                {(
                  [
                    { id: "all", label: "DACH" },
                    { id: "DE", label: "🇩🇪 DE" },
                    { id: "AT", label: "🇦🇹 AT" },
                    { id: "CH", label: "🇨🇭 CH" },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCountryFilter(c.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                      countryFilter === c.id
                        ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] shadow-2xs"
                        : "text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      id: "all" as const,
                      label:
                        locale === "tr"
                          ? `Tümü (${categoryCounts.all})`
                          : locale === "en"
                          ? `All (${categoryCounts.all})`
                          : `Alle (${categoryCounts.all})`,
                    },
                    {
                      id: "informatik" as const,
                      label:
                        locale === "tr"
                          ? `💻 Bilgisayar & Yapay Zeka (${categoryCounts.informatik})`
                          : locale === "en"
                          ? `💻 CS & AI (${categoryCounts.informatik})`
                          : `💻 Informatik & KI (${categoryCounts.informatik})`,
                    },
                    {
                      id: "elektrotechnik" as const,
                      label:
                        locale === "tr"
                          ? `⚡ Elektrik & Bilgi Tek. (${categoryCounts.elektrotechnik})`
                          : locale === "en"
                          ? `⚡ Electrical & IT (${categoryCounts.elektrotechnik})`
                          : `⚡ Elektrotechnik & IT (${categoryCounts.elektrotechnik})`,
                    },
                    {
                      id: "maschinenbau" as const,
                      label:
                        locale === "tr"
                          ? `⚙️ Makine & Otomotiv (${categoryCounts.maschinenbau})`
                          : locale === "en"
                          ? `⚙️ MechEng & Automotive (${categoryCounts.maschinenbau})`
                          : `⚙️ Maschinenbau & Fahrzeug (${categoryCounts.maschinenbau})`,
                    },
                    {
                      id: "wing_winfo" as const,
                      label:
                        locale === "tr"
                          ? `📊 Endüstri & İşletme Bilişimi (${categoryCounts.wing_winfo})`
                          : locale === "en"
                          ? `📊 Wing & Bus. Informatics (${categoryCounts.wing_winfo})`
                          : `📊 Wing & WInfo (${categoryCounts.wing_winfo})`,
                    },
                    {
                      id: "bau_umwelt" as const,
                      label:
                        locale === "tr"
                          ? `🏗️ İnşaat & Çevre (${categoryCounts.bau_umwelt})`
                          : locale === "en"
                          ? `🏗️ Civil & Environmental (${categoryCounts.bau_umwelt})`
                          : `🏗️ Bau & Umwelt (${categoryCounts.bau_umwelt})`,
                    },
                    {
                      id: "wirtschaft_recht" as const,
                      label:
                        locale === "tr"
                          ? `💼 İşletme, Hukuk & Finans (${categoryCounts.wirtschaft_recht})`
                          : locale === "en"
                          ? `💼 Business, Law & Finance (${categoryCounts.wirtschaft_recht})`
                          : `💼 BWL, Finance & Recht (${categoryCounts.wirtschaft_recht})`,
                    },
                    {
                      id: "natur_gesundheit" as const,
                      label:
                        locale === "tr"
                          ? `🏛️ Mimarlık, Psikoloji & Yaşam Bil. (${categoryCounts.natur_gesundheit})`
                          : locale === "en"
                          ? `🏛️ Arch., Psych & Life Sci. (${categoryCounts.natur_gesundheit})`
                          : `🏛️ Arch., Psych. & Life Sci. (${categoryCounts.natur_gesundheit})`,
                    },
                  ]
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                      categoryFilter === cat.id
                        ? "bg-[#E5322D] text-white border-[#E5322D] shadow-2xs"
                        : "bg-[#FAF9F5] dark:bg-[#141312] text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-stone-400"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 px-1">
                {locale === "tr"
                  ? `${displayedPrograms.length} / ${filteredPrograms.length} bölüm gösteriliyor`
                  : locale === "en"
                  ? `Showing ${displayedPrograms.length} of ${filteredPrograms.length}`
                  : `${displayedPrograms.length} von ${filteredPrograms.length} angezeigt`}
              </span>
            </div>
          </div>

          {displayedPrograms.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 text-center space-y-2">
              <p className="text-sm font-bold text-stone-700 dark:text-stone-300">
                {locale === "tr"
                  ? "Aramanla eşleşen hazır bölüm bulunamadı — aşağıdaki alandan kendi PDF'ini yükleyebilirsin!"
                  : locale === "en"
                  ? "No matching pre-verified program found — drop your own PDF handbook below!"
                  : "Kein passender Studiengang gefunden — lade einfach dein eigenes PDF-Modulhandbuch direkt darunter hoch!"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setProgramQuery("");
                  setCategoryFilter("all");
                  setCountryFilter("all");
                }}
                className="text-xs font-extrabold text-[#E5322D] hover:underline cursor-pointer"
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
                    className="group text-left p-4 rounded-3xl bg-white dark:bg-[#1A1918] border-2 border-stone-200 dark:border-stone-800 hover:border-[#E5322D] dark:hover:border-[#E5322D] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 active:scale-[0.99]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-[11px] font-extrabold truncate max-w-[62%]">
                          <span className="shrink-0">{countryFlag}</span>
                          <span className="truncate">{prog.universityShort}</span>
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                            {prog.degreeType}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/50">
                            {prog.credits} LP
                          </span>
                        </div>
                      </div>

                      <h2 className="text-sm sm:text-base font-black text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors leading-snug">
                        {prog.degreeShort}
                      </h2>

                      <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed line-clamp-2">
                        {highlightText}
                      </p>

                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-stone-500 dark:text-stone-400 pt-0.5">
                        <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                        <span className="truncate">
                          {prog.city} • {prog.semesters} Sem. • {prog.modulesCount} Mod. • {prog.badge}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2 text-[11px]">
                      <Link
                        href={`/studiengaenge/${prog.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] dark:hover:text-[#E5322D] inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 transition-colors"
                      >
                        <BookOpen className="w-3 h-3 text-stone-400" />
                        <span>Modulhandbuch</span>
                      </Link>
                      <span className="inline-flex items-center gap-1 font-extrabold text-[#E5322D] group-hover:translate-x-0.5 transition-transform shrink-0">
                        <span>
                          {locale === "tr"
                            ? "Planlayıcıda Aç"
                            : locale === "en"
                            ? "Open Planner"
                            : "Im Planer"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Expand All Toggle & Hochschulen Link */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {!isFiltered && verifiedPrograms.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllPrograms((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white dark:bg-[#1A1918] border border-stone-300 dark:border-stone-700 hover:border-[#E5322D] text-xs font-extrabold text-[#1C1917] dark:text-white shadow-2xs transition-all cursor-pointer"
              >
                {showAllPrograms ? (
                  <>
                    <ChevronUp className="w-4 h-4 text-[#E5322D]" />
                    <span>
                      {locale === "tr"
                        ? "Öne çıkan 6 bölümü göster"
                        : locale === "en"
                        ? "Show top 6 featured programs"
                        : "Weniger anzeigen (Top 6)"}
                    </span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 text-[#E5322D]" />
                    <span>
                      {locale === "tr"
                        ? `Tüm ${verifiedPrograms.length} doğrulanmış bölümü göster`
                        : locale === "en"
                        ? `Show all ${verifiedPrograms.length} verified programs`
                        : `Alle ${verifiedPrograms.length} verifizierten Studiengänge anzeigen`}
                    </span>
                  </>
                )}
              </button>
            )}
            <Link
              href="/hochschulen"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors"
            >
              <span>
                {locale === "tr"
                  ? "Tüm 125 DACH Üniversitesi Rehberi →"
                  : locale === "en"
                  ? "Browse all 125 DACH university guides →"
                  : "Alle 125 DACH-Hochschul-Guides ansehen →"}
              </span>
            </Link>
            <Link
              href="/studiengaenge"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors"
            >
              <span>
                {locale === "tr"
                  ? "700 Bölüm Dizini & Modül Planları →"
                  : locale === "en"
                  ? "700 Degree Programs & Module Plans →"
                  : "700 Studiengänge & Curricula →"}
              </span>
            </Link>
          </div>
        </div>

        {/* SECONDARY OPTION: Custom Modulhandbuch PDF / JSON Import (Free & Honest) */}
        <div id="eigenes-pdf" className="pt-1 scroll-mt-24">
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-3xl p-5 sm:p-6 bg-white/80 dark:bg-[#1A1918]/90 border-2 border-dashed transition-all cursor-pointer hover:shadow-md group ${
              isDragOver
                ? "border-[#E5322D] bg-rose-50/40 dark:bg-rose-950/20"
                : "border-stone-300 dark:border-stone-700 hover:border-[#1C1917] dark:hover:border-stone-500"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div className="space-y-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1C1917] dark:text-white">
                  <UploadCloud className="w-4 h-4 text-[#E5322D]" />
                  <span>
                    {locale === "tr"
                      ? "Senin bölümün henüz listede yok mu?"
                      : locale === "en"
                      ? "Your degree program isn't listed yet?"
                      : "Dein Studiengang fehlt noch in der Liste?"}
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {locale === "tr"
                    ? "Kendi üniversitenin resmi Modulhandbuch (PDF) veya yedek (JSON) dosyasını ücretsiz tara."
                    : locale === "en"
                    ? "Scan your faculty's official Modulhandbuch (PDF) or backup (JSON) file for free."
                    : "Lade dein offizielles Modulhandbuch (PDF oder JSON) rein – KI-Extraktion kostenlos & ohne Login."}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-[#1C1917] dark:bg-white hover:bg-[#E5322D] dark:hover:bg-[#E5322D] text-white dark:text-[#1C1917] dark:hover:text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{t.hero.dropzoneBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Direct Access: Free Student Tools Pill Bar */}
        <div className="pt-1 space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {locale === "tr"
              ? "Hızlı Erişim: Ücretsiz Öğrenci Araçları"
              : locale === "en"
              ? "Direct Access: Free Student Calculators & Guides"
              : "Direktzugriff: Kostenlose Studientools"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { href: "/vergleich", label: "⚖️ Uni-Vergleich" },
              { href: "/master-check", label: "🎓 Master-Check (300 ECTS)" },
              { href: "/abschlussnoten-rechner", label: "🎯 Wunschnoten-Simulator" },
              { href: "/notenumrechner", label: "🌍 Bayerische Formel" },
              { href: "/bafoeg-check", label: "🛡️ BAföG & 20h-Check" },
              { href: "/gehaltsrechner", label: "💶 IG Metall Gehaltsrechner" },
              { href: "/vorlagen", label: "📄 Prüfungsamt-Vorlagen (PDF)" },
              { href: "/lexikon", label: "📖 PO-Lexikon (50 Begriffe)" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] hover:text-[#E5322D] text-xs font-bold text-stone-700 dark:text-stone-300 shadow-2xs transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Minimalist Trust Points */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs text-stone-600 dark:text-stone-400">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <CheckCircle className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustBologna}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustPrereqs}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustAudit}</span>
          </div>
        </div>

        {/* Real-Life Product Proof Card ("Vorher vs. Nachher") */}
        <div className="pt-6 sm:pt-10 text-left">
          <div className="rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden transition-all">
            <div className="px-5 sm:px-7 py-4 border-b border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-[#201E1C] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80 inline-block" />
                <span className="ml-2 text-xs font-mono font-medium text-stone-500 dark:text-stone-400">
                  {t.hero.previewHeading || "Vorher vs. Nachher"}
                </span>
              </div>
              <div className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                Klicke rechts auf ein Modul zum Vergleichen
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800">
              {/* Left: Bureaucratic PDF */}
              <div className="p-5 sm:p-6 space-y-3 bg-stone-50/30 dark:bg-[#161514] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
                    <span className="flex items-center gap-1.5 font-bold text-stone-700 dark:text-stone-300">
                      <BookOpen className="w-3.5 h-3.5 text-stone-400" />
                      {t.hero.previewPdfTitle}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-200/70 dark:bg-stone-800 text-[11px] font-bold">
                      {activePreviewStep === 1
                        ? "Seite 42 / 148"
                        : activePreviewStep === 2
                        ? "Seite 84 / 148"
                        : "Seite 119 / 148"}
                    </span>
                  </div>

                  {activePreviewStep === 1 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: MAT-HM1</span>
                        <span>PO / B.Sc.</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Höhere Mathematik I (Lineare Algebra & Analysis I)
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        9 ECTS • Turnus: Nur im Wintersemester (WiSe) • Pflichtmodul
                      </p>
                      <div className="p-2 rounded bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-[10px] text-stone-700 dark:text-stone-300">
                        <strong>Verwendbarkeit gem. §6:</strong> Basismodul für Höhere Mathematik II sowie alle quantitativen Vertiefungsmodule.
                      </div>
                    </div>
                  )}

                  {activePreviewStep === 2 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: MAT-HM2</span>
                        <span>PO / B.Sc.</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Höhere Mathematik II (Differentialgleichungen & Vektoranalysis)
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        9 ECTS • Turnus: Nur im Sommersemester (SoSe)
                      </p>
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-[10px] text-amber-800 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>Zulassungsvoraussetzung gem. §8 Abs. 2:</strong> Bestehen der Modulprüfung &quot;Höhere Mathematik I&quot;.
                        </span>
                      </div>
                    </div>
                  )}

                  {activePreviewStep === 3 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: INF-WP-DL</span>
                        <span>Wahlpflicht A</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Deep Learning & Neuronale Netze
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        6 ECTS • Turnus: SoSe • Schwerpunkt: KI & Data Science
                      </p>
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-[10px] text-amber-800 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>Voraussetzung gem. §11:</strong> Erfolgreicher Abschluss von &quot;Höhere Mathematik II&quot;.
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-stone-500 dark:text-stone-400 pt-2">
                  Statt hunderte Seiten nach Paragraphen zu durchsuchen, zeigt dir KarriereBuch jede Kette interaktiv an.
                </p>
              </div>

              {/* Right: Interactive Chain Preview */}
              <div className="p-5 sm:p-6 space-y-3 bg-white dark:bg-[#1A1918]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5322D]" />
                    {t.hero.previewAppTitle}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {t.hero.previewAppBadge}
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div
                    onClick={() => setActivePreviewStep(1)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 1
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">1. Höhere Mathematik I</p>
                        <p className="text-[10px] text-stone-500">9 ECTS • 1. Sem (WiSe) • Bestanden (1,7)</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Erfüllt</span>
                  </div>

                  <div className="flex justify-center">
                    <span className="text-[10px] font-mono text-stone-400">↓ schaltet frei</span>
                  </div>

                  <div
                    onClick={() => setActivePreviewStep(2)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 2
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-[#E5322D] text-white flex items-center justify-center text-[10px] font-bold">2</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">2. Höhere Mathematik II</p>
                        <p className="text-[10px] text-stone-500">9 ECTS • 2. Sem (Nur SoSe)</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                      Keine Wartezeit
                    </span>
                  </div>

                  <div className="flex justify-center">
                    <span className="text-[10px] font-mono text-stone-400">↓ schaltet frei</span>
                  </div>

                  <div
                    onClick={() => setActivePreviewStep(3)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 3
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">3. Deep Learning & Neuronale Netze</p>
                        <p className="text-[10px] text-stone-500">6 ECTS • Wahlpflicht A • ✨ KI-Karrierepfad</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300">
                      Top-Match
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectVerifiedProgram("tu-dortmund-inf-bsc")}
                    className="w-full py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-[#22201E] hover:bg-[#E5322D] hover:text-white dark:hover:bg-[#E5322D] text-stone-800 dark:text-stone-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer group/btn"
                  >
                    <span>Diesen Studienplan live im Graphen öffnen</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E5322D] group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-7 py-3.5 border-t border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-[#201E1C] grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="font-mono text-xs sm:text-sm font-black text-[#1C1917] dark:text-white">0 Sek.</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">Direktstart ohne Login</p>
              </div>
              <div className="border-x border-stone-200 dark:border-stone-800 px-2">
                <p className="font-mono text-xs sm:text-sm font-black text-[#E5322D]">WiSe & SoSe</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">Automatischer Turnus-Check</p>
              </div>
              <div>
                <p className="font-mono text-xs sm:text-sm font-black text-[#1C1917] dark:text-white">0,00 €</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">100% kostenlos für Studierende</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
