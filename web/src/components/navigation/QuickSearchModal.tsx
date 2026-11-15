"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Calculator,
  FileText,
  Globe,
  GraduationCap,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";

export interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProgramInPlanner?: (slug: string) => void;
}

type SearchTab = "all" | "tools" | "programs" | "universities" | "lexikon";

interface StaticToolEntry {
  href: string;
  title: string;
  subtitle: string;
  badge: string;
  keywords: string;
  icon: "book" | "uni" | "compare" | "master" | "calc" | "target" | "globe" | "shield" | "salary" | "doc" | "lexikon";
}

const STUDENT_TOOLS: StaticToolEntry[] = [
  {
    href: "/studiengaenge",
    title: "700 Studiengänge & Modulhandbücher (Verzeichnis)",
    subtitle: "Alle DACH Bachelor- & Master-Curricula durchsuchen & filtern",
    badge: "700 Curricula",
    keywords: "studiengaenge verzeichnis katalog modulhandbuch bachelor master dachects",
    icon: "book",
  },
  {
    href: "/hochschulen",
    title: "125 DACH-Hochschulen & Universitäts-Guides",
    subtitle: "TUM, RWTH, ETH, KIT, Uni Mannheim, TU Wien, HPI u. v. m.",
    badge: "125 Hochschulen",
    keywords: "hochschulen universitaeten fh dach tum rwth kit eth wien berlin mannheim",
    icon: "uni",
  },
  {
    href: "/vergleich",
    title: "Studiengangs- & Uni-Vergleich",
    subtitle: "2–3 Curricula nebeneinander: ECTS, GOP/STEOP, Praxisanteil & Gehalt",
    badge: "Vergleich",
    keywords: "vergleich tum vs rwth uni vs fh praxissemester engpass",
    icon: "compare",
  },
  {
    href: "/master-check",
    title: "Master-Zulassungs- & 300-ECTS-Check",
    subtitle: "Auflagen-Risiko in Mathe/Informatik & 180+90=270 ECTS-Bilanz",
    badge: "Bologna 300 ECTS",
    keywords: "master zulassung check auflagen 300 ects 270 luecke mathe informatik",
    icon: "master",
  },
  {
    href: "/rechner",
    title: "ECTS- & Notendurchschnitt-Rechner",
    subtitle: "Gewichtete Note, Workload in Stunden & Semester-Planer",
    badge: "Noten & ECTS",
    keywords: "ects rechner notendurchschnitt gewichtet workload stunden",
    icon: "calc",
  },
  {
    href: "/abschlussnoten-rechner",
    title: "Wunschnote & Abschlussnoten-Simulator",
    subtitle: "Benötigter Rest-Schnitt, Thesis-Hebel & Streichnoten-Regel",
    badge: "Zielnote",
    keywords: "wunschnote abschlussnote thesis hebel streichnote schnitt verbessern",
    icon: "target",
  },
  {
    href: "/notenumrechner",
    title: "Auslandsnoten-Rechner (Bayerische Formel)",
    subtitle: "14 Länder (CH, AT, US, UK, TR, FR, IT) & Erasmus-ECTS-Schnitt",
    badge: "14 Länder",
    keywords: "bayerische formel auslandsnote umrechnen erasmus gpa us uk ch tr",
    icon: "globe",
  },
  {
    href: "/bafoeg-check",
    title: "BAföG-Check, Werkstudent (20h) & KVdS",
    subtitle: "Formblatt 5 nach 4. Semester, Flexibilitätssemester & 556 € Minijob",
    badge: "BAföG & 20h",
    keywords: "bafoeg formblatt 5 4 semester flexibilitaetssemester werkstudent 20h 556 minijob kvds",
    icon: "shield",
  },
  {
    href: "/gehaltsrechner",
    title: "IG Metall & DACH Einstiegsgehalt-Rechner",
    subtitle: "Tarifgruppen EG 9–15, Bundesländer & Master-ROI-Amortisation",
    badge: "Gehalt & ROI",
    keywords: "gehalt einstiegsgehalt ig metall eg13 master bachelor amortisation schweiz",
    icon: "salary",
  },
  {
    href: "/vorlagen",
    title: "Prüfungsamt- & Thesis-Vorlagen (DIN-5008 PDF)",
    subtitle: "8 Muster-Anträge: Klausureinsicht, Fristverlängerung, Härtefall & Attest",
    badge: "DIN-5008 PDF",
    keywords: "vorlagen pruefungsamt muster klausureinsicht haertefall drittversuch attest pdf",
    icon: "doc",
  },
  {
    href: "/lexikon",
    title: "Bologna- & Prüfungsordnungs-Lexikon (50 Begriffe)",
    subtitle: "GOP, STEOP, Turnus, Wahlpflicht, Freiversuch & Klausureinsicht",
    badge: "50 Begriffe",
    keywords: "lexikon gop steop turnus freiversuch wahlpflicht pruefungsordnung",
    icon: "lexikon",
  },
];

