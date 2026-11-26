"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Eye,
  FileDown,
  Globe,
  Loader2,
  RotateCcw,
  Share2,
  ShieldCheck,
} from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  AiCareerRole,
  HubLocale,
  RadarItem,
  SkillNode,
  pickText,
} from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import { ApplicationTrackerPanel } from "@/components/career-hub/ApplicationTrackerPanel";
import { CvBuilderPanel } from "@/components/career-hub/CvBuilderPanel";
import { InterviewCoachPanel } from "@/components/career-hub/InterviewCoachPanel";
import { JobMatcherPanel } from "@/components/career-hub/JobMatcherPanel";
import { ProUpgradeModal } from "@/components/career-hub/ProUpgradeModal";
import { RoleSearchCombobox } from "@/components/career-hub/RoleSearchCombobox";
import { downloadCareerDossierPdf } from "@/lib/dossierPdf";
import {
  FREE_CV_BUILDER_LIMIT,
  FREE_INTERVIEW_COACH_LIMIT,
  FREE_JOB_MATCH_LIMIT,
  incrementFreeUsage,
  readFreeUsage,
  readHubProState,
  writeHubProState,
  type HubProState,
} from "@/lib/hubProClient";
import type { JobMatchResult } from "@/lib/jobMatchTypes";
import { readSavedLocale, writeSavedLocale } from "@/lib/localeStorage";
import {
  localizeBadge,
  localizeImpactLevel,
  localizeSalaryText,
  localizeToolChip,
  localizeWeekLabel,
} from "@/lib/roleLocalization";
import { SITE_URL } from "@/lib/siteConfig";
import { trackFunnelEvent } from "@/lib/trackEvent";
import {
  HUB_STORAGE_KEY,
  SavedHubState,
} from "@/components/career-hub/AICareerXRay";

type HubTab =
  | "roadmap"
  | "matcher"
  | "cv"
  | "coach"
  | "tracker"
  | "radar"
  | "portfolio";

const PHASE_META: Record<HubLocale, Record<1 | 2 | 3, string>> = {
  de: {
    1: "Tag 1–30 · Alltag & Workflows",
    2: "Tag 31–60 · Systeme & Hebel",
    3: "Tag 61–90 · Human Moat & Ownership",
  },
  en: {
    1: "Day 1–30 · Daily Workflows",
    2: "Day 31–60 · Systems & Leverage",
    3: "Day 61–90 · Human Moat & Ownership",
  },
  tr: {
    1: "Gün 1–30 · Günlük İş Akışları",
    2: "Gün 31–60 · Sistem & Kaldıraç",
    3: "Gün 61–90 · İnsan Kalesi & Sahiplik",
  },
};

const COPY: Record<
  HubLocale,
  {
    tabs: Record<HubTab, string>;
    readiness: string;
    missions: string;
    targetSalary: string;
    missionHeading: string;
    artifactHeading: string;
    toolsHeading: string;
    dependsHeading: string;
    markDone: string;
    markedDone: string;
    reset: string;
    fullReport: string;
    radarLead: string;
    radarAction: string;
    radarDone: string;
    radarMark: string;
    digestHeading: string;
    digestBody: string;
    copyLinkedIn: string;
    copied: string;
    emptyPortfolio: string;
    artifactsHeading: string;
    digestBtn: string;
    digestSubscribing: string;
    digestSaved: string;
    digestSentNote: string;
    digestReadyNote: string;
    digestPreviewToggle: string;
    digestPreviewHide: string;
    digestChangeEmail: string;
    nameLabel: string;
    headlineLabel: string;
    handleLabel: string;
    proofLinkPlaceholder: string;
    publishBtn: string;
    publishingBtn: string;
    publishedReady: string;
    openPublicProfile: string;
    copyPublicUrl: string;
    customSwitchHint: string;
    dossierBtn: string;
    shareLinkedInBtn: string;
  }
