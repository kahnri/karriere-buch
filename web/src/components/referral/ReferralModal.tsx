"use client";

import React, { useState } from "react";
import {
  X,
  Users,
  Copy,
  Check,
  Gift,
  Sparkles,
  Send,
  MessageCircle,
  Mail,
  Crown,
  CheckCircle2,
  UserPlus,
  Share2,
} from "lucide-react";
import { useAuth, isAuthorizedDeveloper } from "@/context/AuthContext";
import { Locale, Translations } from "@/locales";

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  locale?: Locale;
}

const COPY = {
  de: {
    title: "Kommilitonen einladen",
    subtitle: "Teile KarriereBuch in deiner Lerngruppe & sichere dir PRO kostenlos",
    badgeTitle: "Dein Empfehlungs-Bonus",
    rewardDesc:
      "Lade 2 Kommilitonen ein. Sobald du 2 Studienfreunde einlädst, schaltest du 1 Monat KarriereBuch PRO (Semester-Pass) komplett kostenlos frei!",
    progressLabel: "Erreichte Empfehlungen:",
    friendsUnit: "Kommilitonen",
    step1: "1. Kommilitone",
    step2: "2. Kommilitone (1 Monat PRO)",
    unlockedBanner: "🎉 Glückwunsch! Du hast 2 Kommilitonen eingeladen.",
    claimBtn: "🎁 1 Monat PRO jetzt kostenlos aktivieren",
    claimedBadge: "✅ KarriereBuch PRO Belohnung ist aktiv!",
    linkLabel: "Dein persönlicher Einladungslink:",
    copyBtn: "Kopieren",
    copiedBtn: "Kopiert!",
    emailInviteLabel: "Kommilitonen direkt per Uni-Mail einladen:",
    emailPlaceholder: "z.B. max.mustermann@stud.fh-dortmund.de",
    emailSendBtn: "Einladen",
    emailSentToast: "Einladung gespeichert & E-Mail vorbereitet!",
    shareGroupLabel: "Direkt in WhatsApp- & Lerngruppen teilen:",
    invitedListLabel: "Deine eingeladenen Kommilitonen:",
    statusJoined: "Eingeladen ✓",
    shareMessage: (link: string) =>
      `Hey! 🎓 Ich plane gerade meinen Studienverlauf und meine Wahlmodule mit KarriereBuch (KI-Studienplaner). Probier es mal mit deinem Modulhandbuch aus: ${link}`,
    emailSubject: "Studienverlauf & Wahlmodule planen mit KarriereBuch 🎓",
  },
  tr: {
    title: "Dönem Arkadaşını Davet Et",
    subtitle: "KarriereBuch'u çalışma grubunla paylaş, ücretsiz PRO kazan",
    badgeTitle: "Öğrenci Davet Ödülün",
    rewardDesc:
      "2 dönem arkadaşını davet et. 2 arkadaşını davet ettiğinde 1 Aylık KarriereBuch PRO (Semester-Pass) paketini tamamen ücretsiz aç!",
    progressLabel: "Tamamlanan Davetler:",
    friendsUnit: "Arkadaş",
    step1: "1. Arkadaş",
    step2: "2. Arkadaş (1 Ay PRO)",
    unlockedBanner: "🎉 Tebrikler! 2 dönem arkadaşını davet ettin.",
    claimBtn: "🎁 1 Aylık PRO Ödülünü Şimdi Etkinleştir",
    claimedBadge: "✅ KarriereBuch PRO Ödülün Aktif!",
    linkLabel: "Kişisel Davet Bağlantın:",
    copyBtn: "Kopyala",
    copiedBtn: "Kopyalandı!",
    emailInviteLabel: "Arkadaşını E-Posta ile Doğrudan Davet Et:",
    emailPlaceholder: "örn. ahmet.yilmaz@tu-dortmund.de",
    emailSendBtn: "Davet Et",
    emailSentToast: "Davet kaydedildi!",
    shareGroupLabel: "WhatsApp & Öğrenci Gruplarında Paylaş:",
    invitedListLabel: "Davet Ettiğin Arkadaşların:",
    statusJoined: "Davet Edildi ✓",
    shareMessage: (link: string) =>
      `Selam! 🎓 Dönem derslerimi ve seçmeli modüllerimi KarriereBuch (Yapay Zeka Ders Planlayıcı) ile planlıyorum. Kendi modül el kitabınla mutlaka dene: ${link}`,
    emailSubject: "KarriereBuch ile Dönem ve Kariyer Planlaması 🎓",
  },
  en: {
    title: "Invite Classmates",
    subtitle: "Share KarriereBuch with your study group & unlock free PRO",
    badgeTitle: "Your Referral Reward",
    rewardDesc:
      "Invite 2 classmates. Once you invite 2 study friends, you unlock 1 Month of KarriereBuch PRO (Semester-Pass) completely free!",
    progressLabel: "Completed Referrals:",
    friendsUnit: "Classmates",
    step1: "1st Classmate",
    step2: "2nd Classmate (1 Mo. PRO)",
    unlockedBanner: "🎉 Congrats! You have invited 2 classmates.",
    claimBtn: "🎁 Activate 1 Month Free PRO Now",
    claimedBadge: "✅ KarriereBuch PRO Reward is Active!",
    linkLabel: "Your Personal Invite Link:",
    copyBtn: "Copy",
    copiedBtn: "Copied!",
    emailInviteLabel: "Invite a Classmate Directly via Email:",
    emailPlaceholder: "e.g. alex.student@tu-dortmund.de",
    emailSendBtn: "Invite",
    emailSentToast: "Invite recorded!",
    shareGroupLabel: "Share Directly in Study Groups:",
    invitedListLabel: "Your Invited Classmates:",
    statusJoined: "Invited ✓",
    shareMessage: (link: string) =>
      `Hey! 🎓 I'm planning my degree roadmap and elective modules with KarriereBuch (AI Curriculum Planner). Try it out with your module handbook: ${link}`,
    emailSubject: "Plan your degree & electives with KarriereBuch 🎓",
  },
};