function renderToolIcon(kind: StaticToolEntry["icon"]) {
  switch (kind) {
    case "book":
      return <BookOpen className="w-4 h-4" />;
    case "uni":
      return <GraduationCap className="w-4 h-4" />;
    case "compare":
      return <ArrowLeftRight className="w-4 h-4" />;
    case "master":
      return <Scale className="w-4 h-4" />;
    case "calc":
      return <Calculator className="w-4 h-4" />;
    case "target":
      return <Target className="w-4 h-4" />;
    case "globe":
      return <Globe className="w-4 h-4" />;
    case "shield":
      return <ShieldCheck className="w-4 h-4" />;
    case "salary":
      return <TrendingUp className="w-4 h-4" />;
    case "doc":
      return <FileText className="w-4 h-4" />;
    default:
      return <Sparkles className="w-4 h-4" />;
  }
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onSelectProgramInPlanner,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<SearchTab>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedTools = useMemo(() => {
    const list = !normalizedQuery
      ? STUDENT_TOOLS
      : STUDENT_TOOLS.filter((tool) =>
          `${tool.title} ${tool.subtitle} ${tool.badge} ${tool.keywords}`
            .toLowerCase()
            .includes(normalizedQuery)
        );
    return activeTab === "tools" ? list.slice(0, 20) : list.slice(0, 6);
  }, [normalizedQuery, activeTab]);

  const matchedPrograms = useMemo(() => {
    const list = !normalizedQuery
      ? VERIFIED_PROGRAMS
      : VERIFIED_PROGRAMS.filter((p) =>
          `${p.shortLabel} ${p.universityShort} ${p.degreeShort} ${p.city} ${p.badge} ${p.degreeType} ${p.highlightsDe}`
            .toLowerCase()
            .includes(normalizedQuery)
        );
    return activeTab === "programs" ? list.slice(0, 20) : list.slice(0, 8);
  }, [normalizedQuery, activeTab]);

  const matchedUniversities = useMemo(() => {
    const list = !normalizedQuery
      ? SEO_UNIVERSITIES
      : SEO_UNIVERSITIES.filter((u) =>
          `${u.university} ${u.shortUni} ${u.city} ${u.program} ${u.degrees.join(" ")}`
            .toLowerCase()
            .includes(normalizedQuery)
        );
    return activeTab === "universities" ? list.slice(0, 20) : list.slice(0, 6);
  }, [normalizedQuery, activeTab]);

  const matchedLexikon = useMemo(() => {
    const list = !normalizedQuery
      ? LEXIKON_TERMS
      : LEXIKON_TERMS.filter((l) =>
          `${l.term} ${l.shortTitle} ${l.category} ${l.definitionSummary}`
            .toLowerCase()
            .includes(normalizedQuery)
        );
    return activeTab === "lexikon" ? list.slice(0, 20) : list.slice(0, 6);
  }, [normalizedQuery, activeTab]);

  if (!isOpen) return null;

  const totalVisible =
    (activeTab === "all" || activeTab === "tools" ? matchedTools.length : 0) +
    (activeTab === "all" || activeTab === "programs" ? matchedPrograms.length : 0) +
    (activeTab === "all" || activeTab === "universities" ? matchedUniversities.length : 0) +
    (activeTab === "all" || activeTab === "lexikon" ? matchedLexikon.length : 0);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 pt-12 sm:pt-20 animate-in fade-in duration-100"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Globale Suche"
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden flex flex-col max-h-[82dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 dark:border-stone-800 space-y-3">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5322D] absolute left-3.5 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suche nach Studiengang, Uni, BAföG, Bayerische Formel, GOP, STEOP..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-sm font-medium text-[#1C1917] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Suche zurücksetzen"
                className="absolute right-3 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                aria-label="Schließen"
                className="absolute right-3 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "Alle" },
                { id: "tools", label: "Tools (11)" },
                { id: "programs", label: `Studiengänge (${VERIFIED_PROGRAMS.length})` },
                { id: "universities", label: `Hochschulen (${SEO_UNIVERSITIES.length})` },
                { id: "lexikon", label: `Lexikon (${LEXIKON_TERMS.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#E5322D] text-white"
                    : "bg-[#FAF9F5] dark:bg-[#22201E] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:border-[#E5322D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Results */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 flex-1">
          {totalVisible === 0 && (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-bold text-stone-700 dark:text-stone-300">
                Keine direkten Treffer für &ldquo;{query}&rdquo;.
              </p>
              <Link
                href={`/studiengaenge?q=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5322D] hover:underline"
              >
                <span>In allen {VERIFIED_PROGRAMS.length} Studiengängen suchen</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Tools Section */}
          {(activeTab === "all" || activeTab === "tools") && matchedTools.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400 px-1">
                Studientools &amp; Verzeichnisse
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedTools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    onClick={onClose}
                    className="group p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex items-start gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-[#E5322D] flex items-center justify-center shrink-0">
                      {renderToolIcon(tool.icon)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <p className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] truncate">
                          {tool.title}
                        </p>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 shrink-0">
                          {tool.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                        {tool.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Programs Section */}
          {(activeTab === "all" || activeTab === "programs") && matchedPrograms.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Verifizierte Studiengänge
                </span>
                <Link
                  href={
                    normalizedQuery
                      ? `/studiengaenge?q=${encodeURIComponent(query)}`
                      : "/studiengaenge"
                  }
                  onClick={onClose}
                  className="text-[11px] font-bold text-[#E5322D] hover:underline"
                >
                  Alle ansehen →
                </Link>
              </div>
              <div className="space-y-1.5">
                {matchedPrograms.map((prog) => (
                  <div
                    key={prog.slug}
                    className="p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <Link
                      href={`/studiengaenge/${prog.slug}`}
                      onClick={onClose}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="flex items-center gap-2 text-[10px] font-bold text-stone-500">
                        <span className="uppercase">{prog.universityShort}</span>
                        <span>•</span>
                        <span>{prog.city} ({prog.country})</span>
                        <span>•</span>
                        <span>{prog.credits} ECTS</span>
                      </div>
                      <p className="text-xs sm:text-sm font-black text-[#1C1917] dark:text-white group-hover:text-[#E5322D] truncate">
                        {prog.degreeShort}
                      </p>
                    </Link>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Link
                        href={`/studiengaenge/${prog.slug}`}
                        onClick={onClose}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] text-[11px] font-bold text-stone-700 dark:text-stone-200 transition-colors"
                      >
                        Modulhandbuch
                      </Link>
                      {onSelectProgramInPlanner ? (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProgramInPlanner(prog.slug);
                            onClose();
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Zap className="w-3 h-3" />
                          <span>Live-Planer</span>
                        </button>
                      ) : (
                        <Link
                          href={`/?program=${prog.slug}`}
                          onClick={onClose}
                          className="px-2.5 py-1.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-[11px] font-extrabold inline-flex items-center gap-1 transition-colors"
                        >
                          <Zap className="w-3 h-3" />
                          <span>Live-Planer</span>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Universities Section */}
          {(activeTab === "all" || activeTab === "universities") &&
            matchedUniversities.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Hochschul-Guides (DACH)
                  </span>
                  <Link
                    href={
                      normalizedQuery
                        ? `/hochschulen?q=${encodeURIComponent(query)}`
                        : "/hochschulen"
                    }
                    onClick={onClose}
                    className="text-[11px] font-bold text-[#E5322D] hover:underline"
                  >
                    Alle {SEO_UNIVERSITIES.length} Hochschulen →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchedUniversities.map((uni) => (
                    <Link
                      key={uni.slug}
                      href={`/hochschulen/${uni.slug}`}
                      onClick={onClose}
                      className="group p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold text-stone-500">
                        <span>{uni.shortUni}</span>
                        <span>{uni.city}</span>
                      </div>
                      <p className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] truncate mt-0.5">
                        {uni.program}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          {/* Lexikon Section */}
          {(activeTab === "all" || activeTab === "lexikon") && matchedLexikon.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Bologna &amp; Prüfungsordnungs-Lexikon
                </span>
                <Link
                  href="/lexikon"
                  onClick={onClose}
                  className="text-[11px] font-bold text-[#E5322D] hover:underline"
                >
                  Alle {LEXIKON_TERMS.length} Begriffe →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedLexikon.map((term) => (
                  <Link
                    key={term.slug}
                    href={`/lexikon/${term.slug}`}
                    onClick={onClose}
                    className="group p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all"
                  >
                    <span className="text-[10px] font-extrabold uppercase text-[#E5322D]">
                      {term.category}
                    </span>
                    <p className="text-xs font-extrabold text-[#1C1917] dark:text-white group-hover:text-[#E5322D] truncate mt-0.5">
                      {term.term}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Hint */}
        <div className="px-4 py-2.5 border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] flex items-center justify-between text-[11px] text-stone-500">
          <span>Direktsuche über {VERIFIED_PROGRAMS.length} Studiengänge, {SEO_UNIVERSITIES.length} Unis &amp; {LEXIKON_TERMS.length} Ratgeber</span>
          <span className="font-mono hidden sm:inline">ESC zum Schließen</span>
        </div>
      </div>
    </div>
  );
}
