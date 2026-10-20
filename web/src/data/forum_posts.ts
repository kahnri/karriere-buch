export type ForumCategory =
  | "Modulhandbuch & Prüfungsordnung"
  | "Hochschulen & Studiengänge"
  | "ECTS & Semesterplanung"
  | "Karriere & Einstiegsgehalt"
  | "Klausuren & Drittversuch";

export interface ForumAuthor {
  name: string;
  handle: string;
  role: string;
  university: string;
  semester?: string;
  avatarInitials: string;
  badge?: string;
}

export interface ForumReply {
  id: string;
  author: ForumAuthor;
  createdAt: string;
  upvotes: number;
  isAcceptedAnswer?: boolean;
  content: string[];
}

export interface ForumThread {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: ForumCategory;
  universityTag: string;
  relatedUniSlug?: string;
  tags: string[];
  author: ForumAuthor;
  createdAt: string;
  lastActivityAt: string;
  views: number;
  upvotes: number;
  isPinned?: boolean;
  isSolved?: boolean;
  summaryTldr: string[];
  content: string[];
  replies: ForumReply[];
}

export const FORUM_CATEGORIES: ForumCategory[] = [
  "Hochschulen & Studiengänge",
  "Modulhandbuch & Prüfungsordnung",
  "ECTS & Semesterplanung",
  "Karriere & Einstiegsgehalt",
  "Klausuren & Drittversuch",
];

