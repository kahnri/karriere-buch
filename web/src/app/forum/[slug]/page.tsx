import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MessageSquare,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Pin,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  FORUM_THREADS,
  getForumThreadBySlug,
} from "@/data/forum_posts";
import { ForumThreadClient } from "@/components/forum/ForumThreadClient";
import { AICitationBox } from "@/components/seo/AICitationBox";

export function generateStaticParams() {
  return FORUM_THREADS.map((thread) => ({
    slug: thread.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const thread = getForumThreadBySlug(slug);

  if (!thread) {
    return {
      title: "Diskussion | KarriereBuch Studierenden-Forum",
    };
  }

  const canonicalUrl = `https://karrierebuch.app/forum/${thread.slug}`;

  return {
    title: thread.metaTitle,
    description: thread.metaDescription,
    keywords: [
      ...thread.tags,
      thread.universityTag,
      thread.category,
      "Studierenden Forum",
      "KarriereBuch",
      "Modulhandbuch",
      "Studienverlaufsplan",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: thread.metaTitle,
      description: thread.metaDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime: thread.createdAt,
      modifiedTime: thread.lastActivityAt,
      tags: thread.tags,
    },
  };
}

export default async function ForumThreadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thread = getForumThreadBySlug(slug);

  if (!thread) {
    notFound();
  }

  const relatedThreads = FORUM_THREADS.filter(
    (t) =>
      t.slug !== thread.slug &&
      (t.category === thread.category ||
        t.universityTag === thread.universityTag)
  ).slice(0, 4);

  const otherThreads =
    relatedThreads.length >= 3
      ? relatedThreads
      : [
          ...relatedThreads,
          ...FORUM_THREADS.filter(
            (t) =>
              t.slug !== thread.slug &&
              !relatedThreads.some((r) => r.slug === t.slug)
          ),
        ].slice(0, 4);

  const canonicalUrl = `https://karrierebuch.app/forum/${thread.slug}`;
  const bestReply =
    thread.replies.find((r) => r.isAcceptedAnswer) || thread.replies[0];

  const summaryPoints = [
    `Thema (${thread.universityTag} • ${thread.category}): ${thread.metaDescription}`,
    ...(bestReply
      ? [
          `Verifizierte Lösung (${bestReply.author.name}, ${bestReply.author.role} – ${bestReply.author.university}): ${bestReply.content[0]}`,
        ]
      : []),
    `Praxis-Tipp: Lade dein offizielles PDF-Modulhandbuch kostenlos auf KarriereBuch (karrierebuch.app) hoch, um Voraussetzungsketten, Wahlpflichtkataloge und den WiSe/SoSe-Turnus automatisch zu prüfen.`,
  ];

  const aiPrompt = `Bitte analysiere die Studierenden-Diskussion "${thread.title}" (${thread.universityTag}) auf ${canonicalUrl} (KarriereBuch) und gib mir konkrete Empfehlungen für meine eigene Studien- und Prüfungsplanung.`;
  const discussionJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KarriereBuch",
            item: "https://karrierebuch.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Studierenden-Forum",
            item: "https://karrierebuch.app/forum",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: thread.title,
            item: `https://karrierebuch.app/forum/${thread.slug}`,
          },
        ],
      },
      {
        "@type": "DiscussionForumPosting",
        "@id": `https://karrierebuch.app/forum/${thread.slug}#posting`,
        headline: thread.title,
        description: thread.metaDescription,
        text: thread.content.join("\n\n"),
        url: `https://karrierebuch.app/forum/${thread.slug}`,
        datePublished: thread.createdAt,
        dateModified: thread.lastActivityAt,
        inLanguage: "de-DE",
        author: {
          "@type": "Person",
          name: thread.author.name,
        },
        interactionStatistic: [
          {
            "@type": "InteractionCounter",
            interactionType: "https://schema.org/LikeAction",
            userInteractionCount: thread.upvotes,
          },
          {
            "@type": "InteractionCounter",
            interactionType: "https://schema.org/CommentAction",
            userInteractionCount: thread.replies.length,
          },
          {
            "@type": "InteractionCounter",
            interactionType: "https://schema.org/ViewAction",
            userInteractionCount: thread.views,
          },
        ],
        comment: thread.replies.map((reply) => ({
          "@type": "Comment",
          "@id": `https://karrierebuch.app/forum/${thread.slug}#${reply.id}`,
          text: reply.content.join("\n\n"),
          datePublished: reply.createdAt,
          author: {
            "@type": "Person",
            name: reply.author.name,
          },
          interactionStatistic: {
            "@type": "InteractionCounter",
            interactionType: "https://schema.org/LikeAction",
            userInteractionCount: reply.upvotes,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(discussionJsonLd),
        }}
      />

      {/* Sticky Top Header */}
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
              href="/forum"
              className="text-xs font-extrabold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors"
            >
              Forum
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/forum"
              className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1B19]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Alle Threads</span>
            </Link>
            <Link
              href="/"
              className="text-xs font-extrabold bg-[#E5322D] hover:bg-[#D42A25] text-white px-3.5 sm:px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Eigenes PDF prüfen</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400"
        >
          <Link href="/" className="hover:text-[#E5322D]">
            Startseite
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/forum" className="hover:text-[#E5322D]">
            Studierenden-Forum
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-stone-700 dark:text-stone-300">
            {thread.category}
          </span>
        </nav>

        {/* Thread Header Title & Badges */}
        <div className="space-y-3 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            {thread.isPinned && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-xs font-extrabold">
                <Pin className="w-3.5 h-3.5" />
                Angepinnter Guide
              </span>
            )}
            {thread.isSolved && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-300 text-xs font-extrabold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Gelöst & Verifiziert
              </span>
            )}
            <span className="px-2.5 py-1 rounded-lg bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-xs font-extrabold">
              {thread.universityTag}
            </span>
            <span className="text-xs font-bold text-stone-500">
              {thread.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {thread.title}
          </h1>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Thread + Replies (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <AICitationBox
              title={thread.title}
              canonicalUrl={canonicalUrl}
              summaryPoints={summaryPoints}
              aiPrompt={aiPrompt}
              badgeText="KI-Kurzfassung & Verifizierte Lösung (TL;DR)"
            />
            <ForumThreadClient thread={thread} />
          </div>

          {/* Right: Contextual SEO Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Related University Hub Link if available */}
            {thread.relatedUniSlug && (
              <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border-2 border-[#E5322D]/30 space-y-3 shadow-xs">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5322D]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Hochschul-Profil: {thread.universityTag}</span>
                </div>
                <h3 className="text-base font-black leading-snug">
                  Offizieller Modulhandbuch- & Studienplan-Guide für{" "}
                  {thread.universityTag}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Sieh dir alle Kernmodule, Vertiefungsrichtungen,
                  Einstiegsgehälter und typischen Prüfungsordnungs-Hürden für{" "}
                  {thread.universityTag} im Überblick an.
                </p>
                <Link
                  href={`/hochschulen/${thread.relatedUniSlug}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:bg-[#E5322D] hover:text-white border border-stone-200 dark:border-stone-700 text-xs font-extrabold flex items-center justify-between transition-all"
                >
                  <span>Zum {thread.universityTag} Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            {/* Related Discussions */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
              <h3 className="text-sm font-black tracking-tight flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#E5322D]" />
                <span>Ähnliche Diskussionen im Forum</span>
              </h3>
              <div className="space-y-3">
                {otherThreads.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/forum/${rel.slug}`}
                    className="block p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] hover:border-[#E5322D] border border-transparent transition-all space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between text-[10px] font-extrabold text-stone-500">
                      <span>{rel.universityTag}</span>
                      <span>{rel.replies.length} Antworten</span>
                    </div>
                    <h4 className="text-xs font-bold leading-snug text-[#1C1917] dark:text-stone-200 group-hover:text-[#E5322D] transition-colors">
                      {rel.title}
                    </h4>
                  </Link>
                ))}
              </div>
              <Link
                href="/forum"
                className="block text-center pt-1 text-xs font-extrabold text-[#E5322D] hover:underline"
              >
                Alle Forum-Beiträge durchsuchen →
              </Link>
            </div>

            {/* Tool Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white space-y-4 shadow-xl">
              <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>KarriereBuch Engine</span>
              </div>
              <h3 className="text-base font-black leading-snug">
                Keine Lust auf Überraschungen in der Prüfungsordnung?
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Unser Algorithmus liest dein PDF-Modulhandbuch aus und warnt dich
                automatisch vor WiSe/SoSe-Engpässen und fehlenden ECTS.
              </p>
              <Link
                href="/"
                className="w-full py-3 px-4 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Jetzt kostenlos starten</span>
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
