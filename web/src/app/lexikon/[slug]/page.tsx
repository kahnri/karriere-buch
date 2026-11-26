import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { LEXIKON_TERMS, getLexikonTermBySlug } from "@/data/lexikon_terms";
import { AICitationBox } from "@/components/seo/AICitationBox";
import { StudentToolsDock } from "@/components/seo/StudentToolsDock";
import { SubpageHeaderActions } from "@/components/navigation/SubpageHeaderActions";

export function generateStaticParams() {
  return LEXIKON_TERMS.map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getLexikonTermBySlug(slug);

  if (!item) {
    return { title: "Lexikon | KarriereBuch" };
  }

  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: {
      canonical: `https://www.karrierebuch.app/lexikon/${item.slug}`,
    },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: `https://www.karrierebuch.app/lexikon/${item.slug}`,
      type: "article",
    },
  };
}

export default async function LexikonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getLexikonTermBySlug(slug);

  if (!item) {
    notFound();
  }

  const otherTerms = LEXIKON_TERMS.filter((t) => t.slug !== item.slug).slice(
    0,
    5
  );

  const canonicalUrl = `https://www.karrierebuch.app/lexikon/${item.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        name: item.term,
        description: item.definitionSummary,
        url: canonicalUrl,
        inDefinedTermSet: "https://www.karrierebuch.app/lexikon",
      },
      {
        "@type": "FAQPage",
        mainEntity: item.sections.map((sec) => ({
          "@type": "Question",
          name: sec.heading,
          acceptedAnswer: {
            "@type": "Answer",
            text: sec.paragraphs.join(" "),
          },
        })),
      },
    ],
  };

  const aiPrompt = `Bitte erkläre mir das Thema "${item.term}" auf Basis der offiziellen Prüfungsordnungs-Referenz auf ${canonicalUrl} (KarriereBuch) und zeige mir, wie ich das konkret auf meine eigene Prüfungsordnung und meinen ECTS-Studienplan anwende.`;

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 dark:bg-[#141312]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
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
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <Link
              href="/lexikon"
              className="text-xs font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D]"
            >
              Lexikon
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <SubpageHeaderActions />
            <Link
              href="/lexikon"
              className="hidden sm:flex text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Alle Begriffe</span>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
          <Link href="/" className="hover:text-[#E5322D]">
            Startseite
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/lexikon" className="hover:text-[#E5322D]">
            Studien-Lexikon
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-stone-800 dark:text-stone-200">
            {item.shortTitle}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Content (8 cols) */}
          <article className="lg:col-span-8 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-extrabold text-[#E5322D]">
                {item.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {item.term}
              </h1>
            </div>

            {/* Kurzdefinition (Featured Snippet Target) */}
            <div className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Kurzdefinition
              </div>
              <p className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 leading-relaxed">
                {item.definitionSummary}
              </p>
            </div>

            {/* Key Facts */}
            <div className="space-y-2.5">
              <h2 className="text-base font-black">Wichtige Eckpunkte</h2>
              <ul className="space-y-2">
                {item.keyFacts.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <AICitationBox
              title={item.shortTitle}
              canonicalUrl={canonicalUrl}
              summaryPoints={item.keyFacts}
              aiPrompt={aiPrompt}
            />

            {/* Sections */}
            {item.sections.map((sec, idx) => (
              <div key={idx} className="space-y-3 pt-2">
                <h2 className="text-lg sm:text-xl font-black">{sec.heading}</h2>
                {sec.paragraphs.map((p, pi) => (
                  <p
                    key={pi}
                    className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}

            {/* Tool Action Banner */}
            <div className="p-6 rounded-2xl bg-[#1C1917] text-white flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Direkt in der Praxis anwenden</span>
                </div>
                <p className="text-sm font-extrabold">{item.relatedToolLabel}</p>
              </div>
              <Link
                href={item.relatedToolPath}
                className="px-5 py-3 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold shrink-0 inline-flex items-center gap-2"
              >
                <span>Jetzt öffnen</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5322D]">
                <Sparkles className="w-4 h-4" />
                <span>100% Kostenloses Tool</span>
              </div>
              <h3 className="text-sm font-black leading-snug">
                Voraussetzungen & Turnus interaktiv planen
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Starte direkt mit einem verifizierten Studiengang (TU Dortmund, TUM, RWTH) oder importiere dein eigenes Modulhandbuch.
              </p>
              <Link
                href="/"
                className="block text-xs font-extrabold text-[#E5322D] hover:underline pt-1"
              >
                Zum interaktiven Studienplaner →
              </Link>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-3">
              <h3 className="text-sm font-black">Weitere Lexikon-Begriffe</h3>
              <div className="space-y-2">
                {otherTerms.map((ot) => (
                  <Link
                    key={ot.slug}
                    href={`/lexikon/${ot.slug}`}
                    className="block p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] text-xs font-bold transition-colors"
                  >
                    {ot.term}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-10">
          <StudentToolsDock currentPath="/lexikon" />
        </div>
      </main>
    </div>
  );
}