> = {
  de: {
    tabs: {
      roadmap: "90-Tage-Plan",
      matcher: "Stellen-Match",
      cv: "DACH-Lebenslauf",
      coach: "Interview & Gehalt",
      tracker: "Bewerbungen",
      radar: "Wochen-Radar",
      portfolio: "Proof-Profil",
    },
    readiness: "Resilienz",
    missions: "erledigt",
    targetSalary: "AI-Ready Ziel",
    missionHeading: "20-Minuten Praxis-Mission",
    artifactHeading: "Sichtbares Ergebnis (Proof-of-Work)",
    toolsHeading: "Tools & Standards",
    dependsHeading: "Baut auf",
    markDone: "Als erledigt markieren",
    markedDone: "Erledigt",
    reset: "Zurücksetzen",
    fullReport: "Berufs-Report",
    radarLead:
      "Nur die 3 relevanten Verschiebungen für deine Rolle — ohne täglichen Tool-Lärm.",
    radarAction: "15-Minuten-Aktion",
    radarDone: "Umgesetzt",
    radarMark: "Abhaken",
    digestHeading: "Montags-Radar per E-Mail",
    digestBody:
      "Ein ruhiges 3-Minuten-Briefing pro Woche exklusiv für diese Rolle (DSGVO-Abmeldung mit 1 Klick).",
    digestBtn: "Aktivieren",
    digestSubscribing: "Wird aktiviert...",
    digestSaved: "Aktiv für diese Rolle",
    digestSentNote: "Erstes Briefing wurde soeben versendet.",
    digestReadyNote:
      "Vorgemerkt & Briefing-Vorschau bereit (Live-Versand aktiv sobald Mail-Provider hinterlegt).",
    digestPreviewToggle: "Briefing-Vorschau",
    digestPreviewHide: "Vorschau schließen",
    digestChangeEmail: "Adresse ändern",
    nameLabel: "Name",
    headlineLabel: "Rolle / Positionierung",
    copyLinkedIn: "LinkedIn-Update kopieren",
    copied: "Kopiert",
    emptyPortfolio:
      "Schließe im 90-Tage-Plan mindestens eine Mission ab, um dein erstes Ergebnis hier anzuzeigen.",
    artifactsHeading: "Abgeschlossene Nachweise",
    handleLabel: "Profil-Handle (/u/...)",
    proofLinkPlaceholder: "Optionaler Nachweis-Link (https://github.com/... oder Demo)",
    publishBtn: "Öffentliches Profil veröffentlichen",
    publishingBtn: "Veröffentliche...",
    publishedReady: "Profil live abrufbar",
    openPublicProfile: "Öffentliche Seite ansehen",
    copyPublicUrl: "Profil-Link kopieren",
    customSwitchHint: "Eigene KI-Analyse aktiv",
    dossierBtn: "PDF-Dossier",
    shareLinkedInBtn: "Auf LinkedIn teilen",
  },
  en: {
    tabs: {
      roadmap: "90-Day Plan",
      matcher: "Job Match",
      cv: "ATS Resume",
      coach: "Interview Coach",
      tracker: "Applications",
      radar: "Weekly Radar",
      portfolio: "Proof Profile",
    },
    readiness: "Resilience",
    missions: "done",
    targetSalary: "AI-Ready Target",
    missionHeading: "20-Minute Hands-On Mission",
    artifactHeading: "Tangible Output (Proof-of-Work)",
    toolsHeading: "Tools & Standards",
    dependsHeading: "Builds on",
    markDone: "Mark as completed",
    markedDone: "Completed",
    reset: "Reset",
    fullReport: "Role Report",
    radarLead:
      "Only the 3 real shifts affecting your exact role — zero daily hype.",
    radarAction: "15-minute move",
    radarDone: "Applied",
    radarMark: "Mark done",
    digestHeading: "Monday Radar via Email",
    digestBody:
      "One calm 3-minute briefing per week filtered strictly to this role (1-click unsubscribe).",
    digestBtn: "Subscribe",
    digestSubscribing: "Subscribing...",
    digestSaved: "Active for this role",
    digestSentNote: "First welcome briefing has just been sent.",
    digestReadyNote:
      "Saved & briefing preview ready (live delivery runs once Resend API key is configured).",
    digestPreviewToggle: "Briefing preview",
    digestPreviewHide: "Close preview",
    digestChangeEmail: "Change email",
    nameLabel: "Name",
    headlineLabel: "Role / Positioning",
    copyLinkedIn: "Copy LinkedIn update",
    copied: "Copied",
    emptyPortfolio:
      "Complete at least one mission in the 90-Day Plan to display your first artifact here.",
    artifactsHeading: "Verified Artifacts",
    handleLabel: "Profile handle (/u/...)",
    proofLinkPlaceholder: "Optional proof URL (https://github.com/... or live demo)",
    publishBtn: "Publish public profile",
    publishingBtn: "Publishing...",
    publishedReady: "Public profile live",
    openPublicProfile: "View public page",
    copyPublicUrl: "Copy profile link",
    customSwitchHint: "Custom AI X-Ray active",
    dossierBtn: "PDF Dossier",
    shareLinkedInBtn: "Share on LinkedIn",
  },
  tr: {
    tabs: {
      roadmap: "90 Günlük Plan",
      matcher: "İlan Eşleştirme",
      cv: "ATS Lebenslauf",
      coach: "Mülakat Koçu",
      tracker: "Başvurular",
      radar: "Haftalık Radar",
      portfolio: "Kanıt Profili",
    },
    readiness: "Dayanıklılık",
    missions: "tamamlandı",
    targetSalary: "AI-Ready Hedef",
    missionHeading: "20 Dakikalık Pratik Görev",
    artifactHeading: "Somut Çıktı (Proof-of-Work)",
    toolsHeading: "Araçlar & Standartlar",
    dependsHeading: "Ön koşul",
    markDone: "Tamamlandı işaretle",
    markedDone: "Tamamlandı",
    reset: "Sıfırla",
    fullReport: "Meslek Raporu",
    radarLead:
      "Sadece senin mesleğini gerçekten etkileyen 3 gelişme — günlük gürültü yok.",
    radarAction: "15 dakikalık aksiyon",
    radarDone: "Uygulandı",
    radarMark: "İşaretle",
    digestHeading: "Pazartesi E-posta Radarı",
    digestBody:
      "Haftada 1 kez, sadece bu mesleğe özel 3 dakikalık sakin özet (tek tıkla abonelik iptali).",
    digestBtn: "Aktifleştir",
    digestSubscribing: "Kaydediliyor...",
    digestSaved: "Bu meslek için aktif",
    digestSentNote: "İlk brifing e-postası gönderildi.",
    digestReadyNote:
      "Kaydedildi ve bülten önizlemesi hazır (canlı gönderim mail sağlayıcı eklendiğinde çalışır).",
    digestPreviewToggle: "Bülten önizlemesi",
    digestPreviewHide: "Önizlemeyi kapat",
    digestChangeEmail: "Adresi değiştir",
    nameLabel: "Ad Soyad",
    headlineLabel: "Rol / Konumlandırma",
    copyLinkedIn: "LinkedIn metnini kopyala",
    copied: "Kopyalandı",
    emptyPortfolio:
      "İlk somut çıktını burada görmek için 90 Günlük Plan'da en az 1 görevi tamamla.",
    artifactsHeading: "Tamamlanan Kanıtlar",
    handleLabel: "Profil adresi (/u/...)",
    proofLinkPlaceholder: "İsteğe bağlı kanıt linki (https://github.com/... veya demo)",
    publishBtn: "Açık profili yayınla",
    publishingBtn: "Yayınlanıyor...",
    publishedReady: "Profil yayında",
    openPublicProfile: "Açık sayfayı gör",
    copyPublicUrl: "Profil linkini kopyala",
    customSwitchHint: "Özel AI analizi aktif",
    dossierBtn: "PDF Dosyası İndir",
    shareLinkedInBtn: "LinkedIn'de Paylaş",
  },
};