export const FORUM_THREADS: ForumThread[] = [
  {
    slug: "tu-dortmund-maschinenbau-master-wahlkatalog-a-und-b-erfahrungen",
    title:
      "TU Dortmund M.Sc. Maschinenbau: Wie kombiniert man Wahlkatalog A & B sinnvoll (z.B. IT in Produktion und Logistik)?",
    metaTitle:
      "TU Dortmund Maschinenbau Master Erfahrungen: Wahlkatalog A & B planen | Studierenden-Forum",
    metaDescription:
      "Erfahrungsberichte zum M.Sc. Maschinenbau an der TU Dortmund: Wie teilt man die 90 ECTS auf Profilmodule, Wahlkatalog A & B, Fachlabor und Masterarbeit optimal auf?",
    category: "Hochschulen & Studiengänge",
    universityTag: "TU Dortmund",
    relatedUniSlug: "tu-dortmund-maschinenbau",
    tags: [
      "TU Dortmund",
      "Maschinenbau Master",
      "Wahlkatalog A & B",
      "IT in Produktion und Logistik",
      "Modulhandbuch",
      "90 ECTS",
    ],
    author: {
      name: "Lukas M.",
      handle: "@lukas_mb_do",
      role: "B.Sc. Absolvent / M.Sc. Erstsemester",
      university: "TU Dortmund",
      semester: "1. Fachsemester M.Sc.",
      avatarInitials: "LM",
      badge: "Ersti M.Sc.",
    },
    createdAt: "2026-09-14T10:20:00Z",
    lastActivityAt: "2026-10-15T18:45:00Z",
    views: 3420,
    upvotes: 68,
    isPinned: true,
    isSolved: true,
    summaryTldr: [
      "Der M.Sc. Maschinenbau an der TU Dortmund umfasst 90 ECTS (3 Semester Regelstudienzeit) und gliedert sich in Profilmodule, Wahlkatalog A (Vertiefung), Wahlkatalog B (Technisches Wahlpflichtfach), Fachlabor, Außerfachliche Kompetenz (AfK) und die Masterarbeit (30 ECTS).",
      "Im Schwerpunkt 'IT in Produktion und Logistik' werden zentrale Module wie Industrial Data Science oder Materialflusssysteme nur im WiSe bzw. SoSe angeboten – unbedingt vorab den Turnus im Modulhandbuch prüfen.",
      "Das Fachlabor (5 ECTS) und die AfK-Module (5 ECTS) lassen sich ideal ins 1. oder 2. Semester legen, um das 2. Semester nicht mit 6 schriftlichen Klausuren zu überladen.",
    ],
    content: [
      "Hallo zusammen, ich habe gerade meinen Bachelor abgeschlossen und starte jetzt in den M.Sc. Maschinenbau an der TU Dortmund (PO mit 90 ECTS). Als Schwerpunktprofil möchte ich 'IT in Produktion und Logistik' (oder alternativ 'Produktionstechnik') wählen, weil ich später Richtung Smart Factory / Industrial Data Science arbeiten möchte.",
      "Beim Durchlesen des 160-seitigen Modulhandbuchs der Fakultät Maschinenbau bin ich allerdings etwas verwirrt, was die genaue Aufteilung zwischen den Kern-/Profilmodulen, dem Wahlkatalog A und dem Wahlkatalog B angeht. Außerdem sehe ich bei vielen Modulen wie 'Maschinelles Lernen in der Produktion' oder 'Simulation in Produktion und Logistik', dass sie nur im Wintersemester (WiSe) oder nur im Sommersemester (SoSe) stattfinden.",
      "Meine Fragen an die höheren Semester an der TU Dortmund: 1) Welche Module aus Wahlkatalog A und B harmonieren inhaltlich und vom Prüfungsaufwand am besten? 2) Wann habt ihr das Fachlabor und die Außerfachlichen Kompetenzen (AfK) eingeschoben, damit man im 3. Semester wirklich frei für die Masterarbeit (30 ECTS) ist?",
    ],
    replies: [
      {
        id: "r-tudo-1",
        author: {
          name: "Fabian K.",
          handle: "@fabian_itpl",
          role: "M.Sc. Maschinenbau • Wiss. Hilfskraft",
          university: "TU Dortmund",
          semester: "4. Semester M.Sc.",
          avatarInitials: "FK",
          badge: "Top-Antwort • Fachschafts-Tipp",
        },
        createdAt: "2026-09-14T14:12:00Z",
        upvotes: 49,
        isAcceptedAnswer: true,
        content: [
          "Willkommen im Master an der TU Dortmund! Dein Schwerpunkt 'IT in Produktion und Logistik' (ITPL) ist aktuell einer der beliebtesten Tracks an der Fakultät, gerade wegen der Nähe zum Fraunhofer IML auf dem Campus.",
          "Zur Struktur (90 ECTS): Du brauchst 50 ECTS im theoretischen Teil (Profil + Wahlkatalog A + Wahlkatalog B), dazu 5 ECTS Fachlabor, 5 ECTS Außerfachliche Kompetenz (AfK) und 30 ECTS Masterarbeit. Der häufigste Fehler: Viele belegen im 1. Semester wahllos Vorlesungen, die gut klingen, und merken erst im 2. Semester, dass sie das Punktekontingent in Wahlkatalog A überfüllt haben, ihnen aber noch Pflicht-Credits aus dem Kernprofil fehlen, die erst in einem Jahr wieder gelesen werden.",
          "Mein konkreter Semesterplan-Tipp: Nimm im 1. Semester direkt 3–4 Module aus deinem Profil/Wahlkatalog A (je nach Start WiSe oder SoSe) PLUS die 5 ECTS Außerfachliche Kompetenz (z.B. Technisches Englisch oder Projektmanagement am ZHB – das nimmt Klausurdruck in der Prüfungsphase raus). Das Fachlabor (5 ECTS) machst du am besten im 2. Semester an dem Lehrstuhl (z.B. FLW, IPS oder ITPL), an dem du auch deine Masterarbeit schreiben willst.",
          "Kleiner Tipp: Wir haben das aktuelle TU Dortmund Maschinenbau Modulhandbuch direkt hier im KarriereBuch-Workspace hinterlegt. Wenn du oben auf 'Workspace' klickst, kannst du 'IT in Produktion und Logistik' auswählen und siehst sofort alle WiSe/SoSe-Abhängigkeiten als Graphen.",
        ],
      },
      {
        id: "r-tudo-2",
        author: {
          name: "Sina W.",
          handle: "@sina_prod",
          role: "M.Sc. Maschinenbau (Produktionstechnik)",
          university: "TU Dortmund",
          semester: "3. Semester M.Sc.",
          avatarInitials: "SW",
        },
        createdAt: "2026-09-16T09:30:00Z",
        upvotes: 22,
        content: [
          "Ergänzend zu Fabian: Achte unbedingt auf die Prüfungsform im Modulhandbuch! Einige Module im Wahlkatalog B haben mündliche Prüfungen (ca. 30 Min.) statt 90-minütiger Klausuren. Wenn du im 1. oder 2. Semester zwei Klausuren mit zwei mündlichen Prüfungen kombinierst, kannst du die mündlichen Termine oft individuell nach der Hauptklausurenphase vereinbaren.",
          "Und falls du im Sommersemester (SoSe) startest: Schau bei zweisemestrigen Vertiefungen genau hin, ob Teil 2 ohne Teil 1 hörbar ist. Im Zweifel im SoSe lieber erst Wahlkatalog B + AfK + Fachlabor voll machen und im darauffolgenden WiSe die Grundlagen-Profilmodule hören.",
        ],
      },
      {
        id: "r-tudo-3",
        author: {
          name: "Mehmet A.",
          handle: "@mehmet_cae",
          role: "Berechnungsingenieur (Alumni)",
          university: "TU Dortmund",
          avatarInitials: "MA",
          badge: "Alumni • Industrie",
        },
        createdAt: "2026-10-02T17:05:00Z",
        upvotes: 18,
        content: [
          "Aus Bewerbungssicht nach dem Abschluss: Wenn du Richtung Industrial Data Science / Smart Factory willst, nimm im Wahlkatalog B unbedingt mindestens ein Modul mit Python/ML-Bezug oder mathematischer Optimierung rein. In Vorstellungsgesprächen bei Bosch, Siemens oder Thyssenkrupp schauen die Fachabteilungen im Master-Transcript extrem genau auf die Kombination aus Wahlkatalog A/B und Thema der Masterarbeit.",
        ],
      },
    ],
  },
  {
    slug: "modulhandbuch-pdf-richtig-lesen-voraussetzungen-turnus-fallen",
    title:
      "2 Semester verloren wegen 'nur im WiSe'-Turnus im Modulhandbuch – Wie plant ihr euren Studienverlaufsplan?",
    metaTitle:
      "Modulhandbuch richtig lesen: Voraussetzungsketten & Turnus-Fallen vermeiden | Forum",
    metaDescription:
      "Warum viele Studierende durch versteckte Voraussetzungsketten und WiSe/SoSe-Turnus im Modulhandbuch 1–2 Semester verlieren – und wie man seinen Studienplan prüft.",
    category: "Modulhandbuch & Prüfungsordnung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Modulhandbuch",
      "Studienverlaufsplan",
      "Voraussetzungsketten",
      "Regelstudienzeit",
      "WiSe SoSe Turnus",
      "Prüfungsordnung",
    ],
    author: {
      name: "Jonas R.",
      handle: "@jonas_ing",
      role: "B.Sc. Maschinenbau",
      university: "TU Darmstadt / DACH",
      semester: "6. Fachsemester",
      avatarInitials: "JR",
    },
    createdAt: "2026-09-08T16:40:00Z",
    lastActivityAt: "2026-10-16T11:20:00Z",
    views: 5190,
    upvotes: 114,
    isPinned: true,
    isSolved: true,
    summaryTldr: [
      "Im Modulhandbuch stehen die gefährlichsten Fallen fast immer in den Zeilen 'Turnus / Häufigkeit des Angebots' (nur WiSe vs. nur SoSe) und 'Voraussetzungen für die Vergabe von Leistungspunkten'.",
      "Unterscheide strikt zwischen 'inhaltlich empfohlen' (du darfst mitschreiben, auch wenn das Vorwissen fehlt) und 'verbindliche Prüfungsordnungsvoraussetzung' (Anmeldung im Campus-System wird blockiert).",
      "Wer ein Modul mit 'nur im WiSe'-Turnus schiebt, das gleichzeitig harte Voraussetzung für ein Vertiefungspraktikum oder die Thesis ist, verliert automatisch 2 volle Semester.",
    ],
    content: [
      "Ich muss hier mal meinen Frust loswerden und gleichzeitig Erstsemester warnen: Ich bin jetzt im 6. Semester und wollte eigentlich nächstes Semester meine Bachelorarbeit anmelden. Jetzt stellt sich heraus, dass ich für das Pflicht-Konstruktionsprojekt (das nur im Sommersemester angeboten wird!) zwingend Maschinenelemente II bestanden haben muss – und Maschinenelemente II wird bei uns ausschließlich im Wintersemester gelesen.",
      "Im 220-seitigen PDF-Modulhandbuch stand das irgendwo auf Seite 148 kleingedruckt unter 'Formale Voraussetzungen gemäß § 14 PO'. Weil der Musterstudienplan der Fakultät nur für Leute gilt, die jede einzelne Prüfung im exakt vorgesehenen Semester beim ersten Versuch bestehen, fällt das kompletten Jahrgängen erst auf, wenn die Prüfungsanmeldung im System fehlschlägt.",
      "Wie behaltet ihr bei solchen verschachtelten PDF-Modulhandbüchern den Überblick, wenn ihr mal eine Klausur schiebt oder im falschen Semester (SoSe statt WiSe) eingestiegen seid?",
    ],
    replies: [
      {
        id: "r-mhb-1",
        author: {
          name: "Elena V.",
          handle: "@elena_studienberatung",
          role: "Fachschafts-Mentorin & Masterstudentin",
          university: "RWTH Aachen",
          semester: "2. Semester M.Sc.",
          avatarInitials: "EV",
          badge: "Verifizierte Antwort",
        },
        createdAt: "2026-09-08T19:05:00Z",
        upvotes: 83,
        isAcceptedAnswer: true,
        content: [
          "Genau das passiert jedes Semester hunderten Studierenden – besonders im Ingenieurwesen und in der Informatik. Das Problem ist, dass Hochschulen ihre Modulhandbücher als lineare PDF-Tabellen veröffentlichen, obwohl ein Studium eigentlich ein gerichteter Abhängigkeitsgraph (DAG) ist.",
          "Wenn du ein Modul schiebst, musst du im Modulhandbuch immer rückwärts vom Studienende (Thesis) aus prüfen (Reverse-Planning): 1) Welche Module haben 'Verbindliche Voraussetzungen' (Hard Prerequisites)? 2) Haben diese Module einen einjährigen Turnus (nur WiSe oder nur SoSe)? 3) Gibt es eine Mindest-ECTS-Schranke (z.B. 110 oder 120 ECTS) für die Zulassung zum Projekt oder zur Bachelorarbeit?",
          "Genau deshalb nutzen wir in der Studienberatung mittlerweile den PDF-Parser von KarriereBuch: Du ziehst dein offizielles Modulhandbuch-PDF rein, und das Tool baut dir daraus automatisch den kompletten Voraussetzungsbaum. Wenn du ein Modul verschiebst, siehst du sofort rot markiert, welche Folgemodule sich dadurch um 1 oder 2 Semester nach hinten schieben.",
        ],
      },
      {
        id: "r-mhb-2",
        author: {
          name: "Timon B.",
          handle: "@timon_wifo",
          role: "B.Sc. Wirtschaftsinformatik",
          university: "FH Dortmund",
          semester: "5. Semester",
          avatarInitials: "TB",
        },
        createdAt: "2026-09-12T12:18:00Z",
        upvotes: 31,
        content: [
          "Prüfe unbedingt auch in deiner Prüfungsordnung, ob bei euch die Klausur des Vorsemesters wenigstens in der Nachschreibephase (Ende SoSe) angeboten wird! An vielen TUs und FHs findet zwar die Vorlesung nur im WiSe statt, aber die Prüfung selbst wird jedes Semester (also auch am Ende des SoSe für Wiederholer/Nachschreiber) abgenommen. Falls das bei dir so ist, kannst du ME II noch Ende dieses Semesters schreiben und verlierst kein ganzes Jahr!",
        ],
      },
    ],
  },
  {
    slug: "rwth-aachen-maschinenbau-berufsfelder-regelstudienzeit-tipps",
    title:
      "RWTH Aachen Maschinenbau B.Sc.: Welche Reihenfolge für Mechanik I-III, MG I-III und Thermodynamik ist realistisch?",
    metaTitle:
      "RWTH Aachen Maschinenbau Erfahrungen: Mechanik, MG & Berufsfelder planen | Forum",
    metaDescription:
      "RWTH Aachen Maschinenbau Studienverlaufsplan in der Praxis: Wie teilt man Mechanik I-III, Maschinengestaltung (MG), Thermodynamik und das Berufsfeldpraktikum realistisch ein?",
    category: "Hochschulen & Studiengänge",
    universityTag: "RWTH Aachen",
    relatedUniSlug: "rwth-aachen-maschinenbau",
    tags: [
      "RWTH Aachen",
      "Maschinenbau",
      "Mechanik",
      "Maschinengestaltung",
      "Berufsfeld",
      "Studienverlaufsplan",
    ],
    author: {
      name: "Niklas H.",
      handle: "@niklas_rwth",
      role: "B.Sc. Maschinenbau",
      university: "RWTH Aachen",
      semester: "2. Fachsemester",
      avatarInitials: "NH",
    },
    createdAt: "2026-09-19T11:10:00Z",
    lastActivityAt: "2026-10-14T20:15:00Z",
    views: 2890,
    upvotes: 54,
    isSolved: true,
    summaryTldr: [
      "An der RWTH Aachen bilden Mechanik I–III, Maschinengestaltung (MG) I–III, Höhere Mathematik I–III und Thermodynamik I–II das kritische Rückgrat der ersten 4 Semester.",
      "MG II/III wegen des extrem hohen Zeichen- und Testataufwands niemals mit mehr als zwei weiteren schweren Rechenklausuren (wie Thermo + Mechanik III) im selben Prüfungszeitraum bündeln, wenn man noch Grundlagen offen hat.",
      "Die Wahl des Berufsfelds (ab 5. Semester) und das Berufsfeldpraktikum sollten schon Ende des 3. Semesters rückwärts geplant werden, da viele Master-Zulassungen an der RWTH spezifische Berufsfeld-ECTS verlangen.",
    ],
    content: [
      "Servus zusammen, ich studiere im 2. Semester Maschinenbau an der RWTH Aachen. Im 1. Semester habe ich HM I und Mechanik I bestanden, aber eine kleinere Klausur geschoben. Wenn ich mir den offiziellen Studienverlaufsplan für das 3. und 4. Semester anschaue (Mechanik II/III, Maschinengestaltung II/III mit Testaten, Thermodynamik I/II, Werkstoffkunde, Regelungstechnik), frage ich mich ehrlich, wie man das in Regelstudienzeit schaffen soll.",
      "Welche Module bauen an der RWTH hart aufeinander auf (bzw. wo scheitert man ohne das Vorgängermodul garantiert), und wie plant man den Übergang ins 5. Semester mit den Berufsfeldern (ich schwanke zwischen Produktionstechnik und Fahrzeugtechnik) und dem Praktikum?",
    ],
    replies: [
      {
        id: "r-rwth-1",
        author: {
          name: "Moritz S.",
          handle: "@moritz_aachen_msc",
          role: "M.Sc. Produktionstechnik (RWTH)",
          university: "RWTH Aachen",
          semester: "2. Semester M.Sc.",
          avatarInitials: "MS",
          badge: "Top-Antwort • RWTH Insider",
        },
        createdAt: "2026-09-19T15:40:00Z",
        upvotes: 42,
        isAcceptedAnswer: true,
        content: [
          "Erstmal Glückwunsch zu HM I und Mechanik I im ersten Anlauf – das ist an der RWTH schon die halbe Miete! Sei ganz entspannt wegen der Regelstudienzeit: Der reale Schnitt im B.Sc. Maschinenbau in Aachen liegt bei 8 bis 9 Semestern. Viel wichtiger als 6 Semester auf Krampf ist ein Plan ohne Leerlauf-Semester.",
          "Die goldene Regel für das 2. bis 4. Semester an der RWTH: Zieh die Kette Mechanik I -> II -> III und HM I -> II -> III konsequent durch. Maschinengestaltung (MG II/III) frisst unter dem Semester durch die Konstruktionszeichnungen enorm viel Präsenz- und Gruppenzeit. Wenn du merkst, dass MG + Thermo + Mechanik + Strömungsmechanik in einer Klausurenphase zu viel werden, teile die Klausuren bewusst auf den ersten und zweiten Prüfungszeitraum (oder das Folgesemester) auf.",
          "Wichtig für deine Berufsfeldwahl (Produktionstechnik vs. Fahrzeugtechnik): Schau im RWTH-Modulhandbuch nach, welche Berufsfeld-Pflichtmodule Voraussetzung für den anschließenden Master an der RWTH sind! Wenn du im Bachelor z.B. Fahrzeugtechnik wählst, dann aber im Master auf Produktionstechnik wechseln willst, bekommst du sonst Auflagenfächer im Master aufgebrummt.",
        ],
      },
      {
        id: "r-rwth-2",
        author: {
          name: "Clara D.",
          handle: "@clara_fzt",
          role: "B.Sc. Maschinenbau (Berufsfeld Fahrzeugtechnik)",
          university: "RWTH Aachen",
          semester: "7. Semester",
          avatarInitials: "CD",
        },
        createdAt: "2026-09-24T10:05:00Z",
        upvotes: 19,
        content: [
          "Noch ein wichtiger Punkt zum Berufsfeldpraktikum und der Bachelorarbeit: Kümmere dich mindestens 5–6 Monate vorher um das Industriepraktikum und prüfe beim Praktikantenamt der Fakultät 4 vorher, ob die Tätigkeitsbeschreibung exakt den Richtlinien der Prüfungsordnung entspricht. Viele hängen ein 7. Semester dran, in dem sie Praktikum + Bachelorarbeit sauber nacheinander machen – das nimmt den kompletten Stress aus dem 5. und 6. Semester.",
        ],
      },
    ],
  },
  {
    slug: "tu-muenchen-tum-gop-bestehen-ects-huerden-informatik",
    title:
      "TUM Informatik & Maschinenbau: GOP (Grundlagen- und Orientierungsprüfung) und 30-ECTS-Hürden nach FPSO überleben – Tipps?",
    metaTitle:
      "TUM GOP bestehen & FPSO ECTS-Hürden meistern (TU München) | Studierenden-Forum",
    metaDescription:
      "Alles zur Grundlagen- und Orientierungsprüfung (GOP) und den Semester-ECTS-Fristen nach FPSO an der TU München (TUM): Strategien für das 1. bis 4. Semester.",
    category: "Klausuren & Drittversuch",
    universityTag: "TU München (TUM)",
    relatedUniSlug: "tu-muenchen-informatik",
    tags: [
      "TU München",
      "TUM",
      "GOP",
      "FPSO",
      "Informatik",
      "ECTS Hürden",
      "Studienplan",
    ],
    author: {
      name: "David L.",
      handle: "@david_tum_cit",
      role: "B.Sc. Informatik",
      university: "TU München (TUM)",
      semester: "1. Fachsemester",
      avatarInitials: "DL",
    },
    createdAt: "2026-09-21T08:50:00Z",
    lastActivityAt: "2026-10-15T14:30:00Z",
    views: 4120,
    upvotes: 89,
    isPinned: false,
    isSolved: true,
    summaryTldr: [
      "An der TU München (TUM) haben GOP-Module (Grundlagen- und Orientierungsprüfung) nur 2 Versuche (statt regulär 3 bzw. unbegrenzt innerhalb der ECTS-Fristen) und müssen bis Ende des 2. Semesters bestanden sein.",
      "Zusätzlich gelten nach der Fachprüfungs- und Studienordnung (FPSO) strikte Mindest-ECTS-Grenzen (typischerweise mind. 30 ECTS nach dem 3. Semester, 60 ECTS nach dem 4. Semester usw.).",
      "Im 1. und 2. Semester haben GOP-Module absolute Priorität – Wahlmodule oder nicht-GOP-Fächer im Zweifel erst ab dem 3. Semester nachziehen.",
    ],
    content: [
      "Servus! Ich fange jetzt an der TUM (School of Computation, Information and Technology / Garching) mit Informatik an. In den Einführungstagen wurde uns direkt ordentlich Respekt vor den GOPs (Grundlagen- und Orientierungsprüfungen) wie PGdP / Eidi, Diskrete Strukturen, ERA und Lineare Algebra sowie den FPSO-Fristen gemacht.",
      "Wenn ich die FPSO richtig verstehe, wird man für jede GOP im 1. und 2. Semester automatisch pflichtangemeldet und hat nur genau einen Wiederholungsversuch? Wie teilt man sich den Workload im 1. und 2. Semester ein, ohne in einer GOP in den Zweitversuch zu rutschen?",
    ],
    replies: [
      {
        id: "r-tum-1",
        author: {
          name: "Maximilian P.",
          handle: "@max_garching",
          role: "M.Sc. Informatik (TUM)",
          university: "TU München (TUM)",
          semester: "3. Semester M.Sc.",
          avatarInitials: "MP",
          badge: "Top-Antwort • Tutor",
        },
        createdAt: "2026-09-21T13:15:00Z",
        upvotes: 64,
        isAcceptedAnswer: true,
        content: [
          "Keine Panik, aber nimm die GOPs ab Woche 1 ernst! Ja, für GOPs gilt an der TUM: Automatische Anmeldung im 1./2. Semester und maximal eine einzige Wiederholungsmöglichkeit (kein Drittversuch!). Sobald du aber die GOP-Phase hinter dir hast, wird das System an der TUM deutlich entspannter, weil du bei späteren Modulen im Rahmen deiner Semester-ECTS-Schranken (30 ECTS nach Sem. 3, 60 ECTS nach Sem. 4, 90 ECTS nach Sem. 5 usw.) mehr Flexibilität hast.",
          "Meine 3 Überlebensregeln für Garching: 1) Nimm in jedem GOP-Modul die Hausübungen / Notenbonus-Systeme zu 100% mit. Gerade in Diskrete Strukturen, PGdP und Analysis entscheidet der Übungsbonus oft über Bestehen oder Nichtbestehen. 2) Belege im 1. und 2. Semester KEINE zusätzlichen Wahlmodule oder Nebenfächer, die nicht auf dein GOP-Konto einzahlen. 3) Lade dir deine aktuelle FPSO und das Modulhandbuch in einen Studienplaner wie KarriereBuch hoch, damit du genau siehst, welche Module GOP-Status haben und wie du die 30/60/90-ECTS-Hürden mit Sicherheitspuffer erreichst.",
        ],
      },
      {
        id: "r-tum-2",
        author: {
          name: "Hannah K.",
          handle: "@hannah_tum_info",
          role: "B.Sc. Wirtschaftsinformatik",
          university: "TU München (TUM)",
          semester: "5. Semester",
          avatarInitials: "HK",
        },
        createdAt: "2026-09-25T16:40:00Z",
        upvotes: 27,
        content: [
          "Falls man doch mal eine GOP im Erstversuch Ende Februar/März nicht besteht: Der Zweitversuch liegt meistens am Ende der Semesterferien (Ende März/April) oder am Ende des Folgesemesters (je nach Modul). Plane dir die Semesterferien im 1. und 2. Semester komplett frei von langen Urlauben, bis alle GOP-Ergebnisse auf TUMonline eingetragen sind!",
        ],
      },
    ],
  },
  {
    slug: "fh-dortmund-wirtschaftsinformatik-wahlmodule-praxissemester-erfahrungen",
    title:
      "FH Dortmund Wirtschaftsinformatik (B.Sc. 180 vs. 210 ECTS): Lohnt sich das Praxissemester und welche Wahlmodule bringen am meisten?",
    metaTitle:
      "FH Dortmund Wirtschaftsinformatik Erfahrungen: 180 vs 210 ECTS & Wahlmodule | Forum",
    metaDescription:
      "Erfahrungen zum Wirtschaftsinformatik- und Informatik-Studium an der FH Dortmund (Emil-Figge-Straße): 6 vs. 7 Semester, Praxissemester-ECTS und die besten Wahlmodule.",
    category: "Hochschulen & Studiengänge",
    universityTag: "FH Dortmund",
    relatedUniSlug: "fh-dortmund-wirtschaftsinformatik",
    tags: [
      "FH Dortmund",
      "Wirtschaftsinformatik",
      "Praxissemester",
      "210 ECTS",
      "Wahlmodule",
      "SAP & Cloud",
    ],
    author: {
      name: "Emre Y.",
      handle: "@emre_fhdo",
      role: "B.Sc. Wirtschaftsinformatik",
      university: "FH Dortmund",
      semester: "3. Fachsemester",
      avatarInitials: "EY",
    },
    createdAt: "2026-09-26T14:00:00Z",
    lastActivityAt: "2026-10-16T09:10:00Z",
    views: 2150,
    upvotes: 47,
    isSolved: true,
    summaryTldr: [
      "An der FH Dortmund (FB 4 Informatik) bietet die 7-semestrige Variante (210 ECTS mit Praxissemester) enorme Vorteile beim direkten Berufseinstieg und bei späteren 90-ECTS-Masterstudiengängen.",
      "Achtung bei der Zulassung zum Praxissemester / Praxisprojekt: Es muss eine definierte Mindestanzahl an ECTS aus den ersten Semestern nachgewiesen werden.",
      "Besonders gefragt bei Arbeitgebern im Ruhrgebiet & NRW (Adesso, Materna, RWE, Signal Iduna) sind die Wahlpflichtkombinationen aus Cloud/Softwarearchitektur, Data Science und ERP/Geschäftsprozessmanagement.",
    ],
    content: [
      "Hi zusammen, ich studiere im 3. Semester Wirtschaftsinformatik an der FH Dortmund (Emil-Figge-Straße) und stehe jetzt vor der Entscheidung, ob ich die 6-semestrige Variante (180 ECTS) oder die 7-semestrige Variante mit Praxissemester (210 ECTS) wähle.",
      "Gleichzeitig geht es ab dem 4./5. Semester um die Wahlpflichtmodule aus den Katalogen. Welche Wahlmodule an der FH Dortmund könnt ihr empfehlen, wenn man nach dem Bachelor entweder direkt als IT-Consultant / Software Engineer einsteigen oder noch einen Master (90 ECTS) dranhängen möchte?",
    ],
    replies: [
      {
        id: "r-fhdo-1",
        author: {
          name: "Kevin N.",
          handle: "@kevin_ef42",
          role: "IT-Consultant & FH Dortmund Absolvent",
          university: "FH Dortmund",
          avatarInitials: "KN",
          badge: "Top-Antwort • FH Dortmund Alumni",
        },
        createdAt: "2026-09-26T18:22:00Z",
        upvotes: 38,
        isAcceptedAnswer: true,
        content: [
          "Mach zu 100% die 7-semestrige Variante mit 210 ECTS! Dafür gibt es zwei riesige Gründe: Erstens verlangen extrem viele Masterstudiengänge in Deutschland (gerade 3-semestrige Master mit 90 ECTS, damit man insgesamt auf 300 ECTS nach Bologna kommt) einen 210-ECTS-Bachelor als Zulassungsvoraussetzung. Mit 180 ECTS musst du im Master sonst oft 30 ECTS Auflagenmodule nachholen.",
          "Zweitens: Über das Praxissemester im 6. Semester kommst du in Dortmund direkt bei Firmen wie Adesso, Materna, Brockhaus AG oder Amprion rein – fast jeder aus meinem Jahrgang hat dort im Anschluss direkt seine Bachelorarbeit geschrieben und einen Übernahmevertrag bekommen.",
          "Wichtig für deinen Studienplan: Prüfe im FH-Modulhandbuch rechtzeitig die ECTS-Mindestgrenze für die Anmeldung zum Praxissemester bzw. Praxisprojekt! Schieb vor allem Programmierung I/II und Datenbanksysteme nicht vor dir her.",
        ],
      },
      {
        id: "r-fhdo-2",
        author: {
          name: "Laura S.",
          handle: "@laura_wifo_do",
          role: "B.Sc. Wirtschaftsinformatik",
          university: "FH Dortmund",
          semester: "6. Semester",
          avatarInitials: "LS",
        },
        createdAt: "2026-09-29T11:45:00Z",
        upvotes: 16,
        content: [
          "Zu den Wahlmodulen am FB 4: Wenn du Richtung Data / BI oder Cloud willst, nimm unbedingt die Module zu Business Intelligence / Data Science und Cloud-Architekturen / IT-Sicherheit mit. Achte aber auf den WiSe/SoSe-Turnus: Manche spezielle Wahlpflichtfächer werden nur einmal im Jahr angeboten und haben begrenzte Teilnehmerplätze im ILIAS!",
        ],
      },
    ],
  },
  {
    slug: "master-studienstart-sommersemester-sose-oder-wintersemester-wise",
    title:
      "Masterstart im Sommersemester (SoSe) vs. Wintersemester (WiSe): Hat man im SoSe Nachteile bei aufbauenden Modulen?",
    metaTitle:
      "Master im Sommersemester (SoSe) oder Wintersemester (WiSe) starten? | Forum",
    metaDescription:
      "Erfahrungen zum Masterstart im Sommersemester (SoSe): Wie plant man Module, die auf dem Wintersemester aufbauen, ohne Zeit bis zur Masterarbeit zu verlieren?",
    category: "ECTS & Semesterplanung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Sommersemester",
      "Wintersemester",
      "Masterstart",
      "SoSe vs WiSe",
      "Studienverlaufsplan",
      "Turnus",
    ],
    author: {
      name: "Marie K.",
      handle: "@marie_msc",
      role: "B.Sc. Wirtschaftsingenieurwesen",
      university: "KIT / TU Berlin",
      semester: "Abschlusssemester B.Sc.",
      avatarInitials: "MK",
    },
    createdAt: "2026-09-11T09:15:00Z",
    lastActivityAt: "2026-10-13T16:00:00Z",
    views: 3680,
    upvotes: 76,
    isSolved: true,
    summaryTldr: [
      "Ein Masterstart im Sommersemester (SoSe) ist absolut machbar und spart 6 Monate Wartezeit, erfordert aber einen angepassten Studienverlaufsplan (Antizyklische Planung).",
      "Belege im 1. Semester (SoSe) gezielt eigenständige Wahlpflichtmodule, Seminare, Labore und überfachliche Module, die kein WiSe-Vorgängermodul voraussetzen.",
      "Meide im 1. SoSe-Semester Module mit 'Teil II' im Titel, sofern im Modulhandbuch unter Voraussetzungen die Kenntnisse aus 'Teil I (WiSe)' als zwingend markiert sind.",
    ],
    content: [
      "Ich werde meine Bachelorarbeit voraussichtlich im Februar/März abgeben und könnte direkt zum April im Sommersemester (SoSe) in den Master starten. Viele Kommilitonen meinen aber, dass die meisten Studiengänge eigentlich auf einen Start im Wintersemester (WiSe) ausgelegt sind und man im SoSe mitten in 'Teil 2'-Vorlesungen geworfen wird.",
      "Lohnt es sich trotzdem, direkt im SoSe einzusteigen, oder verliert man durch verschobene Voraussetzungsketten am Ende genauso viel Zeit, als wenn man bis Oktober wartet?",
    ],
    replies: [
      {
        id: "r-sose-1",
        author: {
          name: "Dr.-Ing. Stefan B.",
          handle: "@stefan_ing_mentor",
          role: "Ehem. Akademischer Rat & Studienfachberater",
          university: "DACH Hochschulen",
          avatarInitials: "SB",
          badge: "Top-Antwort • Studienberater",
        },
        createdAt: "2026-09-11T12:30:00Z",
        upvotes: 58,
        isAcceptedAnswer: true,
        content: [
          "Starte auf jeden Fall direkt im Sommersemester! Ein halbes Jahr künstlich zu warten, nur um im WiSe-Takt zu sein, lohnt sich fast nie – vorausgesetzt, du übernimmst im SoSe nicht blind den Standard-Verlaufsplan der Hochschule.",
          "Im Master sind die Modulhandbücher viel modularer aufgebaut als im Bachelor. Fast 70% der Mastermodule sind in sich geschlossen und hängen NICHT zwingend an einem Vorsemester. Der Trick beim SoSe-Start: Du drehst das 1. und 2. Semester im Verlaufsplan um! Im SoSe (dein 1. Semester) hörst du unabhängige Wahlpflichtmodule, erledigst das Seminar/Oberseminar, das Fachlabor und ggf. überfachliche ECTS. Im darauffolgenden WiSe (dein 2. Semester) hörst du dann ganz entspannt die großen Grundlagen-Vertiefungsmodule aus dem regulären 1. Semester.",
          "Wenn du dein Modulhandbuch-PDF hier in KarriereBuch hochlädst und als Startsemester 'SoSe (Sommersemester)' auswählst, sortiert der Algorithmus deine Semester automatisch genau nach diesem Prinzip um.",
        ],
      },
      {
        id: "r-sose-2",
        author: {
          name: "Tobias G.",
          handle: "@tobias_tub",
          role: "M.Sc. Wirtschaftsingenieurwesen",
          university: "TU Berlin",
          semester: "3. Semester M.Sc.",
          avatarInitials: "TG",
        },
        createdAt: "2026-09-15T20:10:00Z",
        upvotes: 21,
        content: [
          "Ich habe meinen Master auch im SoSe begonnen. Ein riesiger Vorteil, an den kaum jemand denkt: Im SoSe sind die Kohorten kleiner, man bekommt viel leichter Plätze in beliebten Seminaren und Projektarbeiten an den Lehrstühlen, und die Betreuung ist oft persönlicher als im überfüllten Oktober-Jahrgang!",
        ],
      },
    ],
  },
  {
    slug: "kit-karlsruhe-orientierungspruefung-hm-tm-mkl-zeitmanagement",
    title:
      "KIT Karlsruhe Maschinenbau: Orientierungsprüfung (HM & TM) + MKL I-IV unter einen Hut bekommen – Wie plant ihr die ersten 4 Semester?",
    metaTitle:
      "KIT Karlsruhe Maschinenbau Erfahrungen: Orientierungsprüfung, HM, TM & MKL | Forum",
    metaDescription:
      "Erfahrungen zum B.Sc. Maschinenbau am KIT Karlsruhe: Wie meistert man die Orientierungsprüfung in Höhere Mathematik & Technische Mechanik parallel zu MKL I–IV?",
    category: "Hochschulen & Studiengänge",
    universityTag: "KIT Karlsruhe",
    relatedUniSlug: "kit-karlsruhe-maschinenbau",
    tags: [
      "KIT Karlsruhe",
      "Maschinenbau",
      "Orientierungsprüfung",
      "MKL",
      "Technische Mechanik",
      "Höhere Mathematik",
    ],
    author: {
      name: "Philipp Z.",
      handle: "@philipp_kit",
      role: "B.Sc. Maschinenbau",
      university: "KIT Karlsruhe",
      semester: "2. Fachsemester",
      avatarInitials: "PZ",
    },
    createdAt: "2026-09-23T15:20:00Z",
    lastActivityAt: "2026-10-14T13:10:00Z",
    views: 2640,
    upvotes: 61,
    isSolved: true,
    summaryTldr: [
      "Am KIT Karlsruhe muss die Orientierungsprüfung (u.a. Grundlagen in Höhere Mathematik und Technische Mechanik) zwingend bis zum Ende des 3. Fachsemesters bestanden sein.",
      "Maschinenkonstruktionslehre (MKL I–IV) erfordert kontinuierliche Team- und Zeichenarbeit unterm Semester – eine verpasste MKL-Workshop-Leistung verschiebt die Kette oft um ein volles Jahr.",
      "Bei Engpässen im 2./3. Semester haben Orientierungsprüfungs-Module absoluten Vorrang vor Nebenfächern.",
    ],
    content: [
      "Hallo an alle KITler, ich bin gerade im 2. Semester Maschinenbau in Karlsruhe. Die Kombination aus HM, TM, Werkstoffkunde und vor allem den MKL-Zeichnungen/Workshops frisst gefühlt 60 Stunden pro Woche.",
      "Welche Strategie fahrt ihr für das 2. und 3. Semester am KIT, damit man einerseits die Orientierungsprüfung bis Ende des 3. Semesters sicher in der Tasche hat und andererseits in MKL nicht den Anschluss verliert?",
    ],
    replies: [
      {
        id: "r-kit-1",
        author: {
          name: "Lukas W.",
          handle: "@lukas_kit_mach",
          role: "M.Sc. Maschinenbau & Mechatronik (KIT)",
          university: "KIT Karlsruhe",
          semester: "2. Semester M.Sc.",
          avatarInitials: "LW",
          badge: "Top-Antwort • KIT Mentor",
        },
        createdAt: "2026-09-23T19:45:00Z",
        upvotes: 45,
        isAcceptedAnswer: true,
        content: [
          "Jeder, der am KIT Maschinenbau studiert hat, kennt genau diese Phase zwischen 2. und 4. Semester! Das Wichtigste zuerst: Die Orientierungsprüfung (HM I, TM I/II je nach aktueller SPO) bis zum Ende des 3. Fachsemesters ist eine harte Ausschlussfrist. Alles, was zur Orientierungsprüfung zählt, steht auf Priorität 1.",
          "Zu MKL I–IV: Suche dir für die MKL-Workshops frühzeitig eine verlässliche 4er/5er-Gruppe, die das Semester durchzieht. Der Trick bei MKL ist, die Zeichnungen strikt unter dem Semester abzuhaken, damit du in der vorlesungsfreien Zeit zu 100% für die großen Rechenklausuren (TM, HM, Thermodynamik) lernen kannst.",
          "Falls du merkst, dass im 3. Semester 5 große Klausuren gleichzeitig zu viel sind: Schau im KIT-Modulhandbuch nach, welche Module KEINE harte Voraussetzung für das 4./5. Semester haben, und schiebe lieber ein einzelnes Nebenfach ins 5. Semester, statt TM oder HM zu gefährden.",
        ],
      },
    ],
  },
  {
    slug: "ig-metall-einstiegsgehalt-2026-bachelor-vs-master-ingenieur-it",
    title:
      "IG Metall Einstiegsgehalt (EG 9 bis EG 13): Welche Wahlmodule & Schwerpunkte im Studium zahlen sich beim Gehalt wirklich aus?",
    metaTitle:
      "IG Metall Einstiegsgehalt 2026 (Bachelor vs Master): Beste Vertiefungen | Forum",
    metaDescription:
      "Einstiegsgehälter nach IG Metall Tarif (NRW, Bayern, BaWü) für Maschinenbau, Wirtschaftsingenieurwesen & Informatik: Welche Schwerpunkte bringen 65.000 € bis 80.000 €+?",
    category: "Karriere & Einstiegsgehalt",
    universityTag: "Allgemein (DACH)",
    tags: [
      "IG Metall",
      "Einstiegsgehalt",
      "Bachelor vs Master",
      "Industrial Data Science",
      "Robotik",
      "Karriereplanung",
    ],
    author: {
      name: "Alexander T.",
      handle: "@alex_wing",
      role: "M.Sc. Wirtschaftsingenieurwesen / Maschinenbau",
      university: "RWTH / TU Dortmund",
      semester: "2. Semester M.Sc.",
      avatarInitials: "AT",
    },
    createdAt: "2026-09-28T13:10:00Z",
    lastActivityAt: "2026-10-17T08:40:00Z",
    views: 6840,
    upvotes: 152,
    isPinned: true,
    isSolved: true,
    summaryTldr: [
      "Ein Masterabschluss (M.Sc.) führt in IG-Metall-Konzernen fast immer zu einer höheren Start-Entgeltgruppe (z.B. EG 13 in NRW, EG 10/11 in Bayern, EG 13–15 in BaWü) – das entspricht ca. 64.000 € bis 78.000 €+ Jahreszielgehalt bei 35h/40h.",
      "Die höchste Nachfrage und Gehaltsprämie erzielen aktuell Schnittstellen-Profile: 'Industrial Data Science & KI in der Produktion', 'Robotik & Autonome Systeme (ROS2/Regelungstechnik)' sowie 'Simulation (FEM/CFD mit Python-Automatisierung)'.",
      "Die Wahlpflichtmodule aus den letzten 3 Semestern + Werkstudententätigkeit + Masterarbeitsthema entscheiden darüber, ob man auf eine begehrte R&D-/Strategie-Stelle eingruppiert wird.",
    ],
    content: [
      "Hallo zusammen, bei uns im Master steht jetzt die finale Wahl der Vertiefungsmodule an. Viele fragen sich: Macht es beim späteren Einstiegsgehalt (insbesondere in IG-Metall-Unternehmen oder im Mittelstand in NRW, Süddeutschland und der Schweiz) überhaupt einen Unterschied, welche Wahlpflichtkataloge man im Studium belegt hat?",
      "Und wie groß ist 2026 real der Gehaltsunterschied zwischen B.Sc.-Einstieg und M.Sc.-Einstieg im Bereich Maschinenbau, Wirtschaftsingenieurwesen und Informatik?",
    ],
    replies: [
      {
        id: "r-igm-1",
        author: {
          name: "Daniel K.",
          handle: "@daniel_rd_lead",
          role: "Teamleiter R&D Smart Manufacturing (IGM Konzern)",
          university: "DACH Industrie",
          avatarInitials: "DK",
          badge: "Top-Antwort • Hiring Manager",
        },
        createdAt: "2026-09-28T17:30:00Z",
        upvotes: 108,
        isAcceptedAnswer: true,
        content: [
          "Ich stelle seit 6 Jahren Absolventen (Maschinenbau, Wing, Informatik) bei einem großen IG-Metall-Unternehmen ein und kann dir aus erster Hand sagen: Ja, die Wahl deiner Vertiefungsmodule entscheidet zwar nicht über die Tarif-Tabelle an sich, aber sie entscheidet zu 100% darüber, AUF WELCHE STELLE (und damit in welche Entgeltgruppe) du überhaupt eingeladen wirst!",
          "Konkret zu den Zahlen (inkl. Weihnachts-/Urlaubsgeld, T-ZUG und Leistungszulage bei 35h bzw. 40h-Vertrag): Mit Bachelor steigt man meist auf Sachbearbeiter-/Junior-Ingenieur-Stellen (z.B. NRW EG 11/12, Bayern EG 9b/10a) bei ca. 54.000 € – 63.000 € ein. Mit Master (M.Sc.) werden Entwicklungs-, Data-Science- und Systemarchitektur-Stellen (NRW EG 13, Bayern EG 10b/11a, BaWü EG 13–15) besetzt – dort liegst du direkt zum Einstieg zwischen 65.000 € und 78.000 € (mit 40h-Vertrag in Süddeutschland oft über 80.000 €).",
          "Welche Module wollen wir im Transcript sehen? Reine klassische Konstruktions-Bewerber gibt es wie Sand am Meer. Wer aber im Maschinenbau oder Wing Wahlmodule wie 'Machine Learning in der Produktion', 'Robotik & Regelungstechnik', 'Operations Research / Supply Chain Analytics' oder 'Numerische Simulation / Python' kombiniert hat, bekommt bei uns sofort eine Einladung für die höher eingruppierten R&D- und Digitalisierungs-Stellen.",
        ],
      },
      {
        id: "r-igm-2",
        author: {
          name: "Selin C.",
          handle: "@selin_data_ing",
          role: "Industrial Data Scientist (Absolventin 2025)",
          university: "TU Dortmund",
          avatarInitials: "SC",
        },
        createdAt: "2026-10-03T11:00:00Z",
        upvotes: 41,
        content: [
          "Kann ich genauso bestätigen! Ich habe an der TU Dortmund im Master Maschinenbau das Profil 'IT in Produktion und Logistik' gewählt und meine Wahlmodule gezielt auf Data Science, Optimierung und Produktionssystematik ausgerichtet. Im KarriereBuch-Workspace gibt es übrigens genau dafür den 'Career Optimizer', der dir zu jedem Zielberuf (z.B. Industrial Data Scientist oder Robotics Specialist) ausrechnet, welche Wahlmodule aus deinem Modulhandbuch den höchsten Gehalts- und Skill-Match liefern.",
        ],
      },
    ],
  },
  {
    slug: "werkstudent-20-stunden-studium-wie-viele-ects-pro-semester",
    title:
      "Nebenbei 16–20h als Werkstudent arbeiten: Wie viele ECTS pro Semester sind realistisch (20, 25 oder 30 ECTS)?",
    metaTitle:
      "Werkstudent (20h) & Studium: Wie viele ECTS pro Semester sind realistisch? | Forum",
    metaDescription:
      "Erfahrungen zur Kombination aus 16–20 Stunden Werkstudentenjob und Vollzeitstudium: Wie viele ECTS pro Semester sind realistisch, ohne im Prüfungszeitraum auszubrennen?",
    category: "ECTS & Semesterplanung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Werkstudent",
      "ECTS pro Semester",
      "Zeitmanagement",
      "20 Stunden Regel",
      "Studienverlaufsplan",
    ],
    author: {
      name: "Leon F.",
      handle: "@leon_werkstudent",
      role: "B.Sc. Informatik / Wirtschaftsingenieurwesen",
      university: "TU Berlin",
      semester: "4. Fachsemester",
      avatarInitials: "LF",
    },
    createdAt: "2026-09-30T10:15:00Z",
    lastActivityAt: "2026-10-16T15:50:00Z",
    views: 3110,
    upvotes: 72,
    isSolved: true,
    summaryTldr: [
      "Nach Bologna-Rechnung entspricht 1 ECTS ca. 30 Arbeitsstunden (30 ECTS = 900h pro Semester ≈ 35–40h/Woche). Mit 20h Werkstudentenjob landet man bei 30 ECTS schnell bei einer 60-Stunden-Woche.",
      "Die optimale Balance bei 16–20h Werkstudententätigkeit liegt für die meisten Studierenden bei 20 bis 25 ECTS pro Semester (z.B. 3 Klausuren + 1 Seminar/Labor).",
      "Achte bei der Modulwahl auf das Verhältnis von 'Präsenzzeit' zu 'Selbststudium' im Modulhandbuch und nutze Überstunden-Abbau oder Urlaubstage für die Klausurenphase.",
    ],
    content: [
      "Ich habe ab diesem Semester eine richtig gute Werkstudentenstelle (18 Stunden/Woche) im Bereich Software Engineering / Produktmanagement angetreten. Jetzt plane ich meine Module für das kommende Semester und frage mich: Schafft man neben 18–20h Arbeit weiterhin die vollen 30 ECTS pro Semester, oder sollte man lieber bewusst mit 20–24 ECTS planen und dafür ein Semester länger studieren?",
      "Wie kombiniert ihr eure Module, damit es in der Klausurenphase keinen kompletten Zusammenbruch gibt?",
    ],
    replies: [
      {
        id: "r-werk-1",
        author: {
          name: "Janina M.",
          handle: "@janina_msc",
          role: "M.Sc. Wirtschaftsingenieurwesen",
          university: "KIT Karlsruhe",
          semester: "3. Semester M.Sc.",
          avatarInitials: "JM",
          badge: "Top-Antwort",
        },
        createdAt: "2026-09-30T14:20:00Z",
        upvotes: 53,
        isAcceptedAnswer: true,
        content: [
          "Ich arbeite seit dem 3. Bachelorsemester konstant 16 bis 20 Stunden/Woche als Werkstudentin. Meine ehrliche Erfahrung: Plane mit 20 bis maximal 25 ECTS pro Semester und nimm dir bewusst 1 Semester mehr Zeit für den Abschluss! Kein Arbeitgeber in Deutschland fragt dich später, warum du 7 statt 6 Semester gebraucht hast, wenn du dafür 2 Jahre relevante Werkstudentenerfahrung im Lebenslauf hast.",
          "Der wichtigste Trick bei der Semesterplanung mit Job: Mische die Prüfungsformen! Belege niemals 5 reine Rechen- oder Programmierklausuren à 6 ECTS im selben Semester. Kombiniere stattdessen 2–3 harte Klausuren (15–18 ECTS) mit einem Seminar, einem Laborpraktikum oder einem Projektmodul (5–8 ECTS), bei dem die Leistung schon während des Semesters über Abgaben/Vorträge erbracht wird. Den genauen Workload (Präsenzzeit vs. Selbststudium in Stunden) findest du für jedes Modul im Modulhandbuch.",
        ],
      },
    ],
  },
  {
    slug: "drittversuch-klausur-pruefungsordnung-freiversuch-studienplan-retten",
    title:
      "Zweitversuch nicht bestanden – Wann den Drittversuch schreiben und wie andere Module darum herum planen?",
    metaTitle:
      "Drittversuch im Studium bestehen: Strategie, Prüfungsordnung & Studienplan | Forum",
    metaDescription:
      "Was tun vor dem Drittversuch im Studium? Tipps zu Prüfungsordnung, mündlicher Ergänzungsprüfung, Semester-Entlastung und Voraussetzungsketten.",
    category: "Klausuren & Drittversuch",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Drittversuch",
      "Klausur",
      "Prüfungsordnung",
      "Mündliche Ergänzungsprüfung",
      "Studienberatung",
    ],
    author: {
      name: "Anonym (M.B.)",
      handle: "@stud_mb_nrw",
      role: "B.Sc. Maschinenbau",
      university: "NRW Hochschule",
      semester: "4. Fachsemester",
      avatarInitials: "MB",
    },
    createdAt: "2026-10-01T19:00:00Z",
    lastActivityAt: "2026-10-16T21:10:00Z",
    views: 4490,
    upvotes: 97,
    isSolved: true,
    summaryTldr: [
      "Prüfe sofort in deiner Prüfungsordnung (PO), ob es einen 'Joker / Freiversuch', eine 'Mündliche Ergänzungsprüfung' nach dem Drittversuch oder eine Frist für die Pflichtwiederholung gibt.",
      "Im Semester deines Drittversuchs wird der restliche Studienplan radikal auf max. 10–15 ECTS (vorzugsweise Labor/Seminar ohne Klausur am selben Tag) reduziert.",
      "Geh zwingend in die Klausureinsicht des Zweitversuchs und nimm Kontakt zur Fachschaft (Altklausuren-Archiv) sowie zur Studienfachberatung auf.",
    ],
    content: [
      "Gestern kamen die Ergebnisse aus der Nachschreibeklausur in Thermodynamik / Technische Mechanik und ich bin leider mit 36% durch den Zweitversuch gefallen. Jetzt steht der Drittversuch (letzter Versuch vor der Exmatrikulation) an und mir geht ordentlich die Muffe.",
      "Sollte man den Drittversuch direkt im nächsten Prüfungszeitraum schreiben, solange der Stoff noch frisch ist, oder lieber ein Semester warten, in dem die Vorlesung und die Übungen nochmal regulär stattfinden? Und wie baue ich meinen Studienplan um, ohne den Faden komplett zu verlieren?",
    ],
    replies: [
      {
        id: "r-dritt-1",
        author: {
          name: "Robin K.",
          handle: "@robin_fs_masch",
          role: "Fachschaftsrat & Prüfungsausschuss-Vertreter",
          university: "TU Dortmund / RUB",
          avatarInitials: "RK",
          badge: "Top-Antwort • Prüfungsausschuss-Erfahrung",
        },
        createdAt: "2026-10-01T21:35:00Z",
        upvotes: 79,
        isAcceptedAnswer: true,
        content: [
          "Tief durchatmen – ein Drittversuch in Thermo, TM oder HM kommt im Ingenieurstudium viel häufiger vor, als darüber geredet wird, und über 85% bestehen ihn, wenn sie systematisch vorgehen!",
          "Schritt 1 (Prüfungsordnung checken): Lies sofort in deiner PO nach, ob du für den Drittversuch zwangsangemeldet wirst oder ob du dich selbst anmelden musst. Wenn du dich selbst anmelden darfst: Schreib den Drittversuch NICHT überstürzt 4 Wochen später im Nachschreibetermin, wenn dir grundlegendes Verständnis fehlt! Warte lieber auf das Semester, in dem die Vorlesung + Tutorien regulär laufen. Prüfe außerdem in der PO, ob dir im Falle eines Nichtbestehens eine 'Mündliche Ergänzungsprüfung (MEP)' zum Erreichen einer 4,0 zusteht.",
          "Schritt 2 (Studienplan für das Drittversuchs-Semester): Behandle dieses eine Modul im nächsten Semester so, als hätte es 15 ECTS! Nimm maximal 1–2 leichte Wahlmodule, ein Labor oder ein AfK-Fach dazu, deren Prüfungen mindestens 2 Wochen Abstand zu deinem Drittversuch haben. Und geh zu 100% in die Klausureinsicht deines Zweitversuchs, um zu sehen, an welchem Aufgabentyp die Punkte gefehlt haben.",
        ],
      },
    ],
  },
  {
    slug: "tu-berlin-wirtschaftsingenieurwesen-technische-studienrichtung-wahl",
    title:
      "TU Berlin Wirtschaftsingenieurwesen: Welche technische Studienrichtung (IT, Logistik, Maschinenbau, Energie) hat das beste Aufwand-Karriere-Verhältnis?",
    metaTitle:
      "TU Berlin Wirtschaftsingenieurwesen Erfahrungen: Technische Studienrichtung wählen | Forum",
    metaDescription:
      "Erfahrungsberichte zum Wirtschaftsingenieurwesen an der TU Berlin: Vergleich der technischen Studienrichtungen Informationstechnik, Logistik, Maschinenbau und Energie.",
    category: "Hochschulen & Studiengänge",
    universityTag: "TU Berlin",
    relatedUniSlug: "tu-berlin-wirtschaftsingenieurwesen",
    tags: [
      "TU Berlin",
      "Wirtschaftsingenieurwesen",
      "Technische Studienrichtung",
      "Logistik",
      "Informationstechnik",
    ],
    author: {
      name: "paul_tub",
      handle: "@paul_wing_berlin",
      role: "B.Sc. Wirtschaftsingenieurwesen",
      university: "TU Berlin",
      semester: "2. Fachsemester",
      avatarInitials: "PB",
    },
    createdAt: "2026-10-04T11:30:00Z",
    lastActivityAt: "2026-10-15T17:20:00Z",
    views: 1980,
    upvotes: 43,
    isSolved: true,
    summaryTldr: [
      "An der TU Berlin entscheidet die Wahl der Technischen Studienrichtung über rund ein Drittel der gesamten ECTS und prägt das Profil für den Master und Berufseinstieg.",
      "'Informationstechnik / IuK' und 'Logistik' bieten in Berlin/DACH die besten Einstiegschancen in Tech-Konzernen, Beratungen und Supply-Chain-Analytics.",
      "Da Module über mehrere Fakultäten (Fakultät VII + Fakultät IV/V) verteilt sind, müssen Vorlesungs- und Klausurüberschneidungen frühzeitig im Semesterplan abgeglichen werden.",
    ],
    content: [
      "Hallo an alle TU-Berliner! Ich studiere Wirtschaftsingenieurwesen und muss mich demnächst endgültig für meine Technische Studienrichtung entscheiden. Zur Auswahl stehen bei mir vor allem Informationstechnik (IuK), Logistik oder klassischer Maschinenbau.",
      "Wie unterscheiden sich die Studienrichtungen an der TU Berlin hinsichtlich Klausurenhärte, Überschneidungen mit den BWL/VWL-Modulen der Fakultät VII und den späteren Jobchancen in Berlin bzw. deutschlandweit?",
    ],
    replies: [
      {
        id: "r-tub-1",
        author: {
          name: "Antonia R.",
          handle: "@antonia_tub_msc",
          role: "M.Sc. Wirtschaftsingenieurwesen (TU Berlin)",
          university: "TU Berlin",
          semester: "4. Semester M.Sc.",
          avatarInitials: "AR",
          badge: "Top-Antwort • TU Berlin",
        },
        createdAt: "2026-10-04T16:15:00Z",
        upvotes: 34,
        isAcceptedAnswer: true,
        content: [
          "Ich habe an der TU Berlin im Bachelor Logistik/Verkehrswesen und im Master Informationstechnik & Operations Research vertieft. Vom Aufwand-Ertrags-Verhältnis her sind Logistik und Informationstechnik (IuK) an der TU Berlin unschlagbar – gerade weil der Berliner Arbeitsmarkt (Startups, Tech, Strategieberatung, Bahn, Zalando, Siemens Energy) extrem stark auf IT-Product-Management und Supply Chain Analytics ausgerichtet ist.",
          "Worauf du an der TU Berlin extrem achten musst: Weil unsere BWL/VWL-Module an der Fakultät VII laufen und deine Technik-Module an Fakultät IV (Informatik/Elektrotechnik) oder Fakultät V (Verkehrs- und Maschinensysteme), wissen die Prüfungsämter oft nichts von den Klausurterminen der jeweils anderen Fakultät! Plane deine Wahlpflichtmodule in MOSES / MTS deshalb immer für 2 Semester im Voraus.",
        ],
      },
    ],
  },
  {
    slug: "bachelorarbeit-masterarbeit-anmelden-fehlende-ects-voraussetzungen",
    title:
      "Ab wann Bachelorarbeit / Masterarbeit anmelden? (120 ECTS / 60 ECTS Hürde & externe Abschlussarbeit im Unternehmen)",
    metaTitle:
      "Bachelorarbeit & Masterarbeit anmelden: ECTS-Voraussetzungen & Tipps | Forum",
    metaDescription:
      "Wie viele ECTS braucht man zur Anmeldung der Bachelorarbeit (120 ECTS) oder Masterarbeit (60 ECTS)? Tipps für externe Abschlussarbeiten im Unternehmen.",
    category: "Modulhandbuch & Prüfungsordnung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Bachelorarbeit",
      "Masterarbeit",
      "ECTS Voraussetzungen",
      "Externe Thesis",
      "Prüfungsordnung",
    ],
    author: {
      name: "Chiara B.",
      handle: "@chiara_thesis",
      role: "B.Sc. Maschinenbau / Fahrzeugtechnik",
      university: "Uni Stuttgart",
      semester: "5. Fachsemester",
      avatarInitials: "CB",
    },
    createdAt: "2026-10-06T09:45:00Z",
    lastActivityAt: "2026-10-16T19:05:00Z",
    views: 2760,
    upvotes: 59,
    isSolved: true,
    summaryTldr: [
      "Die meisten deutschen Prüfungsordnungen verlangen mindestens 110–120 ECTS für die Anmeldung der Bachelorarbeit bzw. 50–60 ECTS (plus ggf. das Fachlabor) für die Masterarbeit.",
      "Wichtig: Es zählen zum Zeitpunkt der offiziellen Anmeldung nur bereits im System VERBUCHTE Credits – eine geschriebene, aber noch nicht korrigierte Klausur reicht dem Prüfungsamt meist nicht!",
      "Für eine externe Abschlussarbeit in der Industrie (z.B. Porsche, Mercedes, Bosch, BMW) muss zwingend vorab ein betreuender Professor am eigenen Institut als Erstprüfer zugesagt haben.",
    ],
    content: [
      "Hallo zusammen, ich habe eine Zusage für eine externe Bachelorarbeit bei einem Automobilhersteller in Süddeutschland ab April. Jetzt habe ich in meiner Prüfungsordnung gesehen, dass man zur offiziellen Anmeldung der Thesis mindestens 120 ECTS (bzw. alle Grundlagenmodule der ersten 4 Semester) nachweisen muss.",
      "Ich habe aktuell 104 ECTS auf dem Konto und schreibe im Februar/März noch 4 Klausuren (zusammen 24 ECTS). Was passiert, wenn die Korrektur einer Februar-Klausur bis Ende April dauert – kann ich die Thesis im Unternehmen trotzdem am 1. April starten?",
    ],
    replies: [
      {
        id: "r-thesis-1",
        author: {
          name: "Hendrik L.",
          handle: "@hendrik_stuttgart",
          role: "Wissenschaftlicher Mitarbeiter (Lehrstuhl)",
          university: "Universität Stuttgart",
          avatarInitials: "HL",
          badge: "Top-Antwort • Wiss. Mitarbeiter",
        },
        createdAt: "2026-10-06T13:50:00Z",
        upvotes: 46,
        isAcceptedAnswer: true,
        content: [
          "Als WiMi betreue ich regelmäßig externe Abschlussarbeiten bei Mercedes, Porsche und Bosch und kenne genau dieses Problem! Das Prüfungsamt schaut knallhart auf den Kontostand im Campus-System am Tag der Anmeldung: Solange dort 104 statt 120 ECTS stehen, nimmt das Prüfungsamt den Anmeldebogen nicht an.",
          "Aber es gibt zwei gängige Lösungen: 1) Sprich sofort mit den Lehrstühlen deiner Februar-Klausuren! Fast jeder Lehrstuhl bietet eine 'vorgezogene Korrektur' an, wenn du per Bescheinigung nachweist, dass du die Note/ECTS dringend für die Anmeldung deiner Abschlussarbeit oder den Masterübertritt brauchst. 2) In vielen Unternehmen startest du deinen Vertrag am 1. April zunächst mit einer 4- bis 6-wöchigen Einarbeitungs-/Vorpraktikumsphase, und die offizielle hochschulseitige Anmeldung der 5-/6-monatigen Bearbeitungszeit erfolgt erst Ende April/Anfang Mai, sobald deine 120 ECTS verbucht sind. Kläre das aber unbedingt vorher transparent mit deinem betreuenden WiMi an der Uni ab!",
        ],
      },
    ],
  },
  {
    slug: "rub-bochum-maschinenbau-schwerpunkt-automatisierungstechnik-erfahrungen",
    title:
      "RUB Bochum Maschinenbau: Welcher Schwerpunkt (Automatisierungstechnik vs. Energie-/Verfahrenstechnik) lohnt sich mehr?",
    metaTitle:
      "RUB Bochum Maschinenbau Erfahrungen: Schwerpunkte & Studienplan | Forum",
    metaDescription:
      "Erfahrungen zum Maschinenbau-Studium an der Ruhr-Universität Bochum (RUB): Vergleich der Schwerpunkte Konstruktions-/Automatisierungstechnik, Werkstoffengineering und Energie.",
    category: "Hochschulen & Studiengänge",
    universityTag: "RUB Bochum",
    relatedUniSlug: "rub-bochum-maschinenbau",
    tags: [
      "RUB Bochum",
      "Ruhr-Universität Bochum",
      "Maschinenbau",
      "Automatisierungstechnik",
      "Studienverlaufsplan",
    ],
    author: {
      name: "Dennis K.",
      handle: "@dennis_rub_mb",
      role: "B.Sc. Maschinenbau",
      university: "RUB Bochum",
      semester: "4. Fachsemester",
      avatarInitials: "DK",
    },
    createdAt: "2026-10-08T14:20:00Z",
    lastActivityAt: "2026-10-16T22:00:00Z",
    views: 1840,
    upvotes: 39,
    isSolved: true,
    summaryTldr: [
      "An der Ruhr-Universität Bochum (RUB) wählt man im Maschinenbau frühzeitig seine Vertiefungsrichtung – 'Konstruktions- und Automatisierungstechnik' sowie 'Werkstoff- und Microengineering' genießen einen exzellenten Ruf.",
      "Die Wahlpflichtmodule innerhalb des gewählten Schwerpunkts sollten wegen des WiSe/SoSe-Turnus mindestens 2 Semester im Voraus geplant werden.",
      "Über die Universitätsallianz Ruhr (UA Ruhr: RUB Bochum, TU Dortmund, Uni Duisburg-Essen) lassen sich im Master zudem spannende Nachbarmodule einbringen.",
    ],
    content: [
      "Glück auf zusammen! Ich bin im 4. Semester Maschinenbau an der RUB Bochum und stehe vor der endgültigen Schwerpunktsetzung. Mich interessieren vor allem Konstruktions- und Automatisierungstechnik sowie Strömungsmechanik/Simulation.",
      "Wie sind eure Erfahrungen an der Fakultät für Maschinenbau in Bochum bezüglich Prüfungsanspruch, Laborplätzen und den Wahlpflichtkatalogen?",
    ],
    replies: [
      {
        id: "r-rub-1",
        author: {
          name: "Fabian T.",
          handle: "@fabian_rub_msc",
          role: "M.Sc. Maschinenbau (RUB Bochum)",
          university: "RUB Bochum",
          semester: "3. Semester M.Sc.",
          avatarInitials: "FT",
          badge: "Top-Antwort • RUB Insider",
        },
        createdAt: "2026-10-08T18:10:00Z",
        upvotes: 31,
        isAcceptedAnswer: true,
        content: [
          "Konstruktions- und Automatisierungstechnik an der RUB ist top betreut, besonders wenn du Richtung Robotik, Regelungstechnik oder vernetzte Produktionssysteme gehen willst. Achte im RUB-Modulhandbuch darauf, dass manche Vertiefungsmodule im 5. und 6. Semester nur im Wintersemester gelesen werden.",
          "Ein Geheimtipp für alle Bochumer und Dortmunder Studierenden: Durch die Universitätsallianz Ruhr (UA Ruhr) kannst du im Wahlpflichtbereich auch ausgewählte Module der TU Dortmund (nur 15 Minuten mit der S1 entfernt!) belegen und dir anrechnen lassen.",
        ],
      },
    ],
  },
  {
    slug: "uni-stuttgart-fahrzeugtechnik-maschinenbau-spezialisierungsfaecher-automotive",
    title:
      "Uni Stuttgart Fahrzeug- & Motorentechnik / Maschinenbau: Beste Spezialisierungsfächer für Einstieg bei Porsche, Mercedes & Bosch?",
    metaTitle:
      "Uni Stuttgart Fahrzeugtechnik & Maschinenbau Erfahrungen: Spezialisierungsfächer | Forum",
    metaDescription:
      "Erfahrungsberichte zur Universität Stuttgart (Maschinenbau & FMT): Welche Spezialisierungsfächer im Master öffnen die Türen für R&D bei Porsche, Mercedes-Benz und Bosch?",
    category: "Hochschulen & Studiengänge",
    universityTag: "Uni Stuttgart",
    relatedUniSlug: "uni-stuttgart-fahrzeugtechnik",
    tags: [
      "Uni Stuttgart",
      "Fahrzeugtechnik",
      "Maschinenbau",
      "Spezialisierungsfächer",
      "Automotive R&D",
    ],
    author: {
      name: "Marc V.",
      handle: "@marc_fmt_stuttgart",
      role: "M.Sc. Fahrzeug- und Motorentechnik",
      university: "Universität Stuttgart",
      semester: "1. Fachsemester M.Sc.",
      avatarInitials: "MV",
    },
    createdAt: "2026-10-10T10:00:00Z",
    lastActivityAt: "2026-10-17T09:15:00Z",
    views: 2490,
    upvotes: 52,
    isSolved: true,
    summaryTldr: [
      "An der Universität Stuttgart müssen im Master zwei Spezialisierungsrichtungen (jeweils mit Kern- und Ergänzungsfächern) präzise nach Prüfungsordnung kombiniert werden.",
      "Für den Einstieg in die Stuttgarter Automotive- & Hightech-Industrie sind 'Kraftfahrzeugmechatronik / Elektrische Antriebe' und 'Automatisiertes & Vernetztes Fahren / Regelungstechnik' aktuell die gefragtesten Profile.",
      "Industriepraktikum (Fachpraktikum) und Studienarbeit frühzeitig takten, da diese oft Voraussetzung für die Anmeldung der Masterarbeit sind.",
    ],
    content: [
      "Servus nach Vaihingen! Ich starte jetzt meinen Master an der Uni Stuttgart (FMT / Maschinenbau) und stelle mir gerade meine zwei Spezialisierungsfächer aus dem Modulhandbuch zusammen.",
      "Welche Kombination aus Kern- und Ergänzungsfächern habt ihr gewählt, um einerseits nicht an den schwersten Klausuren zu verzweifeln und andererseits optimal für Werkstudentenstellen und den Berufseinstieg im Raum Stuttgart (Porsche, Mercedes-Benz, Bosch, Vector) aufgestellt zu sein?",
    ],
    replies: [
      {
        id: "r-stgt-1",
        author: {
          name: "Lukas E.",
          handle: "@lukas_vaihingen",
          role: "Entwicklungsingenieur E-Mobility (Uni Stuttgart Alumni)",
          university: "Universität Stuttgart",
          avatarInitials: "LE",
          badge: "Top-Antwort • Automotive R&D",
        },
        createdAt: "2026-10-10T14:40:00Z",
        upvotes: 44,
        isAcceptedAnswer: true,
        content: [
          "In Vaihingen führt heute fast kein Weg mehr an der Kombination aus Mechatronik/Software und Elektrischen Antrieben vorbei! Während früher Verbrennungsmotoren + Karosseriebau der Klassiker war, suchen Bosch (Abstatt/Schwieberdingen), Porsche (Weissach) und Mercedes (Sindelfingen/Untertürkheim) fast ausschließlich Leute, die Fahrzeugdynamik/Antriebsstrang mit Regelungstechnik, Embedded Software oder ADAS-Algorithmen verbinden können.",
          "Wichtiger Hinweis zur Stuttgarter Prüfungsordnung: Achte bei deinen beiden Spezialisierungsfächern penibel auf die Zuordnung von 'Kernfach mit 6 LP', 'Ergänzungsfach' und 'Praktikumsmodul (APMB)'. Lade dir das C@MPUS-Modulhandbuch am besten als PDF in KarriereBuch hoch, damit dir keine LP-Unterdeckung in einer der beiden Säulen passiert!",
        ],
      },
    ],
  },
  {
    slug: "bafoeg-leistungsnachweis-4-semester-wie-viele-ects-formblatt-5",
    title:
      "BAföG Leistungsnachweis nach dem 4. Semester (Formblatt 5): Wie viele ECTS braucht man (90 vs. 120 ECTS) und was tun, wenn Punkte fehlen?",
    metaTitle:
      "BAföG Leistungsnachweis 4. Semester (Formblatt 5): Wie viele ECTS? | Forum",
    metaDescription:
      "Alles zum BAföG Leistungsnachweis nach § 48 BAföG (Formblatt 5): Wie viele ECTS braucht man nach dem 4. Semester und wie lässt sich ein Aufschub beantragen?",
    category: "ECTS & Semesterplanung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "BAföG",
      "Formblatt 5",
      "Leistungsnachweis",
      "4. Semester ECTS",
      "Studienverlaufsplan",
    ],
    author: {
      name: "Finn L.",
      handle: "@finn_bafoeg",
      role: "B.Sc. Maschinenbau",
      university: "TU Dortmund / NRW",
      semester: "4. Fachsemester",
      avatarInitials: "FL",
    },
    createdAt: "2026-10-11T11:20:00Z",
    lastActivityAt: "2026-10-19T18:10:00Z",
    views: 5430,
    upvotes: 126,
    isPinned: true,
    isSolved: true,
    summaryTldr: [
      "Für die Weiterförderung ab dem 5. Fachsemester verlangt das BAföG-Amt den Leistungsnachweis nach § 48 BAföG (Formblatt 5) über die 'üblichen Leistungen' der ersten 4 Semester.",
      "An den meisten deutschen Fakultäten liegt die Schwelle für das 4. Semester nicht bei vollen 120 ECTS, sondern zwischen 85 und 100 ECTS (ca. 22,5 ECTS pro Semester) – den exakten Wert legt der BAföG-Beauftragte deiner Fakultät fest.",
      "Wichtig: Auch unbenotete Studienleistungen (Labore, Sprachkurse, Soft-Skill-Module) zählen meist voll auf das ECTS-Konto für Formblatt 5!",
    ],
    content: [
      "Hallo zusammen, ich komme jetzt ins 4. Fachsemester und muss demnächst beim Studierendenwerk das berüchtigte Formblatt 5 (Leistungsnachweis nach § 48 BAföG) einreichen, damit mein BAföG ab dem 5. Semester weitergezahlt wird.",
      "Laut Regelstudienzeit hätte man nach 4 Semestern ja 120 ECTS. Ich werde Ende des 4. Semesters aber realistisch bei ca. 92 ECTS landen, weil ich Technische Mechanik II und eine Mathe-Klausur geschoben habe. Reichen ~90 ECTS für Formblatt 5 aus, oder streicht das Amt sofort die Förderung?",
    ],
    replies: [
      {
        id: "r-bafoeg-1",
        author: {
          name: "Sarah M.",
          handle: "@sarah_asta_beratung",
          role: "AStA BAföG- & Sozialberatung",
          university: "DACH Studierendenwerk",
          avatarInitials: "SM",
          badge: "Top-Antwort • AStA-Beratung",
        },
        createdAt: "2026-10-11T15:05:00Z",
        upvotes: 94,
        isAcceptedAnswer: true,
        content: [
          "Entwarnung: Fast keine technische Fakultät in Deutschland verlangt für das Formblatt 5 nach dem 4. Semester die vollen 120 ECTS! In den Ingenieurwissenschaften und der Informatik liegt die offizielle 'Üblichkeitsgrenze' der Fakultäten nach dem 4. Semester meistens bei 80 bis 96 ECTS (oft exakt 90 ECTS).",
          "Mein dringender Tipp für deine Semesterplanung im 4. Semester: 1) Schau auf der Webseite deines Prüfungsausschusses / BAföG-Beauftragten nach der exakten ECTS-Tabelle für deinen Studiengang. 2) Wenn dir Ende des 4. Semesters noch 5–10 ECTS auf diese Schwelle fehlen, belege im 4. Semester gezielt Module, deren Punkte schnell verbucht werden (z.B. Außerfachliche Kompetenz, Blockseminare, Sprachkurse oder Labore). 3) Durch die BAföG-Reform (Flexibilitätssemester) gibt es zudem deutlich mehr Spielraum – nutze unseren ECTS-Rechner unter /rechner, um deinen aktuellen Puffer auszurechnen!",
        ],
      },
    ],
  },
  {
    slug: "180-ects-bachelor-auf-90-ects-master-300-ects-regel-auflagen",
    title:
      "Mit 180-ECTS-Bachelor in einen 90-ECTS-Master: Wie funktioniert die 300-ECTS-Regel (Auflagenmodule vs. Praxissemester)?",
    metaTitle:
      "180 ECTS Bachelor auf 90 ECTS Master: 300-ECTS-Regel & Auflagen | Forum",
    metaDescription:
      "Wechsel von einem 6-semestrigen Bachelor (180 ECTS) in einen 3-semestrigen Master (90 ECTS): Wie holt man die fehlenden 30 ECTS für die 300-ECTS-Bologna-Regel nach?",
    category: "Modulhandbuch & Prüfungsordnung",
    universityTag: "Allgemein (DACH)",
    tags: [
      "300 ECTS Regel",
      "180 ECTS Bachelor",
      "90 ECTS Master",
      "Auflagenmodule",
      "Master Zulassung",
    ],
    author: {
      name: "Bastian K.",
      handle: "@basti_bsc_180",
      role: "B.Sc. Informatik / Maschinenbau",
      university: "TU Dortmund / FH Dortmund",
      semester: "6. Fachsemester",
      avatarInitials: "BK",
    },
    createdAt: "2026-10-12T10:30:00Z",
    lastActivityAt: "2026-10-19T14:25:00Z",
    views: 3820,
    upvotes: 84,
    isSolved: true,
    summaryTldr: [
      "Ein Masterabschluss erfordert im europäischen Hochschulraum insgesamt 300 ECTS (Bachelor + Master zusammen).",
      "Wer mit 180 ECTS (6 Semester Bachelor) in einen 90-ECTS-Master (3 Semester) startet, kommt auf 270 ECTS und muss bis zur Anmeldung der Masterarbeit 30 ECTS Zusatzleistungen (Brückenkurse / Angleichungsstudium / Praxisprojekt) erbringen.",
      "Viele Universitäten erlauben es, bereits im 6. Bachelorsemester bis zu 15–30 Master-Vorzugsmodule oder ein Industriepraktikum anzurechnen.",
    ],
    content: [
      "Ich schließe meinen Bachelor mit 180 ECTS (6 Semester) ab und möchte jetzt in einen Master wechseln, der laut Prüfungsordnung auf 90 ECTS (3 Semester) ausgelegt ist. In den Zulassungsbedingungen steht, dass man für den Masterabschluss insgesamt 300 ECTS benötigt.",
      "Wie läuft das in der Praxis mit den fehlenden 30 ECTS ab? Bekommt man vom Prüfungsausschuss feste Bachelor-Klausuren als Auflage zugewiesen, oder darf man sich die 30 ECTS frei aus dem Modulhandbuch aussuchen?",
    ],
    replies: [
      {
        id: "r-300ects-1",
        author: {
          name: "Prof.-Ass. Markus H.",
          handle: "@markus_pa_vorsitz",
          role: "Studienkoordinator Masterzulassung",
          university: "DACH Universität",
          avatarInitials: "MH",
          badge: "Top-Antwort • Zulassungsausschuss",
        },
        createdAt: "2026-10-12T14:50:00Z",
        upvotes: 67,
        isAcceptedAnswer: true,
        content: [
          "Im Zulassungsbescheid wird unterschieden zwischen fachlichen Auflagen (falls dir aus deinem Bachelor z.B. Höhere Mathematik III oder Regelungstechnik fehlt) und dem allgemeinen 30-ECTS-Brückenkontingent für die 300-ECTS-Marke.",
          "An den meisten Hochschulen kannst du die 30 Differenz-ECTS über ein 'Angleichungssemester' aus dem regulären Wahlpflichtkatalog oder über ein einschlägiges 20-wöchiges Industriepraktikum + Projektarbeit abdecken. Wichtig für deinen Studienverlaufsplan: Prüfe unbedingt, ob die 30 Auflagen-ECTS bereits VOR Anmeldung der Masterarbeit oder erst bis zum Ende des Studiums verbucht sein müssen!",
        ],
      },
    ],
  },
  {
    slug: "tu-darmstadt-maschinenbau-informatik-pflichtmodule-klausuren-erfahrungen",
    title:
      "TU Darmstadt Maschinenbau & Informatik: Welche Grundlagenmodule im 1.–3. Semester sind die größten Siebklausuren?",
    metaTitle:
      "TU Darmstadt Maschinenbau & Informatik Erfahrungen: Klausuren & Studienplan | Forum",
    metaDescription:
      "Erfahrungsberichte zur TU Darmstadt (Maschinenbau, Informatik, Wing): Wie plant man TM I–III, MM I–II, Mathe und FOP im 1. bis 4. Semester?",
    category: "Hochschulen & Studiengänge",
    universityTag: "TU Darmstadt",
    relatedUniSlug: "tu-darmstadt-maschinenbau-informatik",
    tags: [
      "TU Darmstadt",
      "Maschinenbau",
      "Informatik",
      "TUCaN",
      "Studien- und Prüfungsplan",
    ],
    author: {
      name: "Yannick S.",
      handle: "@yannick_tud_mb",
      role: "B.Sc. Maschinenbau",
      university: "TU Darmstadt",
      semester: "2. Fachsemester",
      avatarInitials: "YS",
    },
    createdAt: "2026-10-13T09:15:00Z",
    lastActivityAt: "2026-10-19T19:40:00Z",
    views: 2280,
    upvotes: 48,
    isSolved: true,
    summaryTldr: [
      "An der TU Darmstadt zählen im Maschinenbau vor allem Technische Mechanik I–III (TM) und Maschinenelemente & Mechatronik (MM I–II) sowie in der Informatik FOP, Algorithmen und Mathematik zu den zeitintensivsten Modulen.",
      "Die APB (Allgemeine Prüfungsbestimmungen) der TU Darmstadt erlauben klare Wiederholungsregeln, erfordern aber gute TUCaN-Prüfungsplanung zwischen Frühjahrs- und Herbstterminen.",
    ],
    content: [
      "Gude zusammen! Ich bin im 2. Semester an der TU Darmstadt (Lichtwiese) und plane gerade meine Klausuren für dieses und nächstes Semester in TUCaN.",
      "Welche Fächer sollte man an der TU Darmstadt auf keinen Fall in derselben Klausurenwoche kombinieren, und wann fängt man am besten mit den Advanced Design Projects (ADP) bzw. Wahlpflichtbereichen an?",
    ],
    replies: [
      {
        id: "r-tuda-1",
        author: {
          name: "Nils R.",
          handle: "@nils_lichtwiese",
          role: "M.Sc. Mechanical and Process Engineering",
          university: "TU Darmstadt",
          semester: "2. Semester M.Sc.",
          avatarInitials: "NR",
          badge: "Top-Antwort • TU Darmstadt",
        },
        createdAt: "2026-10-13T13:20:00Z",
        upvotes: 37,
        isAcceptedAnswer: true,
        content: [
          "An der Lichtwiese gilt: Unterschätze niemals den Lernaufwand für MM I/II (Maschinenelemente & Mechatronik) und Thermodynamik parallel zu TM II/III! Nutze den Vorteil an der TU Darmstadt, dass fast alle Grundlagenklausuren sowohl am Ende des Wintersemesters als auch am Ende des Sommersemesters angeboten werden. Wenn du 5 große Klausuren im selben Semester hast, schreibe 3 im Haupttermin und lege dir 1–2 gezielt in das Folgesemester, nachdem du im Studien- und Prüfungsplan geprüft hast, dass keine harte Voraussetzung für dein PDP/ADP blockiert wird.",
        ],
      },
    ],
  },
  {
    slug: "eth-zuerich-basispruefung-maschinenbau-informatik-blockpruefung-tipps",
    title:
      "ETH Zürich Basisprüfung (D-MAVT & D-INFK): Wie überlebt man den Prüfungsblock im 1. Jahr und plant die Kernfächer?",
    metaTitle:
      "ETH Zürich Basisprüfung bestehen (Maschinenbau D-MAVT & Informatik D-INFK) | Forum",
    metaDescription:
      "Erfahrungen zur Basisprüfung und Blockprüfung an der ETH Zürich: Lernstrategie für Analysis, Lineare Algebra, Mechanik und Informatik im 1. Studienjahr.",
    category: "Hochschulen & Studiengänge",
    universityTag: "ETH Zürich",
    relatedUniSlug: "eth-zuerich-maschinenbau-informatik",
    tags: [
      "ETH Zürich",
      "Basisprüfung",
      "Blockprüfung",
      "D-MAVT",
      "D-INFK",
      "Schweiz Studium",
    ],
    author: {
      name: "Loris B.",
      handle: "@loris_ethz",
      role: "B.Sc. Maschineningenieurwissenschaften (D-MAVT)",
      university: "ETH Zürich",
      semester: "1. Studienjahr",
      avatarInitials: "LB",
    },
    createdAt: "2026-10-14T12:00:00Z",
    lastActivityAt: "2026-10-19T20:15:00Z",
    views: 3190,
    upvotes: 74,
    isSolved: true,
    summaryTldr: [
      "An der ETH Zürich wird die Basisprüfung als gewichteter Prüfungsblock gewertet: Eine schwächere Note (z.B. 3,5) kann durch eine starke Note in einem hoch gewichteten Fach (z.B. Analysis I/II oder Mechanik mit 5,0+) kompensiert werden, solange der Blockschnitt ≥ 4,0 (Schweizer Notenskala 1–6) liegt.",
      "Seit der Aufteilung in Basisprüfungsblock 1 (Winter) und Block 2 (Sommer) in vielen Departementen ist eine präzise Lernplanung in der vorlesungsfreien Zeit (Juni/Juli) entscheidend.",
    ],
    content: [
      "Hoi zäme! Ich studiere im ersten Jahr am D-MAVT (bzw. Kollegen am D-INFK) an der ETH Zürich. Das System mit den Prüfungsblöcken in der Basisprüfung und der Schweizer Notenskala (4,0 = bestanden, 6,0 = Bestnote) setzt einen ordentlich unter Druck.",
      "Wie gewichtet ihr euren Lernaufwand zwischen den hochdotierten ECTS-Fächern (Analysis, Mechanik, Lineare Algebra) und kleineren Fächern im Block?",
    ],
    replies: [
      {
        id: "r-ethz-1",
        author: {
          name: "Severin M.",
          handle: "@severin_mavt_eth",
          role: "M.Sc. Robotics, Systems and Control (ETH)",
          university: "ETH Zürich",
          semester: "2. Semester M.Sc.",
          avatarInitials: "SM",
          badge: "Top-Antwort • VSETH / AMIV Tipp",
        },
        createdAt: "2026-10-14T16:45:00Z",
        upvotes: 59,
        isAcceptedAnswer: true,
        content: [
          "Der häufigste Fehler im Basisjahr an der ETH: Zu lange mit den alten Prüfungen aus der AMIV-/VIS-Prüfungssammlung warten! Lade dir schon ab November/April die Altklausuren der letzten 8 Jahre herunter. Da bei der Blockprüfung an der ETH jede Note exakt mit ihren KP (Kreditpunkten / ECTS) im Block gewichtet wird, sind Analysis I/II und Mechanik I/II deine wichtigsten Hebel: Eine 5,0 in einem 8-KP-Fach rettet dir im Block problemlos eine 3,25 in einem 3-KP-Fach!",
        ],
      },
    ],
  },
  {
    slug: "tu-wien-steop-studieneingangsphase-ects-voraussetzungen-planen",
    title:
      "TU Wien STEOP (Studieneingangs- und Orientierungsphase): Welche Module darf man vor Abschluss der STEOP vorziehen?",
    metaTitle:
      "TU Wien STEOP Erfahrungen & Studienplan: Welche LVA vorziehen? | Forum",
    metaDescription:
      "Alles zur STEOP (Studieneingangs- und Orientierungsphase) an der TU Wien: 22-ECTS-Vorzugsregel, TISS-Anmeldung und Studienverlaufsplan für Maschinenbau & Informatik.",
    category: "Hochschulen & Studiengänge",
    universityTag: "TU Wien",
    relatedUniSlug: "tu-wien-maschinenbau-informatik",
    tags: [
      "TU Wien",
      "STEOP",
      "TISS",
      "Studienplan Österreich",
      "ECTS Voraussetzungen",
    ],
    author: {
      name: "Matthias W.",
      handle: "@matthias_tuwien",
      role: "B.Sc. Maschinenbau / Informatik",
      university: "TU Wien",
      semester: "1. Semester",
      avatarInitials: "MW",
    },
    createdAt: "2026-10-15T10:10:00Z",
    lastActivityAt: "2026-10-19T21:05:00Z",
    views: 2340,
    upvotes: 51,
    isSolved: true,
    summaryTldr: [
      "An der TU Wien blockiert eine noch nicht vollständig abgeschlossene STEOP die unbegrenzte Anmeldung für Lehrveranstaltungen ab dem 3. Semester.",
      "Solange eine STEOP-Prüfung noch offen ist, dürfen im Regelfall maximal 22 ECTS aus dem weiteren Studienplan vorgezogen werden.",
      "Deshalb im 1. und 2. Semester alle STEOP-LVAs (VO/UE/VU) im TISS auf Priorität 1 setzen!",
    ],
    content: [
      "Servus aus Wien! Ich bin im 1. Semester an der TU Wien und versuche gerade im TISS durchzublicken, welche Lehrveranstaltungen (VO, UE, VU) im 2. Semester gesperrt sind, falls mir aus dem 1. Semester noch eine einzige STEOP-Prüfung fehlt.",
      "Stimmt es, dass man vor Abschluss der STEOP nur 22 ECTS vorziehen darf, und wie plant man das am besten, um kein ganzes Jahr bei aufbauenden Laborübungen zu verlieren?",
    ],
    replies: [
      {
        id: "r-tuw-1",
        author: {
          name: "Clemens H.",
          handle: "@clemens_htuwien",
          role: "Dipl.-Ing. Studium Maschinenbau (TU Wien)",
          university: "TU Wien",
          semester: "3. Semester Master",
          avatarInitials: "CH",
          badge: "Top-Antwort • Fachschaft TU Wien",
        },
        createdAt: "2026-10-15T14:30:00Z",
        upvotes: 42,
        isAcceptedAnswer: true,
        content: [
          "Ja, die STEOP-Kette an der TU Wien ist knallhart im TISS hinterlegt! Solange deine STEOP nicht komplett positiv absolviert ist, kannst du darüber hinaus maximal 22 ECTS aus den Folgesemestern absolvieren. Sobald das 22-ECTS-Kontingent voll ist, blockiert TISS jede weitere Prüfungsanmeldung.",
          "Mein Tipp: Schau im PDF-Studienplan der TU Wien ganz genau nach, welche Module den STEOP-Vermerk tragen, und erledige diese im Jänner/Februar bzw. beim ersten Nachtermin im März. Für die 22 Vorzugs-ECTS nimmst du am besten Vorlesungen (VO) aus dem 2. Semester mit, deren Übungen (UE) nicht sofort platzbeschränkt sind.",
        ],
      },
    ],
  },
  {
    slug: "klausureinsicht-punkte-holen-widerspruch-bestehensgrenze-tipps",
    title:
      "1 bis 3 Punkte zum Bestehen (4,0) fehlen: Wie holt man in der Klausureinsicht noch die fehlenden Punkte heraus?",
    metaTitle:
      "Klausureinsicht Tipps: Fehlende Punkte zum Bestehen (4,0) holen | Forum",
    metaDescription:
      "Knapp durchgefallen (1 bis 3 Punkte unter der Bestehensgrenze)? Mit dieser Checkliste holst du in der Klausureinsicht an der Uni/FH oft noch die 4,0 heraus.",
    category: "Klausuren & Drittversuch",
    universityTag: "Allgemein (DACH)",
    tags: [
      "Klausureinsicht",
      "Bestehensgrenze",
      "Folgefehler",
      "Klausur bestanden",
      "Studientipps",
    ],
    author: {
      name: "Lukas T.",
      handle: "@lukas_klausur",
      role: "B.Sc. Wirtschaftsingenieurwesen",
      university: "DACH Hochschule",
      semester: "3. Fachsemester",
      avatarInitials: "LT",
    },
    createdAt: "2026-10-16T08:40:00Z",
    lastActivityAt: "2026-10-20T07:50:00Z",
    views: 4870,
    upvotes: 138,
    isPinned: false,
    isSolved: true,
    summaryTldr: [
      "Bei 1 bis 3 fehlenden Punkten zur Bestehensgrenze (4,0) liegt die Erfolgsquote in einer gut vorbereiteten Klausureinsicht bei über 40%.",
      "Prüfe in den ersten 5 Minuten der Einsicht immer zuerst: 1) Additionsfehler auf dem Deckblatt, 2) Übersehene Rückseiten/Zusatzblätter, 3) Nicht gewertete Folgefehler trotz richtigem Lösungsansatz.",
      "Bleibe gegenüber den korrigierenden WiMis sachlich und argumentiere direkt anhand der Musterlösung ('Hier ist die allgemeine Formel korrekt aufgestellt, nur beim Einsetzen in Zeile 3 ist ein Vorzeichenfehler passiert').",
    ],
    content: [
      "Ich habe gerade mein Klausurergebnis in Strömungsmechanik bekommen: 38,5 von 100 Punkten – Bestehensgrenze für die 4,0 lag bei 40,0 Punkten. Es fehlen mir also lächerliche 1,5 Punkte!",
      "Nächste Woche ist die Klausureinsicht (20 Minuten Zeitfenster). Worauf muss man bei der Einsicht achten und wie argumentiert man bei den wissenschaftlichen Mitarbeitern am besten, um noch 1,5 bis 2 Punkte zu finden?",
    ],
    replies: [
      {
        id: "r-einsicht-1",
        author: {
          name: "Dr.-Ing. Patrick V.",
          handle: "@patrick_oberingenieur",
          role: "Ehem. Oberingenieur & Klausurkoordinator",
          university: "TU9 Fakultät Maschinenbau",
          avatarInitials: "PV",
          badge: "Top-Antwort • Korrektor-Perspektive",
        },
        createdAt: "2026-10-16T11:25:00Z",
        upvotes: 112,
        isAcceptedAnswer: true,
        content: [
          "Aus Sicht von jemandem, der über 2.000 Ingenieurklausuren korrigiert hat: Geh zu 100% hin! Bei 1,5 fehlenden Punkten stehen deine Chancen extrem gut, WENN du nicht einfach pauschal um Punkte bettelst ('Können Sie mir bitte 1,5 Punkte schenken?'), sondern dem WiMi einen fachlich dokumentierbaren Grund lieferst, warum er im Bewertungsbogen einen halben Punkt mehr geben darf.",
          "Deine 4-Schritte-Checkliste für die 20 Minuten: 1) Rechne sofort die Teilpunkte jeder Aufgabe und die Gesamtsumme auf dem Deckblatt nach (Additionsfehler passieren bei 400 Klausuren ständig!). 2) Vergleiche deine Ansätze mit der ausliegenden Musterlösung: Wurde ein Folgefehler doppelt bestraft? Wenn du in Teilaufgabe a) einen falschen Wert rausbekommst, in Teilaufgabe b) aber mit diesem falschen Wert die exakt richtige Formel anwendest, stehen dir in b) die vollen Folgefehler-Punkte zu! 3) Suche nach äquivalenten Schreibweisen oder Skizzen am Rand, die der Korrektor beim schnellen Durchblättern übersehen hat. 4) Bleib freundlich und sachlich – kein WiMi hat Lust, dich wegen 1,5 Punkten im Zweitversuch nochmal korrigieren zu müssen, wenn sich fachlich irgendwo 1,5 Teilpunkte begründen lassen!",
        ],
      },
    ],
  },
];

export function getForumThreadBySlug(slug: string): ForumThread | undefined {
  return FORUM_THREADS.find((t) => t.slug === slug);
}

