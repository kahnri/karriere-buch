import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";

export function generateStaticParams() {
  return ALL_AI_CAREER_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getAiRoleBySlug(slug);
  if (!role) {
    return { title: "Berufs-Report nicht gefunden | KarriereBuch" };
  }

  const title = `Ersetzt KI ${role.title.de} 2026? Aufgaben-Röntgen, Gehalt & 90-Tage-Plan | KarriereBuch`;
  const description = `${role.shortSummary.de} DACH-Gehalt AI-Ready: ${role.dachSalaryAiReady} (${role.salaryUpliftPct}). Interaktive 90-Tage-Skill-Roadmap & Karriere-Pivots.`;
  const canonicalUrl = `https://karrierebuch.app/berufe/${role.slug}`;
  const ogImageUrl = `https://karrierebuch.app/api/og?title=${encodeURIComponent(
    `${role.title.de} im KI-Zeitalter 2026`
  )}&subtitle=${encodeURIComponent(
    `KI-Risiko ${role.baseAutomationRisk}% · AI-Ready Gehalt ${role.dachSalaryAiReady} (${role.salaryUpliftPct})`
  )}&badge=${encodeURIComponent(role.badge)}&ects=${encodeURIComponent(
    `Resilienz ${100 - role.baseAutomationRisk}/100`
  )}&country=DACH`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: role.title.de }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function BerufDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getAiRoleBySlug(slug);
  if (!role) notFound();

  const canonicalUrl = `https://karrierebuch.app/berufe/${role.slug}`;
  const resilienceScore = 100 - role.baseAutomationRisk;
  const sameCategoryRoles = ALL_AI_CAREER_ROLES.filter(
    (r) => r.slug !== role.slug && r.category === role.category
  );
  const relatedRoles =
    sameCategoryRoles.length >= 4
      ? sameCategoryRoles.slice(0, 4)
      : [
          ...sameCategoryRoles,
          ...ALL_AI_CAREER_ROLES.filter(
            (r) => r.slug !== role.slug && r.category !== role.category
          ),
        ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "KarriereBuch", item: "https://karrierebuch.app" },
          { "@type": "ListItem", position: 2, name: "Berufe 2026", item: "https://karrierebuch.app/berufe" },
          { "@type": "ListItem", position: 3, name: role.title.de, item: canonicalUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: role.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CareerHubNavbar locale="de" activePath="/berufe" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-stone-500">
          <Link
            href="/berufe"
            className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Alle Berufe</span>
          </Link>
          <span className="font-mono">{role.badge} · Report 2026</span>
        </div>

        {/* Editorial Article Header */}
        <header className="space-y-6">
          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-[#141413] dark:text-white">
              {role.title.de}{" "}
              <span className="italic text-stone-500 dark:text-stone-400">
                im KI-Zeitalter
              </span>
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              {role.shortSummary.de}
            </p>
          </div>

          {/* 3-Column Hairline Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 py-5">
            <div className="pb-4 sm:pb-0 sm:pr-6">
              <span className="text-xs text-stone-500 block">Resilienz-Basis</span>
              <span className="font-mono text-3xl font-semibold text-[#141413] dark:text-white">
                {resilienceScore}
                <span className="text-sm text-stone-400 font-normal">/100</span>
              </span>
            </div>
            <div className="py-4 sm:py-0 sm:px-6">
              <span className="text-xs text-stone-500 block">Automatisierbar</span>
              <span className="font-mono text-3xl font-semibold text-[#D92D20]">
                {role.baseAutomationRisk}%
              </span>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-6">
              <span className="text-xs text-stone-500 block">
                AI-Ready Gehalt ({role.salaryUpliftPct})
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#141413] dark:text-white block">
                {role.dachSalaryAiReady}
              </span>
              <span className="text-[11px] font-mono text-stone-400">
                heute: {role.dachSalaryCurrent}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link
              href={`/hub?role=${role.slug}`}
              className="px-5 py-2.5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>90-Tage-Plan im Hub starten</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/#check"
              className="font-medium text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              Eigene Aufgaben gewichten →
            </Link>
          </div>
        </header>

        {/* Task Breakdown Table */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            01 · Aufgaben-Röntgen
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.tasks.map((task) => {
              const zoneText =
                task.zone === "automate"
                  ? "Automatisierung"
                  : task.zone === "augment"
                  ? "KI-Hebel"
                  : "Human Moat";
              return (
                <div
                  key={task.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-8 space-y-1">
                    <h3 className="text-sm font-medium text-[#141413] dark:text-white">
                      {task.label.de}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {task.tacticalMove.de}
                    </p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right font-mono space-y-1">
                    <span
                      className={`text-xs block font-medium ${
                        task.zone === "automate"
                          ? "text-[#D92D20]"
                          : "text-[#141413] dark:text-stone-200"
                      }`}
                    >
                      {zoneText} · {task.automationPct}%
                    </span>
                    <span className="text-[11px] text-stone-400 block">
                      {task.aiTools.join(" · ")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 90-Day Roadmap List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
              02 · 90-Tage-Praxisplan
            </h2>
            <Link
              href={`/hub?role=${role.slug}`}
              className="text-xs font-medium text-[#D92D20] hover:underline"
            >
              Interaktiv abhaken →
            </Link>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.skillRoadmap.map((node, idx) => (
              <div key={node.id} className="py-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-400">
                  <span>
                    0{idx + 1} · PHASE {node.phase} · {node.impactLabel.de}
                  </span>
                  <span>~{node.estimatedHours}h</span>
                </div>
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {node.title.de}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {node.microMission.de}
                </p>
                <p className="text-xs font-mono text-stone-500 pt-1">
                  Ergebnis: {node.proofOfWorkArtifact.de}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pivots */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            03 · Stärkste Karriere-Pivots
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.pivotPaths.map((pivot) => (
              <div
                key={pivot.targetRole.de}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                    {pivot.targetRole.de}
                  </h3>
                  <p className="text-xs font-mono text-stone-400">
                    {pivot.missingSkills.join(" · ")}
                  </p>
                </div>
                <div className="sm:text-right font-mono text-xs shrink-0 space-y-0.5">
                  <span className="block font-medium text-[#141413] dark:text-white">
                    {pivot.salaryDelta}
                  </span>
                  <span className="block text-stone-400">
                    {pivot.overlapPct}% Match · {pivot.timeframe.de}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-400">
            04 · Häufige Fragen
          </h2>
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {role.faqs.map((faq) => (
              <div key={faq.question} className="py-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Roles */}
        <section className="pt-4 space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
            Weitere Reports
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {relatedRoles.map((r) => (
              <Link
                key={r.slug}
                href={`/berufe/${r.slug}`}
                className="text-stone-600 dark:text-stone-300 hover:text-[#D92D20] underline underline-offset-4 transition-colors"
              >
                {r.title.de}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
