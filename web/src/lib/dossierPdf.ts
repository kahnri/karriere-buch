import { jsPDF } from "jspdf";
import {
  pickText,
  type AiCareerRole,
  type HubLocale,
} from "@/data/ai_career_roles";
import type { JobMatchResult } from "@/lib/jobMatchTypes";
import {
  localizeBadge,
  localizeSalaryText,
  localizeToolChip,
} from "@/lib/roleLocalization";
import { SITE_URL } from "@/lib/siteConfig";

export interface DossierPdfInput {
  displayName: string;
  headline: string;
  profileHandle: string;
  publicShareUrl?: string;
  role: AiCareerRole;
  locale: HubLocale;
  resilienceScore: number;
  completedNodeIds: string[];
  artifactLinks: Record<string, string>;
  isPro?: boolean;
  jobMatch?: JobMatchResult | null;
}

/**
 * Normalizes Unicode characters outside WinAnsiEncoding so built-in jsPDF Helvetica
 * renders German (äöüß€), English, and Turkish text cleanly without garbled glyphs.
 */
function pdfSafe(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/ğ/g, "g")
    .replace(/Ğ/g, "G")
    .replace(/ş/g, "s")
    .replace(/Ş/g, "S")
    .replace(/ı/g, "i")
    .replace(/İ/g, "I")
    .replace(/→|➔|➜/g, "->")
    .replace(/←/g, "<-")
    .replace(/–|—/g, "-")
    .replace(/·|•/g, "|")
    .replace(/„|“|”/g, '"')
    .replace(/’|‘/g, "'")
    .replace(/[^\x20-\x7E\xA0-\xFF€]/g, "")
    .trim();
}

const PDF_COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    dateLabel: string;
    resilience: string;
    riskShift: string;
    salaryTarget: string;
    milestones: string;
    secArtifacts: string;
    doneTag: string;
    plannedTag: string;
    proofPrefix: string;
    secMatch: string;
    weekendProject: string;
    cvRewrites: string;
    footerNote: string;
  }
> = {
  de: {
    eyebrow: "KARRIEREBUCH.APP | AI-READY KARRIERE-DOSSIER (DACH)",
    dateLabel: "Stand",
    resilience: "Resilienz-Score",
    riskShift: "Routine-Risiko",
    salaryTarget: "AI-Ready Zielband",
    milestones: "90-Tage-Meilensteine",
    secArtifacts: "01 | 90-TAGE PROOF-OF-WORK & SKILL-ROADMAP",
    doneTag: "ABGESCHLOSSEN",
    plannedTag: "GEPLANT",
    proofPrefix: "Nachweis",
    secMatch: "02 | STELLENANZEIGEN-MATCH & BEWERBUNGS-HEBEL",
    weekendProject: "Wochenend-Projekt (Proof-of-Work)",
    cvRewrites: "Optimierte CV-Stichpunkte",
    footerNote: "Erstellt mit KarriereBuch Career OS",
  },
  en: {
    eyebrow: "KARRIEREBUCH.APP | AI-READY CAREER DOSSIER (DACH)",
    dateLabel: "Updated",
    resilience: "Resilience Score",
    riskShift: "Routine Exposure",
    salaryTarget: "AI-Ready Band",
    milestones: "90-Day Milestones",
    secArtifacts: "01 | 90-DAY PROOF-OF-WORK & SKILL ROADMAP",
    doneTag: "COMPLETED",
    plannedTag: "PLANNED",
    proofPrefix: "Proof",
    secMatch: "02 | TARGET JOB MATCH & APPLICATION LEVERAGE",
    weekendProject: "Weekend Proof-of-Work Mission",
    cvRewrites: "Upgraded CV Bullet Points",
    footerNote: "Generated via KarriereBuch Career OS",
  },
  tr: {
    eyebrow: "KARRIEREBUCH.APP | AI-READY KARIYER DOSYASI (DACH)",
    dateLabel: "Tarih",
    resilience: "Dayaniklilik Skoru",
    riskShift: "Rutin Otomasyon",
    salaryTarget: "AI-Ready Maas Bandi",
    milestones: "90 Gunluk Adimlar",
    secArtifacts: "01 | 90 GUNLUK PROOF-OF-WORK & BECERI YOL HARITASI",
    doneTag: "TAMAMLANDI",
    plannedTag: "PLANLANDI",
    proofPrefix: "Kanit Linki",
    secMatch: "02 | HEDEF IS ILANI ESLESTIRME & BASVURU KALDIRACI",
    weekendProject: "Hafta Sonu Proof-of-Work Projesi",
    cvRewrites: "Guclendirilmis CV Maddeleri",
    footerNote: "KarriereBuch Career OS ile olusturuldu",
  },
};

