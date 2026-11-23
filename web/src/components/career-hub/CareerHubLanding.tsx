"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_AI_CAREER_ROLES, HubLocale, pickText } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { AICareerXRay } from "@/components/career-hub/AICareerXRay";
import { localizeBadge, localizeSalaryText } from "@/lib/roleLocalization";
import { trackFunnelEvent } from "@/lib/trackEvent";

interface CareerHubLandingProps {
  locale: HubLocale;
  onLocaleChange: (loc: HubLocale) => void;
  onOpenStudyPlanner: () => void;
}

const COPY: Record<
  HubLocale,
  {
    h1Main: string;
    h1Italic: string;
    subtitle: string;
    howEyebrow: string;
    steps: Array<{ num: string; title: string; body: string }>;
    tableEyebrow: string;
    tableTitle: string;
    colRole: string;
    colRisk: string;
    colSalary: string;
    allRoles: string;
    studentPrefix: string;
    studentPlanner: string;
    hubCtaTitle: string;
    hubCtaBody: string;
    hubCtaBtn: string;
  }
> = {
  de: {
    h1Main: "Dein Beruf verändert sich schneller",
    h1Italic: "als dein Lebenslauf.",
    subtitle:
      "Prüfe anhand deiner echten Wochenaufgaben, was KI automatisiert, wo dein Hebel liegt und wie dein konkreter 90-Tage-Plan aussieht.",
    howEyebrow: "Wie KarriereBuch funktioniert",
    steps: [
      {
        num: "01",
        title: "Aufgaben statt Jobtitel prüfen",
        body: "KI ersetzt selten ganze Berufe, sondern einzelne Tätigkeiten. Du wählst deine echten Wochenaufgaben und bekommst ein nüchternes Risiko- und Hebel-Profil.",
      },
      {
        num: "02",
        title: "90 Tage mit echten Praxis-Missionen",
        body: "Keine endlosen Kurse und keine allgemeinen ChatGPT-Tipps: 6 kurze Arbeitsaufgaben liefern sichtbare Proof-of-Work-Ergebnisse für dein Profil.",
      },
      {
        num: "03",
        title: "Ein ruhiger Wochen-Radar",
        body: "Statt 100 neuen KI-Tools pro Woche filtert der Hub auf genau die 3 Veränderungen, die deinen Beruf im DACH-Raum wirklich betreffen.",
      },
    ],
    tableEyebrow: "DACH-Benchmark 2026",
    tableTitle: `${ALL_AI_CAREER_ROLES.length} Berufe im Überblick`,
    colRole: "Beruf",
    colRisk: "KI-Anteil",
    colSalary: "AI-Ready Gehalt",
    allRoles: `Alle ${ALL_AI_CAREER_ROLES.length} Berufe-Reports ansehen`,
    studentPrefix: "Noch im Studium?",
    studentPlanner: "PDF-Studienplaner",
    hubCtaTitle: "Direkt mit deinem 90-Tage-Plan starten.",
    hubCtaBody:
      "Kostenloser Prototyp, ohne Konto nutzbar. Dein Fortschritt bleibt lokal im Browser gespeichert.",
    hubCtaBtn: "90-Tage-Hub öffnen",
  },
  en: {
    h1Main: "Your job is changing faster",
    h1Italic: "than your resume.",
    subtitle:
      "Check your actual weekly tasks to see what AI automates, where your leverage lives, and what to execute over the next 90 days.",
    howEyebrow: "How KarriereBuch works",
    steps: [
      {
        num: "01",
        title: "Audit tasks, not job titles",
        body: "AI rarely replaces an entire role overnight; it compresses specific tasks. Pick your real weekly work to get a clear risk and leverage split.",
      },
      {
        num: "02",
        title: "90 days of real work missions",
        body: "No 40-hour courses or vague chat prompts: 6 short hands-on missions produce tangible Proof-of-Work artifacts you can show any employer.",
      },
      {
        num: "03",
        title: "One calm weekly radar",
        body: "Skip the 100-new-tools noise. Follow only the 3 real shifts hitting your profession each week.",
      },
    ],
    tableEyebrow: "2026 DACH Benchmark",
    tableTitle: `${ALL_AI_CAREER_ROLES.length} roles at a glance`,
    colRole: "Role",
    colRisk: "AI Exposure",
    colSalary: "AI-Ready Pay",
    allRoles: `Browse all ${ALL_AI_CAREER_ROLES.length} role reports`,
    studentPrefix: "Still in university?",
    studentPlanner: "PDF Study Planner",
    hubCtaTitle: "Start your 90-day plan directly.",
    hubCtaBody:
      "Free prototype, no account required. Your progress saves locally in your browser.",
    hubCtaBtn: "Open 90-Day Hub",
  },
  tr: {
    h1Main: "Mesleğin, özgeçmişinden",
    h1Italic: "daha hızlı değişiyor.",
    subtitle:
      "Haftalık gerçek işlerini seç; yapay zekanın neleri devraldığını, asıl kaldıracını ve somut 90 günlük planını sade bir raporda gör.",
    howEyebrow: "KarriereBuch nasıl çalışır",
    steps: [
      {
        num: "01",
        title: "Unvanı değil, gerçek işleri ölç",
        body: "Yapay zeka tüm mesleği değil, belirli görevleri otomatikleştirir. Haftalık işlerini seç ve net risk/kaldıraç dağılımını gör.",
      },
      {
        num: "02",
        title: "90 günlük somut pratik görevler",
        body: "Uzun kurslar veya genel sohbet yanıtları yok: 6 kısa saha göreviyle işverene gösterebileceğin gerçek çıktılar (Proof-of-Work) üret.",
      },
      {
        num: "03",
        title: "Gürültüsüz haftalık radar",
        body: "Her hafta çıkan yüzlerce araç gürültüsü yerine sadece kendi mesleğini gerçekten etkileyen 3 gelişmeyi takip et.",
      },
    ],
    tableEyebrow: "2026 DACH Kıyaslaması",
    tableTitle: `${ALL_AI_CAREER_ROLES.length} mesleğe genel bakış`,
    colRole: "Meslek",
    colRisk: "AI Payı",
    colSalary: "AI-Ready Maaş",
    allRoles: `Tüm ${ALL_AI_CAREER_ROLES.length} meslek raporunu gör`,
    studentPrefix: "Üniversite öğrencisi misin?",
    studentPlanner: "PDF Ders Planlayıcı",
    hubCtaTitle: "90 günlük planını şimdi aç.",
    hubCtaBody:
      "Ücretsiz prototip, üyelik gerektirmez. İlerlemen tarayıcında otomatik saklanır.",
    hubCtaBtn: "90 Günlük Hub'ı Aç",
  },
};

