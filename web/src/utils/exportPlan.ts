import { jsPDF } from "jspdf";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";

export interface ExportOptions {
  plan: PlannedModule[];
  validation: ValidationStatus;
  career: CareerTarget | null;
  profileName: string;
  startTurnus: "WiSe" | "SoSe";
  locale?: string;
}

/**
 * Triggers a file download in the browser.
 */
function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/**
 * Helper to clean filename
 */
function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, "_");
}

/**
 * Export 1: Offizieller Studienverlaufsplan (A4 PDF)
 */
export function exportPlanToPdf({
  plan,
  validation,
  career,
  profileName,
  startTurnus,
  locale = "de",
}: ExportOptions) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header Banner
  doc.setFillColor(18, 18, 18); // #121212
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("KarriereBuch", margin + 6, y + 9);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(200, 200, 200);
  doc.text("Offizieller Studienverlaufsplan • Bologna & ECTS konform", margin + 6, y + 16);

  // Date in banner
  const dateStr = new Date().toLocaleDateString(locale === "tr" ? "tr-TR" : locale === "en" ? "en-GB" : "de-DE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  doc.setFontSize(8);
  doc.text(dateStr, pageWidth - margin - 6, y + 9, { align: "right" });

  y += 28;

  // Metadata Card
  doc.setFillColor(248, 246, 240); // #F8F6F0
  doc.setDrawColor(230, 224, 210); // #E6E0D2
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, "FD");

  doc.setTextColor(20, 20, 20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(profileName, margin + 4, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(80, 80, 80);

  const careerTitle = career ? career.title : (locale === "tr" ? "Genel Akademik Plan" : locale === "en" ? "General Academic Plan" : "Allgemeiner Studienplan");
  doc.text(`Zielkarriere / Fokus: ${careerTitle}`, margin + 4, y + 12);

  const startTermText = startTurnus === "WiSe" ? "Wintersemester (WiSe)" : "Sommersemester (SoSe)";
  doc.text(`Studienbeginn: ${startTermText}`, margin + 4, y + 18);

  // Status Badge on right of metadata card
  const statusText = validation.isValid
    ? `${validation.totalCredits.toFixed(0)} ECTS • 100% Prüfungsordnung-konform`
    : `${validation.totalCredits.toFixed(0)} ECTS • Prüfungsordnung in Bearbeitung`;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  if (validation.isValid) {
    doc.setTextColor(16, 120, 70);
  } else {
    doc.setTextColor(180, 80, 20);
  }
  doc.text(statusText, pageWidth - margin - 4, y + 18, { align: "right" });

  y += 32;

  // Get list of semesters
  const semKeys = Object.keys(validation.creditsBySemester || {})
    .map(Number)
    .filter((n) => !isNaN(n));
  const maxSem = Math.max(3, ...semKeys, ...plan.map((p) => p.semester));
  const semList = Array.from({ length: maxSem }, (_, i) => i + 1);

  // Table Columns Widths (Total: 182mm)
  const colCodeW = 28;
  const colTitleW = 92;
  const colCatW = 42;

  for (const sem of semList) {
    const semModules = plan.filter((p) => p.semester === sem);
    const semTurnus =
      startTurnus === "WiSe"
        ? sem % 2 === 1
          ? "WiSe"
          : "SoSe"
        : sem % 2 === 1
        ? "SoSe"
        : "WiSe";
    const semLp = validation.creditsBySemester[sem] || semModules.reduce((acc, m) => acc + (m.module?.credits || 0), 0);

    // Check if we have space for semester header + at least 2 rows (approx 28mm)
    if (y + 28 > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }

    // Semester Header Bar
    doc.setFillColor(241, 237, 226); // #F1EDE2
    doc.setDrawColor(215, 205, 185);
    doc.setLineWidth(0.2);
    doc.rect(margin, y, contentWidth, 7, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(18, 18, 18);
    doc.text(`${sem}. Semester (${semTurnus})`, margin + 3, y + 4.8);

    doc.setFont("helvetica", "bold");
    doc.text(`${semLp.toFixed(0)} LP`, pageWidth - margin - 3, y + 4.8, { align: "right" });
    y += 7;

    // Table Header
    doc.setFillColor(255, 255, 255);
    doc.rect(margin, y, contentWidth, 5.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(110, 110, 110);
    doc.text("MODULCODE", margin + 2, y + 4);
    doc.text("MODULNAME", margin + colCodeW + 2, y + 4);
    doc.text("KATALOG / TYP", margin + colCodeW + colTitleW + 2, y + 4);
    doc.text("ECTS", pageWidth - margin - 2, y + 4, { align: "right" });

    doc.setDrawColor(230, 224, 210);
    doc.line(margin, y + 5.5, pageWidth - margin, y + 5.5);
    y += 5.5;

    // Modules in Semester
    if (semModules.length === 0) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(140, 140, 140);
      doc.text("Keine Module für dieses Semester gewählt.", margin + 2, y + 4.5);
      y += 6.5;
    } else {
      for (const pmod of semModules) {
        if (y + 7.5 > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }

        const isPri = pmod.is_priority_career;
        if (isPri) {
          doc.setFillColor(255, 253, 245);
          doc.rect(margin, y, contentWidth, 6.5, "F");
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(25, 25, 25);
        doc.text(pmod.module_id, margin + 2, y + 4.5);

        doc.setFont("helvetica", "normal");
        const titleText = doc.splitTextToSize(pmod.module.title || "", colTitleW - 3);
        doc.text(titleText[0] || "", margin + colCodeW + 2, y + 4.5);

        // Catalog
        let catText = pmod.catalog.replace(/katalog/i, "").trim();
        if (isPri) catText += " (Karriere-Fokus)";
        const shortCat = doc.splitTextToSize(catText, colCatW - 2);
        doc.setFontSize(7);
        doc.setTextColor(90, 90, 90);
        doc.text(shortCat[0] || "", margin + colCodeW + colTitleW + 2, y + 4.5);

        // Credits
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(20, 20, 20);
        doc.text(`${pmod.module.credits} LP`, pageWidth - margin - 2, y + 4.5, { align: "right" });

        doc.setDrawColor(240, 236, 226);
        doc.setLineWidth(0.15);
        doc.line(margin, y + 6.5, pageWidth - margin, y + 6.5);

        y += 6.5;
      }
    }

    y += 4; // Gap between semesters
  }

  // Footer on all pages
  const totalPages = (doc as any).internal.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(140, 140, 140);
    doc.text(
      "Generiert mit KarriereBuch (karrierbuch.de) • Bologna & ECTS Studienverlaufsplan",
      margin,
      pageHeight - 6
    );
    doc.text(`Seite ${p} von ${totalPages}`, pageWidth - margin, pageHeight - 6, { align: "right" });
  }

  doc.save(`KarriereBuch_Studienplan_${sanitizeFileName(profileName)}.pdf`);
}

/**
 * Export 2: Standard iCalendar RFC-5545 (.ics)
 */
export function exportPlanToICal({
  plan,
  profileName,
  startTurnus,
}: ExportOptions) {
  const currentYear = new Date().getFullYear();

  // Generate VEVENT for each module
  const events = plan.map((pmod, idx) => {
    const sem = pmod.semester;
    const isWise =
      startTurnus === "WiSe" ? sem % 2 === 1 : sem % 2 === 0;

    // Academic calendar dates (e.g. WiSe: Oct 1 - Feb 15, SoSe: Apr 1 - Jul 15)
    const yearOffset = Math.floor((sem - 1) / 2);
    const semYear = currentYear + yearOffset;

    const dtStart = isWise
      ? `${semYear}1001`
      : `${semYear}0401`;
    const dtEnd = isWise
      ? `${semYear + 1}0215`
      : `${semYear}0715`;

    const summary = `[${pmod.module_id}] ${pmod.module.title} (${pmod.module.credits} LP)`;
    const description = [
      `KarriereBuch Studienverlaufsplan`,
      `Studiengang: ${profileName}`,
      `Semester: ${sem} (${isWise ? "WiSe" : "SoSe"})`,
      `Katalog: ${pmod.catalog}`,
      `Leistungspunkte: ${pmod.module.credits} ECTS / LP`,
      pmod.is_priority_career ? `Karrierefokus: Ja` : null,
      pmod.module.exam?.type ? `Pruefungsform: ${pmod.module.exam.type}` : null,
    ]
      .filter(Boolean)
      .join("\\n");

    const uid = `kb_${pmod.module_id}_sem${sem}_${idx}@karrierbuch.de`;

    return [
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${currentYear}0101T000000Z`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      "LOCATION:Universitaet / Campus",
      "CATEGORIES:Studium,Vorlesung,KarriereBuch",
      "STATUS:CONFIRMED",
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    ].join("\r\n");
  });

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KarriereBuch//Studienverlaufsplan 2.0//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:KarriereBuch - ${profileName}`,
    "X-WR-TIMEZONE:Europe/Berlin",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");

  downloadBlob(
    icsContent,
    `KarriereBuch_Semesterplan_${sanitizeFileName(profileName)}.ics`,
    "text/calendar;charset=utf-8"
  );
}

/**
 * Generates an iCalendar (.ics) exam preparation & countdown timeline
 * containing Lernstart, Altklausuren-Sprint, and Klausurfenster per module
 * with a 24h VALARM reminder.
 */
export function exportExamScheduleToICal({
  plan,
  profileName,
  startTurnus,
}: ExportOptions): void {
  const currentYear = new Date().getFullYear();

  const events = plan.flatMap((pmod, idx) => {
    const sem = pmod.semester;
    const isWise = startTurnus === "WiSe" ? sem % 2 === 1 : sem % 2 === 0;
    const yearOffset = Math.floor((sem - 1) / 2);
    const semYear = currentYear + yearOffset;
    const examYear = isWise ? semYear + 1 : semYear;

    const phases = [
      {
        key: "lernstart",
        dtStart: isWise ? `${examYear}0110` : `${examYear}0615`,
        dtEnd: isWise ? `${examYear}0111` : `${examYear}0616`,
        summary: `[Lernstart] ${pmod.module.title} (${pmod.module.credits} ECTS)`,
        description: `Vorbereitungsstart T-3 Wochen fuer ${pmod.module.title} (${pmod.module.credits} ECTS, ${sem}. Semester ${isWise ? "WiSe" : "SoSe"}). Empfohlene Lernphase: Skripte & Zusammenfassungen finalisieren.`,
      },
      {
        key: "altklausuren",
        dtStart: isWise ? `${examYear}0125` : `${examYear}0701`,
        dtEnd: isWise ? `${examYear}0126` : `${examYear}0702`,
        summary: `[Altklausuren-Sprint] ${pmod.module.title}`,
        description: `T-1 Woche vor Pruefungsphase: Altklausuren unter Zeitdruck rechnen fuer ${pmod.module.title}.`,
      },
      {
        key: "klausurfenster",
        dtStart: isWise ? `${examYear}0201` : `${examYear}0708`,
        dtEnd: isWise ? `${examYear}0220` : `${examYear}0725`,
        summary: `[Klausurfenster] ${pmod.module.title} (${pmod.module.credits} ECTS)`,
        description: `Regulaerer Pruefungszeitraum (${isWise ? "WiSe" : "SoSe"}) laut Hochschulkalender. Studiengang: ${profileName}.`,
      },
    ];

    return phases.map((phase) =>
      [
        "BEGIN:VEVENT",
        `UID:kb_exam_${phase.key}_${pmod.module_id}_sem${sem}_${idx}@karrierebuch.app`,
        `DTSTAMP:${currentYear}0101T000000Z`,
        `DTSTART;VALUE=DATE:${phase.dtStart}`,
        `DTEND;VALUE=DATE:${phase.dtEnd}`,
        `SUMMARY:${phase.summary}`,
        `DESCRIPTION:${phase.description}`,
        "LOCATION:Universitaet / Pruefungsamt",
        "CATEGORIES:Klausurenphase,Studium,KarriereBuch",
        "STATUS:CONFIRMED",
        "TRANSP:TRANSPARENT",
        "BEGIN:VALARM",
        "TRIGGER:-PT24H",
        "ACTION:DISPLAY",
        `DESCRIPTION:Erinnerung: ${pmod.module.title}`,
        "END:VALARM",
        "END:VEVENT",
      ].join("\r\n")
    );
  });

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KarriereBuch//Klausurenphase Countdown 1.0//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:KarriereBuch Klausurenphase - ${profileName}`,
    "X-WR-TIMEZONE:Europe/Berlin",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");

  downloadBlob(
    icsContent,
    `KarriereBuch_Klausurenphase_${sanitizeFileName(profileName)}.ics`,
    "text/calendar;charset=utf-8"
  );
}

/**
 * Export 3: UTF-8 BOM CSV Table for Excel & Sheets
 */
export function exportPlanToCSV({
  plan,
  profileName,
  startTurnus,
}: ExportOptions) {
  const headers = [
    "Semester",
    "Turnus",
    "Modulcode",
    "Modulname",
    "Katalog",
    "ECTS_LP",
    "Karriere_Prioritaet",
    "Pruefungsform",
  ];

  const rows = plan
    .slice()
    .sort((a, b) => a.semester - b.semester)
    .map((pmod) => {
      const sem = pmod.semester;
      const semTurnus =
        startTurnus === "WiSe"
          ? sem % 2 === 1
            ? "WiSe"
            : "SoSe"
          : sem % 2 === 1
          ? "SoSe"
          : "WiSe";

      return [
        sem,
        semTurnus,
        `"${pmod.module_id}"`,
        `"${(pmod.module.title || "").replace(/"/g, '""')}"`,
        `"${(pmod.catalog || "").replace(/"/g, '""')}"`,
        pmod.module.credits || 0,
        pmod.is_priority_career ? "Ja" : "Nein",
        `"${(pmod.module.exam?.type || "Klausur").replace(/"/g, '""')}"`,
      ].join(";");
    });

  // UTF-8 BOM (\uFEFF) ensures Excel renders umlauts correctly
  const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");

  downloadBlob(
    csvContent,
    `KarriereBuch_Studienplan_${sanitizeFileName(profileName)}.csv`,
    "text/csv;charset=utf-8"
  );
}

/**
 * Export 4: Full Raw JSON
 */
export function exportPlanToJSON({
  plan,
  validation,
  career,
  profileName,
  startTurnus,
}: ExportOptions) {
  const exportPayload = {
    metadata: {
      generatedAt: new Date().toISOString(),
      profileName,
      targetCareer: career ? career.title : null,
      startTurnus,
      totalCredits: validation.totalCredits,
      isValid: validation.isValid,
      creditsBySemester: validation.creditsBySemester,
    },
    plan,
  };

  const jsonContent = JSON.stringify(exportPayload, null, 2);
  downloadBlob(
    jsonContent,
    `KarriereBuch_Plan_${sanitizeFileName(profileName)}.json`,
    "application/json;charset=utf-8"
  );
}
