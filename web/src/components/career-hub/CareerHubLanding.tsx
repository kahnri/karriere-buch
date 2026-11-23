"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { ALL_AI_CAREER_ROLES, HubLocale, pickText } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { AICareerXRay } from "@/components/career-hub/AICareerXRay";

interface CareerHubLandingProps {
  locale: HubLocale;
  onLocaleChange: (loc: HubLocale) => void;
  onOpenStudyPlanner: () => void;
}

const LANDING_COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    h1Part1: string;
    h1Part2: string;
    subtitle: string;
    stat1: string;
    stat2: string;
    stat3: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: Array<{ title: string; desc: string }>;
    rolesEyebrow: string;
    rolesTitle: string;
    rolesAll: string;
    studiumEyebrow: string;
    studiumTitle: string;
    studiumDesc: string;
    studiumCta: string;
    faqsTitle: string;
    faqs: Array<{ q: string; a: string }>;
  }
> = {
  de: {
    eyebrow: "CAREER OS FÜR DAS KI-ZEITALTER · INTERAKTIVER PROTOTYP",
    h1Part1: "Dein Beruf verändert sich schneller",
    h1Part2: "als dein Lebenslauf.",
    subtitle:
      "Prüfe in 30 Sekunden, welche deiner täglichen Aufgaben KI automatisiert, wo dein 10x-Hebel liegt und baue deinen konkreten 90-Tage-Plan mit echten Proof-of-Work-Missionen.",
    stat1: "16 Kernberufe · Aufgaben-basiert",
    stat2: "Konkrete 20-Min. Praxis-Missionen",
    stat3: "Ohne Login · 100 % kostenlos testbar",
    pillarsEyebrow: "WARUM EIN EIGENES CAREER OS STATT CHATGPT-PROMPTS",
    pillarsTitle: "Vom diffusen KI-Stress zu einem messbaren 90-Tage-System.",
    pillars: [
      {
        title: "1. Aufgaben-Röntgen statt pauschaler Angst",
        desc: "KI ersetzt selten ganze Berufe, sondern einzelne Aufgaben. Du gewichtest exakt deine reale Arbeitswoche und siehst sofort Automatisierungs-Risiko, 10x-Hebel und Human Moat.",
      },
      {
        title: "2. Lebender 90-Tage Skill-Graph",
        desc: "Keine losen Chat-Antworten, die morgen vergessen sind: Jede Kompetenz enthält eine 20-Minuten Praxis-Mission mit sichtbarem Ergebnis, das deinen Live AI-Readiness-Score hebt.",
      },
      {
        title: "3. Rauschfreier KI-Radar & Proof-of-Work",
        desc: "Statt 100 Hype-Tools pro Woche siehst du nur die 3 relevanten Verschiebungen für deinen Beruf — und verwandelst deine Missionen in ein vorzeigbares AI-Ready Portfolio.",
      },
    ],
    rolesEyebrow: "2026 BERUFE-BENCHMARKS (DACH)",
    rolesTitle: "Wie KI Gehalt & Aufgaben in den wichtigsten Berufen verschiebt",
    rolesAll: "Alle Berufe-Reports ansehen",
    studiumEyebrow: "FÜR STUDIERENDE & EINSTEIGER WEITERHIN KOSTENLOS AN BORD",
    studiumTitle: "Bologna-Studienplaner, 700 Curricula & DACH-Rechner",
    studiumDesc:
      "Du studierst noch oder planst deinen Master? Alle 700 verifizierten DACH-Studiengänge, der PDF-Modulhandbuch-Scanner, der IG-Metall-Gehaltsrechner, BAföG-Check und DIN-5008-Vorlagen bleiben direkt verfügbar.",
    studiumCta: "PDF-Studienplaner öffnen",
    faqsTitle: "Klare Antworten vorab",
    faqs: [
      {
        q: "Warum reicht dafür nicht einfach ein ChatGPT-Prompt?",
        a: "Ein Chat liefert einmaligen allgemeinen Text ohne Gedächtnis, Struktur oder Fortschritt. KarriereBuch verbindet ein aufgabenbasiertes Modell mit einem persistenten 90-Tage Skill-Graph, konkreten Proof-of-Work-Artefakten und einem rollengefilterten Wochen-Radar.",
      },
      {
        q: "Für wen ist der Karriere-Hub gebaut?",
        a: "Für Berufstätige, Fachkräfte und ambitionierte Studierende im DACH-Raum (Tech, Engineering, Finance, Recht, Marketing, Design, Operations), die ihre Rolle aktiv in den bestbezahlten, KI-resilienten Bereich entwickeln wollen.",
      },
      {
        q: "Kostet der Prototyp etwas oder brauche ich ein Konto?",
        a: "Nein. Du kannst dein komplettes Aufgaben-Röntgen, den 90-Tage Skill-Graph, den Wochen-Radar und die Portfolio-Vorschau komplett kostenlos und ohne Registrierung testen – dein Fortschritt bleibt lokal im Browser gespeichert.",
      },
      {
        q: "Was passiert mit den bisherigen Hochschul- und Rechner-Tools?",
        a: "Alle bestehenden Tools (700 Studiengänge, 125 Hochschulen, Gehaltsrechner, Bayerische Formel, BAföG-Check, Prüfungsamt-Vorlagen) bleiben über 'Studium & Rechner' in der Navigation dauerhaft erhalten.",
      },
    ],
  },
  en: {
    eyebrow: "CAREER OS FOR THE AI ERA · INTERACTIVE PROTOTYPE",
    h1Part1: "Your job is changing faster",
    h1Part2: "than your resume.",
    subtitle:
      "Run a 30-second task-level AI X-Ray on your real workweek, see your automation risk vs. 10x leverage vs. human moat, and launch a concrete 90-day Proof-of-Work roadmap.",
    stat1: "16 Core Roles · Task-Level Data",
    stat2: "Hands-On 20-Min Micro-Missions",
    stat3: "Zero Login · Try Free Instantly",
    pillarsEyebrow: "WHY A LIVING CAREER OS BEATS ONE-OFF CHATGPT PROMPTS",
    pillarsTitle: "Turn vague AI anxiety into a measurable 90-day system.",
    pillars: [
      {
        title: "1. Task-Level X-Ray Over Generic Doom",
        desc: "AI automates tasks, not entire job titles. Toggle what you actually do each week to see exact automation risk, 10x leverage tools, and durable human moats.",
      },
      {
        title: "2. Living 90-Day Skill Graph",
        desc: "No forgotten chat threads: every node gives you a real 20-minute work mission and a concrete Proof-of-Work artifact that raises your live AI Readiness Score.",
      },
      {
        title: "3. Noise-Free Weekly Radar & Proof Portfolio",
        desc: "Skip the 100-tools-a-week hype feed. Track only the 3 real shifts hitting your role and compile completed missions into an employer-ready portfolio.",
      },
    ],
    rolesEyebrow: "2026 ROLE BENCHMARKS (DACH & EUROPE)",
    rolesTitle: "How AI is shifting tasks & pay across major careers",
    rolesAll: "Browse all role reports",
    studiumEyebrow: "STILL FREE FOR STUDENTS & GRADUATES",
    studiumTitle: "University Study Planner, 700 Curricula & Calculators",
    studiumDesc:
      "Still in university or planning your Master's? All 700 verified DACH degree curricula, our PDF handbook scanner, DACH salary calculator, and grade converters stay right at your fingertips.",
    studiumCta: "Open PDF Study Planner",
    faqsTitle: "Straight answers",
    faqs: [
      {
        q: "Why not just ask ChatGPT instead?",
        a: "A chat thread gives generic text with zero memory, workflow, or accountability. KarriereBuch combines task-level diagnostics, a tracked 90-day skill graph, concrete Proof-of-Work deliverables, and a role-filtered weekly radar.",
      },
      {
        q: "Who is this prototype built for?",
        a: "Ambitious professionals and graduates across Tech, Engineering, Finance, Legal, Marketing, Design, and Ops who want to move into the highest-leverage, AI-resilient tier of their career.",
      },
      {
        q: "Do I need an account to test it?",
        a: "No. Every part of the AI X-Ray, 90-day Hub roadmap, weekly radar, and portfolio preview works immediately without signup, saving progress locally in your browser.",
      },
      {
        q: "Are the previous university tools still available?",
        a: "Yes — all 700 degree programs, 125 university guides, salary calculators, and PDF templates remain live under 'Study & Calculators' in the navigation.",
      },
    ],
  },
  tr: {
    eyebrow: "YAPAY ZEKA ÇAĞI İÇİN KARİYER OS · İNTERAKTİF PROTOTİP",
    h1Part1: "Mesleğin, özgeçmişinden",
    h1Part2: "daha hızlı değişiyor.",
    subtitle:
      "30 saniyede haftalık gerçek işlerinin AI röntgenini çıkar: otomasyon riskini, 10x kaldıraç araçlarını ve insan kaleni gör — sonra somut 90 günlük Proof-of-Work planını başlat.",
    stat1: "16 Ana Meslek · Görev Bazlı Analiz",
    stat2: "20 Dakikalık Gerçek Pratik Görevler",
    stat3: "Kayıt Yok · Anında Ücretsiz Dene",
    pillarsEyebrow: "NEDEN BASİT BİR CHATGPT PROMPT'U DEĞİL, CANLI BİR KARİYER HUB'I?",
    pillarsTitle: "Belirsiz AI kaygısını ölçülebilir 90 günlük sisteme çevir.",
    pillars: [
      {
        title: "1. Klişe Yorum Yerine Görev Bazlı Röntgen",
        desc: "Yapay zeka tüm meslekleri değil, tek tek görevleri otomatikleştirir. Haftalık gerçek işlerini seç; otomasyon riskini, 10x kaldıraç araçlarını ve maaş sıçramasını anında gör.",
      },
      {
        title: "2. Yaşayan 90 Günlük Beceri Ağacı (Skill Graph)",
        desc: "Ertesi gün unutulan sohbet cevapları yok: Her düğümde 20 dakikalık gerçek iş görevi ve canlı AI-Readiness skorunu yükselten somut Proof-of-Work çıktısı var.",
      },
      {
        title: "3. Gürültüsüz Haftalık Radar & Kanıt Portföyü",
        desc: "Sosyal medyadaki haftalık 100 AI aracı gürültüsünü filtrele; sadece senin mesleğini etkileyen 3 gelişmeyi takip et ve tamamladığın işleri portföye dönüştür.",
      },
    ],
    rolesEyebrow: "2026 MESLEK KIYASLAMALARI (DACH)",
    rolesTitle: "AI hangi meslekte maaşı ve görevleri nasıl değiştiriyor?",
    rolesAll: "Tüm meslek raporlarını gör",
    studiumEyebrow: "ÜNİVERSİTE ÖĞRENCİLERİ İÇİN TÜM ARAÇLAR HÂLÂ ÜCRETSİZ",
    studiumTitle: "Ders Planlayıcı, 700 Bölüm & Ücretsiz Hesaplayıcılar",
    studiumDesc:
      "Üniversite öğrencisiysen veya yüksek lisans planlıyorsan: 700 doğrulanmış DACH bölümü, PDF Modulhandbuch tarayıcısı, IG Metall maaş hesaplayıcı, BAföG ve not araçları tek tıkla burada.",
    studiumCta: "PDF Ders Planlayıcıyı Aç",
    faqsTitle: "Net sorular, net cevaplar",
    faqs: [
      {
        q: "Bunu zaten ChatGPT'ye soramaz mıyım?",
        a: "ChatGPT tek seferlik genel tavsiye metni verir; ilerleme tutmaz, görev bazlı karşılaştırma yapmaz ve haftalık takip sağlamaz. KarriereBuch röntgen, işaretlenebilir 90 günlük beceri ağacı, somut Proof-of-Work çıktıları ve mesleğe özel haftalık radarı tek sistemde birleştirir.",
      },
      {
        q: "Bu prototip kimin için tasarlandı?",
        a: "Yazılım, mühendislik, finans, hukuk, pazarlama, tasarım ve operasyon alanlarında çalışan profesyoneller ile mezuniyete hazırlanan öğrenciler için.",
      },
      {
        q: "Denemek için üyelik veya ödeme gerekiyor mu?",
        a: "Hayır. AI Röntgeni, 90 günlük Kariyer Hub, haftalık radar ve portföy önizlemesi sıfır kayıtla hemen çalışır; ilerlemen tarayıcında otomatik saklanır.",
      },
      {
        q: "Eski üniversite ve hesaplayıcı sayfaları duruyor mu?",
        a: "Evet — 700 bölüm, 125 üniversite rehberi, maaş hesaplayıcı, Bayerische Formel ve PDF dilekçe araçları üst menüdeki 'Üniversite & Araçlar' altında eksiksiz duruyor.",
      },
    ],
  },
};

