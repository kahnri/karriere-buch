"use client";

import React from "react";
import Link from "next/link";
import {
  GitFork,
  Calendar,
  Compass,
  ArrowRight,
  Calculator,
  Target,
  Globe,
  ShieldCheck,
  ArrowLeftRight,
  Scale,
  TrendingUp,
  FileText,
  BookOpen,
} from "lucide-react";
import { Translations } from "@/locales";

interface FeaturesSectionProps {
  t: Translations;
}

const TOOLKIT_ITEMS = [
  {
    href: "/rechner",
    icon: Calculator,
    title: "ECTS- & Notenrechner",
    desc: "Gewichtete Abschlussnote, Workload in Stunden & 300-ECTS-Check.",
  },
  {
    href: "/abschlussnoten-rechner",
    icon: Target,
    title: "Wunschnote & Abschlussnoten",
    desc: "Benötigter Rest-Schnitt, Thesis-Hebel & schwächste Module streichen.",
  },
  {
    href: "/notenumrechner",
    icon: Globe,
    title: "Auslandsnoten (Bayerische Formel)",
    desc: "KMK-Umrechnung für CH, AT, US, UK, TR & Erasmus ECTS-Schnitt.",
  },
  {
    href: "/bafoeg-check",
    icon: ShieldCheck,
    title: "BAföG-Check, Werkstudent & KVdS",
    desc: "Formblatt 5 nach 4. Semester, Flexibilitätssemester & 556 € Minijob.",
  },
  {
    href: "/vergleich",
    icon: ArrowLeftRight,
    title: "Studiengangs- & Uni-Vergleich",
    desc: "TUM vs. RWTH vs. KIT, Uni vs. FH: ECTS, GOP/STEOP & Praxisanteil.",
  },
  {
    href: "/master-check",
    icon: Scale,
    title: "Master-Zulassungs- & 300-ECTS-Check",
    desc: "Auflagen-Risiko in Mathe/Informatik & 180+90=270 ECTS-Lücke prüfen.",
  },
  {
    href: "/gehaltsrechner",
    icon: TrendingUp,
    title: "IG Metall & DACH Gehaltsrechner",
    desc: "EG 9–15 nach Bundesland & „Lohnt sich der Master?“-Rechner.",
  },
  {
    href: "/vorlagen",
    icon: FileText,
    title: "Prüfungsamt- & Thesis-Vorlagen",
    desc: "8 DIN-5008 Muster-Anträge: Klausureinsicht, Frist, Härtefall & Attest.",
  },
  {
    href: "/lexikon",
    icon: BookOpen,
    title: "Bologna & PO-Lexikon (50 Begriffe)",
    desc: "GOP, STEOP, Turnus, Wahlpflichtkataloge & Freiversuch kompakt erklärt.",
  },
];

export function FeaturesSection({ t }: FeaturesSectionProps) {
  const coreCapabilities = [
    {
      icon: GitFork,
      title: t.features.f1Title || "Voraussetzungs-Graph",
      desc: t.features.f1Desc,
      href: "/studiengaenge",
      cta: "700 Modulhandbücher entdecken",
    },
    {
      icon: Calendar,
      title: t.features.f2Title || "WiSe/SoSe-Turnus & ECTS-Waage",
      desc: t.features.f2Desc,
      href: "/vergleich",
      cta: "Hochschulen im Turnus-Vergleich",
    },
    {
      icon: Compass,
      title: t.features.f3Title || "Karriere- & Gehalts-Kompass",
      desc: t.features.f3Desc,
      href: "/gehaltsrechner",
      cta: "IG Metall & DACH Gehalts-Check",
    },
  ];

  return (
    <section
      id="features"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF9F5] dark:bg-[#121211] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Block 1: 3 Core Studio Capabilities */}
        <div className="space-y-10">
          <div className="text-center space-y-2.5">
            <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#181816] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800 uppercase tracking-wider">
              {t.features.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-stone-100 tracking-tight">
              {t.features.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto leading-relaxed">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {coreCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.href}
                  className="rounded-2xl p-6 bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors flex flex-col justify-between gap-5 shadow-2xs"
                >
                  <div className="space-y-3.5">
                    <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#1C1917] dark:text-stone-100 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-stone-500 dark:text-stone-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5322D] hover:underline pt-3 border-t border-stone-100 dark:border-stone-800/80"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Block 2: Unified 3x3 Student Toolkit Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                100 % Kostenlos &amp; Ohne Login
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1C1917] dark:text-stone-100">
                Alle 9 kostenlosen Rechner &amp; Ratgeber
              </h3>
            </div>
            <Link
              href="/studiengaenge"
              className="text-xs font-bold text-[#E5322D] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>700 Studiengänge ansehen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TOOLKIT_ITEMS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-md transition-all flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 group-hover:bg-rose-50 dark:group-hover:bg-rose-950/50 group-hover:text-[#E5322D] dark:group-hover:text-rose-400 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors leading-snug">
                        {tool.title}
                      </h4>
                      <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-300 dark:text-stone-600 group-hover:text-[#E5322D] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