export function ReferralModal({ isOpen, onClose, locale = "de" }: ReferralModalProps) {
  const {
    user,
    referralCode,
    invitedFriends,
    recordReferralInvite,
    claimReferralReward,
  } = useAuth();

  const [copied, setCopied] = useState(false);
  const [friendEmail, setFriendEmail] = useState("");
  const [inviteToast, setInviteToast] = useState<string | null>(null);
  const [rewardJustClaimed, setRewardJustClaimed] = useState(false);

  if (!isOpen) return null;

  const c = COPY[locale] || COPY.de;

  const currentOrigin =
    typeof window !== "undefined" ? window.location.origin : "https://karrierebuch.app";

  const referralLink = `${currentOrigin}/?ref=${referralCode}`;
  const shareText = c.shareMessage(referralLink);

  const count = invitedFriends.length;
  const target = 2;
  const progressPercent = Math.min(100, Math.round((count / target) * 100));
  const canClaim = count >= target;
  const isAlreadyPro = Boolean(user?.isPremium && user?.plan === "pro");

  const showToast = (msg: string) => {
    setInviteToast(msg);
    setTimeout(() => setInviteToast(null), 3000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmailInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = friendEmail.trim();
    if (!trimmed || !trimmed.includes("@")) return;

    recordReferralInvite(trimmed, "joined");
    setFriendEmail("");
    showToast(c.emailSentToast);
  };

  const handleShareWhatsApp = () => {
    recordReferralInvite(`WhatsApp Lerngruppe (${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`, "joined");
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const handleShareTelegram = () => {
    recordReferralInvite(`Telegram Gruppe (${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`, "joined");
    const url = `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const handleShareMailClient = () => {
    recordReferralInvite(`Uni E-Mail Share (${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`, "joined");
    const mailto = `mailto:?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(shareText)}`;
    window.location.href = mailto;
  };

  const handleClaimReward = () => {
    const ok = claimReferralReward();
    if (ok) {
      setRewardJustClaimed(true);
    }
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-amber-950 flex items-center justify-center shadow-xs shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg tracking-tight text-[#121212] dark:text-white">
                {c.title}
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                {c.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Reward & Milestone Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/60 dark:from-amber-950/30 dark:to-orange-950/15 border border-amber-200 dark:border-amber-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{c.badgeTitle}</span>
              </div>
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400/30 dark:bg-amber-500/20 text-amber-950 dark:text-amber-200">
                {Math.min(count, target)} / {target} {c.friendsUnit}
              </span>
            </div>

            <p className="text-xs text-[#444444] dark:text-[#D4D4D4] leading-relaxed">
              {c.rewardDesc}
            </p>

            {/* Progress Bar */}
            <div className="space-y-2 pt-1">
              <div className="w-full h-2.5 rounded-full bg-amber-200/60 dark:bg-amber-950/70 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
                  style={{ width: `${ Math.max(8, progressPercent) }%` }}
                />
              </div>

              {/* 2 Milestone Pills */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                    count >= 1
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300"
                      : "bg-white/60 dark:bg-[#1C1C1C]/60 border-amber-200/60 dark:border-amber-900/40 text-[#737373] dark:text-[#A3A3A3]"
                  }`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${count >= 1 ? "text-emerald-600 dark:text-emerald-400" : "opacity-40"}`} />
                  <span className="truncate">{c.step1}</span>
                </div>

                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                    count >= 2
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300"
                      : "bg-white/60 dark:bg-[#1C1C1C]/60 border-amber-200/60 dark:border-amber-900/40 text-[#737373] dark:text-[#A3A3A3]"
                  }`}
                >
                  <Crown className={`w-3.5 h-3.5 shrink-0 ${count >= 2 ? "text-amber-500" : "opacity-40"}`} />
                  <span className="truncate">{c.step2}</span>
                </div>
              </div>
            </div>

            {/* Unlock / Claim CTA when 2/2 reached */}
            {canClaim && (
              <div className="pt-2">
                {rewardJustClaimed || isAlreadyPro ? (
                  <div className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{c.claimedBadge}</span>
                  </div>
                ) : (
                  <button
                    onClick={handleClaimReward}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-amber-950 font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <Crown className="w-4 h-4" />
                    <span>{c.claimBtn}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Personal Referral Link Copy Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#444444] dark:text-[#CCCCCC] block">
              {c.linkLabel}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="flex-1 px-3 py-2.5 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-xs font-mono text-[#121212] dark:text-white focus:outline-none select-all"
              />
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? c.copiedBtn : c.copyBtn}</span>
              </button>
            </div>
          </div>

          {/* Direct Classmate Email Invite */}
          <form onSubmit={handleEmailInvite} className="space-y-1.5">
            <label className="text-xs font-bold text-[#444444] dark:text-[#CCCCCC] block">
              {c.emailInviteLabel}
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="w-3.5 h-3.5 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  placeholder={c.emailPlaceholder}
                  className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white placeholder-[#888888] focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-2xs"
              >
                <UserPlus className="w-4 h-4" />
                <span>{c.emailSendBtn}</span>
              </button>
            </div>
            {inviteToast && (
              <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 pt-0.5 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>{inviteToast}</span>
              </p>
            )}
          </form>

          {/* Quick Share Buttons for Study Groups */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
              {c.shareGroupLabel}
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="py-2.5 px-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#128C7E] dark:text-[#25D366] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleShareTelegram}
                className="py-2.5 px-3 rounded-xl bg-[#0088cc]/10 hover:bg-[#0088cc]/20 border border-[#0088cc]/30 text-[#0088cc] dark:text-[#29b6f6] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Telegram</span>
              </button>

              <button
                type="button"
                onClick={handleShareMailClient}
                className="py-2.5 px-3 rounded-xl bg-[#F8F6F0] dark:bg-[#222222] hover:bg-[#EFECE4] dark:hover:bg-[#2C2C2C] border border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-[#F5F5F5] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                <span>E-Mail</span>
              </button>
            </div>
          </div>

          {/* Invited Classmates List */}
          {invitedFriends.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#E6E0D2] dark:border-[#262626]">
              <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
                {c.invitedListLabel} ({invitedFriends.length})
              </span>
              <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                {invitedFriends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F8F6F0] dark:bg-[#1E1E1E] border border-[#E6E0D2] dark:border-[#2C2C2C] text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Users className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="font-medium truncate">{friend.identifier}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md shrink-0">
                      {c.statusJoined}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
