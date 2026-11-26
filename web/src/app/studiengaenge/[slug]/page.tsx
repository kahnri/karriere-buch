import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Sparkles,
  Clock,
  Compass,
  HelpCircle,
  Zap,
  TrendingUp,
  Layers,
  ShieldCheck,
  Calendar,
  Award,
  ArrowLeftRight,
  Scale,
} from "lucide-react";
import {
  VERIFIED_PROGRAMS,
  getVerifiedProgramBySlug,
  VerifiedProgramEntry,
} from "@/data/curricula_catalog";
import { getUniversityBySlug } from "@/data/seo_universities";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { AiCareerBridgeSection } from "@/components/seo/AiCareerBridgeSection";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { ViralShareBar } from "@/components/seo/ViralShareBar";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";
import { matchCareerRolesForStudy } from "@/lib/studyCareerBridge";
import { SITE_URL } from "@/lib/siteConfig";
import { Module } from "@/types/curriculum";

export function generateStaticParams() {
  return VERIFIED_PROGRAMS.map((prog) => ({
    slug: prog.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getVerifiedProgramBySlug(slug);

  if (!program) {
    return {
      title: "Studiengang nicht gefunden | KarriereBuch",
    };
  }

  const title = `${program.shortLabel} Modulhandbuch, Studienplan & ECTS 2026`;
  const description = `Offizielles Modulhandbuch für ${program.degreeShort} an der ${program.universityShort} (${program.credits} ECTS, ${program.semesters} Semester, 2026). Interaktiver Studienverlaufsplan, GOP/STEOP-Check, WiSe/SoSe-Turnus, Voraussetzungsketten und Karrierepfade kostenlos planen.`;
  const canonicalUrl = `${SITE_URL}/studiengaenge/${program.slug}`;
  const ogImageUrl = `https://www.karrierebuch.app/api/og?title=${encodeURIComponent(
    program.shortLabel
  )}&subtitle=${encodeURIComponent(
    `${program.universityShort} · Modulhandbuch & Studienverlaufsplan`
  )}&badge=${encodeURIComponent(
    program.badge || program.degreeType
  )}&ects=${encodeURIComponent(
    `${program.credits} ECTS · ${program.semesters} Sem.`
  )}&country=${encodeURIComponent(program.country)}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${program.shortLabel} – Studienverlaufsplan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prog = getVerifiedProgramBySlug(slug);

  if (!prog) {
    notFound();
  }

  const ds = prog.dataset;
  const uniSlug = prog.seoSlugs[0];
  const uni = uniSlug ? getUniversityBySlug(uniSlug) : undefined;
  const canonicalUrl = `https://www.karrierebuch.app/studiengaenge/${prog.slug}`;

  // Collect all modules
  const allModules: Module[] = [
    ...(ds.core_mandatory || []),
    ...(ds.modules || []),
  ];

  // Group modules by recommended semester
  const modulesBySemester = new Map<number, Module[]>();
  for (const m of allModules) {
    const sem = Number(m.semester_recommended) || 1;
    if (!modulesBySemester.has(sem)) {
      modulesBySemester.set(sem, []);
    }
    modulesBySemester.get(sem)!.push(m);
  }

  const sortedSemesters = Array.from(modulesBySemester.keys()).sort(
    (a, b) => a - b
  );

  // Identify bottleneck gateway modules (modules that have prerequisites or are prerequisites for others)
  const isPrereqFor = new Map<string, string[]>();
  for (const m of allModules) {
    const prereqs = [
      ...(m.prerequisites?.hard || []),
      ...(m.prerequisites?.recommended || []),
    ];
    for (const req of prereqs) {
      if (!isPrereqFor.has(req)) isPrereqFor.set(req, []);
      isPrereqFor.get(req)!.push(m.id);
    }
  }

  const gatewayModules = allModules.filter(
    (m) => (isPrereqFor.get(m.id)?.length || 0) > 0 || (m.prerequisites?.hard?.length || 0) > 0
  );

  // Country Flag
  const countryFlag =
    prog.country === "DE"
      ? "🇩🇪 Deutschland"
      : prog.country === "AT"
      ? "🇦🇹 Österreich"
      : "🇨🇭 Schweiz";

  // Category Label
  const categoryLabel =
    prog.category === "informatik"
      ? "Informatik & KI"
      : prog.category === "maschinenbau"
      ? "Maschinenbau & Mobilität"
      : prog.category === "elektrotechnik"
      ? "Elektrotechnik & IT"
      : prog.category === "bau_umwelt"
      ? "Bau- & Umweltingenieurwesen"
      : prog.category === "wirtschaft_recht"
      ? "BWL, VWL, Finance & Jura (LL.B. / LL.M.)"
      : prog.category === "natur_gesundheit"
      ? "Architektur, Psychologie & Life Sciences"
      : "Wirtschaftsingenieur & Winfo";

  // Dynamic FAQs for Program
  const faqs = [
    {
      question: `Wie viele ECTS und Semester umfasst ${prog.degreeShort} an der ${prog.universityShort}?`,
      answer: `Der Studiengang umfasst regulär ${prog.credits} ECTS-Punkte bei einer Regelstudienzeit von ${prog.semesters} Semestern. Der Abschluss lautet ${ds.program?.degree || prog.degreeType}.`,
    },
    {
      question: `In welchem Turnus (Wintersemester vs. Sommersemester) können Module belegt werden?`,
      answer: `Der Studienverlaufsplan ist so aufgebaut, dass Kernmodule im definierten Turnus (WiSe bzw. SoSe) angeboten werden. Über KarriereBuch lässt sich der Studienverlaufsplan sowohl mit Start im Winter- als auch im Sommersemester ohne Turnus-Kollisionen simulieren.`,
    },
    {
      question: `Welche Module sind besonders kritisch für das Vermeiden von Studienzeitverzögerungen?`,
      answer: `Besonders die Grundlagenmodule der ersten beiden Semester (z.B. ${allModules.slice(0, 2).map((m) => m.title).join(", ")}) bilden die formale und empfohlene Basis für spätere Vertiefungen. Ein Nichtbestehen kann nachfolgende Schwerpunktmodule blockieren.`,
    },
    {
      question: `Welche Einstiegsgehälter und Karrierechancen gibt es nach dem Abschluss?`,
      answer: `Absolventen von ${prog.universityShort} im Bereich ${prog.degreeShort} erzielen im DACH-Raum Einstiegsgehälter von typischerweise ${ds.careers?.[0]?.salary_range_dach || "58.000 € – 85.000 €"}. Besonders gefragt sind Profile wie ${ds.careers?.map((c) => c.title).slice(0, 2).join(" und ") || "Software- & Systemarchitekten"}.`,
    },
    {
      question: `Wie kann ich das Modulhandbuch der ${prog.universityShort} interaktiv nutzen?`,
      answer: `Mit einem Klick auf 'Studienplan interaktiv öffnen' wird das vollständige Modulhandbuch mit allen ${prog.modulesCount} Modulen, ECTS-Katalogen und dem interaktiven Voraussetzungsgraphen in 0 Sekunden geladen – 100 % kostenlos und ohne Login.`,
    },
  ];

  // Schema.org JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${canonicalUrl}#course`,
        name: `${prog.shortLabel} (Modulhandbuch & Studienverlaufsplan)`,
        description: `Offizielles Modulhandbuch und ECTS-Studienverlaufsplan für ${prog.degreeShort} an der ${prog.universityShort}.`,
        url: canonicalUrl,
        inLanguage: "de",
        educationalCredentialAwarded: ds.program?.degree || prog.degreeType,
        timeToComplete: `P${prog.semesters * 6}M`,
        provider: {
          "@type": "CollegeOrUniversity",
          name: ds.program?.university || prog.universityShort,
          address: {
            "@type": "PostalAddress",
            addressLocality: prog.city,
            addressCountry: prog.country,
          },
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "full-time",
          duration: `P${prog.semesters * 6}M`,
          instructor: {
            "@type": "Organization",
            name: ds.program?.faculty || prog.universityShort,
          },
        },
        hasPart: allModules.slice(0, 12).map((m) => ({
          "@type": "Course",
          name: m.title,
          courseCode: m.id,
          numberOfCredits: m.credits,
          description: m.content || `${m.title} (${m.credits} ECTS)`,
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
            name: "Studiengänge",
            item: "https://www.karrierebuch.app/studiengaenge",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: prog.shortLabel,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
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

  const summaryPoints = [
    `Studiengang: ${prog.degreeShort} an der ${prog.universityShort} in ${prog.city} (${countryFlag}).`,
    `Umfang: ${prog.credits} ECTS-Punkte verteilt auf ${prog.semesters} Semester Regelstudienzeit mit ${prog.modulesCount} akkreditierten Modulen.`,
    `Fokus: ${prog.highlightsDe || "Wissenschaftliche Fundierung & Industriepraxis"}.`,
    `Karriere & Gehalt: Typische Einstiegsgehälter von ${ds.careers?.[0]?.salary_range_dach || "58.000 € – 85.000 €"} für Positionen wie ${ds.careers?.[0]?.title || "Systems Engineer"}.`,
    `Interaktive Planung: Über KarriereBuch (karrierebuch.app/?program=${prog.slug}) kann der Studienverlaufsplan mit allen Voraussetzungsketten in 0 Sekunden direkt gestartet werden.`,
  ];

  const aiPrompt = `Ich studiere ${prog.degreeShort} an der ${prog.universityShort}. Bitte analysiere das offizielle Modulhandbuch von ${canonicalUrl} (KarriereBuch) und erstelle für mich einen maßgeschneiderten Semesterplan ohne Turnus-Konflikte (WiSe/SoSe) und mit optimaler Ausrichtung auf ${ds.careers?.[0]?.title || "gefragte Karrieren"}.`;

  // Programs at the same university
  const sameUniPrograms = VERIFIED_PROGRAMS.filter(
    (p) =>
      p.slug !== prog.slug &&
      (p.universityShort === prog.universityShort ||
        p.seoSlugs.some((s) => prog.seoSlugs.includes(s)))
  ).slice(0, 6);

  // Related programs (same category across peer universities)
  const sameUniSlugSet = new Set(sameUniPrograms.map((p) => p.slug));
  const relatedPrograms = VERIFIED_PROGRAMS.filter(
    (p) =>
      p.slug !== prog.slug &&
      !sameUniSlugSet.has(p.slug) &&
      p.category === prog.category
  ).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A]">
              <Image src="/logo.png" alt="KarriereBuch Logo" width={32} height={32} className="w-full h-full object-cover" />
            </div>
            <span className="text-lg font-black tracking-tight">
              Karriere<span className="text-[#E5322D]">Buch</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <SubpageHeaderActions />
            <Link
              href="/studiengaenge"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Alle Studiengänge</span>
            </Link>
            <Link
              href={`/?program=${prog.slug}`}
              className="text-xs font-bold bg-[#E5322D] hover:bg-[#D42A25] text-white px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interaktiv öffnen</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
          <Link href="/" className="hover:text-stone-900 dark:hover:text-stone-100">
            KarriereBuch
          </Link>
          <span>/</span>
          <Link href="/studiengaenge" className="hover:text-stone-900 dark:hover:text-stone-100">
            Studiengänge
          </Link>
          <span>/</span>
          <span className="text-stone-900 dark:text-stone-200 font-bold truncate">
            {prog.shortLabel}
          </span>
        </nav>

        {/* Hero Section */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-stone-200/70 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              <MapPin className="w-3 h-3" />
              <span>{prog.city} ({countryFlag})</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300">
              <GraduationCap className="w-3 h-3" />
              <span>{prog.degreeType} • {prog.credits} ECTS</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300">
              <Clock className="w-3 h-3" />
              <span>{prog.semesters} Semester</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300">
              <Layers className="w-3 h-3" />
              <span>{categoryLabel}</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-stone-500 px-2 py-0.5 rounded-md border border-stone-200 dark:border-stone-800">
              {prog.badge}
            </span>
          </div>

          <div className="max-w-4xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {prog.universityShort} • {prog.degreeShort}
            </h1>
            <p className="text-lg sm:text-xl font-bold text-stone-600 dark:text-stone-300">
              Offizielles Modulhandbuch, Voraussetzungsketten & Studienverlaufsplan
            </p>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
              {ds.program?.faculty ? `${ds.program.faculty} • ` : ""}
              Visualisiere alle {prog.modulesCount} Pflicht- und Wahlmodule dieses Bologna-akkreditierten Curriculums. Überprüfe die WiSe/SoSe-Verfügbarkeit, schütze dich vor Vorlesungs-Engpässen und plane deinen optimalen Studienverlauf bis zum Abschluss.
            </p>
          </div>

          {/* Primary Action Bar */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border-2 border-emerald-500/40 dark:border-emerald-700/50 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Verifiziertes Curriculum • 0-Sekunden Direktstart</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                Lade diesen Studienplan sofort in den interaktiven Modulplaner mit graphischer Voraussetzungsanalyse.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href={`/?program=${prog.slug}`}
                className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-white" />
                <span>Studienplan interaktiv öffnen</span>
              </Link>
              {uni && (
                <Link
                  href={`/hochschulen/${uni.slug}`}
                  className="px-4 py-3.5 rounded-2xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Hochschul-Profil</span>
                </Link>
              )}
              <Link
                href={`/vergleich?a=${prog.slug}`}
                className="px-4 py-3.5 rounded-2xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#E5322D]" />
                <span>Mit anderer Uni vergleichen</span>
              </Link>
              {!(prog.degreeType.startsWith("M.") || prog.degreeType === "LL.M.") && (
                <Link
                  href={`/master-check?bachelor=${prog.slug}`}
                  className="px-4 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Master-Check (300 ECTS)</span>
                </Link>
              )}
            </div>
          </div>

          <ViralShareBar
            compact
            url={canonicalUrl}
            title={prog.shortLabel}
            shareText={`Interaktiver Studienverlaufsplan, Modulhandbuch & ECTS-Rechner für ${prog.degreeShort} an der ${prog.universityShort} (${prog.credits} ECTS):`}
          />
        </section>

        {/* Key Metrics Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Leistungsumfang
            </span>
            <p className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-stone-100">
              {prog.credits} <span className="text-sm font-bold text-stone-500">ECTS</span>
            </p>
            <p className="text-xs text-stone-500">
              {prog.semesters} Semester Regelstudienzeit
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Modulanzahl
            </span>
            <p className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-stone-100">
              {prog.modulesCount} <span className="text-sm font-bold text-stone-500">Module</span>
            </p>
            <p className="text-xs text-stone-500">
              Inklusive Pflicht- & Wahlkatalogen
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Startturnus
            </span>
            <p className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-stone-100">
              WiSe & SoSe
            </p>
            <p className="text-xs text-stone-500">
              Topologisch validiert ohne Turnus-Kollision
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Prüfungsordnung
            </span>
            <p className="text-lg sm:text-xl font-black tracking-tight text-stone-900 dark:text-stone-100 truncate">
              {ds.program?.version || "PO 2024/2026"}
            </p>
            <p className="text-xs text-stone-500 truncate">
              {ds.program?.degree || prog.degreeType}
            </p>
          </div>
        </section>

        {/* Bottlenecks & Critical Prerequisites Analysis */}
        {gatewayModules.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                Kritische Pfade & Voraussetzungsketten im Modulhandbuch
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
              Studienverzögerungen entstehen selten durch mangelnden Fleiß, sondern durch unbemerkte Voraussetzungsketten. Folgende Module sind Schlüssel-Engpässe, da sie nachfolgende Lehrveranstaltungen freischalten oder spezifische Vorkenntnisse verlangen:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gatewayModules.slice(0, 6).map((m) => {
                const unlocks = isPrereqFor.get(m.id) || [];
                const hardReqs = m.prerequisites?.hard || [];
                return (
                  <div
                    key={m.id}
                    className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-amber-300/80 dark:border-amber-800/60 shadow-xs flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-stone-500">
                        <span>{m.id}</span>
                        <span className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                          {m.credits} ECTS • {m.turnus}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-sm sm:text-base text-stone-900 dark:text-stone-100 mt-1">
                        {m.title}
                      </h3>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                        {m.content}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px] space-y-1">
                      {unlocks.length > 0 && (
                        <div className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Schaltet {unlocks.length} Folgemodul(e) frei</span>
                        </div>
                      )}
                      {hardReqs.length > 0 && (
                        <div className="text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>Voraussetzung: {hardReqs.join(", ")}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Semester-by-Semester Curriculum Breakdown */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#E5322D]" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Regulärer Studienverlaufsplan nach Semestern
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
            Überblick über die im Modulhandbuch der {prog.universityShort} empfohlenen Semesterkontingente. Alle Module sind modularisiert und lassen sich im interaktiven Planer flexibel anpassen.
          </p>

          <div className="space-y-6">
            {sortedSemesters.map((sem) => {
              const semMods = modulesBySemester.get(sem) || [];
              const semEcts = semMods.reduce((sum, m) => sum + m.credits, 0);

              return (
                <div
                  key={sem}
                  className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-stone-200/80 dark:border-stone-800">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-black text-xs flex items-center justify-center">
                        {sem}
                      </span>
                      <h3 className="text-base sm:text-lg font-black tracking-tight">
                        {sem}. Fachsemester
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                      {semEcts} ECTS geplant
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {semMods.map((m) => (
                      <div
                        key={m.id}
                        className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200/70 dark:border-stone-800/80 flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-stone-500">
                            <span>{m.id}</span>
                            <span className="font-bold text-stone-700 dark:text-stone-300">
                              {m.turnus}
                            </span>
                          </div>
                          <p className="font-extrabold text-xs sm:text-sm text-stone-900 dark:text-stone-100 mt-1 line-clamp-2">
                            {m.title}
                          </p>
                          {m.competencies && (
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                              {m.competencies}
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-stone-200/60 dark:border-stone-800/60 flex items-center justify-between text-[11px]">
                          <span className="font-extrabold text-[#E5322D]">
                            {m.credits} ECTS
                          </span>
                          <span className="text-stone-500 text-[10px]">
                            {m.exam?.type || "Prüfung"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Careers & Salary Range */}
        {ds.careers && ds.careers.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                Berufsperspektiven & DACH-Einstiegsgehälter
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
              Welche Berufsfelder eröffnet dieser Abschluss? Auf Basis von Absolventenbefragungen und DACH-Tarifstrukturen (u.a. IG Metall, Schweizer Industrie):
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ds.careers.map((c) => (
                <div
                  key={c.id}
                  className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-black tracking-tight text-stone-900 dark:text-stone-100">
                      {c.title}
                    </h3>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                      {c.market_demand_level || "Sehr hoch"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {c.description}
                  </p>

                  <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-stone-500">
                        Typisches DACH Einstiegsgehalt
                      </span>
                      <p className="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-400">
                        {c.salary_range_dach}
                      </p>
                    </div>
                  </div>

                  {c.target_skills && c.target_skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {c.target_skills.map((s) => (
                        <span
                          key={s}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#22201E] border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* AI Citation Box */}
        <AICitationBox
          title={`${prog.universityShort} ${prog.degreeShort}`}
          canonicalUrl={canonicalUrl}
          summaryPoints={summaryPoints}
          aiPrompt={aiPrompt}
        />

        {/* Program FAQs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-stone-700 dark:text-stone-300" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Häufige Fragen zu {prog.degreeShort} an der {prog.universityShort}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2"
              >
                <h3 className="font-extrabold text-sm sm:text-base text-stone-900 dark:text-stone-100">
                  {f.question}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Same University Programs */}
        {sameUniPrograms.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                Weitere Studiengänge an der {prog.universityShort}
              </h2>
              {prog.seoSlugs[0] && (
                <Link
                  href={`/hochschulen/${prog.seoSlugs[0]}`}
                  className="text-xs font-bold text-[#E5322D] flex items-center gap-1 hover:underline shrink-0"
                >
                  Hochschul-Profil <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {sameUniPrograms.map((sp) => (
                <div
                  key={sp.slug}
                  className="group p-4 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-2.5 shadow-2xs"
                >
                  <Link href={`/studiengaenge/${sp.slug}`} className="block">
                    <div className="flex items-center justify-between text-[10px] font-extrabold text-stone-500">
                      <span>{sp.universityShort}</span>
                      <span>{sp.degreeType} • {sp.credits} ECTS</span>
                    </div>
                    <p className="text-xs sm:text-sm font-black text-stone-900 dark:text-stone-100 group-hover:text-[#E5322D] transition-colors mt-0.5">
                      {sp.degreeShort}
                    </p>
                  </Link>
                  <div className="flex items-center justify-between gap-2 text-[11px] pt-2 border-t border-stone-100 dark:border-stone-800">
                    <Link
                      href={`/vergleich?a=${prog.slug}&b=${sp.slug}`}
                      className="font-bold text-stone-600 dark:text-stone-400 hover:text-[#E5322D] transition-colors"
                    >
                      Vergleichen
                    </Link>
                    <Link
                      href={`/studiengaenge/${sp.slug}`}
                      className="text-[#E5322D] font-bold flex items-center gap-0.5 text-xs"
                    >
                      Modulhandbuch <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Programs & Cross-Links */}
        {relatedPrograms.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                Verwandte Studiengänge & Alternativen
              </h2>
              <Link
                href={`/studiengaenge?category=${prog.category}`}
                className="text-xs font-bold text-[#E5322D] flex items-center gap-1 hover:underline"
              >
                Alle {VERIFIED_PROGRAMS.length} Studiengänge <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedPrograms.map((rp) => (
                <div
                  key={rp.slug}
                  className="group p-4 rounded-2xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] transition-all flex flex-col justify-between gap-2.5 shadow-2xs"
                >
                  <Link href={`/studiengaenge/${rp.slug}`} className="block">
                    <div className="flex items-center justify-between text-[10px] font-extrabold text-stone-500">
                      <span>{rp.universityShort}</span>
                      <span>{rp.country} • {rp.credits} ECTS</span>
                    </div>
                    <p className="text-xs sm:text-sm font-black text-stone-900 dark:text-stone-100 group-hover:text-[#E5322D] transition-colors mt-0.5">
                      {rp.degreeShort}
                    </p>
                  </Link>
                  <div className="flex items-center justify-between gap-2 text-[11px] pt-2 border-t border-stone-100 dark:border-stone-800">
                    <Link
                      href={`/vergleich?a=${prog.slug}&b=${rp.slug}`}
                      className="font-bold text-stone-600 dark:text-stone-400 hover:text-[#E5322D] transition-colors truncate"
                      title={`${prog.universityShort} vs. ${rp.universityShort} direkt vergleichen`}
                    >
                      Direktvergleich: {prog.universityShort} vs. {rp.universityShort}
                    </Link>
                    <Link
                      href={`/studiengaenge/${rp.slug}`}
                      className="text-[#E5322D] font-bold flex items-center gap-0.5 text-xs shrink-0"
                    >
                      Ansehen <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <AiCareerBridgeSection
          contextTitle={prog.degreeShort}
          roles={matchCareerRolesForStudy(
            `${prog.shortLabel} ${prog.degreeShort} ${prog.slug}`,
            prog.category,
            3,
          )}
        />

        <StudentToolsDock
          programSlug={prog.slug}
          universityShort={prog.universityShort}
          degreeShort={prog.degreeShort}
          isBachelor={!(prog.degreeType.startsWith("M.") || prog.degreeType === "LL.M.")}
        />

        {/* Bottom CTA */}
        <section className="p-8 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Interaktiver 0-Sekunden Start</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Bereit, deinen Studienverlaufsplan interaktiv zu planen?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Öffne den vollständigen Studienplan für {prog.shortLabel} im interaktiven KarriereBuch-Solver – ohne Login, ohne Installation und mit sofortiger Turnus- und Notenanalyse.
            </p>
          </div>
          <Link
            href={`/?program=${prog.slug}`}
            className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm shrink-0 shadow-lg transition-all flex items-center gap-2"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Jetzt Studienplan interaktiv öffnen</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