export function CareerHubLanding({
  locale,
  onLocaleChange,
  onOpenStudyPlanner,
}: CareerHubLandingProps) {
  const c = COPY[locale];
  const tableRoles = ALL_AI_CAREER_ROLES.slice(0, 8);

  useEffect(() => {
    trackFunnelEvent("home_view");
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={onLocaleChange}
        activePath="/"
        onOpenStudyPlanner={onOpenStudyPlanner}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* HERO: Editorial Typography + Focused 2-Step Check */}
        <section className="pt-14 sm:pt-20 pb-16 sm:pb-24 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06] text-[#141413] dark:text-white">
              {c.h1Main}{" "}
              <span className="italic text-stone-500 dark:text-stone-400">
                {c.h1Italic}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-xl mx-auto">
              {c.subtitle}
            </p>
          </div>

          <AICareerXRay locale={locale} />
        </section>

        {/* HOW IT WORKS: Pure Swiss Editorial 3-Column Hairline Grid */}
        <section className="py-16 sm:py-20 border-t border-stone-200 dark:border-stone-800 space-y-10">
          <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
            {c.howEyebrow}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {c.steps.map((step) => (
              <div key={step.num} className="space-y-3">
                <span className="font-mono text-xs text-[#D92D20] font-medium block">
                  {step.num}
                </span>
                <h2 className="text-base font-semibold tracking-tight text-[#141413] dark:text-white">
                  {step.title}
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2026 BENCHMARK TABLE: Financial-Times / Levels.fyi Clarity */}
        <section className="py-16 sm:py-20 border-t border-stone-200 dark:border-stone-800 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                {c.tableEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-white">
                {c.tableTitle}
              </h2>
            </div>

            <Link
              href="/berufe"
              className="text-sm font-medium text-[#141413] dark:text-white hover:text-[#D92D20] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{c.allRoles}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="border-y border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
            <div className="hidden sm:grid sm:grid-cols-12 py-2.5 text-[11px] font-mono uppercase tracking-wider text-stone-400">
              <span className="col-span-6">{c.colRole}</span>
              <span className="col-span-2 text-right">{c.colRisk}</span>
              <span className="col-span-3 text-right">{c.colSalary}</span>
              <span className="col-span-1" />
            </div>

            {tableRoles.map((role) => (
              <Link
                key={role.slug}
                href={`/berufe/${role.slug}`}
                className="group py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-center hover:bg-stone-100/60 dark:hover:bg-stone-900/50 -mx-3 px-3 rounded-lg transition-colors"
              >
                <div className="sm:col-span-6 flex items-baseline gap-2.5 min-w-0">
                  <span className="text-sm font-medium text-[#141413] dark:text-white group-hover:text-[#D92D20] transition-colors truncate">
                    {pickText(role.title, locale)}
                  </span>
                  <span className="text-[11px] font-mono text-stone-400 shrink-0 hidden md:inline">
                    {localizeBadge(role.badge, locale)}
                  </span>
                </div>

                <div className="sm:col-span-2 sm:text-right font-mono text-xs text-stone-600 dark:text-stone-300 flex sm:block items-center gap-3">
                  <span className="sm:hidden text-stone-400">{c.colRisk}:</span>
                  <span>{role.baseAutomationRisk}%</span>
                </div>

                <div className="sm:col-span-3 sm:text-right font-mono text-xs text-[#141413] dark:text-stone-100 flex sm:block items-center gap-2">
                  <span className="font-medium">
                    {localizeSalaryText(role.dachSalaryAiReady, locale)}
                  </span>
                  <span className="text-stone-400 ml-1.5">{role.salaryUpliftPct}</span>
                </div>

                <div className="hidden sm:flex sm:col-span-1 justify-end text-stone-400 group-hover:text-[#D92D20] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* QUIET EDITORIAL BOTTOM CTA + ONE-LINE STUDENT BRIDGE */}
        <section className="py-16 sm:py-20 border-t border-stone-200 dark:border-stone-800 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-lg">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-white">
                {c.hubCtaTitle}
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                {c.hubCtaBody}
              </p>
            </div>
            <Link
              href="/hub"
              className="px-6 py-3 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <span>{c.hubCtaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Unobtrusive single-line bridge to preserved student tools */}
          <div className="pt-8 border-t border-stone-200/80 dark:border-stone-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-500">
            <span className="font-medium text-[#141413] dark:text-stone-300">
              {c.studentPrefix}
            </span>
            <button
              type="button"
              onClick={onOpenStudyPlanner}
              className="hover:text-[#D92D20] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {c.studentPlanner}
            </button>
            <Link href="/studiengaenge" className="hover:text-[#D92D20] transition-colors">
              {locale === "en" ? "700 Programs" : locale === "tr" ? "700 Bölüm" : "700 Studiengänge"}
            </Link>
            <Link href="/gehaltsrechner" className="hover:text-[#D92D20] transition-colors">
              {locale === "en" ? "Salary Calculator" : locale === "tr" ? "Maaş Hesaplayıcı" : "Gehaltsrechner"}
            </Link>
            <Link href="/bafoeg-check" className="hover:text-[#D92D20] transition-colors">
              {locale === "en" ? "BAföG Check" : locale === "tr" ? "BAföG Kontrolü" : "BAföG-Check"}
            </Link>
            <Link href="/notenumrechner" className="hover:text-[#D92D20] transition-colors">
              {locale === "en" ? "Bavarian Formula" : locale === "tr" ? "Bavyera Formülü" : "Bayerische Formel"}
            </Link>
            <Link href="/vorlagen" className="hover:text-[#D92D20] transition-colors">
              {locale === "en" ? "PDF Templates" : locale === "tr" ? "PDF Şablonlar" : "PDF-Vorlagen"}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
