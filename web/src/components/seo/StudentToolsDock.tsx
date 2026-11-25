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
  Target,
  TrendingUp,
} from "lucide-react";
import { ViralShareBar } from "@/components/seo/ViralShareBar";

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
      path: "/berufe",
      href: "/berufe",
      badge: "KI-Röntgen 2026",
      title: "KI-Berufsröntgen & Stellen-Matcher",
      description:
        "Welche Aufgaben übernimmt KI? DACH-Gehalt, CV-Abgleich & 90-Tage-Plan",
      icon: TrendingUp,
      cta: "Berufe & Gehalt prüfen",
    },
    {
      path: "/vergleich",
      href: programSlug ? `/vergleich?a=${programSlug}` : "/vergleich",
      badge: "700 Curricula",
      title: "Studiengangs- & Uni-Vergleich",
      description:
        "Direktvergleich: ECTS, GOP/STEOP, Praxisanteil & Gehalt",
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
      className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
            KarriereBuch Werkzeugkasten
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#1C1917] dark:text-stone-100">
            {headingContext}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/studiengaenge"
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 text-stone-700 dark:text-stone-200 transition-colors"
          >
            700 Studiengänge
          </Link>
          <Link
            href="/hochschulen"
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 text-stone-700 dark:text-stone-200 transition-colors"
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
              className="group p-4 rounded-2xl bg-[#FAF9F5]/70 dark:bg-[#141312] hover:bg-white dark:hover:bg-[#1E1D1B] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200/70 dark:border-stone-700">
                    {tool.badge}
                  </span>
                  <Icon className="w-4 h-4 text-stone-400 group-hover:text-[#E5322D] transition-colors shrink-0" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors leading-snug">
                  {tool.title}
                </h3>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#E5322D] inline-flex items-center gap-1 pt-2 border-t border-stone-200/60 dark:border-stone-800/80">
                <span>{tool.cta}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>

      <ViralShareBar
        contextLabel={
          universityShort && degreeShort
            ? `${universityShort} • ${degreeShort}`
            : universityShort || "KarriereBuch Studientools"
        }
        title={
          universityShort && degreeShort
            ? `${universityShort} ${degreeShort} – Studienplan & Rechner`
            : "KarriereBuch DACH-Studienplaner & Rechner"
        }
        shareText={
          universityShort && degreeShort
            ? `Kostenloser interaktiver Studienverlaufsplan, ECTS-Rechner & GOP/Turnus-Check für ${degreeShort} an der ${universityShort}:`
            : universityShort
            ? `Kostenlose Studientools, Modulhandbücher & ECTS-Rechner passend zur ${universityShort}:`
            : "Kostenlose DACH-Studientools (ECTS- & Notenrechner, Bayerische Formel, BAföG-Check, 700 Modulhandbücher):"
        }
        url={
          programSlug
            ? `https://karrierebuch.app/studiengaenge/${programSlug}`
            : currentPath
            ? `https://karrierebuch.app${currentPath}`
            : "https://karrierebuch.app"
        }
      />

      {/* Wichtige Prüfungsordnungs-Ratgeber (Lexikon) */}
      <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          <BookOpen className="w-3.5 h-3.5 text-[#E5322D]" />
          <span>Prüfungsordnungs-Ratgeber (Lexikon)</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {LEXIKON_QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 hover:text-[#1C1917] dark:hover:text-white text-stone-600 dark:text-stone-300 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/lexikon"
            className="text-xs font-bold px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/60 text-[#E5322D] hover:bg-[#E5322D] hover:text-white transition-colors"
          >
            Alle 50 PO-Begriffe →
          </Link>
        </div>
      </div>
    </section>
  );
}
