"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  AI_ROLE_CATEGORIES,
  AiCareerRole,
  HubLocale,
  RoleCategoryId,
  pickText,
} from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import {
  JOB_TYPE_FILTERS,
  getPrimaryJobTypeLabel,
  getRoleJobTypes,
  type JobTypeId,
} from "@/lib/jobTypeClassifier";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";
import { localizeBadge, localizeSalaryText } from "@/lib/roleLocalization";

interface BerufeDirectoryClientProps {
  roles: AiCareerRole[];
}

type SortKey = "default" | "risk_desc" | "resilience_desc";

const COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    h1Main: string;
    h1Italic: string;
    subtitle: string;
    ctaCheck: string;
    ctaHub: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortDefault: string;
    sortRisk: string;
    sortResilience: string;
    colRole: string;
    colField: string;
    colRisk: string;
    colSalary: string;
    emptyPrefix: string;
    resetFilter: string;
  }
> = {
  de: {
    eyebrow: "DACH-Index 2026 · Berufe",
    h1Main: "Ersetzt KI deinen Beruf — ",
    h1Italic: "oder nur die falschen Aufgaben?",
    subtitle:
      "Jeder Report zerlegt einen Beruf in reale Wochenaufgaben, Automatisierungs-Risiko, konkrete Tools, DACH-Gehaltspotenzial und einen 90-Tage-Praxisplan.",
    ctaCheck: "Eigene Aufgaben prüfen",
    ctaHub: "90-Tage-Hub öffnen →",
    searchPlaceholder: "Beruf oder Fachrichtung filtern (z. B. Arzt, SAP, Bau, Text)...",
    sortLabel: "Sortierung:",
    sortDefault: "Empfohlen",
    sortRisk: "Höchstes KI-Risiko zuerst",
    sortResilience: "Höchste Resilienz zuerst",
    colRole: "Beruf",
    colField: "Bereich",
    colRisk: "KI-Anteil",
    colSalary: "AI-Ready Gehalt",
    emptyPrefix: "Keine passenden Berufe für",
    resetFilter: "Filter zurücksetzen",
  },
  en: {
    eyebrow: "DACH Index 2026 · Roles",
    h1Main: "Will AI replace your job — ",
    h1Italic: "or just the wrong tasks?",
    subtitle:
      "Every report breaks a role down into real weekly tasks, automation exposure, specific AI tools, DACH compensation uplift, and a 90-day transition plan.",
    ctaCheck: "Analyze your own tasks",
    ctaHub: "Open 90-Day Hub →",
    searchPlaceholder: "Filter by role or field (e.g. Doctor, SAP, Finance, Law)...",
    sortLabel: "Sort:",
    sortDefault: "Recommended",
    sortRisk: "Highest AI exposure first",
    sortResilience: "Highest resilience first",
    colRole: "Role",
    colField: "Category",
    colRisk: "AI Share",
    colSalary: "AI-Ready Pay",
    emptyPrefix: "No matching roles found for",
    resetFilter: "Reset filters",
  },
  tr: {
    eyebrow: "DACH Endeksi 2026 · Meslekler",
    h1Main: "Yapay zeka mesleğini mi — ",
    h1Italic: "yoksa sadece yanlış görevleri mi bitiriyor?",
    subtitle:
      "Her rapor bir mesleği gerçek haftalık görevlere, otomasyon riskine, somut araçlara, DACH maaş potansiyeline ve 90 günlük uygulama planına ayırır.",
    ctaCheck: "Kendi görevlerini analiz et",
    ctaHub: "90 Günlük Hub'ı Aç →",
    searchPlaceholder: "Meslek veya alan filtrele (örn. Avukat, Doktor, SAP, İnşaat)...",
    sortLabel: "Sıralama:",
    sortDefault: "Önerilen",
    sortRisk: "Önce en yüksek AI riski",
    sortResilience: "Önce en yüksek dayanıklılık",
    colRole: "Meslek",
    colField: "Alan",
    colRisk: "AI Payı",
    colSalary: "AI-Ready Maaş",
    emptyPrefix: "Eşleşen meslek bulunamadı:",
    resetFilter: "Filtreyi sıfırla",
  },
};