export function downloadCareerDossierPdf(input: DossierPdfInput): void {
  const {
    displayName,
    headline,
    profileHandle,
    publicShareUrl,
    role,
    locale,
    resilienceScore,
    completedNodeIds,
    artifactLinks,
    jobMatch,
  } = input;

  const c = PDF_COPY[locale];
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const profileUrl =
    publicShareUrl ||
    `${SITE_URL}/u/${profileHandle || "karriere-profil"}`;

  const drawTopAccent = () => {
    doc.setFillColor(217, 45, 32); // Swiss editorial red #D92D20
    doc.rect(0, 0, pageWidth, 2.2, "F");
  };

  const drawFooter = (pageNum: number) => {
    doc.setDrawColor(231, 229, 228);
    doc.setLineWidth(0.25);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(120, 113, 108);
    doc.text(
      pdfSafe(`${c.footerNote} | ${profileUrl}`),
      margin,
      pageHeight - 9.5,
    );
    doc.text(
      `p. ${pageNum}`,
      pageWidth - margin,
      pageHeight - 9.5,
      { align: "right" },
    );
  };

  let pageNumber = 1;
  drawTopAccent();

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 20) {
      drawFooter(pageNumber);
      doc.addPage();
      pageNumber += 1;
      drawTopAccent();
      y = 16;
    }
  };

  // Eyebrow + Date
  const dateStr = new Date().toISOString().slice(0, 10);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(217, 45, 32);
  doc.text(
    pdfSafe(input.isPro ? `${c.eyebrow} | PRO VERIFIED` : c.eyebrow),
    margin,
    y,
  );

  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 113, 108);
  doc.text(pdfSafe(`${c.dateLabel}: ${dateStr}`), pageWidth - margin, y, {
    align: "right",
  });
  y += 8;

  // Name & Positioning Headline
  const roleTitle = pickText(role.title, locale);
  const effectiveHeadline = headline?.trim() || `AI-Ready ${roleTitle}`;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(20, 20, 19);
  doc.text(pdfSafe(displayName || "AI-Ready Karriere-Profil"), margin, y);
  y += 6.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(87, 83, 78);
  doc.text(
    pdfSafe(`${effectiveHeadline} | ${localizeBadge(role.badge, locale)}`),
    margin,
    y,
  );
  y += 5;

  doc.setFontSize(8);
  doc.setTextColor(120, 113, 108);
  doc.text(pdfSafe(profileUrl), margin, y);
  y += 6;

  // Summary paragraph
  const summaryLines = doc.splitTextToSize(
    pdfSafe(pickText(role.shortSummary, locale)),
    contentWidth,
  );
  doc.setFontSize(9);
  doc.setTextColor(68, 64, 60);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.3 + 4;

  // 4-Column Swiss Hairline KPI Box
  const boxHeight = 17;
  doc.setDrawColor(214, 211, 209);
  doc.setFillColor(250, 249, 246);
  doc.setLineWidth(0.3);
  doc.rect(margin, y, contentWidth, boxHeight, "FD");

  const colW = contentWidth / 4;
  const targetRisk = Math.max(8, 100 - resilienceScore);
  const completedCount = role.skillRoadmap.filter((n) =>
    completedNodeIds.includes(n.id),
  ).length;

  const kpis = [
    { label: c.resilience, val: `${resilienceScore}/100` },
    { label: c.riskShift, val: `${role.baseAutomationRisk}% -> ${targetRisk}%` },
    {
      label: c.salaryTarget,
      val: localizeSalaryText(role.dachSalaryAiReady, locale),
    },
    {
      label: c.milestones,
      val: `${completedCount}/${role.skillRoadmap.length}`,
    },
  ];

  kpis.forEach((k, idx) => {
    const x = margin + idx * colW + 3.5;
    if (idx > 0) {
      doc.line(margin + idx * colW, y, margin + idx * colW, y + boxHeight);
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(120, 113, 108);
    doc.text(pdfSafe(k.label.toUpperCase()), x, y + 5.8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 19);
    doc.text(pdfSafe(k.val), x, y + 12.6);
  });

  y += boxHeight + 9;

  // SECTION 01: Roadmap & Proof-of-Work
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(120, 113, 108);
  doc.text(pdfSafe(c.secArtifacts), margin, y);
  y += 2.5;
  doc.setDrawColor(20, 20, 19);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5;

  // Sort completed missions first, then planned
  const orderedNodes = [...role.skillRoadmap].sort((a, b) => {
    const aDone = completedNodeIds.includes(a.id) ? 0 : 1;
    const bDone = completedNodeIds.includes(b.id) ? 0 : 1;
    return aDone - bDone || a.phase - b.phase;
  });

  for (const node of orderedNodes) {
    const isDone = completedNodeIds.includes(node.id);
    const proofUrl = artifactLinks[node.id]?.trim();
    const titleStr = pickText(node.title, locale);
    const artifactStr = pickText(node.proofOfWorkArtifact, locale);
    const toolsStr = node.tools
      .map((t) => localizeToolChip(t, locale))
      .join(" | ");

    const artifactLines = doc.splitTextToSize(
      pdfSafe(`${artifactStr} (${toolsStr})`),
      contentWidth - 4,
    );
    const needed = 12 + artifactLines.length * 3.8 + (proofUrl ? 4.5 : 0);
    ensureSpace(needed);

    // Status tag + Phase
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    if (isDone) {
      doc.setTextColor(217, 45, 32);
      doc.text(pdfSafe(`[${c.doneTag}] PHASE ${node.phase}`), margin, y);
    } else {
      doc.setTextColor(140, 135, 130);
      doc.text(pdfSafe(`[${c.plannedTag}] PHASE ${node.phase}`), margin, y);
    }
    y += 4.2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(20, 20, 19);
    doc.text(pdfSafe(titleStr), margin, y);
    y += 4.2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(87, 83, 78);
    doc.text(artifactLines, margin, y);
    y += artifactLines.length * 3.8;

    if (proofUrl) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(20, 20, 19);
      doc.text(pdfSafe(`${c.proofPrefix}: ${proofUrl}`), margin, y + 1);
      y += 4.5;
    }

    y += 2.2;
    doc.setDrawColor(235, 233, 230);
    doc.setLineWidth(0.2);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.2;
  }

  // SECTION 02: Optional Target Job Match Summary
  if (jobMatch) {
    ensureSpace(46);
    y += 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(120, 113, 108);
    doc.text(pdfSafe(c.secMatch), margin, y);
    y += 2.5;
    doc.setDrawColor(20, 20, 19);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 19);
    doc.text(
      pdfSafe(`${jobMatch.roleDetected} — Match ${jobMatch.matchScore}%`),
      margin,
      y,
    );
    y += 4.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(68, 64, 60);
    const verdictLines = doc.splitTextToSize(
      pdfSafe(jobMatch.summaryVerdict),
      contentWidth,
    );
    doc.text(verdictLines, margin, y);
    y += verdictLines.length * 3.9 + 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(217, 45, 32);
    doc.text(pdfSafe(jobMatch.salaryNegotiationBand), margin, y);
    y += 5.5;

    const topGap = jobMatch.aiEraGaps[0];
    if (topGap) {
      ensureSpace(18);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(20, 20, 19);
      doc.text(pdfSafe(`${c.weekendProject}: ${topGap.gap}`), margin, y);
      y += 4;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(87, 83, 78);
      const projLines = doc.splitTextToSize(
        pdfSafe(`${topGap.weekendProject} -> ${topGap.proofArtifact}`),
        contentWidth,
      );
      doc.text(projLines, margin, y);
      y += projLines.length * 3.8 + 3;
    }

    if (jobMatch.cvUpgrades.length > 0) {
      ensureSpace(18);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(20, 20, 19);
      doc.text(pdfSafe(c.cvRewrites), margin, y);
      y += 4;

      for (const upg of jobMatch.cvUpgrades.slice(0, 2)) {
        const upgLines = doc.splitTextToSize(
          pdfSafe(`+ ${upg.after}`),
          contentWidth,
        );
        ensureSpace(upgLines.length * 3.8 + 2);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(68, 64, 60);
        doc.text(upgLines, margin, y);
        y += upgLines.length * 3.8 + 1.5;
      }
    }
  }

  drawFooter(pageNumber);

  const safeSlug = (profileHandle || role.slug || "dossier")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .slice(0, 36);
  doc.save(`karrierebuch-ai-dossier-${safeSlug}.pdf`);
}
