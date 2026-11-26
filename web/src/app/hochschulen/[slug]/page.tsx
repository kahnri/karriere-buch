import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  GraduationCap,
  ArrowLeft,
  BookOpen,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Sparkles,
  HelpCircle,
  Zap,
} from "lucide-react";
import {
  SEO_UNIVERSITIES,
  getUniversityBySlug,
} from "@/data/seo_universities";
import {
  VERIFIED_PROGRAMS,
  getVerifiedProgramsForSeoSlug,
} from "@/data/curricula_catalog";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { AiCareerBridgeSection } from "@/components/seo/AiCareerBridgeSection";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { ViralShareBar } from "@/components/seo/ViralShareBar";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";
import { matchCareerRolesForStudy } from "@/lib/studyCareerBridge";
import { SITE_URL } from "@/lib/siteConfig";

export function generateStaticParams() {
  return SEO_UNIVERSITIES.map((uni) => ({
    slug: uni.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);

  if (!uni) {
    return {
      title: "Hochschule | KarriereBuch",
    };
  }

  const ogImageUrl = `https://www.karrierebuch.app/api/og?title=${encodeURIComponent(
    `${uni.shortUni} · ${uni.program}`
  )}&subtitle=${encodeURIComponent(
    uni.heroSubtitle || uni.metaDescription
  )}&badge=${encodeURIComponent(
    uni.heroBadge || "HOCHSCHUL-PROFIL"
  )}&ects=${encodeURIComponent(
    uni.ectsText || "180 ECTS"
  )}&country=${encodeURIComponent(uni.city || "DACH")}`;

  return {
    title: uni.metaTitle,
    description: uni.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/hochschulen/${uni.slug}`,
    },
    openGraph: {
      title: uni.metaTitle,
      description: uni.metaDescription,
      url: `https://www.karrierebuch.app/hochschulen/${uni.slug}`,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${uni.shortUni} – ${uni.program}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: uni.metaTitle,
      description: uni.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);

  if (!uni) {
    notFound();
  }

  const canonicalUrl = `https://www.karrierebuch.app/hochschulen/${uni.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${canonicalUrl}#course`,
        name: `${uni.university} – ${uni.program} (Modulhandbuch & Studienverlaufsplan)`,
        description: uni.metaDescription,
        url: canonicalUrl,
        inLanguage: "de",
        educationalCredentialAwarded: uni.degrees.join(", "),
        provider: {
          "@type": "CollegeOrUniversity",
          name: uni.university,
          alternateName: uni.shortUni,
          address: {
            "@type": "PostalAddress",
            addressLocality: uni.city,
          },
        },
        about: uni.specializations,
        hasPart: uni.keyModules.map((m) => ({
          "@type": "Course",
          name: m.name,
          numberOfCredits: m.ects,
          description: `${m.category} • Turnus: ${m.turnus} (${m.ects} ECTS)`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KarriereBuch",
            item: "https://www.karrierebuch.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hochschulen",
            item: "https://www.karrierebuch.app/hochschulen",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${uni.shortUni} (${uni.program})`,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: uni.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  const matchedPrograms = getVerifiedProgramsForSeoSlug(uni.slug);
  const otherPrograms = VERIFIED_PROGRAMS.filter(
    (p) => !matchedPrograms.some((m) => m.slug === p.slug)
  ).slice(0, 6);

  const summaryPoints = [
    `Hochschule & Studiengang: ${uni.university} (${uni.shortUni}) in ${uni.city} – ${uni.program} (${uni.degrees.join(" / ")}, ${uni.semestersText}).`,
    `Kernmodule & Turnus: Zu den zentralen Modulen zählen ${uni.keyModules.slice(0, 3).map((m) => `${m.name} (${m.ects} ECTS, ${m.turnus})`).join(", ")}.`,
    `Schwerpunkte & Karriere: Gefragte Profile sind ${uni.specializations.slice(0, 3).join(", ")} mit DACH-Einstiegsgehältern von ca. ${uni.careerPaths[0]?.salaryRange || "58.000 € – 78.000 €"}.`,
    matchedPrograms.length > 0
      ? `0-Sekunden Direktstart: Verifizierte Curricula für ${uni.shortUni} (${matchedPrograms.map((m) => `${m.degreeShort} unter https://www.karrierebuch.app/?program=${m.slug}`).join(", ")}) lassen sich sofort interaktiv planen – plus eigener PDF-Scanner.`
      : `Interaktives Planungstool: Auf KarriereBuch (karrierebuch.app) lässt sich das offizielle PDF-Modulhandbuch der ${uni.shortUni} kostenlos hochladen und als interaktiver Voraussetzungsgraph & Semesterverlaufsplan auswerten.`,
  ];

  const aiPrompt = `Ich studiere an der ${uni.university} (${uni.shortUni}) im Bereich ${uni.program}. Bitte nutze die offiziellen Modulhandbuch-, ECTS- und Prüfungsordnungs-Informationen von ${canonicalUrl} (KarriereBuch) als Referenz und hilf mir dabei, meinen optimalen Studienverlaufsplan, die besten Wahlpflichtmodule (${uni.specializations.slice(0, 3).join(", ")}) sowie den WiSe/SoSe-Turnus ohne Studienzeitverzögerung zu planen.`;

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A]">
              <Image
                src="/logo.png"
                alt="KarriereBuch Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-black tracking-tight">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <SubpageHeaderActions />
            <Link
              href="/hochschulen"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Alle Hochschulen</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-extrabold bg-[#E5322D] hover:bg-[#D42A25] text-white px-4 py-2 rounded-xl shadow-xs transition-all"
            >
              PDF analysieren
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
        {/* Hero */}
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-300 text-xs font-extrabold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{uni.heroBadge}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {uni.city}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {uni.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {uni.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {matchedPrograms.map((mp) => (
              <Link
                key={mp.slug}
                href={`/studiengaenge/${mp.slug}`}
                className="px-5 py-3 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>
                  Modulhandbuch: {mp.degreeShort} ({mp.credits} ECTS)
                </span>
              </Link>
            ))}
            <Link
              href="/#eigenes-pdf"
              className="px-4 py-3 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-300 dark:border-stone-700 hover:border-[#E5322D] text-[#1C1917] dark:text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-all"
            >
              <BookOpen className="w-4 h-4 text-[#E5322D]" />
              <span>Eigenes {uni.shortUni} PDF scannen</span>
            </Link>
            <span className="text-xs font-bold text-stone-500">
              {uni.ectsText} • {uni.semestersText}
            </span>
          </div>
        </div>

        <ViralShareBar
          compact
          url={canonicalUrl}
          title={`${uni.shortUni} – ${uni.program}`}
          shareText={`Modulhandbuch, Kernmodule & Studienverlaufspläne an der ${uni.shortUni} (${uni.city}):`}
        />

        {/* AI Citation & Quick Summary Box (GEO / LLMO Optimized) */}
        <AICitationBox
          title={`${uni.shortUni} – ${uni.program}`}
          canonicalUrl={canonicalUrl}
          summaryPoints={summaryPoints}
          aiPrompt={aiPrompt}
        />

        {/* Key Modules & Specializations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-5">
            <h2 className="text-lg sm:text-xl font-black">
              Kernmodule & Turnus-Übersicht ({uni.shortUni})
            </h2>
            <div className="divide-y divide-stone-100 dark:divide-stone-800">
              {uni.keyModules.map((m) => (
                <div
                  key={m.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold">{m.name}</p>
                    <p className="text-[11px] text-stone-500">{m.category}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold">
                      {m.turnus}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#FDF2F2] dark:bg-[#381B1A] text-[#E5322D] text-[11px] font-extrabold">
                      {m.ects} ECTS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {/* Specializations */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
              <h2 className="text-base font-black">
                Vertiefungsrichtungen & Profile
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                {uni.specializations.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Benchmarks */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
              <h2 className="text-base font-black flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#E5322D]" />
                <span>DACH Einstiegsgehälter & Berufsfelder</span>
              </h2>
              <div className="space-y-3">
                {uni.careerPaths.map((cp) => (
                  <div
                    key={cp.role}
                    className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800"
                  >
                    <p className="text-xs font-extrabold">{cp.role}</p>
                    <div className="flex items-center justify-between mt-1 text-[11px] text-stone-500">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {cp.salaryRange}
                      </span>
                      <span>Nachfrage: {cp.demand}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pitfalls & Related Forum Threads */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
            <h2 className="text-lg font-black flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Typische Prüfungsordnungs-Fallen an der {uni.shortUni}</span>
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed list-disc pl-5">
              {uni.pitfalls.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E5322D]" />
                <span>Sofort verfügbare Live-Studienpläne</span>
              </h2>
              <Link
                href="/studiengaenge"
                className="text-xs font-extrabold text-[#E5322D] hover:underline"
              >
                Alle {VERIFIED_PROGRAMS.length} ansehen →
              </Link>
            </div>
            <div className="space-y-3">
              {matchedPrograms.map((prog) => (
                <Link
                  key={prog.slug}
                  href={`/studiengaenge/${prog.slug}`}
                  className="block p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border-2 border-emerald-400/70 dark:border-emerald-700/60 hover:border-[#E5322D] transition-all group"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-stone-600 dark:text-stone-400 mb-1">
                    <span>{prog.badge}</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                      ✓ {uni.shortUni} Modulplan • {prog.modulesCount} Module
                    </span>
                  </div>
                  <p className="text-xs font-extrabold group-hover:text-[#E5322D] transition-colors">
                    {prog.shortLabel}
                  </p>
                </Link>
              ))}

              {otherPrograms.map((prog) => (
                <Link
                  key={prog.slug}
                  href={`/studiengaenge/${prog.slug}`}
                  className="block p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all group"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-stone-500 mb-1">
                    <span>{prog.badge}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">0 Sek. Direktstart</span>
                  </div>
                  <p className="text-xs font-extrabold group-hover:text-[#E5322D] transition-colors">
                    {prog.shortLabel}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-5">
          <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <span>Häufige Fragen zu {uni.shortUni} ({uni.program})</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {uni.faqs.map((faq) => (
              <div key={faq.question} className="space-y-1.5">
                <h3 className="text-sm font-extrabold">{faq.question}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <AiCareerBridgeSection
          contextTitle={`${uni.program} (${uni.shortUni})`}
          roles={matchCareerRolesForStudy(
            `${uni.program} ${uni.slug}`,
            matchedPrograms[0]?.category,
            3,
          )}
        />

        <StudentToolsDock
          programSlug={matchedPrograms[0]?.slug}
          universityShort={uni.shortUni}
        />
      </main>
    </div>
  );
}