export function BerufeDirectoryClient({ roles }: BerufeDirectoryClientProps) {
  const [locale, setLocale] = useState<HubLocale>("de");
  const [category, setCategory] = useState<RoleCategoryId | "all">("all");
  const [jobType, setJobType] = useState<JobTypeId>("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("default");

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== "de") {
      setLocale(saved);
    }
  }, []);

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const c = COPY[locale];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = roles.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (jobType !== "all" && !getRoleJobTypes(r).includes(jobType)) return false;
      if (!q) return true;
      const hay = `${r.title.de} ${r.title.en} ${r.title.tr} ${r.shortSummary.de} ${r.shortSummary.en} ${r.shortSummary.tr} ${r.badge} ${localizeBadge(r.badge, locale)} ${getPrimaryJobTypeLabel(r, locale)} ${r.slug}`.toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === "risk_desc") {
      return [...list].sort((a, b) => b.baseAutomationRisk - a.baseAutomationRisk);
    }
    if (sortBy === "resilience_desc") {
      return [...list].sort((a, b) => a.baseAutomationRisk - b.baseAutomationRisk);
    }
    return list;
  }, [roles, category, jobType, query, sortBy, locale]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        activePath="/berufe"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Clean Editorial Header */}
        <section className="max-w-2xl space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.eyebrow} · {roles.length}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-[#141413] dark:text-white">
            {c.h1Main}
            <span className="italic text-stone-500 dark:text-stone-400">
              {c.h1Italic}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {c.subtitle}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
            <Link
              href="/#check"
              className="px-5 py-2.5 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>{c.ctaCheck}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/hub"
              className="font-medium text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              {c.ctaHub}
            </Link>
          </div>
        </section>

        <section className="space-y-6">
          {/* Quiet Editorial Controls: Search + Category Underline Tabs + Sort */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={c.searchPlaceholder}
                  className="w-full h-10 pl-9 pr-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm text-[#141413] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-stone-400 font-mono">{c.sortLabel}</span>
                <select
                  aria-label={c.sortLabel}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="h-9 px-2.5 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-xs font-medium text-[#141413] dark:text-white cursor-pointer focus:outline-none focus:border-[#141413]"
                >
                  <option value="default">
                    {c.sortDefault} ({filtered.length})
                  </option>
                  <option value="risk_desc">{c.sortRisk}</option>
                  <option value="resilience_desc">{c.sortResilience}</option>
                </select>
              </div>
            </div>

            {/* Clean Category Underline Tabs */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-stone-200 dark:border-stone-800 text-xs">
              {AI_ROLE_CATEGORIES.map((cat) => {
                const count =
                  cat.id === "all"
                    ? roles.length
                    : roles.filter((r) => r.category === cat.id).length;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`pb-2.5 -mb-px border-b-2 transition-colors cursor-pointer ${
                      active
                        ? "border-[#141413] dark:border-white text-[#141413] dark:text-white font-semibold"
                        : "border-transparent text-stone-500 hover:text-[#141413] dark:hover:text-white"
                    }`}
                  >
                    {pickText(cat.label, locale)}{" "}
                    <span className="font-mono text-[11px] text-stone-400">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* JobTyp Filter Pills (Vollzeit, Werkstudent, Trainee, IHK/Dual, Lead, Freelance) */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 mr-1.5">
                {locale === "tr" ? "Çalışma Tipi:" : locale === "en" ? "Job Type:" : "JobTyp:"}
              </span>
              {JOB_TYPE_FILTERS.map((jt) => {
                const id = jt.id;
                const active = jobType === id;
                const count =
                  id === "all"
                    ? roles.length
                    : roles.filter((r) => getRoleJobTypes(r).includes(id)).length;
                return (
                  <button
                    key={jt.id}
                    type="button"
                    onClick={() => setJobType(jt.id)}
                    className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100 font-medium"
                        : "bg-white dark:bg-[#171715] border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400"
                    }`}
                  >
                    {pickText(jt.label, locale)}{" "}
                    <span className="font-mono text-[10px] opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Financial-Times Style Role Index Table */}
          <div className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
            <div className="hidden md:grid md:grid-cols-12 py-3 text-[11px] font-mono uppercase tracking-wider text-stone-400">
              <span className="col-span-5">{c.colRole}</span>
              <span className="col-span-2">{c.colField}</span>
              <span className="col-span-2 text-right">{c.colRisk}</span>
              <span className="col-span-2 text-right">{c.colSalary}</span>
              <span className="col-span-1" />
            </div>

            {filtered.length === 0 ? (
              <div className="py-10 text-center text-sm text-stone-500">
                {c.emptyPrefix} „{query}“.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                    setJobType("all");
                  }}
                  className="text-[#D92D20] underline underline-offset-4 ml-1 cursor-pointer"
                >
                  {c.resetFilter}
                </button>
              </div>
            ) : (
              filtered.map((role) => (
                <Link
                  key={role.slug}
                  href={`/berufe/${role.slug}`}
                  className="group py-4 md:grid md:grid-cols-12 gap-4 items-center flex flex-col md:flex-row hover:bg-stone-100/70 dark:hover:bg-stone-900/50 -mx-3 px-3 rounded-lg transition-colors"
                >
                  <div className="md:col-span-5 space-y-0.5 w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-medium text-[#141413] dark:text-white group-hover:text-[#D92D20] transition-colors">
                        {pickText(role.title, locale)}
                      </h2>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-900 text-stone-500">
                        {getPrimaryJobTypeLabel(role, locale)}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                      {pickText(role.shortSummary, locale)}
                    </p>
                  </div>

                  <div className="md:col-span-2 text-xs font-mono text-stone-400 w-full md:w-auto">
                    {localizeBadge(role.badge, locale)}
                  </div>

                  <div className="md:col-span-2 md:text-right font-mono text-xs w-full md:w-auto flex md:block justify-between">
                    <span className="md:hidden text-stone-400">{c.colRisk}</span>
                    <span
                      className={
                        role.baseAutomationRisk >= 60
                          ? "text-[#D92D20] font-medium"
                          : "text-stone-600 dark:text-stone-300"
                      }
                    >
                      {role.baseAutomationRisk}%
                    </span>
                  </div>

                  <div className="md:col-span-2 md:text-right font-mono text-xs w-full md:w-auto flex md:block justify-between">
                    <span className="md:hidden text-stone-400">{c.colSalary}</span>
                    <span>
                      <strong className="text-[#141413] dark:text-white font-medium">
                        {localizeSalaryText(role.dachSalaryAiReady, locale)}
                      </strong>{" "}
                      <span className="text-stone-400">{role.salaryUpliftPct}</span>
                    </span>
                  </div>

                  <div className="hidden md:flex md:col-span-1 justify-end text-stone-400 group-hover:text-[#D92D20] transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