export function CareerHubLanding({
  locale,
  onLocaleChange,
  onOpenStudyPlanner,
}: CareerHubLandingProps) {
  const c = LANDING_COPY[locale];
  const featuredRoles = ALL_AI_CAREER_ROLES.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121211] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={onLocaleChange}
        activePath="/"
        onOpenStudyPlanner={onOpenStudyPlanner}
      />

      {/* HERO + EMBEDDED LIVE 30-SECOND AI CAREER X-RAY */}
      <section className="bg-hero-glow pt-10 sm:pt-14 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 text-[11px] font-mono font-bold uppercase tracking-wider text-[#E5322D] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{c.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06] text-[#1C1917] dark:text-white">
              {c.h1Part1}{" "}
              <span className="text-[#E5322D]">{c.h1Part2}</span>
            </h1>

            <p className="text-sm sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl mx-auto">
              {c.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-stone-500 dark:text-stone-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5322D]" />
                {c.stat1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {c.stat2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {c.stat3}
              </span>
            </div>
          </div>

          {/* Interactive 30-Second AI Career X-Ray */}
          <AICareerXRay locale={locale} />
        </div>
      </section>

      {/* 3-PILLAR SYSTEM: WHY NOT A CHATGPT WRAPPER */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-stone-200/80 dark:border-stone-800/80 bg-white/60 dark:bg-[#151514]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E5322D]">
              {c.pillarsEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#1C1917] dark:text-white">
              {c.pillarsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: Compass, ...c.pillars[0] },
              { icon: Layers, ...c.pillars[1] },
              { icon: Radio, ...c.pillars[2] },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-7 space-y-3.5 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200 dark:border-stone-800 text-[#E5322D] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#1C1917] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2026 ROLE BENCHMARKS PREVIEW */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-stone-200/80 dark:border-stone-800/80">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-500">
                {c.rolesEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1C1917] dark:text-white">
                {c.rolesTitle}
              </h2>
            </div>
            <Link
              href="/berufe"
              className="text-xs sm:text-sm font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1.5 shrink-0"
            >
              <span>
                {c.rolesAll} ({ALL_AI_CAREER_ROLES.length})
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredRoles.map((role) => (
              <Link
                key={role.slug}
                href={`/berufe/${role.slug}`}
                className="group rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 hover:border-[#E5322D] p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-stone-400 uppercase">
                      {role.badge}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-mono font-bold">
                      {role.salaryUpliftPct}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-[#1C1917] dark:text-white group-hover:text-[#E5322D] transition-colors">
                    {pickText(role.title, locale)}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                    {pickText(role.shortSummary, locale)}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-500">
                    KI-Anteil: <strong className="text-[#E5322D]">{role.baseAutomationRisk}%</strong>
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {role.dachSalaryAiReady}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRESERVED STUDENT & DACH CALCULATORS BRIDGE */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400 inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>{c.studiumEyebrow}</span>
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-[#1C1917] dark:text-white">
              {c.studiumTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {c.studiumDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenStudyPlanner}
              className="px-4 py-2.5 rounded-xl bg-[#1C1917] dark:bg-stone-100 hover:bg-[#E5322D] dark:hover:bg-[#E5322D] text-white dark:text-[#1C1917] dark:hover:text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Network className="w-3.5 h-3.5" />
              <span>{c.studiumCta}</span>
            </button>
            <Link
              href="/studiengaenge"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>700 Studiengänge</span>
            </Link>
            <Link
              href="/gehaltsrechner"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Gehaltsrechner</span>
            </Link>
            <Link
              href="/bafoeg-check"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>BAföG &amp; 20h</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SHARP FAQS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-stone-200/80 dark:border-stone-800/80">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1C1917] dark:text-white">
              {c.faqsTitle}
            </h2>
            <Link
              href="/hub"
              className="text-xs font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Karriere-Hub testen →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {c.faqs.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 space-y-2"
              >
                <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
                  {faq.q}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
