"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  FileText,
  Copy,
  CheckCircle2,
  Download,
  Share2,
  Sparkles,
  BookOpen,
} from "lucide-react";

interface TemplateDef {
  id: string;
  title: string;
  badge: string;
  searchIntent: string;
  subject: (ctx: FormCtx) => string;
  body: (ctx: FormCtx) => string;
}

interface FormCtx {
  studentName: string;
  matrikelNr: string;
  university: string;
  program: string;
  moduleOrTopic: string;
  recipientName: string;
  ectsCount: string;
}

const TEMPLATES: TemplateDef[] = [
  {
    id: "thesis-lehrstuhl",
    title: "1. Anfrage für Bachelor-/Masterarbeit am Lehrstuhl (E-Mail)",
    badge: "Sehr beliebt • Abschlussarbeit",
    searchIntent:
      "Ideal für die erste Kontaktaufnahme mit Professoren oder wissenschaftlichen Mitarbeitern (WiMis) für eine interne oder externe Thesis.",
    subject: (c) =>
      `Anfrage zur Betreuung einer Abschlussarbeit (${c.program}) – ${c.moduleOrTopic} – ${c.studentName}`,
    body: (c) => `Sehr geehrte(r) ${c.recipientName},

ich studiere aktuell im Studiengang ${c.program} an der ${c.university} (Matrikelnummer: ${c.matrikelNr}) und befinde mich mit ${c.ectsCount} erreichten ECTS-Punkten in der Endphase meines Studiums.

Da ich Ihre Lehrveranstaltungen und die Forschungsschwerpunkte Ihres Lehrstuhls mit großem Interesse verfolgt habe, möchte ich höflich anfragen, ob ab dem kommenden Semester die Möglichkeit besteht, meine Abschlussarbeit im Themenbereich „${c.moduleOrTopic}“ an Ihrem Institut zu verfassen.

Meinen aktuellen Notenspiegel (Transcript of Records), meinen strukturierten Studienverlaufsplan sowie meinen Kurzlebenslauf habe ich dieser E-Mail im PDF-Format beigefügt.

Über die Gelegenheit zu einem kurzen persönlichen oder digitalen Kennenlerngespräch würde ich mich sehr freuen.

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}
Studiengang: ${c.program} (${c.university})`,
  },
  {
    id: "anerkennung-pruefungsamt",
    title: "2. Antrag auf Anerkennung von Prüfungsleistungen (Modulhandbuch-Abgleich)",
    badge: "Prüfungsamt • Hochschulwechsel / Auslandssemester",
    searchIntent:
      "Formeller Antrag an den Prüfungsausschuss zur Anrechnung bereits bestandener Module gemäß Lissabon-Konvention.",
    subject: (c) =>
      `Antrag auf Anerkennung von Prüfungsleistungen gemäß Prüfungsordnung – Matrikel-Nr. ${c.matrikelNr}`,
    body: (c) => `An den Prüfungsausschuss des Studiengangs ${c.program}
${c.university}

Betreff: Antrag auf Anerkennung von Studien- und Prüfungsleistungen (Matrikel-Nr.: ${c.matrikelNr})

Sehr geehrte Damen und Herren,
sehr geehrte(r) ${c.recipientName},

hiermit beantrage ich form- und fristgerecht die Anerkennung der von mir erfolgreich erbrachten Prüfungsleistung für das Modul „${c.moduleOrTopic}“ (Umfang: ${c.ectsCount} ECTS-Leistungspunkte) im Studiengang ${c.program}.

Gemäß den Bestimmungen der aktuellen Prüfungsordnung sowie der Lissabon-Konvention bestehen hinsichtlich der erworbenen Kompetenzen, des Workloads (Präsenz- und Selbststudienzeit) und der Prüfungsform keine wesentlichen Unterschiede.

Als Nachweis liegen diesem Schreiben bei:
1. Offizieller Leistungsnachweis / Transcript of Records
2. Auszug aus dem offiziellen Modulhandbuch (inkl. Kompetenz- und Inhaltsbeschreibung)
3. Abgeglichener Studienverlaufsplan (erstellt mit KarriereBuch)

Für Rückfragen stehe ich Ihnen jederzeit gerne zur Verfügung und bedanke mich im Voraus für die Prüfung meines Antrags.

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}`,
  },
  {
    id: "vorgezogene-korrektur",
    title: "3. Bitte um vorgezogene Klausurkorrektur (für Thesis / Master-Übertritt)",
    badge: "Fristen-Rettung • 120 ECTS Hürde",
    searchIntent:
      "Wenn dir für die offizielle Anmeldung der Bachelorarbeit (120 ECTS) oder den Master-Zulassungsbescheid dringend die Verbuchung einer geschriebenen Klausur fehlt.",
    subject: (c) =>
      `Höfliche Bitte um vorgezogene Korrektur der Klausur „${c.moduleOrTopic}“ (Matrikel-Nr. ${c.matrikelNr})`,
    body: (c) => `Sehr geehrte(r) ${c.recipientName},

ich habe im aktuellen Prüfungszeitraum an der Klausur im Modul „${c.moduleOrTopic}“ teilgenommen (Matrikelnummer: ${c.matrikelNr}, Studiengang: ${c.program}).

Da ich für die fristgerechte Anmeldung meiner Abschlussarbeit bzw. den nahtlosen Übertritt in das Masterstudium bis zum Semesterbeginn den Nachweis von mindestens ${c.ectsCount} ECTS-Punkten beim Prüfungsamt vorlegen muss, möchte ich Sie höflich fragen, ob eine vorgezogene Korrektur bzw. eine vorläufige Bestehensbescheinigung (4,0-Bescheinigung) meiner Klausur möglich wäre.

Den entsprechenden Nachweis über meinen geplanten Starttermin habe ich dieser E-Mail beigefügt. Ich weiß Ihren zusätzlichen Aufwand in der Korrekturphase sehr zu schätzen und danke Ihnen herzlich für Ihre Unterstützung!

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}
${c.university}`,
  },
  {
    id: "klausureinsicht-nachkorrektur",
    title: "4. Sachlicher Antrag auf Nachbewertung nach der Klausureinsicht",
    badge: "Klausureinsicht • 1–3 Punkte zur 4,0",
    searchIntent:
      "Strukturierte schriftliche Begründung für Teilpunkte und Folgefehler, wenn nur 1 bis 3 Punkte zum Bestehen oder zur nächsten Notenstufe fehlen.",
    subject: (c) =>
      `Antrag auf Überprüfung der Teilpunkte (Klausureinsicht „${c.moduleOrTopic}“) – Matrikel-Nr. ${c.matrikelNr}`,
    body: (c) => `Sehr geehrte(r) ${c.recipientName},

vielen Dank für die Möglichkeit zur heutigen Klausureinsicht im Modul „${c.moduleOrTopic}“ (Matrikelnummer: ${c.matrikelNr}).

Beim Abgleich meiner Klausurbearbeitung mit der ausliegenden Musterlösung sind mir folgende fachliche Punkte aufgefallen, um deren wohlwollende Nachprüfung ich höflich bitte:

1. Folgefehler-Wertung: In Teilaufgabe [X] wurde der allgemeine physikalische/mathematische Lösungsansatz exakt gemäß Vorlesungsskript aufgestellt. Lediglich beim Einsetzen des Zwischenwerts aus Teilaufgabe [X-1] trat ein numerischer Folgefehler auf, der jedoch im weiteren Rechenweg konsistent und formelrichtig weitergeführt wurde.
2. Äquivalente Darstellung: In Aufgabe [Y] wurde der geforderte Zusammenhang vollständig über [alternativen Lösungsweg / Skizze auf Seite Z] hergeleitet.

Da mir aktuell lediglich [1,5] Punkte zum Erreichen der Bestehensgrenze (4,0) fehlen, bitte ich Sie herzlich um eine kurze fachliche Zweitprüfung dieser Teilaufgaben.

Vielen Dank für Ihre Zeit und Mühe!

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}`,
  },
  {
    id: "drittversuch-mep-haertefall",
    title: "5. Antrag auf Mündliche Ergänzungsprüfung (MEP) / Fristverlängerung",
    badge: "Drittversuch • Prüfungsausschuss",
    searchIntent:
      "Formeller Antrag nach Prüfungsordnung auf Zulassung zur mündlichen Ergänzungsprüfung oder Fristverlängerung bei besonderen Belastungen.",
    subject: (c) =>
      `Antrag auf Zulassung zur mündlichen Ergänzungsprüfung im Modul „${c.moduleOrTopic}“ – Matrikel-Nr. ${c.matrikelNr}`,
    body: (c) => `An den Vorsitzenden des Prüfungsausschusses (${c.program})
${c.university}

Betreff: Formeller Antrag gemäß Prüfungsordnung für das Modul „${c.moduleOrTopic}“ (Matrikel-Nr.: ${c.matrikelNr})

Sehr geehrte(r) ${c.recipientName},
sehr geehrte Mitglieder des Prüfungsausschusses,

hiermit beantrage ich gemäß den geltenden Bestimmungen der Prüfungsordnung für den Studiengang ${c.program} die Zulassung zur mündlichen Ergänzungsprüfung (bzw. die Gewährung eines Ausnahmetermins) im Modul „${c.moduleOrTopic}“.

Ich habe in meinem bisherigen Studienverlauf bereits ${c.ectsCount} ECTS-Punkte erfolgreich absolviert und meinen weiteren Studienverlaufsplan so umstrukturiert, dass eine fokussierte und erfolgreiche Vorbereitung auf diese Modulprüfung sichergestellt ist.

Über eine zeitnahe schriftliche Bestätigung sowie die Mitteilung des weiteren Verfahrensablaufs bedanke ich mich herzlich.

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}
Studiengang: ${c.program}`,
  },
  {
    id: "industrie-thesis-bewerbung",
    title: "6. Anschreiben für externe Abschlussarbeit im Unternehmen (Automotive / Tech)",
    badge: "Industrie-Thesis • Bosch / BMW / Siemens",
    searchIntent:
      "Kompaktes Anschreiben für eine vergütete Bachelor- oder Masterarbeit in der Forschungs- und Entwicklungsabteilung (R&D).",
    subject: (c) =>
      `Bewerbung für eine Abschlussarbeit im Bereich „${c.moduleOrTopic}“ (${c.program}) – ${c.studentName}`,
    body: (c) => `Sehr geehrte(r) ${c.recipientName},

als Studierende(r) im Studiengang ${c.program} an der ${c.university} (aktueller Stand: ${c.ectsCount} ECTS) bewerbe ich mich mit großer Begeisterung für eine praxisorientierte Abschlussarbeit in Ihrer Entwicklungsabteilung im Themenfeld „${c.moduleOrTopic}“.

Im Rahmen meiner bisherigen Schwerpunktmodule habe ich mir fundierte Kenntnisse in der analytischen Modellierung, Datenauswertung und technischen Systementwicklung angeeignet. Die hochschulseitige Erstbetreuung durch einen Lehrstuhl meiner Fakultät ist bereits vorab geklärt, sodass einem kurzfristigen Start nichts im Wege steht.

Meinen Lebenslauf, meinen aktuellen Notenspiegel sowie meine Modulübersicht finden Sie im Anhang. Ich freue mich sehr auf ein persönliches Gespräch!

Mit freundlichen Grüßen

${c.studentName}`,
  },
  {
    id: "haertefallantrag-vierter-versuch",
    title: "7. Härtefallantrag auf Zulassung zum 4. Prüfungsversuch (Prüfungsausschuss)",
    badge: "Härtefall • 4. Prüfungsversuch",
    searchIntent:
      "Formeller Härtefallantrag zur Abwendung der Exmatrikulation nach nicht bestandenem Drittversuch inklusive Fortschritts- und Ausnahmebegründung.",
    subject: (c) =>
      `Härtefallantrag auf Gewährung eines weiteren Prüfungsversuchs (${c.moduleOrTopic}) – Matrikel-Nr. ${c.matrikelNr}`,
    body: (c) => `An den Prüfungsausschuss des Studiengangs ${c.program}
${c.university}

Betreff: Härtefallantrag auf Zulassung zu einem letztmaligen (4.) Prüfungsversuch im Modul „${c.moduleOrTopic}“ (Matrikel-Nr.: ${c.matrikelNr})

Sehr geehrte(r) ${c.recipientName},
sehr geehrte Mitglieder des Prüfungsausschusses,

hiermit stelle ich fristgerecht einen formellen Härtefallantrag auf Zulassung zu einem weiteren Prüfungsversuch im Modul „${c.moduleOrTopic}“ gemäß den Härtefallregelungen der geltenden Prüfungsordnung für den Studiengang ${c.program}.

1. Bisheriger Studienfortschritt & positive Abschlussprognose:
Ich habe bis zum heutigen Zeitpunkt bereits ${c.ectsCount} ECTS-Punkte erfolgreich bestanden. Bis auf dieses Modul liegt mein Studienverlaufsplan vollständig im geregelten Rahmen und lässt einen erfolgreichen Studienabschluss unmittelbar erwarten.

2. Außergewöhnliche, unverschuldete Belastungssituation:
Im Vorfeld bzw. während des letzten Prüfungszeitraums lag bei mir eine außergewöhnliche persönliche/gesundheitliche Ausnahmesituation vor ([hier knappe sachliche Begründung einfügen, z. B. akute Erkrankung / familiärer Trauerfall / Pflegebelastung]), welche meine Leistungsfähigkeit maßgeblich beeinträchtigt hat.

Die entsprechenden amtlichen/ärztlichen Nachweise sowie mein aktualisierter Studienverlaufsplan sind diesem Antrag als Anlagen beigefügt. Ich bitte Sie herzlich um wohlwollende Prüfung meines Antrags und um die Möglichkeit, mein Studium erfolgreich zu Ende zu führen.

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}
Studiengang: ${c.program} (${c.university})`,
  },
  {
    id: "ruecktritt-pruefungsunfaehigkeit-attest",
    title: "8. Rücktritt wegen Prüfungsunfähigkeit (Begleitschreiben zum ärztlichen Attest)",
    badge: "Krankmeldung • Fristschutz",
    searchIntent:
      "Unverzügliche schriftliche Meldung an das Prüfungsamt bei akuter Erkrankung vor einer Prüfung zur Wahrung des Versuchskontos.",
    subject: (c) =>
      `Unverzügliche Anzeige der Prüfungsunfähigkeit / Rücktritt „${c.moduleOrTopic}“ – Matrikel-Nr. ${c.matrikelNr}`,
    body: (c) => `An das Prüfungsamt / den Prüfungsausschuss (${c.program})
${c.university}

Sehr geehrte(r) ${c.recipientName},
sehr geehrte Damen und Herren,

hiermit zeige ich unverzüglich meinen Rücktritt von der für den heutigen Tag ([Datum einfügen]) angesetzten Modulprüfung „${c.moduleOrTopic}“ (Studiengang: ${c.program}, Matrikelnummer: ${c.matrikelNr}) aufgrund akuter, ärztlich festgestellter Prüfungsunfähigkeit an.

Die ärztliche Bescheinigung über meine Prüfungsunfähigkeit (auf dem offiziellen Vordruck der Hochschule) liegt diesem Schreiben bei bzw. wird im Original fristgerecht innerhalb der von der Prüfungsordnung vorgesehenen Frist nachgereicht.

Ich bitte höflich um Verbuchung des genehmigten Rücktritts ohne Anrechnung eines Fehlversuchs sowie um eine kurze schriftliche Eingangsbestätigung.

Mit freundlichen Grüßen

${c.studentName}
Matrikelnummer: ${c.matrikelNr}
${c.university}`,
  },
];

