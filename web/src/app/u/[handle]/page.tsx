import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import type { HubLocale } from "@/data/ai_career_roles";
import { recordFunnelEvent } from "@/lib/hubAnalytics";
import { loadPublicProfile } from "@/lib/hubStorage";
import { buildOgImageUrl } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ p?: string }>;
}

const COPY: Record<
  HubLocale,
  {
    kicker: string;
    targetLabel: string;
    riskShiftLabel: string;
    milestonesLabel: string;
    updatedLabel: string;
    artifactsHeading: string;
    noArtifactsNote: string;
    viewProof: string;
    phaseLabel: string;
    createOwn: string;
    exploreRoles: string;
    notFoundTitle: string;
    notFoundBody: string;
  }
> = {
  de: {
    kicker: "VERIFIZIERTES AI-READY PROFIL",
    targetLabel: "Ziel-Positionierung",
    riskShiftLabel: "Routine-Entlastung",
    milestonesLabel: "Abgeschlossene Meilensteine",
    updatedLabel: "Aktualisiert",
    artifactsHeading: "Nachgewiesene Arbeitsproben (Proof-of-Work)",
    noArtifactsNote:
      "Noch keine einzelnen Arbeitsproben angeheftet – die 90-Tage-Roadmap befindet sich im Aufbau.",
    viewProof: "Nachweis öffnen",
    phaseLabel: "Phase",
    createOwn: "Eigenen 90-Tage-Plan erstellen",
    exploreRoles: "Alle 50 DACH-Berufe",
    notFoundTitle: "Öffentliches Profil nicht gefunden",
    notFoundBody:
      "Dieser Profil-Link ist unvollständig oder wurde noch nicht veröffentlicht. Du kannst direkt im Hub dein eigenes teilbares AI-Ready Profil erstellen.",
  },
  en: {
    kicker: "VERIFIED AI-READY PROFILE",
    targetLabel: "Target Positioning",
    riskShiftLabel: "Routine Reduction",
    milestonesLabel: "Completed Milestones",
    updatedLabel: "Updated",
    artifactsHeading: "Verified Proof-of-Work Artifacts",
    noArtifactsNote:
      "No individual artifacts attached yet — the 90-day roadmap is currently underway.",
    viewProof: "Open Proof",
    phaseLabel: "Phase",
    createOwn: "Create your 90-Day Plan",
    exploreRoles: "All 50 DACH Roles",
    notFoundTitle: "Public Profile Not Found",
    notFoundBody:
      "This profile link is incomplete or has not been published yet. You can create and share your own AI-Ready profile directly in the Hub.",
  },
  tr: {
    kicker: "DOĞRULANMIŞ AI-READY PROFİL",
    targetLabel: "Hedef Konumlanma",
    riskShiftLabel: "Rutin Yük Azalışı",
    milestonesLabel: "Tamamlanan Adımlar",
    updatedLabel: "Güncellendi",
    artifactsHeading: "Doğrulanmış İş Çıktıları (Proof-of-Work)",
    noArtifactsNote:
      "Henüz tekil iş çıktısı eklenmemiş — 90 günlük yol haritası ilerliyor.",
    viewProof: "Kanıtı Aç",
    phaseLabel: "Faz",
    createOwn: "Kendi 90 Günlük Planını Kur",
    exploreRoles: "Tüm 50 DACH Mesleği",
    notFoundTitle: "Açık Profil Bulunamadı",
    notFoundBody:
      "Bu profil bağlantısı eksik veya henüz yayınlanmamış. Hub içinden kendi paylaşılabilir AI-Ready profilini oluşturabilirsin.",
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const { p } = await searchParams;
  const { profile } = await loadPublicProfile(handle, p);

  if (!profile) {
    return {
      title: "AI-Ready Karriere-Profil | Karrierebuch",
      description:
        "Verifiziertes Proof-of-Work Profil im DACH AI Career Hub auf Karrierebuch.",
      robots: { index: false, follow: true },
    };
  }

  const title = `${profile.displayName} · ${profile.roleTitle}`;
  const subtitle = `${profile.completedCount}/${profile.totalNodes} Meilensteine · Routine-Risiko ${profile.currentRisk}% -> ${profile.targetRisk}%`;
  const ogUrl = buildOgImageUrl({
    title,
    subtitle,
    badge: "PROOF-OF-WORK",
    ects: `${profile.completedCount}/${profile.totalNodes}`,
    country: "DACH",
  });

  return {
    title: `${title} | Karrierebuch`,
    description: subtitle,
    robots: { index: false, follow: true },
    openGraph: {
      title: `${title} | Karrierebuch`,
      description: subtitle,
      type: "profile",
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Karrierebuch`,
      description: subtitle,
      images: [ogUrl],
    },
  };
}

export default async function PublicProfilePage({
  params,
  searchParams,
}: PageProps) {
  const { handle } = await params;
  const { p } = await searchParams;
  const { profile } = await loadPublicProfile(handle, p);

  const locale: HubLocale = profile?.locale || "de";
  const c = COPY[locale] || COPY.de;

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
        <CareerHubNavbar locale={locale} />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
          <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-8 space-y-5">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D92D20]">
              @{handle}
            </span>
            <h1 className="font-serif text-3xl font-medium tracking-tight">
              {c.notFoundTitle}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {c.notFoundBody}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/hub"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#141413] dark:bg-[#F2F1ED] text-white dark:text-[#141413] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {c.createOwn}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/berufe"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors"
              >
                {c.exploreRoles}
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const formattedDate = (() => {
    try {
      return new Intl.DateTimeFormat(
        locale === "tr" ? "tr-TR" : locale === "en" ? "en-US" : "de-DE",
        { year: "numeric", month: "short", day: "numeric" },
      ).format(new Date(profile.updatedAt));
    } catch {
      return profile.updatedAt.slice(0, 10);
    }
  })();

  const progressPct = Math.min(
    100,
    Math.round((profile.completedCount / Math.max(1, profile.totalNodes)) * 100),
  );

  await recordFunnelEvent("public_profile_view", profile.roleSlug).catch(() => {});

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED]">
      <CareerHubNavbar locale={locale} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {/* Editorial Profile Card */}
        <article className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden">
          <div className="h-[3px] bg-[#D92D20]" />

          <div className="p-6 sm:p-10 space-y-8">
            <header className="space-y-3 border-b border-stone-200 dark:border-stone-800 pb-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D92D20] font-medium">
                    {c.kicker}
                  </span>
                  {profile.isPro && (
                    <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#141413] dark:bg-[#F2F1ED] text-white dark:text-[#141413] font-semibold">
                      PRO
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                  @{profile.handle} · {c.updatedLabel}: {formattedDate}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141413] dark:text-[#F2F1ED]">
                {profile.displayName}
              </h1>

              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
                <span className="text-[#141413] dark:text-[#F2F1ED] font-medium">
                  {profile.roleTitle}
                </span>{" "}
                <span className="mx-1.5 text-stone-400">&rarr;</span>{" "}
                <span className="text-stone-700 dark:text-stone-300">
                  {c.targetLabel}: {profile.targetAiReadyRole}
                </span>
              </p>
            </header>

            {/* Key Swiss Metrics Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden">
              <div className="bg-[#FAF9F6] dark:bg-[#141413] p-4 sm:p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {c.milestonesLabel}
                </div>
                <div className="mt-1.5 font-mono text-2xl font-medium text-[#141413] dark:text-[#F2F1ED]">
                  {profile.completedCount} / {profile.totalNodes}
                </div>
                <div className="mt-2 h-1 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#141413] dark:bg-[#F2F1ED]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="bg-[#FAF9F6] dark:bg-[#141413] p-4 sm:p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {c.riskShiftLabel}
                </div>
                <div className="mt-1.5 font-mono text-2xl font-medium text-[#141413] dark:text-[#F2F1ED]">
                  {profile.currentRisk}% &rarr; {profile.targetRisk}%
                </div>
                <div className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                  -{Math.max(0, profile.currentRisk - profile.targetRisk)}% Routine-Exposure
                </div>
              </div>

              <div className="bg-[#FAF9F6] dark:bg-[#141413] p-4 sm:p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Proof-of-Work
                </div>
                <div className="mt-1.5 font-mono text-2xl font-medium text-[#141413] dark:text-[#F2F1ED]">
                  {profile.artifacts.length}
                </div>
                <div className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                  DACH Hub Benchmark
                </div>
              </div>
            </section>

            {/* Artifacts List */}
            <section className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400">
                {c.artifactsHeading}
              </h2>

              {profile.artifacts.length === 0 ? (
                <div className="border border-dashed border-stone-300 dark:border-stone-700 rounded-lg p-6 text-sm text-stone-500 dark:text-stone-400">
                  {c.noArtifactsNote}
                </div>
              ) : (
                <div className="divide-y divide-stone-200 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 rounded-lg">
                  {profile.artifacts.map((item, idx) => (
                    <div
                      key={`${item.nodeId}-${idx}`}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#D92D20] shrink-0" />
                          <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {c.phaseLabel} {item.phase}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-medium text-[#141413] dark:text-[#F2F1ED]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                          {item.artifact}
                        </p>
                      </div>

                      {item.proofUrl && (
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 dark:border-stone-700 font-mono text-xs text-[#141413] dark:text-[#F2F1ED] hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                        >
                          {c.viewProof}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </article>

        {/* Quiet Footer CTA */}
        <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-2">
          <div className="text-xs text-stone-500 dark:text-stone-400 font-mono">
            KARRIEREBUCH.APP · DACH AI CAREER HUB
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/hub?role=${encodeURIComponent(profile.roleSlug)}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141413] dark:bg-[#F2F1ED] text-white dark:text-[#141413] text-xs font-medium hover:opacity-90 transition-opacity"
            >
              {c.createOwn}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/berufe"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 hover:text-[#141413] dark:hover:text-[#F2F1ED] transition-colors"
            >
              {c.exploreRoles}
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