export function CareerHubClient() {
  const searchParams = useSearchParams();
  const queryRole = searchParams.get("role");
  const queryTab = searchParams.get("tab");

  const [locale, setLocale] = useState<HubLocale>("de");
  const [activeTab, setActiveTab] = useState<HubTab>(
    queryTab === "matcher" ||
      queryTab === "cv" ||
      queryTab === "coach" ||
      queryTab === "tracker" ||
      queryTab === "radar" ||
      queryTab === "portfolio"
      ? queryTab
      : "roadmap"
  );
  const [roleSlug, setRoleSlug] = useState<string>(
    queryRole && ALL_AI_CAREER_ROLES.some((r) => r.slug === queryRole)
      ? queryRole
      : ALL_AI_CAREER_ROLES[0].slug
  );
  const [customRole, setCustomRole] = useState<AiCareerRole | null>(null);
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>([]);
  const [completedRadarIds, setCompletedRadarIds] = useState<string[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string>("Alex Weber");
  const [headline, setHeadline] = useState<string>("");
  const [radarEmail, setRadarEmail] = useState<string>("");
  const [emailSaved, setEmailSaved] = useState<boolean>(false);
  const [radarSubmitting, setRadarSubmitting] = useState<boolean>(false);
  const [radarError, setRadarError] = useState<string | null>(null);
  const [radarResult, setRadarResult] = useState<{
    emailSent: boolean;
    subject: string;
    previewHtml: string;
  } | null>(null);
  const [showRadarPreview, setShowRadarPreview] = useState<boolean>(false);
  const [artifactLinks, setArtifactLinks] = useState<Record<string, string>>({});
  const [profileHandle, setProfileHandle] = useState<string>("alex-weber");
  const [publishingProfile, setPublishingProfile] = useState<boolean>(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishedShare, setPublishedShare] = useState<{
    relativePath: string;
    shareUrl: string;
  } | null>(null);
  const [copiedShareUrl, setCopiedShareUrl] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [lastJobMatch, setLastJobMatch] = useState<JobMatchResult | null>(null);
  const [liveRadarItems, setLiveRadarItems] = useState<RadarItem[]>([]);
  const [proState, setProState] = useState<HubProState>({
    isPro: false,
    tier: "free",
    planName: "Free",
    updatedAt: "",
  });
  const [jobMatchUsed, setJobMatchUsed] = useState<number>(0);
  const [coachUsed, setCoachUsed] = useState<number>(0);
  const [cvUsed, setCvUsed] = useState<number>(0);
  const [proModalOpen, setProModalOpen] = useState<boolean>(false);
  const [proModalReason, setProModalReason] = useState<string | undefined>(undefined);
  const [upgradeBanner, setUpgradeBanner] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const hubTrackedRef = useRef<boolean>(false);

  const c = COPY[locale];

  useEffect(() => {
    if (
      queryTab === "roadmap" ||
      queryTab === "matcher" ||
      queryTab === "cv" ||
      queryTab === "coach" ||
      queryTab === "tracker" ||
      queryTab === "radar" ||
      queryTab === "portfolio"
    ) {
      setActiveTab(queryTab);
    }
  }, [queryTab]);

  useEffect(() => {
    const savedLocale = readSavedLocale();
    if (savedLocale !== "de") {
      setLocale(savedLocale);
    }
    setProState(readHubProState());
    const usage = readFreeUsage();
    setJobMatchUsed(usage.jobMatchRuns);
    setCoachUsed(usage.interviewCoachRuns);
    setCvUsed(usage.cvBuilderRuns);

    const onProChange = () => setProState(readHubProState());
    window.addEventListener("kb-pro-change", onProChange);

    try {
      const raw = localStorage.getItem(HUB_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedHubState>;
        if (parsed.customRole && parsed.customRole.slug) {
          setCustomRole(parsed.customRole);
        }

        if (queryRole === "custom" && parsed.customRole?.slug) {
          setRoleSlug(parsed.customRole.slug);
        } else if (
          !queryRole &&
          parsed.roleSlug &&
          (ALL_AI_CAREER_ROLES.some((r) => r.slug === parsed.roleSlug) ||
            parsed.customRole?.slug === parsed.roleSlug)
        ) {
          setRoleSlug(parsed.roleSlug);
        }
        if (Array.isArray(parsed.completedNodeIds)) {
          setCompletedNodeIds(parsed.completedNodeIds);
        }
        if (Array.isArray(parsed.completedRadarIds)) {
          setCompletedRadarIds(parsed.completedRadarIds);
        }
        if (parsed.displayName) setDisplayName(parsed.displayName);
        if (parsed.headline) setHeadline(parsed.headline);
        if (parsed.radarEmail) {
          setRadarEmail(parsed.radarEmail);
          setEmailSaved(true);
        }
        if (parsed.artifactLinks && typeof parsed.artifactLinks === "object") {
          setArtifactLinks(parsed.artifactLinks);
        }
        if (parsed.publishedProfileHandle) {
          setProfileHandle(parsed.publishedProfileHandle);
        }
        if (parsed.publishedProfileUrl) {
          setPublishedShare({
            relativePath: parsed.publishedProfileUrl.replace(/^https?:\/\/[^/]+/, ""),
            shareUrl: parsed.publishedProfileUrl,
          });
        }
        if (parsed.lastJobMatch) {
          setLastJobMatch(parsed.lastJobMatch);
        }
      }
    } catch {
      // ignore
    }
    setHydrated(true);
    return () => window.removeEventListener("kb-pro-change", onProChange);
  }, [queryRole]);

  // Verify Stripe Checkout return (?upgrade=success&session_id=...)
  useEffect(() => {
    const upgrade = searchParams.get("upgrade");
    const sessionId = searchParams.get("session_id");
    if (upgrade === "success" && sessionId) {
      fetch(`/api/checkout/verify?session_id=${encodeURIComponent(sessionId)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok && data?.paid) {
            const unlocked = writeHubProState({
              tier: data.tier || "pro",
              planName: data.planName || "KarriereBuch PRO",
              email: data.customerEmail || radarEmail || undefined,
              sessionId,
              expiresAt: data.expiresAt,
            });
            setProState(unlocked);
            setUpgradeBanner(true);
            try {
              const url = new URL(window.location.href);
              url.searchParams.delete("upgrade");
              url.searchParams.delete("session_id");
              url.searchParams.delete("plan");
              url.searchParams.delete("tier");
              window.history.replaceState({}, "", url.pathname + (url.search || ""));
            } catch {
              // ignore
            }
          }
        })
        .catch(() => {});
    }
  }, [searchParams, radarEmail]);

  const activeRole = useMemo(() => {
    if (
      customRole &&
      (roleSlug === customRole.slug || queryRole === "custom")
    ) {
      if (roleSlug === customRole.slug || !ALL_AI_CAREER_ROLES.some((r) => r.slug === roleSlug)) {
        return customRole;
      }
    }
    return (
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0]
    );
  }, [roleSlug, customRole, queryRole]);

  useEffect(() => {
    if (!hydrated || hubTrackedRef.current) return;
    hubTrackedRef.current = true;
    trackFunnelEvent("hub_view", activeRole.slug);
  }, [hydrated, activeRole.slug]);

  useEffect(() => {
    setSelectedNodeId((prev) => {
      if (prev && activeRole.skillRoadmap.some((n) => n.id === prev)) {
        return prev;
      }
      return activeRole.skillRoadmap[0]?.id || null;
    });
  }, [activeRole]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const existingRaw = localStorage.getItem(HUB_STORAGE_KEY);
      const existing: Partial<SavedHubState> = existingRaw
        ? JSON.parse(existingRaw)
        : {};
      const next: SavedHubState = {
        roleSlug,
        seniority: existing.seniority || "mid",
        selectedTaskIds: existing.selectedTaskIds || [],
        completedNodeIds,
        completedRadarIds,
        displayName,
        headline,
        radarEmail: emailSaved ? radarEmail : existing.radarEmail,
        customRole: customRole ?? existing.customRole,
        artifactLinks,
        publishedProfileHandle: profileHandle,
        publishedProfileUrl: publishedShare?.shareUrl || existing.publishedProfileUrl,
        lastJobMatch: lastJobMatch ?? existing.lastJobMatch,
      };
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, [
    hydrated,
    roleSlug,
    completedNodeIds,
    completedRadarIds,
    displayName,
    headline,
    radarEmail,
    emailSaved,
    customRole,
    artifactLinks,
    profileHandle,
    publishedShare,
    lastJobMatch,
  ]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/radar/current?category=${encodeURIComponent(activeRole.category)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.live?.items && Array.isArray(data.live.items)) {
          setLiveRadarItems(data.live.items as RadarItem[]);
        } else {
          setLiveRadarItems([]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeRole.category]);

  const combinedRadarItems = useMemo(() => {
    if (liveRadarItems.length === 0) return activeRole.weeklyRadar;
    return [...liveRadarItems, ...activeRole.weeklyRadar].slice(0, 4);
  }, [liveRadarItems, activeRole.weeklyRadar]);

  const roleCompletedNodes = useMemo(
    () => activeRole.skillRoadmap.filter((n) => completedNodeIds.includes(n.id)),
    [activeRole, completedNodeIds]
  );

  const selectedNode: SkillNode | undefined = useMemo(
    () =>
      activeRole.skillRoadmap.find((n) => n.id === selectedNodeId) ||
      activeRole.skillRoadmap[0],
    [activeRole, selectedNodeId]
  );

  const baseReadiness = Math.max(28, 100 - activeRole.baseAutomationRisk);
  const completedCount = roleCompletedNodes.length;
  const totalNodes = activeRole.skillRoadmap.length;
  const liveScore = Math.min(
    98,
    Math.round(
      baseReadiness +
        (completedCount / Math.max(1, totalNodes)) * (94 - baseReadiness)
    )
  );

  const toggleNode = (id: string) => {
    const isAdding = !completedNodeIds.includes(id);
    setCompletedNodeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    if (isAdding) {
      trackFunnelEvent("mission_complete", activeRole.slug);
    }
  };

  const toggleRadar = (id: string) => {
    setCompletedRadarIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const hoursUnit = locale === "en" ? "h" : locale === "tr" ? " sa" : " Std.";

  const handleLocaleChange = (next: HubLocale) => {
    setLocale(next);
    writeSavedLocale(next);
  };

  const handleCopyLinkedIn = async () => {
    const lines = roleCompletedNodes
      .map((n) => `– ${pickText(n.proofOfWorkArtifact, locale)}`)
      .join("\n");
    const targetUrl =
      publishedShare?.shareUrl ||
      (activeRole.slug.startsWith("custom-")
        ? `${SITE_URL}/hub`
        : `${SITE_URL}/berufe/${activeRole.slug}`);
    const roleLabel = pickText(activeRole.title, locale);
    const headerLine =
      locale === "en"
        ? `${roleLabel} · 90-Day Progress (${completedCount}/${totalNodes}, Resilience ${liveScore}/100)`
        : locale === "tr"
        ? `${roleLabel} · 90 Günlük İlerleme (${completedCount}/${totalNodes}, Dayanıklılık ${liveScore}/100)`
        : `${roleLabel} · 90-Tage-Fortschritt (${completedCount}/${totalNodes}, Resilienz ${liveScore}/100)`;
    const text = `${headerLine}\n\n${lines}\n\n${targetUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadDossier = (overrideMatch?: JobMatchResult | null) => {
    trackFunnelEvent("dossier_pdf_download", activeRole.slug);
    downloadCareerDossierPdf({
      displayName,
      headline,
      profileHandle,
      publicShareUrl: publishedShare?.shareUrl,
      role: activeRole,
      locale,
      resilienceScore: liveScore,
      completedNodeIds,
      artifactLinks,
      isPro: proState.isPro,
      jobMatch: overrideMatch !== undefined ? overrideMatch : lastJobMatch,
    });
  };

  const handleOpenBillingOrPro = async () => {
    if (!proState.isPro) {
      setProModalReason(undefined);
      setProModalOpen(true);
      return;
    }
    if (proState.email || proState.sessionId) {
      try {
        const res = await fetch("/api/billing/portal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: proState.email,
            sessionId: proState.sessionId,
            returnPath: "/hub",
          }),
        });
        const data = await res.json();
        if (data?.ok && data?.url) {
          window.location.href = data.url;
          return;
        }
      } catch {
        // ignore
      }
    }
  };

  const handleShareLinkedInDirect = () => {
    trackFunnelEvent("linkedin_share_click", activeRole.slug);
    const targetUrl =
      publishedShare?.shareUrl ||
      (activeRole.slug.startsWith("custom-")
        ? `${SITE_URL}/hub`
        : `${SITE_URL}/berufe/${activeRole.slug}`);
    void handleCopyLinkedIn();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(targetUrl)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        activePath="/hub"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        {upgradeBanner && (
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171715] px-5 py-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 font-medium text-[#141413] dark:text-white">
              <ShieldCheck className="w-4 h-4 text-[#D92D20] shrink-0" />
              <span>
                {locale === "en"
                  ? `${proState.planName} unlocked — unlimited AI Job Matches & CV scans active.`
                  : locale === "tr"
                  ? `${proState.planName} aktif — sınırsız iş ilanı eşleştirme ve CV analizi açıldı.`
                  : `${proState.planName} aktiviert – unbegrenzte Stellenabgleiche & CV-Scans freigeschaltet.`}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setUpgradeBanner(false)}
              className="font-mono text-xs text-stone-400 hover:text-[#141413] cursor-pointer"
            >
              OK
            </button>
          </div>
        )}

        {/* Clean Document Header — Zero Dashboard Bloat */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                {localizeBadge(activeRole.badge, locale)} · {c.targetSalary}:{" "}
                {localizeSalaryText(activeRole.dachSalaryAiReady, locale)}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-white">
                {pickText(activeRole.title, locale)}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {activeRole.slug.startsWith("custom-") && (
                <span className="font-mono text-[11px] px-2.5 py-1 rounded border border-[#D92D20]/40 text-[#D92D20]">
                  {c.customSwitchHint}
                </span>
              )}
              <RoleSearchCombobox
                compact
                locale={locale}
                value={
                  ALL_AI_CAREER_ROLES.some((r) => r.slug === activeRole.slug)
                    ? activeRole.slug
                    : ALL_AI_CAREER_ROLES[0].slug
                }
                onChange={setRoleSlug}
              />

              <button
                type="button"
                onClick={handleOpenBillingOrPro}
                className={`h-9 px-3 rounded-lg border text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  proState.isPro
                    ? "border-[#141413] dark:border-stone-200 bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] font-semibold"
                    : "border-stone-300 dark:border-stone-700 text-[#D92D20] hover:border-[#D92D20]"
                }`}
              >
                {proState.isPro ? (
                  <>
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>PRO</span>
                  </>
                ) : (
                  <span>
                    {locale === "en"
                      ? "Unlock Pro"
                      : locale === "tr"
                      ? "Pro'yu Aç"
                      : "Pro"}
                  </span>
                )}
              </button>

              {!activeRole.slug.startsWith("custom-") && (
                <Link
                  href={`/berufe/${activeRole.slug}`}
                  className="text-xs font-medium text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>{c.fullReport}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Single Quiet Progress Bar + Inline Metrics */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500">
              <span>
                {c.readiness}:{" "}
                <strong className="text-[#141413] dark:text-white">
                  {liveScore}/100
                </strong>
              </span>
              <div className="flex items-center gap-4">
                <span>
                  {completedCount}/{totalNodes} {c.missions}
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const ids = new Set(activeRole.skillRoadmap.map((n) => n.id));
                      setCompletedNodeIds((prev) => prev.filter((id) => !ids.has(id)));
                    }}
                    className="inline-flex items-center gap-1 text-stone-400 hover:text-[#D92D20] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{c.reset}</span>
                  </button>
                )}
              </div>
            </div>
            <div className="h-1 w-full bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#141413] dark:bg-stone-100 transition-all duration-300"
                style={{ width: `${liveScore}%` }}
              />
            </div>
          </div>

          {/* Understated Underline Tab Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-stone-200 dark:border-stone-800 text-sm">
            {(["roadmap", "matcher", "cv", "coach", "tracker", "radar", "portfolio"] as HubTab[]).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 -mb-px border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#141413] dark:border-white text-[#141413] dark:text-white font-medium"
                      : "border-transparent text-stone-500 hover:text-[#141413] dark:hover:text-white"
                  }`}
                >
                  {c.tabs[tab]}
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB 1: Clean Linear/Notion Split Plan */}
        {activeTab === "roadmap" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Flat Grouped Checklist (Zero Card Soup) */}
            <div className="lg:col-span-6 space-y-7">
              {([1, 2, 3] as Array<1 | 2 | 3>).map((phaseNum) => {
                const nodes = activeRole.skillRoadmap.filter(
                  (n) => n.phase === phaseNum
                );
                return (
                  <div key={phaseNum} className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                      {PHASE_META[locale][phaseNum]}
                    </p>
                    <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                      {nodes.map((node) => {
                        const done = completedNodeIds.includes(node.id);
                        const selected = selectedNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`w-full py-3.5 px-2.5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                              selected
                                ? "bg-white dark:bg-[#171715]"
                                : "hover:bg-stone-100/70 dark:hover:bg-stone-900/40"
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 ${
                                  done
                                    ? "bg-[#141413] dark:bg-stone-100 border-[#141413] dark:border-stone-100 text-white dark:text-[#141413]"
                                    : selected
                                    ? "border-[#D92D20]"
                                    : "border-stone-300 dark:border-stone-700"
                                }`}
                              >
                                {done && <Check className="w-3 h-3 stroke-[2.5]" />}
                              </span>
                              <div className="min-w-0">
                                <span
                                  className={`text-sm block leading-snug ${
                                    done
                                      ? "line-through text-stone-400"
                                      : selected
                                      ? "font-semibold text-[#141413] dark:text-white"
                                      : "font-medium text-stone-700 dark:text-stone-200"
                                  }`}
                                >
                                  {pickText(node.title, locale)}
                                </span>
                                <span className="text-[11px] font-mono text-stone-400">
                                  {pickText(node.impactLabel, locale)} · ~{node.estimatedHours}
                                  {hoursUnit}
                                </span>
                              </div>
                            </div>
                            {selected && (
                              <span className="text-xs font-mono text-[#D92D20] shrink-0">
                                →
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Calm Editorial Reading Sheet */}
            {selectedNode && (
              <aside className="lg:col-span-6 lg:sticky lg:top-20 bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2 pb-5 border-b border-stone-200 dark:border-stone-800">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                    {PHASE_META[locale][selectedNode.phase]} · ~{selectedNode.estimatedHours}
                    {hoursUnit}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#141413] dark:text-white">
                    {pickText(selectedNode.title, locale)}
                  </h2>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D92D20]">
                    {c.missionHeading}
                  </p>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {pickText(selectedNode.microMission, locale)}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.artifactHeading}
                  </p>
                  <p className="text-sm font-medium text-[#141413] dark:text-white">
                    {pickText(selectedNode.proofOfWorkArtifact, locale)}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.toolsHeading}
                  </p>
                  <p className="text-xs font-mono text-stone-600 dark:text-stone-300">
                    {selectedNode.tools.map((tool) => localizeToolChip(tool, locale)).join("  ·  ")}
                  </p>
                </div>

                {selectedNode.dependsOn.length > 0 && (
                  <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                    <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                      {c.dependsHeading}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {selectedNode.dependsOn.map((depId) => {
                        const dep = activeRole.skillRoadmap.find(
                          (n) => n.id === depId
                        );
                        if (!dep) return null;
                        return (
                          <button
                            key={depId}
                            type="button"
                            onClick={() => setSelectedNodeId(depId)}
                            className="underline underline-offset-4 text-stone-600 dark:text-stone-300 hover:text-[#D92D20] cursor-pointer"
                          >
                            {pickText(dep.title, locale)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => toggleNode(selectedNode.id)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      completedNodeIds.includes(selectedNode.id)
                        ? "bg-stone-100 dark:bg-stone-800 text-[#141413] dark:text-white border border-stone-300 dark:border-stone-700"
                        : "bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {completedNodeIds.includes(selectedNode.id)
                        ? c.markedDone
                        : c.markDone}
                    </span>
                  </button>
                </div>
              </aside>
            )}
          </section>
        )}

        {/* TAB 1B: CV vs Job Description AI Matcher */}
        {activeTab === "matcher" && (
          <JobMatcherPanel
            role={activeRole}
            locale={locale}
            completedArtifacts={roleCompletedNodes.map((n) =>
              pickText(n.proofOfWorkArtifact, locale)
            )}
            savedMatch={lastJobMatch}
            onMatchSaved={(m) => setLastJobMatch(m)}
            onDownloadDossier={(m) => handleDownloadDossier(m)}
            isPro={proState.isPro}
            freeRemaining={Math.max(0, FREE_JOB_MATCH_LIMIT - jobMatchUsed)}
            senderName={displayName}
            senderEmail={proState.email || radarEmail || undefined}
            onFreeRunUsed={() => {
              const updated = incrementFreeUsage("jobMatch");
              setJobMatchUsed(updated.jobMatchRuns);
            }}
            onRequirePro={() => {
              setProModalReason(
                locale === "en"
                  ? `Free preview limit reached. Unlock unlimited Job Ad Matches & DIN-5008 Cover Letters with Pro.`
                  : locale === "tr"
                  ? `Ücretsiz önizleme hakkın doldu. Sınırsız ilan eşleştirme ve DIN-5008 ön yazı için Pro'ya geçebilirsin.`
                  : `Kostenloses Kontingent erreicht – schalte unbegrenzte Stellen-Matches & DIN-5008 Anschreiben mit Pro frei.`
              );
              setProModalOpen(true);
            }}
          />
        )}

        {/* TAB 1B-1: DACH ATS Lebenslauf / Resume Builder */}
        {activeTab === "cv" && (
          <CvBuilderPanel
            role={activeRole}
            locale={locale}
            defaultName={displayName}
            email={proState.email || radarEmail || undefined}
            portfolioUrl={publishedShare?.shareUrl}
            completedArtifacts={roleCompletedNodes.map((n) =>
              pickText(n.proofOfWorkArtifact, locale)
            )}
            isPro={proState.isPro}
            freeRemaining={Math.max(0, FREE_CV_BUILDER_LIMIT - cvUsed)}
            onFreeRunUsed={() => {
              const updated = incrementFreeUsage("cvBuilder");
              setCvUsed(updated.cvBuilderRuns);
            }}
            onRequirePro={() => {
              setProModalReason(
                locale === "en"
                  ? `You have used your free ATS Resume build. Unlock unlimited job-tailored CVs & PDFs with Pro.`
                  : locale === "tr"
                  ? `Ücretsiz ATS Lebenslauf hakkını kullandın. İlanlara özel sınırsız CV ve PDF için Pro'ya geçebilirsin.`
                  : `Dein kostenloser DACH-Lebenslauf ist aufgebraucht – erstelle mit Pro unbegrenzt stellenbezogene Lebensläufe als A4-PDF.`
              );
              setProModalOpen(true);
            }}
          />
        )}

        {/* TAB 1B-2: Interactive DACH Interview & Salary Coach */}
        {activeTab === "coach" && (
          <InterviewCoachPanel
            role={activeRole}
            locale={locale}
            isPro={proState.isPro}
            freeRemaining={Math.max(0, FREE_INTERVIEW_COACH_LIMIT - coachUsed)}
            onFreeRunUsed={() => {
              const updated = incrementFreeUsage("interviewCoach");
              setCoachUsed(updated.interviewCoachRuns);
            }}
            onRequirePro={() => {
              setProModalReason(
                locale === "en"
                  ? `You have used your ${FREE_INTERVIEW_COACH_LIMIT} free Interview & Salary Coach runs. Unlock unlimited practice with Pro.`
                  : locale === "tr"
                  ? `${FREE_INTERVIEW_COACH_LIMIT} ücretsiz Mülakat & Maaş Koçu hakkını kullandın. Sınırsız pratik için Pro'ya geçebilirsin.`
                  : `Deine ${FREE_INTERVIEW_COACH_LIMIT} kostenlosen Interview- & Gehalts-Coachings sind aufgebraucht – mit Pro unbegrenzt trainieren.`
              );
              setProModalOpen(true);
            }}
          />
        )}

        {/* TAB 1C: Calm Application Pipeline Board */}
        {activeTab === "tracker" && <ApplicationTrackerPanel locale={locale} />}

        {/* TAB 2: Publication-Style Calm Weekly Radar */}
        {activeTab === "radar" && (
          <section className="max-w-3xl space-y-8">
            <p className="text-sm text-stone-600 dark:text-stone-400">
              {c.radarLead}
            </p>

            <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
              {combinedRadarItems.map((item) => {
                const done = completedRadarIds.includes(item.id);
                return (
                  <article key={item.id} className="py-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-400">
                      <span>
                        {localizeWeekLabel(item.weekLabel, locale)} · {item.tag}
                      </span>
                      <span
                        className={
                          item.impactLevel === "Kritisch"
                            ? "text-[#D92D20] font-semibold"
                            : ""
                        }
                      >
                        {localizeImpactLevel(item.impactLevel, locale)}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#141413] dark:text-white">
                      {pickText(item.title, locale)}
                    </h2>

                    <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      {pickText(item.summary, locale)}
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs text-[#141413] dark:text-stone-200">
                        <span className="font-mono uppercase text-stone-400 mr-2">
                          {c.radarAction}:
                        </span>
                        {pickText(item.action15Min, locale)}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleRadar(item.id)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-md border shrink-0 transition-colors cursor-pointer ${
                          done
                            ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100"
                            : "border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-[#141413]"
                        }`}
                      >
                        {done ? `✓ ${c.radarDone}` : c.radarMark}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Real Email Radar Signup + Preview */}
            <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                  {c.digestHeading}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {c.digestBody}
                </p>
              </div>

              {emailSaved ? (
                <div className="space-y-3 pt-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="space-y-0.5">
                      <p className="font-mono text-[#141413] dark:text-stone-100">
                        ✓ {c.digestSaved} ({radarEmail})
                      </p>
                      <p className="text-stone-500 dark:text-stone-400">
                        {radarResult?.emailSent ? c.digestSentNote : c.digestReadyNote}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {radarResult?.previewHtml && (
                        <button
                          type="button"
                          onClick={() => setShowRadarPreview((p) => !p)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 text-[#141413] dark:text-stone-100 hover:border-[#141413] transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>
                            {showRadarPreview ? c.digestPreviewHide : c.digestPreviewToggle}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setEmailSaved(false);
                          setShowRadarPreview(false);
                        }}
                        className="text-stone-400 hover:text-[#141413] dark:hover:text-white underline underline-offset-4 cursor-pointer"
                      >
                        {c.digestChangeEmail}
                      </button>
                    </div>
                  </div>

                  {showRadarPreview && radarResult?.previewHtml && (
                    <div className="border border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden bg-[#FAF9F6]">
                      <div className="px-3.5 py-2 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141413] text-[11px] font-mono text-stone-500">
                        {locale === "tr" ? "Konu" : locale === "en" ? "Subject" : "Betreff"}:{" "}
                        {radarResult.subject}
                      </div>
                      <iframe
                        srcDoc={radarResult.previewHtml}
                        sandbox=""
                        title="Radar Email Preview"
                        className="w-full h-[520px] bg-[#FAF9F6]"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setRadarError(null);
                    setRadarSubmitting(true);
                    try {
                      const res = await fetch("/api/radar/subscribe", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          email: radarEmail.trim(),
                          roleSlug: activeRole.slug,
                          customRole: activeRole.slug.startsWith("custom-")
                            ? activeRole
                            : undefined,
                          locale,
                        }),
                      });
                      const data = (await res.json()) as {
                        ok?: boolean;
                        emailSent?: boolean;
                        subject?: string;
                        previewHtml?: string;
                        error?: string;
                      };
                      if (!res.ok || !data.ok) {
                        setRadarError(
                          data.error ||
                            (locale === "en"
                              ? "Subscription failed."
                              : locale === "tr"
                              ? "Abonelik kaydı başarısız oldu."
                              : "Anmeldung fehlgeschlagen.")
                        );
                        return;
                      }
                      setRadarResult({
                        emailSent: Boolean(data.emailSent),
                        subject: data.subject || "",
                        previewHtml: data.previewHtml || "",
                      });
                      setEmailSaved(true);
                    } catch {
                      setRadarError(
                        locale === "en"
                          ? "Network error while subscribing."
                          : locale === "tr"
                          ? "Abonelik sırasında ağ hatası oluştu."
                          : "Netzwerkfehler bei der Anmeldung."
                      );
                    } finally {
                      setRadarSubmitting(false);
                    }
                  }}
                  className="space-y-2 pt-1"
                >
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      value={radarEmail}
                      onChange={(e) => setRadarEmail(e.target.value)}
                      placeholder={
                        locale === "en"
                          ? "name@example.com"
                          : locale === "tr"
                          ? "ad@ornek.com"
                          : "name@beispiel.de"
                      }
                      className="flex-1 h-10 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                    />
                    <button
                      type="submit"
                      disabled={radarSubmitting}
                      className="h-10 px-5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] disabled:opacity-60 text-white dark:text-[#141413] dark:hover:text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {radarSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{radarSubmitting ? c.digestSubscribing : c.digestBtn}</span>
                    </button>
                  </div>
                  {radarError && (
                    <p className="text-xs text-[#D92D20]">{radarError}</p>
                  )}
                </form>
              )}
            </div>
          </section>
        )}

        {/* TAB 3: Read.cv-Style Clean Proof-of-Work Sheet + Public URL Publishing */}
        {activeTab === "portfolio" && (
          <section className="max-w-3xl space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-stone-500 block">
                  {c.nameLabel}
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-stone-500 block">
                  {c.headlineLabel}
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder={`AI-Ready ${pickText(activeRole.title, locale)}`}
                  className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-stone-500 block">
                  {c.handleLabel}
                </label>
                <input
                  type="text"
                  value={profileHandle}
                  onChange={(e) =>
                    setProfileHandle(
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9_-]+/g, "-")
                        .replace(/^-+/, "")
                        .slice(0, 40)
                    )
                  }
                  placeholder="alex-weber"
                  className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 font-mono text-xs focus:outline-none focus:border-[#141413]"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] dark:text-white">
                    {displayName || "Profil"}
                  </h2>
                  <p className="text-sm text-stone-500 mt-0.5">
                    {headline || `AI-Ready ${pickText(activeRole.title, locale)}`}
                  </p>
                </div>
                <span className="font-mono text-xs text-stone-500">
                  {c.readiness}:{" "}
                  <strong className="text-[#141413] dark:text-white">
                    {liveScore}/100
                  </strong>
                </span>
              </div>

              {roleCompletedNodes.length === 0 ? (
                <div className="py-6 text-sm text-stone-500 space-y-3">
                  <p>{c.emptyPortfolio}</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("roadmap")}
                    className="text-xs font-medium text-[#D92D20] underline underline-offset-4 cursor-pointer"
                  >
                    {c.tabs.roadmap} →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.artifactsHeading} ({roleCompletedNodes.length})
                  </p>
                  <div className="divide-y divide-stone-200 dark:divide-stone-800 border-t border-stone-200 dark:border-stone-800">
                    {roleCompletedNodes.map((node) => (
                      <div key={node.id} className="py-4 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[#141413] dark:text-white">
                            {pickText(node.proofOfWorkArtifact, locale)}
                          </span>
                          <span className="text-xs font-mono text-stone-400">
                            {node.tools.map((tool) => localizeToolChip(tool, locale)).join(" · ")}
                          </span>
                        </div>
                        <input
                          type="url"
                          value={artifactLinks[node.id] || ""}
                          onChange={(e) =>
                            setArtifactLinks((prev) => ({
                              ...prev,
                              [node.id]: e.target.value,
                            }))
                          }
                          placeholder={c.proofLinkPlaceholder}
                          className="w-full h-9 px-3 rounded-md bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-200 dark:border-stone-800 font-mono text-xs text-[#141413] dark:text-stone-200 placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono text-stone-400">
                    karrierebuch.app/u/{profileHandle || "karriere-profil"}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDownloadDossier()}
                      className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs font-medium text-[#141413] dark:text-stone-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>{c.dossierBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShareLinkedInDirect}
                      className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] text-xs font-medium text-[#141413] dark:text-stone-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{c.shareLinkedInBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyLinkedIn}
                      className="text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1.5 px-2 py-1.5 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? c.copied : c.copyLinkedIn}</span>
                    </button>

                    <button
                      type="button"
                      disabled={publishingProfile}
                      onClick={async () => {
                        setPublishError(null);
                        setPublishingProfile(true);
                        try {
                          const targetRisk = Math.max(8, 100 - liveScore);
                          const res = await fetch("/api/profile", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              handle: profileHandle || displayName,
                              displayName,
                              roleSlug: activeRole.slug,
                              roleTitle: pickText(activeRole.title, locale),
                              targetAiReadyRole:
                                headline || `AI-Ready ${pickText(activeRole.title, locale)}`,
                              currentRisk: activeRole.baseAutomationRisk,
                              targetRisk,
                              completedCount,
                              totalNodes,
                              artifacts: roleCompletedNodes.map((n) => ({
                                nodeId: n.id,
                                title: pickText(n.title, locale),
                                artifact: pickText(n.proofOfWorkArtifact, locale),
                                phase: n.phase,
                                proofUrl: artifactLinks[n.id]?.trim() || undefined,
                              })),
                              locale,
                              isPro: proState.isPro,
                            }),
                          });
                          const data = (await res.json()) as {
                            ok?: boolean;
                            handle?: string;
                            relativePath?: string;
                            shareUrl?: string;
                            error?: string;
                          };
                          if (!res.ok || !data.relativePath || !data.shareUrl) {
                            setPublishError(
                              data.error ||
                                (locale === "en"
                                  ? "Publishing failed."
                                  : locale === "tr"
                                  ? "Profil yayınlama başarısız oldu."
                                  : "Veröffentlichung fehlgeschlagen.")
                            );
                            return;
                          }
                          if (data.handle) setProfileHandle(data.handle);
                          setPublishedShare({
                            relativePath: data.relativePath,
                            shareUrl: data.shareUrl,
                          });
                        } catch {
                          setPublishError(
                            locale === "en"
                              ? "Network error while publishing."
                              : locale === "tr"
                              ? "Yayınlama sırasında ağ hatası oluştu."
                              : "Netzwerkfehler beim Veröffentlichen."
                          );
                        } finally {
                          setPublishingProfile(false);
                        }
                      }}
                      className="px-4 py-2 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] disabled:opacity-60 text-white dark:text-[#141413] dark:hover:text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {publishingProfile ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Globe className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {publishingProfile ? c.publishingBtn : c.publishBtn}
                      </span>
                    </button>
                  </div>
                </div>

                {publishError && (
                  <p className="text-xs text-[#D92D20]">{publishError}</p>
                )}

                {publishedShare && (
                  <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-[#FAF9F6] dark:bg-[#10100F] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-mono text-[#D92D20] uppercase tracking-wider text-[10px] block">
                        ✓ {c.publishedReady}
                      </span>
                      <p className="font-mono text-stone-600 dark:text-stone-300 truncate">
                        {publishedShare.shareUrl}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(publishedShare.shareUrl);
                            setCopiedShareUrl(true);
                            window.setTimeout(() => setCopiedShareUrl(false), 2000);
                          } catch {
                            // ignore
                          }
                        }}
                        className="px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171715] text-[#141413] dark:text-stone-100 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedShareUrl ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedShareUrl ? c.copied : c.copyPublicUrl}</span>
                      </button>
                      <Link
                        href={publishedShare.relativePath}
                        target="_blank"
                        className="px-3 py-1.5 rounded-md bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] inline-flex items-center gap-1.5 font-medium"
                      >
                        <span>{c.openPublicProfile}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <ProUpgradeModal
        open={proModalOpen}
        onClose={() => setProModalOpen(false)}
        locale={locale}
        returnPath="/hub"
        initialEmail={proState.email || radarEmail}
        triggerReason={proModalReason}
        onUnlocked={(unlocked) => setProState(unlocked)}
      />
    </div>
  );
}
