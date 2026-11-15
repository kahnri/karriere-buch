import { EXPANDED_LEXIKON_TERMS } from "./lexikon_terms_expanded";

export interface LexikonTerm {
  slug: string;
  term: string;
  shortTitle: string;
  category: "Bologna & ECTS" | "Prüfungsordnung" | "Studienplanung";
  metaTitle: string;
  metaDescription: string;
  definitionSummary: string;
  keyFacts: string[];
  sections: { heading: string; paragraphs: string[] }[];
  relatedForumSlug?: string;
  relatedToolPath: string;
  relatedToolLabel: string;
}

export const LEXIKON_TERMS: LexikonTerm[] = [
  {
    slug: "modulhandbuch-richtig-lesen",
    term: "Modulhandbuch (PDF) richtig lesen & verstehen",
    shortTitle: "Modulhandbuch (PDF)",
    category: "Studienplanung",
    metaTitle:
      "Was ist ein Modulhandbuch? Aufbau, ECTS, Turnus & Voraussetzungen richtig lesen | Lexikon",
    metaDescription:
      "So liest du das Modulhandbuch deiner Hochschule richtig: Unterschied zwischen formalen und empfohlenen Voraussetzungen, Turnus (WiSe/SoSe), SWS und Prüfungsformen.",
    definitionSummary:
      "Das Modulhandbuch ist das offizielle Verzeichnis aller Lehrveranstaltungen eines Studiengangs. Es legt für jedes Modul verbindlich fest, wie viele ECTS-Punkte vergeben werden, in welchem Semesterturnus (WiSe/SoSe) die Veranstaltung stattfindet, welche Vorleistungen nötig sind und wie geprüft wird.",
    keyFacts: [
      "Rechtsgrundlage neben der Prüfungsordnung (PO / FPSO / SPO) für jedes Bachelor- und Masterstudium.",
      "Kritische Felder in jeder Modultabelle: 'Turnus / Häufigkeit', 'Verbindliche Voraussetzungen' und 'Prüfungsform'.",
      "1 ECTS im Modulhandbuch entspricht in der Regel 30 Arbeitsstunden (aufgeteilt in Präsenzzeit und Selbststudium).",
    ],
    sections: [
      {
        heading: "Warum übersehen Studierende wichtige Regeln im Modulhandbuch?",
        paragraphs: [
          "Offizielle Modulhandbücher deutscher, österreichischer und schweizerischer Hochschulen umfassen oft 120 bis 300 Seiten als PDF-Dokument. Da jedes Modul einzeln auf einer eigenen Seite beschrieben wird, sind mehrstufige Voraussetzungsketten (Modul A → Modul B → Modul C) im linearen PDF-Text kaum erkennbar.",
          "Besonders kritisch ist die Zeile 'Voraussetzungen für die Teilnahme / Vergabe von Leistungspunkten': Steht dort 'inhaltlich empfohlen', darf man die Klausur auch ohne das Vorgängermodul mitschreiben. Steht dort jedoch 'verbindlich gemäß Prüfungsordnung', blockiert das Campus-Management-System die Prüfungsanmeldung automatisch.",
        ],
      },
      {
        heading: "Wie analysiert man ein Modulhandbuch automatisch?",
        paragraphs: [
          "Mit dem kostenlosen PDF-Parser auf KarriereBuch kannst du dein offizielles Modulhandbuch als PDF hochladen und erhältst innerhalb von Sekunden einen interaktiven Voraussetzungsgraphen (Curriculum-Graph) sowie einen fehlerfreien Semesterverlaufsplan.",
        ],
      },
    ],
    relatedForumSlug:
      "modulhandbuch-pdf-richtig-lesen-voraussetzungen-turnus-fallen",
    relatedToolPath: "/",
    relatedToolLabel: "Eigenes Modulhandbuch-PDF kostenlos analysieren",
  },
  {
    slug: "pflichtmodul-wahlpflichtmodul-wahlmodul-unterschied",
    term: "Pflichtmodul, Wahlpflichtmodul (Wahlkatalog) & Wahlmodul",
    shortTitle: "Pflicht- vs. Wahlpflichtmodul",
    category: "Bologna & ECTS",
    metaTitle:
      "Unterschied Pflichtmodul, Wahlpflichtmodul & Wahlmodul im Studium | Lexikon",
    metaDescription:
      "Was ist der Unterschied zwischen Pflichtmodul, Wahlpflichtmodul (Wahlkatalog A/B) und freiem Wahlmodul? Einfach erklärt mit ECTS-Quoten und Prüfungsordnungs-Regeln.",
    definitionSummary:
      "Während Pflichtmodule (Kernmodule) von allen Studierenden eines Studiengangs zwingend bestanden werden müssen, erlauben Wahlpflichtmodule die Auswahl aus einem definierten Modulkatalog (z.B. Wahlkatalog A oder B), bis ein festgelegtes ECTS-Kontingent erreicht ist.",
    keyFacts: [
      "Pflichtmodul: Muss zwingend bestanden werden; ein endgültiges Nichtbestehen (Drittversuch) führt zur Exmatrikulation im Studiengang.",
      "Wahlpflichtmodul: Auswahl aus einem festen Katalog (z.B. mindestens 20 ECTS aus Katalog A). Nicht bestandene Wahlpflichtmodule können laut vielen Prüfungsordnungen durch ein anderes Modul desselben Katalogs ausgeglichen werden.",
      "Freies Wahlmodul / Studium Generale / AfK: Überfachliche Kompetenzen (Sprachen, Recht, Projektmanagement, Soft Skills).",
    ],
    sections: [
      {
        heading: "Strategie für Wahlpflichtkataloge im Bachelor & Master",
        paragraphs: [
          "In vielen Masterstudiengängen (z.B. M.Sc. Maschinenbau an der TU Dortmund oder RWTH Aachen) machen Wahlpflichtmodule über 50% der gesamten Studienleistung aus. Achte bei der Auswahl darauf, dass du die Mindest- und Maximal-ECTS pro Katalog exakt einhältst und deine Module auf ein klares Berufsbild (z.B. Industrial Data Science oder Robotik) ausrichtest.",
        ],
      },
    ],
    relatedForumSlug:
      "tu-dortmund-maschinenbau-master-wahlkatalog-a-und-b-erfahrungen",
    relatedToolPath: "/gehaltsrechner",
    relatedToolLabel: "Gehalts-Effekt deiner Wahlmodule berechnen",
  },
  {
    slug: "turnus-wise-sose-bedeutung",
    term: "Turnus im Studium (WiSe / SoSe) & Antizyklische Studienplanung",
    shortTitle: "Turnus (WiSe / SoSe)",
    category: "Studienplanung",
    metaTitle:
      "Was bedeutet Turnus (WiSe / SoSe) im Modulhandbuch? | Studien-Lexikon",
    metaDescription:
      "Was bedeutet 'Turnus: nur im Wintersemester (WiSe)' oder 'nur im Sommersemester (SoSe)' im Modulhandbuch – und wie vermeidet man 2 Semester Zeitverlust?",
    definitionSummary:
      "Der Turnus gibt im Modulhandbuch an, in welchem Rhythmus eine Lehrveranstaltung angeboten wird: Jedes Semester (WiSe + SoSe), jährlich nur im Wintersemester (WiSe) oder jährlich nur im Sommersemester (SoSe).",
    keyFacts: [
      "WiSe (Wintersemester): Oktober bis März (Vorlesungszeit meist Mitte Oktober bis Anfang Februar).",
      "SoSe (Sommersemester): April bis September (Vorlesungszeit meist Mitte April bis Ende Juli).",
      "Wird ein Modul mit 'nur im WiSe'-Turnus verpasst, das harte Voraussetzung für ein Folgemodul im SoSe ist, verschiebt sich die Kette um 2 volle Semester.",
    ],
    sections: [
      {
        heading: "Wichtig beim Studienstart im Sommersemester (SoSe)",
        paragraphs: [
          "Wer sein Bachelor- oder Masterstudium zum Sommersemester (April) beginnt, startet antizyklisch zum Standard-Studienverlaufsplan. In diesem Fall sollten im 1. Semester vorrangig unabhängige Module ohne WiSe-Voraussetzung, Labore und Seminare vorgezogen werden.",
        ],
      },
    ],
    relatedForumSlug:
      "master-studienstart-sommersemester-sose-oder-wintersemester-wise",
    relatedToolPath: "/",
    relatedToolLabel: "WiSe/SoSe-Turnus im Curriculum-Graph prüfen",
  },
  {
    slug: "gop-grundlagen-und-orientierungspruefung",
    term: "GOP (Grundlagen- und Orientierungsprüfung) & Orientierungsprüfung",
    shortTitle: "GOP & Orientierungsprüfung",
    category: "Prüfungsordnung",
    metaTitle:
      "Was ist die GOP (Grundlagen- und Orientierungsprüfung) an TUM, KIT & Co.? | Lexikon",
    metaDescription:
      "Grundlagen- und Orientierungsprüfung (GOP) im Studium erklärt: Fristen im 1.–3. Semester, maximale Wiederholungsversuche und Bestehensstrategien.",
    definitionSummary:
      "Die Grundlagen- und Orientierungsprüfung (GOP – u.a. an der TU München, FAU Erlangen-Nürnberg und als Orientierungsprüfung am KIT Karlsruhe) dient in den ersten 1 bis 3 Fachsemestern der frühzeitigen Eignungsfeststellung. Für GOP-Module gelten verkürzte Fristen und oft nur ein einziger Wiederholungsversuch.",
    keyFacts: [
      "An der TU München (TUM) erfolgt für GOP-Module im 1. und 2. Semester oft eine Pflichtanmeldung mit maximal 2 Versuchen (kein Drittversuch).",
      "Am KIT Karlsruhe muss die Orientierungsprüfung (z.B. HM I und TM I/II) zwingend bis zum Ende des 3. Fachsemesters bestanden sein.",
      "GOP-Module haben in der Semesterplanung immer Vorrang vor freiwilligen Zusatz- oder Wahlmodulen.",
    ],
    sections: [
      {
        heading: "Wie plant man das 1. und 2. Semester mit GOP-Prüfungen?",
        paragraphs: [
          "Konzentriere deinen gesamten Workload in den ersten beiden Semestern auf die GOP-Pflichtfächer und nimm alle angebotenen Hausübungs-Bonuspunkte mit. Halte dir die Semesterferien für eventuelle Nachholtermine am Ende des Prüfungszeitraums frei.",
        ],
      },
    ],
    relatedForumSlug: "tu-muenchen-tum-gop-bestehen-ects-huerden-informatik",
    relatedToolPath: "/hochschulen/tu-muenchen-informatik",
    relatedToolLabel: "Zum TUM Informatik & GOP Guide",
  },
  {
    slug: "steop-studieneingangs-und-orientierungsphase",
    term: "STEOP (Studieneingangs- und Orientierungsphase in Österreich)",
    shortTitle: "STEOP (Österreich)",
    category: "Prüfungsordnung",
    metaTitle:
      "STEOP (Studieneingangs- und Orientierungsphase) an der TU Wien & in Österreich | Lexikon",
    metaDescription:
      "Wie funktioniert die STEOP an österreichischen Universitäten (TU Wien, Uni Wien, TU Graz)? 22-ECTS-Vorzugsgrenze, Prüfungsanmeldung und Tipps.",
    definitionSummary:
      "Die Studieneingangs- und Orientierungsphase (STEOP) umfasst an österreichischen Universitäten zentrale Grundlagenlehrveranstaltungen des 1. Semesters. Erst nach positivem Abschluss aller STEOP-Prüfungen können Lehrveranstaltungen höherer Semester unbegrenzt absolviert werden.",
    keyFacts: [
      "Vor vollständigem Abschluss der STEOP dürfen an Universitäten wie der TU Wien meist maximal 22 ECTS aus dem weiteren Studienplan vorgezogen werden.",
      "Für STEOP-Prüfungen stehen in der Regel mehrere Prüfungstermine pro Semester (inkl. kommissioneller Wiederholung) zur Verfügung.",
    ],
    sections: [
      {
        heading: "TISS-Planung rund um die STEOP an der TU Wien",
        paragraphs: [
          "Da viele Laborübungen (LU) und Konstruktionsübungen (UE) im 2. und 3. Semester die abgeschlossene STEOP voraussetzen, sollten Studierende alle STEOP-VO- und VU-Prüfungen direkt zum ersten Haupttermin im Jänner/Februar ablegen.",
        ],
      },
    ],
    relatedForumSlug:
      "tu-wien-steop-studieneingangsphase-ects-voraussetzungen-planen",
    relatedToolPath: "/hochschulen/tu-wien-maschinenbau-informatik",
    relatedToolLabel: "Zum TU Wien Studienplan-Guide",
  },
  {
    slug: "muendliche-ergaenzungspruefung-mep-drittversuch",
    term: "Mündliche Ergänzungsprüfung (MEP) nach dem Drittversuch",
    shortTitle: "Mündliche Ergänzungsprüfung",
    category: "Prüfungsordnung",
    metaTitle:
      "Mündliche Ergänzungsprüfung (MEP) nach Drittversuch: Ablauf & Regeln | Lexikon",
    metaDescription:
      "Was passiert, wenn der Drittversuch schriftlich nicht bestanden wurde? Alles zur mündlichen Ergänzungsprüfung (MEP), Fristen, Antrag und Maximalnote 4,0.",
    definitionSummary:
      "Die mündliche Ergänzungsprüfung (MEP) ist in vielen deutschen Prüfungsordnungen die letzte Rettungsmöglichkeit, wenn eine schriftliche Prüfung im letzten regulären Versuch (Drittversuch) mit 'nicht ausreichend (5,0)' bewertet wurde. Bei Bestehen der MEP wird das Modul mit der Note 4,0 (ausreichend) gewertet.",
    keyFacts: [
      "Maximale Note durch eine mündliche Ergänzungsprüfung ist fast immer 4,0 (ausreichend).",
      "In vielen Prüfungsordnungen ist die Anzahl der möglichen MEPs während des gesamten Studiums auf 1 oder 2 Prüfungen begrenzt.",
      "Wichtig: Für die MEP gilt meist eine extrem kurze Antragsfrist (oft 2 bis 4 Wochen nach Bekanntgabe des Klausurergebnisses)!",
    ],
    sections: [
      {
        heading: "Ausschlussgründe für eine MEP beachten",
        paragraphs: [
          "Wer im Drittversuch ein leeres Blatt abgibt, unentschuldigt fehlt oder einen Täuschungsversuch begeht, verliert laut den meisten Prüfungsordnungen das Recht auf eine mündliche Ergänzungsprüfung. Zudem muss oft eine Mindestpunktzahl (z.B. 25–30% der Klausurpunkte) im schriftlichen Drittversuch erreicht worden sein.",
        ],
      },
    ],
    relatedForumSlug:
      "drittversuch-klausur-pruefungsordnung-freiversuch-studienplan-retten",
    relatedToolPath: "/vorlagen",
    relatedToolLabel: "Kostenlose Antrag-Vorlage für MEP erstellen",
  },
  {
    slug: "sws-semesterwochenstunden-in-ects-und-stunden",
    term: "SWS (Semesterwochenstunden) vs. ECTS: Präsenzzeit & Selbststudium",
    shortTitle: "SWS vs. ECTS",
    category: "Bologna & ECTS",
    metaTitle:
      "Unterschied SWS (Semesterwochenstunden) und ECTS (Leistungspunkte) | Lexikon",
    metaDescription:
      "Was ist der Unterschied zwischen SWS (Semesterwochenstunden) und ECTS-Credits im Modulhandbuch? Mit Umrechnung in Präsenzzeit und Selbststudium.",
    definitionSummary:
      "SWS (Semesterwochenstunden) geben ausschließlich die wöchentliche Kontakt- bzw. Präsenzzeit in Vorlesungen, Übungen und Praktika an (1 SWS = 45 Minuten pro Vorlesungswoche). ECTS-Punkte hingegen messen den gesamten Arbeitsaufwand inklusive Vor- und Nachbereitung sowie Klausurlernen (1 ECTS = 25–30 Zeitstunden).",
    keyFacts: [
      "Ein typisches 6-ECTS-Modul umfasst 4 SWS (z.B. 2 SWS Vorlesung + 2 SWS Übung) = ca. 60 Stunden Präsenzzeit + 120 Stunden Selbststudium.",
      "Ein Vollzeitsemester mit 30 ECTS entspricht meist etwa 20 bis 24 SWS im Stundenplan.",
    ],
    sections: [
      {
        heading: "Warum das Verhältnis von Präsenzzeit zu Selbststudium entscheidend ist",
        paragraphs: [
          "Gerade wer neben dem Studium 15–20 Stunden als Werkstudent arbeitet, sollte im Modulhandbuch prüfen, wie hoch der Selbststudienanteil eines Moduls ist und ob Anwesenheitspflicht (z.B. in Laboren oder Konstruktionsübungen) besteht.",
        ],
      },
    ],
    relatedForumSlug:
      "werkstudent-20-stunden-studium-wie-viele-ects-pro-semester",
    relatedToolPath: "/rechner",
    relatedToolLabel: "Semester-Workload mit Werkstudentenjob berechnen",
  },
  {
    slug: "regelstudienzeit-ueberschreiten-bafoeg-pruefungsordnung",
    term: "Regelstudienzeit überschreiten: BAföG, Höchststudienzeit & Karriere",
    shortTitle: "Regelstudienzeit",
    category: "Bologna & ECTS",
    metaTitle:
      "Regelstudienzeit überschreiten: Konsequenzen für BAföG, Prüfungsordnung & Job | Lexikon",
    metaDescription:
      "Was passiert, wenn man länger als die Regelstudienzeit (6 Semester Bachelor / 4 Semester Master) studiert? Fakten zu BAföG-Förderungshöchstdauer und Lebenslauf.",
    definitionSummary:
      "Die Regelstudienzeit (meist 6–7 Semester im Bachelor und 3–4 Semester im Master) gibt an, in welcher Zeit ein Studium bei durchschnittlich 30 ECTS pro Semester abgeschlossen werden kann. In den MINT-Fächern (Maschinenbau, Informatik, Elektrotechnik) liegt die tatsächliche durchschnittliche Studiendauer in Deutschland jedoch bei 7,5 bis 8,5 Semestern.",
    keyFacts: [
      "Für Arbeitgeber zählen relevante Werkstudententätigkeiten, Industriepraktika und Schwerpunktmodule deutlich mehr als ein Abschluss in exakt 6 Semestern.",
      "Rechtlich relevant wird eine Überschreitung erst bei der BAföG-Förderungshöchstdauer (inkl. Flexibilitätssemester) oder einer in der Prüfungsordnung verankerten Höchststudienzeit.",
    ],
    sections: [
      {
        heading: "Wie verhindert man unfreiwillige Leerlauf-Semester?",
        paragraphs: [
          "Ein bewusstes Zusatzsemester für ein Auslandssemester, ein Praxisprojekt oder eine Werkstudentenstelle ist im Lebenslauf ein Pluspunkt. Ärgerlich sind nur 'Leerlauf-Semester', die entstehen, weil man im Modulhandbuch eine Voraussetzungskette übersehen hat.",
        ],
      },
    ],
    relatedForumSlug:
      "bafoeg-leistungsnachweis-4-semester-wie-viele-ects-formblatt-5",
    relatedToolPath: "/rechner",
    relatedToolLabel: "BAföG- & Semester-ECTS-Puffer prüfen",
  },
  {
    slug: "300-ects-regel-master-auflagen",
    term: "300-ECTS-Regel im Master & Auflagenmodule (180 vs. 210 ECTS)",
    shortTitle: "300-ECTS-Regel (Master)",
    category: "Bologna & ECTS",
    metaTitle:
      "300-ECTS-Regel im Masterstudium erklärt: 180 ECTS Bachelor + 90 ECTS Master | Lexikon",
    metaDescription:
      "Warum verlangt ein 90-ECTS-Master einen 210-ECTS-Bachelor? Alles zur 300-ECTS-Bologna-Regel, Auflagenmodulen, Brückenkursen und Anrechnung von Praxissemestern.",
    definitionSummary:
      "Nach den Strukturvorgaben der Kultusministerkonferenz (KMK) und dem europäischen Bologna-Prozess sind für die Verleihung eines Mastergrades unter Einbeziehung des vorangegangenen Bachelorstudiums grundsätzlich 300 ECTS-Punkte erforderlich.",
    keyFacts: [
      "180 ECTS (6 Sem. Bachelor) + 120 ECTS (4 Sem. Master) = 300 ECTS (direkt erfüllt).",
      "210 ECTS (7 Sem. Bachelor mit Praxissemester) + 90 ECTS (3 Sem. Master) = 300 ECTS (direkt erfüllt).",
      "180 ECTS Bachelor + 90 ECTS Master = 270 ECTS → Es müssen 30 ECTS über ein Angleichungsstudium, Auflagenmodule oder ein anerkanntes Praxisprojekt nachgewiesen werden.",
    ],
    sections: [
      {
        heading: "Wie plant man Auflagenmodule im Master ohne Zeitverlust?",
        paragraphs: [
          "Wenn du mit einem 180-ECTS-Bachelor in einen 90-ECTS-Master startest, solltest du bereits im 1. Mastersemester prüfen, welche Auflagenmodule im aktuellen Turnus gelesen werden und ob sie vor Anmeldung der Masterarbeit verbucht sein müssen.",
        ],
      },
    ],
    relatedForumSlug:
      "180-ects-bachelor-auf-90-ects-master-300-ects-regel-auflagen",
    relatedToolPath: "/rechner",
    relatedToolLabel: "300-ECTS Master-Check öffnen",
  },
  {
    slug: "freiversuch-freischuss-notenverbesserung",
    term: "Freiversuch (Freischuss) & Notenverbesserung in der Prüfungsordnung",
    shortTitle: "Freiversuch & Notenverbesserung",
    category: "Prüfungsordnung",
    metaTitle:
      "Freiversuch (Freischuss) im Studium: Klausur schreiben ohne Risiko | Lexikon",
    metaDescription:
      "Wie funktioniert der Freiversuch (Freischuss) bzw. die Joker-Regelung in der Prüfungsordnung? Klausur streichen lassen oder zur Notenverbesserung wiederholen.",
    definitionSummary:
      "Ein Freiversuch (umgangssprachlich 'Freischuss') ermöglicht es Studierenden, eine Modulprüfung innerhalb der Regelstudienzeit abzulegen, ohne dass ein Nichtbestehen als Fehlversuch auf das Versuchskonto angerechnet wird. Viele Hochschulen erlauben bei einem bestandenen Freiversuch zudem eine einmalige Wiederholung zur Notenverbesserung.",
    keyFacts: [
      "Bei Nichtbestehen im Freiversuch gilt die Prüfung als 'nicht unternommen' (0 Fehlversuche).",
      "Bei Bestehen im Freiversuch zählt bei einer Wiederholung zur Notenverbesserung in der Regel das bessere der beiden Ergebnisse.",
    ],
    sections: [
      {
        heading: "Wofür sollte man seinen Freiversuch / Joker im Studium einsetzen?",
        paragraphs: [
          "Setze Freiversuche gezielt für die großen Grundlagen-Siebklausuren (wie Höhere Mathematik, Technische Mechanik, Thermodynamik oder Algorithmen) mit hohem ECTS-Gewicht ein.",
        ],
      },
    ],
    relatedForumSlug:
      "klausureinsicht-punkte-holen-widerspruch-bestehensgrenze-tipps",
    relatedToolPath: "/rechner",
    relatedToolLabel: "Auswirkung einer Notenverbesserung im ECTS-Rechner testen",
  },
  ...EXPANDED_LEXIKON_TERMS,
];

export function getLexikonTermBySlug(slug: string): LexikonTerm | undefined {
  return LEXIKON_TERMS.find((t) => t.slug === slug);
}
