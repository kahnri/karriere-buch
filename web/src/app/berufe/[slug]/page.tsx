import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  HelpCircle,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug } from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { ViralShareBar } from "@/components/seo/ViralShareBar";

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
  const relatedRoles = ALL_AI_CAREER_ROLES.filter(
    (r) => r.slug !== role.slug
  ).slice(0, 3);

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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121211] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CareerHubNavbar locale="de" activePath="/berufe" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center justify-between gap-2 text-xs text-stone-500">
          <Link
            href="/berufe"
            className="inline-flex items-center gap-1.5 font-bold hover:text-[#E5322D] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Alle Berufe 2026</span>
          </Link>
          <span className="font-mono">{role.badge}</span>
        </nav>

        {/* Hero */}
        <section className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-3">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] text-xs font-extrabold border border-rose-200/80 dark:border-rose-900/60">
                {role.marketShiftBadge.de}
              </span>
              <span className="px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-xs font-mono font-bold">
                DACH Report 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-[#1C1917] dark:text-white">
              Ersetzt KI {role.title.de}? Aufgaben-Röntgen &amp; 90-Tage-Plan
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              {role.shortSummary.de}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                AI-Resilienz-Basis
              </span>
              <div className="mt-1 text-3xl font-black font-mono text-[#1C1917] dark:text-white">
                {resilienceScore}
                <span className="text-xs text-stone-400">/100</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Automatisierungs-Anteil
              </span>
              <div className="mt-1 text-3xl font-black font-mono text-[#E5322D]">
                {role.baseAutomationRisk}%
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                AI-Ready Gehalt ({role.salaryUpliftPct})
              </span>
              <div className="mt-1 text-2xl font-black font-mono text-emerald-900 dark:text-emerald-300">
                {role.dachSalaryAiReady}
              </div>
              <p className="text-[11px] text-emerald-800/80 dark:text-emerald-400/80 mt-0.5">
                Standard heute: {role.dachSalaryCurrent}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/hub?role=${role.slug}`}
              className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>90-Tage-Plan im Karriere-Hub starten</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/#xray"
              className="px-5 py-3.5 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-[#1C1917] dark:text-stone-100 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Eigene Aufgaben interaktiv gewichten</span>
            </Link>
          </div>
        </section>

        <ViralShareBar
          compact
          url={canonicalUrl}
          title={`${role.title.de} im KI-Zeitalter 2026`}
          shareText={`Konkretes Aufgaben-Röntgen & 90-Tage-Plan für ${role.title.de} im KI-Zeitalter (AI-Ready Gehalt ${role.dachSalaryAiReady}):`}
        />

        {/* Task Breakdown */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Aufgaben-Röntgen: Automatisierung vs. 10x-Hebel vs. Human Moat
          </h2>
          <div className="space-y-3">
            {role.tasks.map((task) => {
              const badge =
                task.zone === "automate"
                  ? {
                      text: "Automatisierungs-Risiko",
                      icon: Flame,
                      cls: "bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] border-rose-200/80 dark:border-rose-900/60",
                    }
                  : task.zone === "augment"
                  ? {
                      text: "10x KI-Hebel",
                      icon: Zap,
                      cls: "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-900/60",
                    }
                  : {
                      text: "Human Moat (Sicher)",
                      icon: Shield,
                      cls: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-900/60",
                    };
              const Icon = badge.icon;
              return (
                <div
                  key={task.id}
                  className="rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#1C1917] dark:text-white">
                      {task.label.de}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.cls}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>
                        {badge.text} · {task.automationPct}%
                      </span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {task.tacticalMove.de}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {task.aiTools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 text-[11px] font-mono font-semibold text-stone-700 dark:text-stone-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 90-Day Skill Roadmap Preview */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Konkrete 90-Tage Skill-Roadmap &amp; Praxis-Missionen
            </h2>
            <Link
              href={`/hub?role=${role.slug}`}
              className="text-xs font-extrabold text-[#E5322D] hover:underline inline-flex items-center gap-1"
            >
              <span>Interaktiv abhaken im Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {role.skillRoadmap.map((node) => (
              <div
                key={node.id}
                className="rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="font-bold text-[#E5322D]">
                    PHASE {node.phase} · {node.impactLabel.de}
                  </span>
                  <span className="text-stone-400 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />~{node.estimatedHours}h
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1C1917] dark:text-white">
                  {node.title.de}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  <strong className="text-stone-800 dark:text-stone-200">
                    Praxis-Mission:{" "}
                  </strong>
                  {node.microMission.de}
                </p>
                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Proof-of-Work: {node.proofOfWorkArtifact.de}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pivot Matrix */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#E5322D]" />
            <span>Stärkste Karriere-Pivots aus dieser Rolle</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {role.pivotPaths.map((pivot) => (
              <div
                key={pivot.targetRole.de}
                className="rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-black text-[#1C1917] dark:text-white">
                    {pivot.targetRole.de}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-xs font-mono font-bold shrink-0">
                    {pivot.overlapPct}% Match
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {pivot.salaryDelta}
                  </span>
                  <span className="text-stone-500">{pivot.riskDrop}</span>
                  <span className="text-stone-400">· {pivot.timeframe.de}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pivot.missingSkills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800 text-[11px] font-semibold"
                    >
                      + {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#E5322D]" />
            <span>Häufige Fragen zu {role.title.de} &amp; KI</span>
          </h2>
          <div className="space-y-4">
            {role.faqs.map((faq) => (
              <div
                key={faq.question}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-stone-200/70 dark:border-stone-800 space-y-1.5"
              >
                <h3 className="text-sm font-extrabold text-[#1C1917] dark:text-white">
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
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-stone-500 uppercase tracking-wider">
            Weitere 2026 Berufe-Reports
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedRoles.map((r) => (
              <Link
                key={r.slug}
                href={`/berufe/${r.slug}`}
                className="p-4 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 hover:border-[#E5322D] transition-colors space-y-1.5"
              >
                <span className="text-[10px] font-mono text-stone-400">
                  {r.badge} · {r.salaryUpliftPct}
                </span>
                <p className="text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-white">
                  {r.title.de}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#1C1917] dark:bg-[#0D0D0C] text-white p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-stone-800">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
              <Target className="w-4 h-4" />
              <span>KOSTENLOSER PROTOTYP · OHNE LOGIN</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-black">
              Starte jetzt deine 90-Tage-Transformation als {role.title.de}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              Hake Missionen ab, sammle Proof-of-Work-Artefakte und verfolge deinen Live AI-Readiness-Score im Karriere-Hub.
            </p>
          </div>
          <Link
            href={`/hub?role=${role.slug}`}
            className="px-6 py-3.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-sm inline-flex items-center gap-2 shrink-0 shadow-lg transition-colors"
          >
            <span>Im Karriere-Hub starten</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
