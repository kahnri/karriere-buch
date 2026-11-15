import React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Calculator,
  FileText,
  Globe,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export interface StudentToolsDockProps {
  currentPath?: string;
  programSlug?: string;
  universityShort?: string;
  degreeShort?: string;
  isBachelor?: boolean;
}

const LEXIKON_QUICK_LINKS = [
  {
    href: "/lexikon/gop-grundlagen-orientierungspruefung-bayern",
    label: "GOP & Orientierungsprüfung",
  },
  {
    href: "/lexikon/steop-studieneingangsphase-oesterreich",
    label: "STEOP Österreich",
  },
  {
    href: "/lexikon/300-ects-regel-master-zulassung",
    label: "300-ECTS-Regel Master",
  },
  {
    href: "/lexikon/klausureinsicht-tipps-punkte-holen",
    label: "Klausureinsicht Tipps",
  },
  {
    href: "/lexikon/drittversuch-nicht-bestanden-haertefallantrag",
    label: "Drittversuch & Härtefallantrag",
  },
  {
    href: "/lexikon/modulhandbuch-richtig-lesen",
    label: "Modulhandbuch richtig lesen",
  },
];

export function StudentToolsDock({
  currentPath,
  programSlug,
  universityShort,
  degreeShort,
  isBachelor,
}: StudentToolsDockProps) {
  const showMasterCheckForProgram = isBachelor !== false;

  const tools = [
    {
      path: "/vergleich",
      href: programSlug ? `/vergleich?a=${programSlug}` : "/vergleich",
      badge: "700 Curricula",
      title: "Studiengangs- & Uni-Vergleich",
      description:
        "Direktvergleich: ECTS, GOP/STEOP, Praxisanteil & Gehalt",
      badgeClass:
        "text-[#E5322D] bg-rose-50 dark:bg-rose-950/50 border-rose-200/70 dark:border-rose-800/60",
      icon: ArrowLeftRight,
      cta: programSlug ? "Jetzt vergleichen" : "Vergleich starten",
    },
    {
      path: "/master-check",
      href:
        programSlug && showMasterCheckForProgram
          ? `/master-check?bachelor=${programSlug}`
          : "/master-check",
      badge: "Bologna-Check",
      title: "Master-Zulassungs- & 300-ECTS-Check",
      description:
        "Auflagen-Risiko in Mathe/Info & 180+90=270 ECTS Lücke prüfen",
      badgeClass:
        "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/70 dark:border-emerald-800/60",
      icon: Scale,
      cta: "Master-Check öffnen",
    },
    {
      path: "/abschlussnoten-rechner",
      href: "/abschlussnoten-rechner",
      badge: "Zielnote",
      title: "Wunschnote & Abschlussnoten-Simulator",
      description:
        "Benötigter Rest-Schnitt, Thesis-Hebel & Streichnoten berechnen",
      badgeClass:
        "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border-rose-200/70 dark:border-rose-800/60",
      icon: Target,
      cta: "Zielnote simulieren",
    },
    {
      path: "/rechner",
      href: "/rechner",
      badge: "ECTS & Workload",
      title: "ECTS- & Notendurchschnitt-Rechner",
      description:
        "Gewichtete Gesamtnote, Wochenstunden & Semester-Tracker",
      badgeClass:
        "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200/70 dark:border-amber-800/60",
      icon: Calculator,
      cta: "Notenschnitt berechnen",
    },
    {
      path: "/notenumrechner",
      href: "/notenumrechner",
      badge: "14 Länder",
      title: "Auslandsnoten-Rechner (Bayerische Formel)",
      description:
        "KMK Bayerische Formel für Erasmus & Auslandssemester (CH, US, UK, TR)",
      badgeClass:
        "text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200/70 dark:border-sky-800/60",
      icon: Globe,
      cta: "Note umrechnen",
    },
    {
      path: "/bafoeg-check",
      href: "/bafoeg-check",
      badge: "Finanzen & Amt",
      title: "BAföG, Werkstudent (20h) & KVdS Check",
      description:
        "Formblatt 5 (4. Sem. ECTS), Flexibilitätssemester & 556 € Minijob",
      badgeClass:
        "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50 border-violet-200/70 dark:border-violet-800/60",
      icon: ShieldCheck,
      cta: "Anspruch prüfen",
    },
    {
      path: "/gehaltsrechner",
      href: "/gehaltsrechner",
      badge: "Karriere & ROI",
      title: "IG Metall & DACH Gehaltsrechner",
      description:
        "Einstiegsgehalt nach Tarifgebiet (EG 9–15) & Master-Amortisation",
      badgeClass:
        "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/70 dark:border-emerald-800/60",
      icon: TrendingUp,
      cta: "Gehalt berechnen",
    },
    {
      path: "/vorlagen",
      href: "/vorlagen",
      badge: "DIN-5008 PDF",
      title: "Prüfungsamt- & Thesis-Vorlagen (PDF)",
      description:
        "8 Muster-Anträge: Klausureinsicht, Fristverlängerung, Härtefall & Attest",
      badgeClass:
        "text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700",
      icon: FileText,
      cta: "Vorlage erstellen",
    },
  ];

  const visibleTools = currentPath
    ? tools.filter((tool) => tool.path !== currentPath)
    : tools;

  const headingContext =
    universityShort && degreeShort
      ? `Passende kostenlose Tools für ${universityShort} (${degreeShort})`
      : universityShort
      ? `Kostenlose Studientools passend zur ${universityShort}`
      : "Alle kostenlosen DACH-Studientools & Rechner (100 % ohne Login)";

  return (
    <section
      aria-label="Kostenlose Studientools"
      className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E5322D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>KarriereBuch Werkzeugkasten</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#1C1917] dark:text-white">
            {headingContext}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/studiengaenge"
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] text-stone-700 dark:text-stone-200 transition-colors"
          >
            700 Studiengänge
          </Link>
          <Link
            href="/hochschulen"
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] text-stone-700 dark:text-stone-200 transition-colors"
          >
            125 Hochschulen
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {visibleTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.path}
              href={tool.href}
              className="group p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] dark:hover:border-[#E5322D] transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${tool.badgeClass}`}
                  >
                    {tool.badge}
                  </span>
                  <Icon className="w-4 h-4 text-stone-400 group-hover:text-[#E5322D] transition-colors shrink-0" />
                </div>
                <h3 className="text-xs sm:text-sm font-black text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors leading-snug">
                  {tool.title}
                </h3>
                <p className="text-[11px] text-stone-600 dark:text-stone-400 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <span className="text-[11px] font-extrabold text-[#E5322D] inline-flex items-center gap-1 pt-1 border-t border-stone-200/70 dark:border-stone-800/80">
                <span>{tool.cta}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Wichtige Prüfungsordnungs-Ratgeber (Lexikon) */}
      <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          <BookOpen className="w-3.5 h-3.5 text-[#E5322D]" />
          <span>Wichtige Prüfungsordnungs-Ratgeber (Lexikon)</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {LEXIKON_QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 hover:border-[#E5322D] hover:text-[#E5322D] text-stone-700 dark:text-stone-300 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/lexikon"
            className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-[#E5322D] hover:bg-[#E5322D] hover:text-white transition-colors"
          >
            Alle 50 PO-Begriffe →
          </Link>
        </div>
      </div>
    </section>
  );
}
