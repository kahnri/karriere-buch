"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ThumbsUp,
  MessageSquare,
  CheckCircle2,
  Share2,
  Send,
  Sparkles,
  BookOpen,
  GraduationCap,
  Eye,
  Calendar,
} from "lucide-react";
import { ForumThread, ForumReply } from "@/data/forum_posts";

interface ForumThreadClientProps {
  thread: ForumThread;
}

export function ForumThreadClient({ thread }: ForumThreadClientProps) {
  const storageReplyKey = `karrierebuch_forum_replies_${thread.slug}`;
  const storageVoteKey = `karrierebuch_forum_votes_${thread.slug}`;

  const [customReplies, setCustomReplies] = useState<ForumReply[]>([]);
  const [votes, setVotes] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  // Reply form state
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyUni, setReplyUni] = useState(thread.universityTag);
  const [replySemester, setReplySemester] = useState("4. Semester");
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    try {
      const savedReplies = localStorage.getItem(storageReplyKey);
      if (savedReplies) {
        setCustomReplies(JSON.parse(savedReplies));
      }
      const savedVotes = localStorage.getItem(storageVoteKey);
      if (savedVotes) {
        setVotes(JSON.parse(savedVotes));
      }
    } catch {}
  }, [storageReplyKey, storageVoteKey]);

  const toggleVote = (id: string) => {
    const next = { ...votes, [id]: !votes[id] };
    setVotes(next);
    try {
      localStorage.setItem(storageVoteKey, JSON.stringify(next));
    } catch {}
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const cleanName = replyAuthor.trim() || "Studierender";
    const initials = cleanName
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    const newReply: ForumReply = {
      id: `custom-${Date.now()}`,
      author: {
        name: cleanName,
        handle: `@${cleanName.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
        role: "Community-Mitglied",
        university: replyUni.trim() || thread.universityTag,
        semester: replySemester.trim(),
        avatarInitials: initials || "ST",
        badge: "Neue Antwort",
      },
      createdAt: new Date().toISOString(),
      upvotes: 1,
      content: replyText
        .trim()
        .split("\n\n")
        .filter(Boolean),
    };

    const updated = [...customReplies, newReply];
    setCustomReplies(updated);
    try {
      localStorage.setItem(storageReplyKey, JSON.stringify(updated));
    } catch {}

    setReplyText("");
  };

  const allReplies = [...thread.replies, ...customReplies];
  const mainThreadVotes = thread.upvotes + (votes["main"] ? 1 : 0);

  return (
    <div className="space-y-8">
      {/* Main Question Card */}
      <article className="rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Author Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1C1917] dark:bg-stone-800 text-white font-black text-sm flex items-center justify-center shrink-0">
              {thread.author.avatarInitials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-sm text-[#1C1917] dark:text-white">
                  {thread.author.name}
                </span>
                <span className="text-xs text-stone-400">
                  {thread.author.handle}
                </span>
                {thread.author.badge && (
                  <span className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[10px] font-bold">
                    {thread.author.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {thread.author.role} • {thread.author.university}
                {thread.author.semester ? ` (${thread.author.semester})` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(thread.createdAt).toLocaleDateString("de-DE", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {thread.views.toLocaleString("de-DE")} Aufrufe
            </span>
          </div>
        </div>

        {/* Summary TL;DR Box for Quick SEO & Featured Snippet Value */}
        {thread.summaryTldr && thread.summaryTldr.length > 0 && (
          <div className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Das Wichtigste in Kürze (Zusammenfassung)</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed list-disc pl-5">
              {thread.summaryTldr.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Question Body */}
        <div className="space-y-4 text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-relaxed">
          {thread.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {thread.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#242220] border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Bar */}
        <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleVote("main")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                votes["main"]
                  ? "bg-[#FDF2F2] dark:bg-[#381B1A] border-[#E5322D] text-[#E5322D]"
                  : "bg-[#FAF9F5] dark:bg-[#141312] border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-[#E5322D]"
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Hilfreiche Frage ({mainThreadVotes})</span>
            </button>

            <a
              href="#reply-form"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 text-xs font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Antworten ({allReplies.length})</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const msg = `💬 Spannende Diskussion im Studierenden-Forum (${thread.universityTag}): "${thread.title}" – https://karrierebuch.app/forum/${thread.slug}`;
                window.open(
                  `https://wa.me/?text=${encodeURIComponent(msg)}`,
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer transition-all"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-800 text-xs font-bold text-stone-600 dark:text-stone-400 hover:text-[#E5322D] cursor-pointer"
            >
              <span>{copied ? "✓ Kopiert!" : "Link kopieren"}</span>
            </button>
          </div>
        </div>
      </article>

      {/* Inline Conversion Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#1C1917] to-[#292524] text-white flex flex-col sm:flex-row items-center justify-between gap-5 shadow-lg">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-extrabold">
            <GraduationCap className="w-4 h-4" />
            <span>Passend zu diesem Thema: {thread.universityTag}</span>
          </div>
          <h3 className="text-base sm:text-lg font-black">
            Willst du deinen eigenen Studienverlaufsplan auf Voraussetzungsfallen
            prüfen?
          </h3>
          <p className="text-xs text-stone-300 max-w-2xl">
            Lade dein offizielles Modulhandbuch (PDF) kostenlos hoch oder teste
            direkt unser interaktives Muster-Curriculum im KarriereBuch
            Workspace.
          </p>
        </div>
        <Link
          href="/"
          className="px-5 py-3 rounded-2xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs shrink-0 flex items-center gap-2 shadow-md transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Modulhandbuch-PDF analysieren</span>
        </Link>
      </div>

      {/* Replies Section */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#E5322D]" />
          <span>
            {allReplies.length}{" "}
            {allReplies.length === 1
              ? "Antwort aus der Community"
              : "Antworten & Erfahrungsberichte"}
          </span>
        </h2>

        {allReplies.map((reply) => {
          const isReplyVoted = !!votes[reply.id];
          const replyVotes = reply.upvotes + (isReplyVoted ? 1 : 0);

          return (
            <div
              key={reply.id}
              className={`rounded-3xl p-6 sm:p-7 border transition-all space-y-4 ${
                reply.isAcceptedAnswer
                  ? "bg-white dark:bg-[#1A1917] border-emerald-500/70 dark:border-emerald-600/70 shadow-md"
                  : "bg-white dark:bg-[#1A1917] border-stone-200 dark:border-stone-800 shadow-2xs"
              }`}
            >
              {reply.isAcceptedAnswer && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-300 text-xs font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Hilfreichste Antwort • Von Studierenden bestätigt</span>
                </div>
              )}

              {/* Reply Author */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${
                      reply.isAcceptedAnswer
                        ? "bg-emerald-600 text-white"
                        : "bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200"
                    }`}
                  >
                    {reply.author.avatarInitials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-xs sm:text-sm">
                        {reply.author.name}
                      </span>
                      {reply.author.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[10px] font-bold">
                          {reply.author.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">
                      {reply.author.role} • {reply.author.university}
                      {reply.author.semester
                        ? ` (${reply.author.semester})`
                        : ""}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-stone-400">
                  {new Date(reply.createdAt).toLocaleDateString("de-DE", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              {/* Reply Content */}
              <div className="space-y-3 text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {reply.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Reply Upvote */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleVote(reply.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                    isReplyVoted
                      ? "bg-[#FDF2F2] dark:bg-[#381B1A] border-[#E5322D] text-[#E5322D]"
                      : "bg-[#FAF9F5] dark:bg-[#141312] border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#E5322D]"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Hilfreich ({replyVotes})</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Write Reply Form */}
      <section
        id="reply-form"
        className="rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-xs space-y-5"
      >
        <h3 className="text-base sm:text-lg font-black">
          Eigene Erfahrung oder Antwort teilen
        </h3>
        <form onSubmit={handleAddReply} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Name / Nickname
              </label>
              <input
                type="text"
                value={replyAuthor}
                onChange={(e) => setReplyAuthor(e.target.value)}
                placeholder="z.B. Nico (TU Dortmund)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Hochschule
              </label>
              <input
                type="text"
                value={replyUni}
                onChange={(e) => setReplyUni(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Semester / Rolle
              </label>
              <input
                type="text"
                value={replySemester}
                onChange={(e) => setReplySemester(e.target.value)}
                placeholder="z.B. 5. Semester B.Sc."
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold mb-1">
              Deine Antwort *
            </label>
            <textarea
              required
              rows={4}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Teile deine Erfahrungen zu Modulen, Klausuren, Prüfungsordnung oder Wahlkatalogen..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Antwort veröffentlichen</span>
          </button>
        </form>
      </section>
    </div>
  );
}