export function VorlagenGeneratorClient() {
  const [selectedId, setSelectedId] = useState<string>(TEMPLATES[0].id);
  const [copied, setCopied] = useState(false);

  const [ctx, setCtx] = useState<FormCtx>({
    studentName: "Max Mustermann",
    matrikelNr: "218492",
    university: "TU Dortmund",
    program: "M.Sc. Maschinenbau",
    moduleOrTopic: "Maschinelles Lernen in der Produktion / Höhere Mechanik",
    recipientName: "Prof. Dr.-Ing. [Nachname]",
    ectsCount: "120",
  });

  const activeTemplate = useMemo(
    () => TEMPLATES.find((t) => t.id === selectedId) || TEMPLATES[0],
    [selectedId]
  );

  const generatedSubject = activeTemplate.subject(ctx);
  const generatedBody = activeTemplate.body(ctx);
  const fullText = `Betreff: ${generatedSubject}\n\n${generatedBody}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTemplate.id}-vorlage.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePdfDownload = () => {
    const sanitizeForPdf = (str: string) =>
      str
        .replace(/[„“”]/g, '"')
        .replace(/[–—]/g, "-")
        .replace(/[’]/g, "'");

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const marginLeft = 22;
    const maxWidth = 166;
    const todayStr = new Date().toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // DIN-5008-style Header: Sender top-left, Date top-right
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(28, 25, 23);
    doc.text(sanitizeForPdf(ctx.studentName || "Studierende(r)"), marginLeft, 24);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(87, 83, 78);
    doc.text(
      sanitizeForPdf(`Matrikelnummer: ${ctx.matrikelNr || "-"}`),
      marginLeft,
      29.5
    );
    doc.text(
      sanitizeForPdf(`${ctx.program} · ${ctx.university}`),
      marginLeft,
      34.5
    );

    doc.setFontSize(10);
    doc.setTextColor(28, 25, 23);
    doc.text(todayStr, 188, 24, { align: "right" });

    // Subtle divider line
    doc.setDrawColor(214, 211, 209);
    doc.setLineWidth(0.3);
    doc.line(marginLeft, 39, 188, 39);

    // Recipient address block
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(28, 25, 23);
    doc.text(sanitizeForPdf(ctx.recipientName || "Prüfungsausschuss"), marginLeft, 48);
    doc.text(sanitizeForPdf(ctx.university || "Hochschule"), marginLeft, 53.5);

    // Subject line (bold)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    const subjectLines = doc.splitTextToSize(
      sanitizeForPdf(`Betreff: ${generatedSubject}`),
      maxWidth
    );
    let yPos = 68;
    doc.text(subjectLines, marginLeft, yPos);
    yPos += subjectLines.length * 5.5 + 6;

    // Wrapped Body text with automatic pagination
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const bodyLines: string[] = doc.splitTextToSize(
      sanitizeForPdf(generatedBody),
      maxWidth
    );

    const drawFooter = () => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(140, 136, 132);
      doc.text("Erstellt mit KarriereBuch (karrierebuch.app)", marginLeft, 285);
    };

    for (const line of bodyLines) {
      if (yPos > 270) {
        drawFooter();
        doc.addPage();
        yPos = 24;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(28, 25, 23);
      }
      doc.text(line, marginLeft, yPos);
      yPos += 4.9;
    }

    drawFooter();

    const safeMatrikel = (ctx.matrikelNr || "muster")
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, "-");
    doc.save(`${activeTemplate.id}-${safeMatrikel}.pdf`);
  };

  const handleWhatsAppShare = () => {
    const msg = `📝 Kostenlose Prüfungsamt- & Thesis-Vorlagen für Studierende (${activeTemplate.title}): https://karrierebuch.app/vorlagen`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="space-y-8">
      {/* Template Picker Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {TEMPLATES.map((tpl) => {
          const isSelected = tpl.id === selectedId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? "bg-white dark:bg-[#1A1917] border-2 border-[#E5322D] shadow-md"
                  : "bg-white/80 dark:bg-[#1A1917]/80 border-stone-200 dark:border-stone-800 hover:border-stone-400"
              }`}
            >
              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-[10px] font-extrabold text-[#E5322D]">
                  {tpl.badge}
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold leading-snug">
                  {tpl.title}
                </h3>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-2">
                {tpl.searchIntent}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Generator Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Personalization Inputs (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 space-y-4 shadow-xs">
          <h2 className="text-base sm:text-lg font-black">
            Angaben automatisch einfügen
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-extrabold mb-1">
                Dein Vor- und Nachname
              </label>
              <input
                type="text"
                value={ctx.studentName}
                onChange={(e) =>
                  setCtx({ ...ctx, studentName: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Matrikelnummer
                </label>
                <input
                  type="text"
                  value={ctx.matrikelNr}
                  onChange={(e) =>
                    setCtx({ ...ctx, matrikelNr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  Aktuelle ECTS
                </label>
                <input
                  type="text"
                  value={ctx.ectsCount}
                  onChange={(e) =>
                    setCtx({ ...ctx, ectsCount: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1">
                Hochschule / Universität
              </label>
              <input
                type="text"
                value={ctx.university}
                onChange={(e) => setCtx({ ...ctx, university: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1">
                Studiengang (z.B. B.Sc. Informatik / M.Sc. Maschinenbau)
              </label>
              <input
                type="text"
                value={ctx.program}
                onChange={(e) => setCtx({ ...ctx, program: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1">
                Modulname oder Thesis-Themengebiet
              </label>
              <input
                type="text"
                value={ctx.moduleOrTopic}
                onChange={(e) =>
                  setCtx({ ...ctx, moduleOrTopic: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1">
                Empfänger (z.B. Prof. Dr. Müller / Prüfungsausschuss)
              </label>
              <input
                type="text"
                value={ctx.recipientName}
                onChange={(e) =>
                  setCtx({ ...ctx, recipientName: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Copy Box (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                  Fertiges Muster-Schreiben
                </span>
                <h3 className="text-base font-black">{activeTemplate.title}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Kopiert!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Text kopieren</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePdfDownload}
                  className="px-3.5 py-2 rounded-xl bg-[#1C1917] dark:bg-white text-white dark:text-[#1C1917] hover:opacity-90 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-opacity cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Als PDF (.pdf)</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#E5322D] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.txt</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  title="Vorlage per WhatsApp teilen"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200 dark:border-stone-800 space-y-3 font-mono text-xs leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-wrap">
              <div className="font-bold pb-2 border-b border-stone-200 dark:border-stone-800">
                Betreff: {generatedSubject}
              </div>
              <div>{generatedBody}</div>
            </div>

            {/* Conversion Hook */}
            <div className="p-4 rounded-2xl bg-[#1C1917] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-amber-400 text-[11px] font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Profi-Tipp für das Prüfungsamt & Lehrstühle</span>
                </div>
                <p className="text-xs text-stone-300">
                  Hänge deiner E-Mail direkt deinen validierten
                  KarriereBuch-Studienverlaufsplan als PDF an – das erhöht die
                  Zusagequote bei Professoren und Prüfungsämtern massiv!
                </p>
              </div>
              <Link
                href="/"
                className="px-4 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white text-xs font-extrabold shrink-0 flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Studienplan erstellen</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
