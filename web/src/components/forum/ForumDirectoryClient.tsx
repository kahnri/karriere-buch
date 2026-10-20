"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  MessageSquare,
  ThumbsUp,
  Eye,
  CheckCircle2,
  Pin,
  PlusCircle,
  Sparkles,
  GraduationCap,
  Filter,
  ArrowUpRight,
  Clock,
  BookOpen,
  X,
  Send,
} from "lucide-react";
import {
  ForumThread,
  ForumCategory,
  FORUM_CATEGORIES,
} from "@/data/forum_posts";
import { ThemeToggle } from "@/components/ThemeToggle";

const CUSTOM_THREADS_KEY = "karrierebuch_forum_custom_threads_v1";
const UPVOTED_THREADS_KEY = "karrierebuch_forum_upvoted_threads_v1";

interface ForumDirectoryClientProps {
  initialThreads: ForumThread[];
}

export function ForumDirectoryClient({
  initialThreads,
}: ForumDirectoryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedUni, setSelectedUni] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"popular" | "recent">("popular");

  const [customThreads, setCustomThreads] = useState<ForumThread[]>([]);
  const [upvotedSlugs, setUpvotedSlugs] = useState<Record<string, boolean>>({});
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);

  // New Thread Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<ForumCategory>(
    "Modulhandbuch & Prüfungsordnung"
  );
  const [newUni, setNewUni] = useState("TU Dortmund");
  const [newAuthorName, setNewAuthorName] = useState("");
  const [newSemester, setNewSemester] = useState("3. Fachsemester");
  const [newContent, setNewContent] = useState("");
  const [newTags, setNewTags] = useState("");

  useEffect(() => {
    try {
      const savedThreads = localStorage.getItem(CUSTOM_THREADS_KEY);
      if (savedThreads) {
        setCustomThreads(JSON.parse(savedThreads));
      }
      const savedUpvotes = localStorage.getItem(UPVOTED_THREADS_KEY);
      if (savedUpvotes) {
        setUpvotedSlugs(JSON.parse(savedUpvotes));
      }
    } catch (e) {
      console.warn("Failed to load forum local storage:", e);
    }
  }, []);

  const allThreads = useMemo(() => {
    return [...customThreads, ...initialThreads];
  }, [customThreads, initialThreads]);

  const universityOptions = useMemo(() => {
    const set = new Set<string>();
    allThreads.forEach((t) => set.add(t.universityTag));
    return Array.from(set);
  }, [allThreads]);

  const filteredThreads = useMemo(() => {
    return allThreads
      .filter((t) => {
        if (selectedCategory !== "ALL" && t.category !== selectedCategory) {
          return false;
        }
        if (selectedUni !== "ALL" && t.universityTag !== selectedUni) {
          return false;
        }
        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase();
          const inTitle = t.title.toLowerCase().includes(q);
          const inContent = t.content.some((p) => p.toLowerCase().includes(q));
          const inTags = t.tags.some((tag) => tag.toLowerCase().includes(q));
          const inUni = t.universityTag.toLowerCase().includes(q);
          return inTitle || inContent || inTags || inUni;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        if (sortBy === "popular") {
          return b.upvotes - a.upvotes;
        }
        return (
          new Date(b.lastActivityAt).getTime() -
          new Date(a.lastActivityAt).getTime()
        );
      });
  }, [allThreads, selectedCategory, selectedUni, searchQuery, sortBy]);

  const handleToggleUpvote = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = { ...upvotedSlugs, [slug]: !upvotedSlugs[slug] };
    setUpvotedSlugs(updated);
    try {
      localStorage.setItem(UPVOTED_THREADS_KEY, JSON.stringify(updated));
    } catch {}
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const cleanName = newAuthorName.trim() || "Studierender (Gast)";
    const initials = cleanName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    const slugBase = newTitle
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 70);

    const newThread: ForumThread = {
      slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
      title: newTitle.trim(),
      metaTitle: `${newTitle.trim()} | KarriereBuch Forum`,
      metaDescription: newContent.trim().slice(0, 155),
      category: newCategory,
      universityTag: newUni.trim() || "Allgemein (DACH)",
      tags: newTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .concat([newUni.trim() || "Studium"]),
      author: {
        name: cleanName,
        handle: `@${cleanName.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
        role: "Studierender",
        university: newUni.trim() || "DACH Hochschule",
        semester: newSemester.trim(),
        avatarInitials: initials || "ST",
        badge: "Community-Beitrag",
      },
      createdAt: new Date().toISOString(),
      lastActivityAt: new Date().toISOString(),
      views: 1,
      upvotes: 1,
      isPinned: false,
      isSolved: false,
      summaryTldr: [newContent.trim().slice(0, 180) + "..."],
      content: newContent
        .trim()
        .split("\n\n")
        .filter(Boolean),
      replies: [],
    };

    const updatedCustom = [newThread, ...customThreads];
    setCustomThreads(updatedCustom);
    try {
      localStorage.setItem(CUSTOM_THREADS_KEY, JSON.stringify(updatedCustom));
    } catch {}

    setNewTitle("");
    setNewContent("");
    setNewTags("");
    setIsNewPostModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Search, Filter & New Post Bar */}
      <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-4 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Durchsuche Diskussionen (z.B. 'TU Dortmund Wahlkatalog', 'GOP TUM', 'IG Metall Gehalt', 'Drittversuch')..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-[#1C1917] dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D]"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Sort Toggle */}
            <div className="inline-flex rounded-xl bg-[#FAF9F5] dark:bg-[#141312] p-1 border border-stone-200 dark:border-stone-800">
              <button
                type="button"
                onClick={() => setSortBy("popular")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  sortBy === "popular"
                    ? "bg-white dark:bg-[#242220] text-[#E5322D] shadow-2xs"
                    : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                }`}
              >
                Beliebt
              </button>
              <button
                type="button"
                onClick={() => setSortBy("recent")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  sortBy === "recent"
                    ? "bg-white dark:bg-[#242220] text-[#E5322D] shadow-2xs"
                    : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                }`}
              >
                Aktuell
              </button>
            </div>

            {/* New Question CTA */}
            <button
              type="button"
              onClick={() => setIsNewPostModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm shadow-xs transition-all cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Frage stellen</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
              selectedCategory === "ALL"
                ? "bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] border-[#1C1917] dark:border-white"
                : "bg-[#FAF9F5] dark:bg-[#141312] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:border-stone-400"
            }`}
          >
            Alle Themen ({allThreads.length})
          </button>
          {FORUM_CATEGORIES.map((cat) => {
            const count = allThreads.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-[#E5322D] text-white border-[#E5322D]"
                    : "bg-[#FAF9F5] dark:bg-[#141312] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:border-[#E5322D]/50"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* University Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800/80">
          <span className="text-[11px] font-bold text-stone-400 mr-1.5 flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5" />
            Hochschule:
          </span>
          <button
            type="button"
            onClick={() => setSelectedUni("ALL")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              selectedUni === "ALL"
                ? "bg-amber-100 dark:bg-amber-950/60 text-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                : "text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
            }`}
          >
            Alle DACH-Hochschulen
          </button>
          {universityOptions.map((uni) => (
            <button
              key={uni}
              type="button"
              onClick={() => setSelectedUni(uni)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedUni === uni
                  ? "bg-amber-100 dark:bg-amber-950/60 text-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                  : "text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
              }`}
            >
              {uni}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout: Threads List + Right SEO Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Threads Column (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {filteredThreads.length === 0 ? (
            <div className="p-12 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 text-center space-y-3">
              <MessageSquare className="w-8 h-8 text-stone-400 mx-auto" />
              <h3 className="text-base font-extrabold">
                Keine passenden Beiträge gefunden
              </h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Für deine aktuelle Filterkombination gibt es noch keinen Thread.
                Stelle jetzt die erste Frage an die Studierenden-Community!
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("ALL");
                  setSelectedUni("ALL");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#E5322D] hover:underline cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            filteredThreads.map((thread) => {
              const isUpvoted = !!upvotedSlugs[thread.slug];
              const displayUpvotes = thread.upvotes + (isUpvoted ? 1 : 0);

              return (
                <article
                  key={thread.slug}
                  className="group relative rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 hover:border-[#E5322D] dark:hover:border-[#E5322D] p-5 sm:p-6 shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Left Upvote Box */}
                    <button
                      type="button"
                      onClick={(e) => handleToggleUpvote(e, thread.slug)}
                      className={`flex flex-col items-center justify-center w-12 py-2.5 rounded-2xl border text-xs font-extrabold shrink-0 transition-all cursor-pointer ${
                        isUpvoted
                          ? "bg-[#FDF2F2] dark:bg-[#381B1A] border-[#E5322D] text-[#E5322D]"
                          : "bg-[#FAF9F5] dark:bg-[#141312] border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#E5322D]"
                      }`}
                      title="Hilfreiche Diskussion unterstützen"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 mb-1" />
                      <span>{displayUpvotes}</span>
                    </button>

                    {/* Center Content */}
                    <div className="flex-1 min-w-0 space-y-2.5">
                      {/* Top Meta Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        {thread.isPinned && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                            <Pin className="w-3 h-3" />
                            Angepinnt
                          </span>
                        )}
                        {thread.isSolved && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                            <CheckCircle2 className="w-3 h-3" />
                            Beantwortet
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[10px] font-extrabold">
                          {thread.universityTag}
                        </span>
                        <span className="text-[11px] font-semibold text-stone-400">
                          • {thread.category}
                        </span>
                      </div>

                      {/* Title Link */}
                      <h2 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug text-[#1C1917] dark:text-stone-100 group-hover:text-[#E5322D] transition-colors">
                        <Link
                          href={`/forum/${thread.slug}`}
                          className="focus:outline-none"
                        >
                          {thread.title}
                        </Link>
                      </h2>

                      {/* Preview Snippet */}
                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                        {thread.content[0]}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {thread.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#242220] border border-stone-200 dark:border-stone-700/80 text-stone-600 dark:text-stone-300"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer Author & Stats */}
                      <div className="pt-3 mt-2 border-t border-stone-100 dark:border-stone-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#1C1917] dark:bg-stone-700 text-white text-[9px] font-black flex items-center justify-center">
                            {thread.author.avatarInitials}
                          </span>
                          <span className="font-bold text-stone-700 dark:text-stone-300">
                            {thread.author.name}
                          </span>
                          <span className="hidden sm:inline text-stone-400">
                            ({thread.author.university})
                          </span>
                        </div>

                        <div className="flex items-center gap-4 font-bold">
                          <span className="inline-flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5 text-[#E5322D]" />
                            {thread.replies.length}{" "}
                            {thread.replies.length === 1
                              ? "Antwort"
                              : "Antworten"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            {thread.views.toLocaleString("de-DE")} Aufrufe
                          </span>
                          <Link
                            href={`/forum/${thread.slug}`}
                            className="text-[#E5322D] hover:underline inline-flex items-center gap-0.5 font-extrabold"
                          >
                            <span>Zum Thread</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Right Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Direct Tool Conversion Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1C1917] to-[#292524] text-white space-y-4 shadow-xl border border-stone-800">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kostenloser KI-Studienplaner</span>
            </div>
            <h3 className="text-lg font-black leading-snug">
              Prüfe dein eigenes Modulhandbuch (PDF) in 30 Sekunden
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              Statt stundenlang in Foren nach Voraussetzungsketten und
              WiSe/SoSe-Turnus zu suchen: Lade dein offizielles PDF-Modulhandbuch
              hoch und erhalte sofort deinen interaktiven Curriculum-Graphen.
            </p>
            <Link
              href="/"
              className="w-full py-3 px-4 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <BookOpen className="w-4 h-4" />
              <span>Eigenes Modulhandbuch analysieren</span>
            </Link>
          </div>

          {/* Supported Universities Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-4">
            <h3 className="text-sm font-extrabold tracking-tight flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#E5322D]" />
              <span>Beliebte Hochschul-Guides</span>
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              Direktzugriff auf unsere kuratierten Modulhandbuch-Analysen und
              ECTS-Pläne deutscher Universitäten & Fachhochschulen:
            </p>
            <div className="space-y-2 text-xs font-bold">
              <Link
                href="/hochschulen/tu-dortmund-maschinenbau"
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] transition-colors"
              >
                <span>TU Dortmund • Maschinenbau</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/hochschulen/fh-dortmund-wirtschaftsinformatik"
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] transition-colors"
              >
                <span>FH Dortmund • Wirtschaftsinformatik</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/hochschulen/rwth-aachen-maschinenbau"
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] transition-colors"
              >
                <span>RWTH Aachen • Maschinenbau</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/hochschulen/tu-muenchen-informatik"
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] transition-colors"
              >
                <span>TU München (TUM) • Informatik</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/hochschulen/kit-karlsruhe-maschinenbau"
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] hover:text-[#E5322D] transition-colors"
              >
                <span>KIT Karlsruhe • Maschinenbau</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/hochschulen"
                className="block text-center pt-2 text-[#E5322D] hover:underline font-extrabold"
              >
                Alle DACH-Hochschulen ansehen →
              </Link>
            </div>
          </div>

          {/* Community Guidelines */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 space-y-2.5 text-xs text-stone-600 dark:text-stone-400">
            <h4 className="font-extrabold text-[#1C1917] dark:text-stone-200">
              Über das KarriereBuch Studierenden-Forum
            </h4>
            <p className="leading-relaxed">
              Hier tauschen sich Bachelor- und Masterstudierende aus Deutschland,
              Österreich und der Schweiz über Prüfungsordnungen (PO/FPSO/SPO),
              Wahlpflichtkataloge, Drittversuche und Einstiegsgehälter aus.
            </p>
          </div>
        </aside>
      </div>

      {/* Create New Post Modal */}
      {isNewPostModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-black">
                Neue Frage im Studierenden-Forum stellen
              </h3>
              <button
                type="button"
                onClick={() => setIsNewPostModalOpen(false)}
                className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateThread} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold mb-1.5">
                  Titel deiner Frage *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="z.B. RWTH Maschinenbau: Wann am besten Thermodynamik I & II schreiben?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Kategorie
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as ForumCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                  >
                    {FORUM_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Hochschule / Studiengang
                  </label>
                  <input
                    type="text"
                    value={newUni}
                    onChange={(e) => setNewUni(e.target.value)}
                    placeholder="z.B. TU Dortmund, TUM, KIT..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Dein Name / Nickname
                  </label>
                  <input
                    type="text"
                    value={newAuthorName}
                    onChange={(e) => setNewAuthorName(e.target.value)}
                    placeholder="z.B. Jannik M."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold mb-1.5">
                    Fachsemester
                  </label>
                  <input
                    type="text"
                    value={newSemester}
                    onChange={(e) => setNewSemester(e.target.value)}
                    placeholder="z.B. 3. Semester B.Sc."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold mb-1.5">
                  Deine Frage / Erfahrungsbericht *
                </label>
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Beschreibe deine Frage zum Modulhandbuch, zur Prüfungsordnung oder zur Semesterplanung so konkret wie möglich..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold mb-1.5">
                  Tags (kommagetrennt)
                </label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="z.B. Modulhandbuch, ECTS, Wahlkatalog"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewPostModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-bold cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Beitrag veröffentlichen</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
