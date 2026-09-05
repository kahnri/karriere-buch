import { jsPDF } from "jspdf";

export interface AuditPdfData {
  programUniversity: string;
  programDegree: string;
  selectedProfile: string;
  careerTitle: string;
  careerDescription?: string;
  synergyTier: "high" | "moderate" | "low";
  synergyTitle: string;
  specializationBonusPercent: number;
  salaryPremiumText: string;
  salaryRange: string;
  marketDemand: string;
  hiringLocations: string[];
  certifications: string[];
  readinessScore: number;
  acquiredCount: number;
  inHandbookCount: number;
  gapCount: number;
  totalSkillsCount: number;
  skillAnalysis: {
    skill: string;
    status: "acquired" | "in_handbook" | "industry_gap";
    matchedModule?: {
      id: string;
      title: string;
      credits: number;
    };
    isFromProfile?: boolean;
  }[];
  plannedModules: {
    id: string;
    title: string;
    credits: number;
    semester: number;
  }[];
  recommendedModules: {
    id: string;
    title: string;
    credits: number;
    skill: string;
    isFromProfile?: boolean;
  }[];
  cvBulletPoints: string[];
}

export function exportIndustryAuditPdf(data: AuditPdfData): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182 mm
  let y = margin;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 18) {
      doc.addPage();
      y = margin + 8;
      drawHeader(false);
    }
  };

  const drawHeader = (isFirstPage: boolean) => {
    // Top colored banner
    doc.setFillColor(18, 18, 18);
    doc.rect(0, 0, pageWidth, isFirstPage ? 24 : 12, "F");

    // Gold accent stripe
    doc.setFillColor(234, 179, 8); // amber-500
    doc.rect(0, isFirstPage ? 24 : 12, pageWidth, 1.5, "F");

    // Brand title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(isFirstPage ? 14 : 9);
    doc.text("KarriereBuch", margin, isFirstPage ? 12 : 8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(isFirstPage ? 9 : 8);
    doc.setTextColor(234, 179, 8);
    doc.text(
      isFirstPage ? "PRO • ARBEITSMARKT- & KOMPETENZ-AUDIT" : "ARBEITSMARKT-AUDIT REPORT",
      margin + (isFirstPage ? 36 : 28),
      isFirstPage ? 12 : 8
    );

    if (isFirstPage) {
      doc.setFontSize(8);
      doc.setTextColor(200, 200, 200);
      const dateStr = new Date().toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      doc.text(`Erstelldatum: ${dateStr} | Bologna- & ECTS-verifiziert`, margin, 19);
    }
  };

  const drawFooter = () => {
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.3);
      doc.line(margin, pageHeight - 10, pageWidth - margin, pageHeight - 10);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text(
        "KarriereBuch • Exklusiver Prüfungsordnungs- & DACH-Arbeitsmarktbericht • kaganbagdemir.de",
        margin,
        pageHeight - 6
      );
      doc.text(`Seite ${i} von ${totalPages}`, pageWidth - margin - 18, pageHeight - 6);
    }
  };

  // PAGE 1: Start
  drawHeader(true);
  y = 32;

  // 1. Academic & Specialization Meta Box
  doc.setFillColor(248, 246, 240); // Soft beige #F8F6F0
  doc.setDrawColor(230, 224, 210);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentWidth, 34, 3, 3, "FD");

  // Program details
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("STUDIENGANG & HOCHSCHULE:", margin + 4, y + 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(18, 18, 18);
  doc.text(`${data.programUniversity} • ${data.programDegree}`, margin + 4, y + 11.5);

  // Focus and Career targets
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("GEWÄHLTER SCHWERPUNKT:", margin + 4, y + 19);
  doc.text("ZIELBERUF IN DER INDUSTRIE:", margin + contentWidth / 2, y + 19);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(18, 18, 18);
  doc.text(data.selectedProfile, margin + 4, y + 24.5);

  doc.setTextColor(180, 83, 9); // Amber-700
  doc.text(data.careerTitle, margin + contentWidth / 2, y + 24.5);

  // Synergy badge line
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(80, 80, 80);
  doc.text(
    `Schwerpunkt-Synergie: ${data.synergyTitle} (Bonus: +${data.specializationBonusPercent}% Marktreife | Gehaltseinfluss: ${data.salaryPremiumText})`,
    margin + 4,
    y + 30.5
  );

  y += 39;

  // 2. Readiness Score & KPI Grid
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(230, 224, 210);
  doc.roundedRect(margin, y, contentWidth, 24, 2.5, 2.5, "FD");

  // Big Score on Left
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(18, 18, 18);
  doc.text(`${data.readinessScore}%`, margin + 6, y + 13);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(22, 163, 74); // Green
  const statusLabel =
    data.readinessScore >= 75
      ? "Hohe Marktreife für Direkteinstieg"
      : data.readinessScore >= 50
      ? "Gute Basis mit Ausbaupotenzial"
      : "Grundlagenprofil (Vertiefung empfohlen)";
  doc.text(statusLabel, margin + 6, y + 19);

  // Divider
  doc.setDrawColor(230, 224, 210);
  doc.line(margin + 58, y + 3, margin + 58, y + 21);

  // Stat Columns
  const statX1 = margin + 64;
  const statX2 = margin + 104;
  const statX3 = margin + 144;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(110, 110, 110);
  doc.text("ABGEDECKTE SKILLS", statX1, y + 7);
  doc.text("IM SCHWERPUNKT-KATALOG", statX2, y + 7);
  doc.text("EXTERNE SKILL-GAPS", statX3, y + 7);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(22, 163, 74);
  doc.text(`${data.acquiredCount} / ${data.totalSkillsCount}`, statX1, y + 15);

  doc.setTextColor(180, 83, 9);
  doc.text(`${data.inHandbookCount}`, statX2, y + 15);

  doc.setTextColor(100, 100, 100);
  doc.text(`${data.gapCount}`, statX3, y + 15);

  y += 29;

  // 3. DACH Market & Salary Outlook
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(18, 18, 18);
  doc.text("Arbeitsmarkt- & Gehaltsprognose (DACH-Region)", margin, y);
  y += 4;

  const marketColW = (contentWidth - 6) / 2;

  // Box Left: Gehalt & Nachfrage
  doc.setFillColor(248, 246, 240);
  doc.setDrawColor(230, 224, 210);
  doc.roundedRect(margin, y, marketColW, 30, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("EINSTIEGSGEHALT DACH:", margin + 4, y + 6);
  doc.setFontSize(12);
  doc.setTextColor(22, 163, 74);
  doc.text(data.salaryRange, margin + 4, y + 12.5);

  doc.setFontSize(7.5);
  doc.setTextColor(100, 100, 100);
  doc.text("MARKTNACHFRAGE:", margin + 4, y + 19);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(18, 18, 18);
  doc.text(data.marketDemand, margin + 4, y + 24.5);

  // Box Right: Standorte & Zertifikate
  doc.setFillColor(248, 246, 240);
  doc.roundedRect(margin + marketColW + 6, y, marketColW, 30, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 100, 100);
  doc.text("FÜHRENDE EINSTELLUNGSREGIONEN:", margin + marketColW + 10, y + 6);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(18, 18, 18);
  doc.text(data.hiringLocations.slice(0, 5).join(", "), margin + marketColW + 10, y + 12);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 100, 100);
  doc.text("GEFRAGTE INDUSTRIE-ZERTIFIKATE:", margin + marketColW + 10, y + 19);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(180, 83, 9);
  doc.text(data.certifications.slice(0, 3).join(", "), margin + marketColW + 10, y + 24.5);

  y += 35;

  // 4. Schwerpunkt Impact Narrative
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(230, 224, 210);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(180, 83, 9);
  doc.text(`SPEZIALISIERUNGSEINFLUSS DURCH "${data.selectedProfile.toUpperCase()}":`, margin + 4, y + 5.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(60, 60, 60);
  const narrative =
    data.synergyTier === "high"
      ? `Die Kombination aus Ihrem Schwerpunkt "${data.selectedProfile}" und dem Berufsbild "${data.careerTitle}" verschafft Ihnen ein erstklassiges Bewerberprofil. Unternehmen honorieren diese zielgerichtete Qualifikation mit verkürzten Einarbeitungszeiten und einem Einstiegsgehalts-Plus von ca. ${data.salaryPremiumText}.`
      : data.synergyTier === "moderate"
      ? `Ihr Schwerpunkt "${data.selectedProfile}" deckt wertvolle technische Schnittstellen zum Berufsbild "${data.careerTitle}" ab. Dies verschafft Ihnen ein gesuchtes interdisziplinäres T-Shaped-Profil am Arbeitsmarkt.`
      : `Ihr Schwerpunkt "${data.selectedProfile}" bildet ein breites ingenieurwissenschaftliches Fundament. Ergänzende gezielte Wahlpflichtmodule werden zur optimalen Marktpositionierung empfohlen.`;

  const splitNarrative = doc.splitTextToSize(narrative, contentWidth - 8);
  doc.text(splitNarrative, margin + 4, y + 10.5);

  y += 28;

  // 5. Competency Matrix Header & Table
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(18, 18, 18);
  doc.text(`Kompetenz- & Modul-Audit (Strikt im Schwerpunkt "${data.selectedProfile}")`, margin, y);
  y += 4;

  // Table header
  doc.setFillColor(18, 18, 18);
  doc.rect(margin, y, contentWidth, 6, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text("GEFORDERTES INDUSTRIE-SKILL", margin + 3, y + 4.2);
  doc.text("STATUS", margin + 64, y + 4.2);
  doc.text(`ZUGEORDNETES MODUL (SCHWERPUNKT: ${data.selectedProfile.toUpperCase()})`, margin + 98, y + 4.2);
  doc.text("ECTS", margin + contentWidth - 12, y + 4.2);
  y += 6;

  // Table rows
  for (let i = 0; i < data.skillAnalysis.length; i++) {
    const item = data.skillAnalysis[i];
    checkPageBreak(8);

    const isEven = i % 2 === 0;
    doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 246, isEven ? 255 : 240);
    doc.rect(margin, y, contentWidth, 7, "F");

    // Skill name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(18, 18, 18);
    doc.text(item.skill, margin + 3, y + 4.8);

    // Status Pill text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    if (item.status === "acquired") {
      doc.setTextColor(22, 163, 74);
      doc.text("✓ Im Studienplan", margin + 64, y + 4.8);
    } else if (item.status === "in_handbook") {
      doc.setTextColor(180, 83, 9);
      doc.text("★ Schwerpunkt-Katalog", margin + 64, y + 4.8);
    } else {
      doc.setTextColor(120, 120, 120);
      doc.text("○ Industrie-Gap", margin + 64, y + 4.8);
    }

    // Matched Module
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    doc.setTextColor(60, 60, 60);
    if (item.matchedModule) {
      const modText = `${item.matchedModule.id} - ${item.matchedModule.title}`;
      const truncated = modText.length > 44 ? modText.slice(0, 42) + "..." : modText;
      doc.text(truncated, margin + 98, y + 4.8);
      doc.text(`${item.matchedModule.credits} LP`, margin + contentWidth - 12, y + 4.8);
    } else {
      doc.setTextColor(140, 140, 140);
      doc.text("Externe Weiterbildung / Zertifikat", margin + 98, y + 4.8);
      doc.text("-", margin + contentWidth - 10, y + 4.8);
    }

    y += 7;
  }

  y += 4;
  checkPageBreak(35);

  // 6. Recommendations strictly within this Schwerpunkt
  if (data.recommendedModules.length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(18, 18, 18);
    doc.text(`Empfohlene Module zur Schließung von Skill-Gaps (Schwerpunkt: ${data.selectedProfile})`, margin, y);
    y += 4;

    for (const rec of data.recommendedModules.slice(0, 4)) {
      checkPageBreak(9);

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(230, 224, 210);
      doc.roundedRect(margin, y, contentWidth, 8, 1.5, 1.5, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.8);
      doc.setTextColor(18, 18, 18);
      doc.text(`${rec.id}: ${rec.title} (${rec.credits} ECTS)`, margin + 3, y + 5.2);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.2);
      doc.setTextColor(180, 83, 9);
      doc.text(`Schließt Qualifikation: ${rec.skill}`, margin + contentWidth - 62, y + 5.2);

      y += 9.5;
    }

    y += 3;
  }

  checkPageBreak(35);

  // 7. ATS-Optimized Bullet Points
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(18, 18, 18);
  doc.text("ATS-optimierte Formulierungen für Lebenslauf & LinkedIn", margin, y);
  y += 4;

  doc.setFillColor(248, 246, 240);
  doc.setDrawColor(230, 224, 210);
  const cvBoxHeight = Math.min(42, data.cvBulletPoints.length * 9.5 + 4);
  doc.roundedRect(margin, y, contentWidth, cvBoxHeight, 2, 2, "FD");

  let cvY = y + 5;
  for (const pt of data.cvBulletPoints.slice(0, 4)) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(18, 18, 18);
    doc.text("•", margin + 4, cvY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    doc.setTextColor(50, 50, 50);
    const splitPt = doc.splitTextToSize(pt, contentWidth - 12);
    doc.text(splitPt, margin + 8, cvY);
    cvY += Math.max(7.5, splitPt.length * 4);
  }

  // Draw footers across all generated pages
  drawFooter();

  // Trigger browser download
  const safeProfile = data.selectedProfile.replace(/[^a-zA-Z0-9_-]/g, "_");
  const safeCareer = data.careerTitle.replace(/[^a-zA-Z0-9_-]/g, "_");
  doc.save(`KarriereBuch_Arbeitsmarkt_Audit_${safeProfile}_${safeCareer}.pdf`);
}
