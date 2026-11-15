export interface UniversitySeoPage {
  slug: string;
  university: string;
  shortUni: string;
  city: string;
  program: string;
  degrees: string[];
  ectsText: string;
  semestersText: string;
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  keyModules: { name: string; ects: number; turnus: string; category: string }[];
  specializations: string[];
  careerPaths: { role: string; salaryRange: string; demand: string }[];
  pitfalls: string[];
  faqs: { question: string; answer: string }[];
}

export const SEO_UNIVERSITIES: UniversitySeoPage[] = [
  {
    slug: "tu-dortmund-maschinenbau",
    university: "Technische Universität Dortmund",
    shortUni: "TU Dortmund",
    city: "Dortmund (NRW)",
    program: "Maschinenbau",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (90 / 120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "TU Dortmund Maschinenbau Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    metaDescription:
      "TU Dortmund Maschinenbau (B.Sc. & M.Sc.) Modulhandbuch online analysieren: Voraussetzungsketten, Wahlkataloge, WiSe/SoSe-Turnus und ECTS-Studienverlaufsplan interaktiv planen.",
    heroBadge: "TU Dortmund • Fakultät Maschinenbau",
    heroTitle: "TU Dortmund Maschinenbau: Modulhandbuch & Studienverlaufsplan",
    heroSubtitle:
      "Visualisiere alle Pflicht- und Wahlpflichtmodule der TU Dortmund als interaktiven Voraussetzungsgraphen. Vermeide Turnus-Fallen zwischen WiSe und SoSe und richte deine Vertiefung auf Top-Industriekarrieren aus.",
    keyModules: [
      { name: "Höhere Mathematik I–III", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen / Pflicht" },
      { name: "Technische Mechanik (Statik, Elastostatik, Dynamik)", ects: 21, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Maschinenelemente & Konstruktionslehre", ects: 16, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Thermodynamik & Strömungsmechanik", ects: 14, turnus: "WiSe", category: "Kernpflicht" },
      { name: "IT in Produktion und Logistik (Master-Profil)", ects: 30, turnus: "WiSe / SoSe", category: "Schwerpunktprofil" },
      { name: "Masterarbeit / Bachelorarbeit Maschinenbau", ects: 30, turnus: "Jedes Semester", category: "Abschluss" },
    ],
    specializations: [
      "IT in Produktion und Logistik",
      "Produktionssystematik & Fertigungstechnik",
      "Werkstofftechnik & Werkstoffprüfung",
      "Maschinentechnik & Konstruktion",
      "Modellierung und Simulation in der Mechanik",
    ],
    careerPaths: [
      { role: "Industrial Data Scientist / Smart Factory Engineer", salaryRange: "62.000 € – 78.000 €", demand: "Sehr hoch" },
      { role: "Robotics & Automation Engineer (R&D)", salaryRange: "60.000 € – 75.000 €", demand: "Sehr hoch" },
      { role: "Simulation & Berechnungsingenieur (FEM/CFD)", salaryRange: "58.000 € – 74.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Wahlpflichtkataloge A und B im Master erfordern exakte ECTS-Kontingente laut Prüfungsordnung.",
      "Einige Vertiefungsmodule werden ausschließlich im Wintersemester (WiSe) gelesen.",
      "Zulassung zur Abschlussarbeit setzt definierte Mindest-ECTS aus den Kernmodulen voraus.",
    ],
    faqs: [
      {
        question: "Kann ich mein offizielles TU Dortmund Maschinenbau Modulhandbuch (PDF) direkt hochladen?",
        answer:
          "Ja! Lade dein aktuelles PDF-Modulhandbuch der TU Dortmund auf der KarriereBuch-Startseite hoch oder starte direkt mit unserem vorinstallierten TU-Dortmund-Datensatz im Workspace.",
      },
      {
        question: "Werden sowohl Bachelor (180 ECTS) als auch Master (90/120 ECTS) unterstützt?",
        answer:
          "Ja, KarriereBuch erkennt automatisch die Regelstudienzeit, Pflichtmodule, Wahlpflichtkataloge und den Startturnus (WiSe oder SoSe).",
      },
    ],
  },
  {
    slug: "fh-dortmund-wirtschaftsinformatik",
    university: "Fachhochschule Dortmund",
    shortUni: "FH Dortmund",
    city: "Dortmund (NRW)",
    program: "Wirtschaftsinformatik & Informatik",
    degrees: ["B.Sc. (180 / 210 ECTS)", "M.Sc. (90 / 120 ECTS)"],
    ectsText: "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "FH Dortmund Wirtschaftsinformatik Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "FH Dortmund Wirtschaftsinformatik & Informatik Modulhandbuch als interaktiver Studienverlaufsplan: Wahlmodule, ECTS-Planung, Praxissemester und DACH-Karriereprofile.",
    heroBadge: "FH Dortmund • Fachbereich Informatik",
    heroTitle: "FH Dortmund Wirtschaftsinformatik: Modulhandbuch & Wahlmodule planen",
    heroSubtitle:
      "Plane dein Wirtschaftsinformatik- oder Informatik-Studium an der FH Dortmund fehlerfrei: Überprüfe Wahlmodule, Praxissemester-Voraussetzungen und deine optimale Spezialisierung für den DACH-IT-Arbeitsmarkt.",
    keyModules: [
      { name: "Programmierung & Softwaretechnik I–II", ects: 16, turnus: "WiSe / SoSe", category: "Pflicht" },
      { name: "Datenbanksysteme & Business Intelligence", ects: 10, turnus: "WiSe", category: "Kernpflicht" },
      { name: "ERP-Systeme & Geschäftsprozessmanagement (SAP)", ects: 10, turnus: "SoSe", category: "Kernpflicht" },
      { name: "IT-Sicherheit & Cloud-Architekturen", ects: 10, turnus: "WiSe / SoSe", category: "Wahlpflicht" },
      { name: "Künstliche Intelligenz & Data Science", ects: 10, turnus: "WiSe", category: "Wahlpflicht" },
      { name: "Praxisprojekt & Bachelor-/Master-Thesis", ects: 25, turnus: "Jedes Semester", category: "Abschluss" },
    ],
    specializations: [
      "Enterprise Architecture & ERP-Consulting",
      "Data Science, BI & Machine Learning",
      "Software Engineering & Cloud Native",
      "IT-Projektmanagement & Digital Transformation",
    ],
    careerPaths: [
      { role: "IT-Consultant / SAP Technology Consultant", salaryRange: "58.000 € – 76.000 €", demand: "Sehr hoch" },
      { role: "Cloud & Full-Stack Software Engineer", salaryRange: "60.000 € – 78.000 €", demand: "Sehr hoch" },
      { role: "Data Engineer / BI Architect", salaryRange: "62.000 € – 80.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Für das Praxissemester bzw. die Bachelor-Thesis ist eine Mindestanzahl an ECTS-Punkten aus den ersten Semestern erforderlich.",
      "Wahlpflichtmodule aus unterschiedlichen Katalogen dürfen sich nicht doppeln.",
      "Beim Studienstart im Sommersemester (SoSe) verschiebt sich die Reihenfolge aufeinander aufbauender Programmiermodule.",
    ],
    faqs: [
      {
        question: "Wie plane ich meine Wahlmodule an der FH Dortmund mit KarriereBuch?",
        answer:
          "Lade einfach das PDF-Modulhandbuch des Fachbereichs Informatik der FH Dortmund hoch. KarriereBuch liest alle Wahlpflichtkataloge aus und zeigt dir, welche Kombination am besten zu deinem Wunschberuf passt.",
      },
      {
        question: "Unterstützt KarriereBuch den 6- und 7-semestrigen Bachelor (inkl. Praxissemester)?",
        answer:
          "Ja! Sowohl 180-ECTS- als auch 210-ECTS-Studiengänge der FH Dortmund werden automatisch erkannt und auf die korrekte Semesteranzahl verteilt.",
      },
    ],
  },
  {
    slug: "rwth-aachen-maschinenbau",
    university: "RWTH Aachen University",
    shortUni: "RWTH Aachen",
    city: "Aachen (NRW)",
    program: "Maschinenbau & Wirtschaftsingenieurwesen",
    degrees: ["B.Sc. (180 / 210 ECTS)", "M.Sc. (90 / 120 ECTS)"],
    ectsText: "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "RWTH Aachen Maschinenbau Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    metaDescription:
      "RWTH Aachen Maschinenbau & Wirtschaftsingenieurwesen Modulhandbuch analysieren: Berufsfelder, ECTS-Voraussetzungen, Berufsfeldpraktikum und Master-Vertiefungen planen.",
    heroBadge: "RWTH Aachen • Fakultät für Maschinenwesen",
    heroTitle: "RWTH Aachen Maschinenbau: Modulhandbuch & Berufsfelder optimal planen",
    heroSubtitle:
      "Behalte bei den anspruchsvollen Prüfungsordnungen der RWTH Aachen den vollen Überblick: Analysiere dein Modulhandbuch, verknüpfe Grundlagenfächer mit Berufsfeldern und vermeide Semesterverlust.",
    keyModules: [
      { name: "Mechanik I–III & Maschinengestaltung I–III", ects: 36, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Thermodynamik I–II & Wärme-/Stoffübertragung", ects: 19, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Regelungstechnik & Systemdynamik", ects: 11, turnus: "SoSe", category: "Kernpflicht" },
      { name: "Berufsfeld-Wahlpflichtmodule (Produktion / Energie / Fahrzeug)", ects: 30, turnus: "WiSe / SoSe", category: "Berufsfeld" },
    ],
    specializations: [
      "Produktionstechnik & Digital Manufacturing",
      "Fahrzeugtechnik & Mobilitätssysteme",
      "Energietechnik & Verfahrenstechnik",
      "Luft- und Raumfahrttechnik",
    ],
    careerPaths: [
      { role: "R&D Systems Engineer (Automotive / Aerospace)", salaryRange: "64.000 € – 82.000 €", demand: "Sehr hoch" },
      { role: "Production & Automation Lead Engineer", salaryRange: "62.000 € – 79.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Strenge Voraussetzungsketten zwischen Mechanik, Maschinengestaltung und den Berufsfeldmodulen.",
      "Abstimmung von Industriepraktikum und Bachelorarbeit im 6./7. Semester.",
    ],
    faqs: [
      {
        question: "Funktioniert KarriereBuch mit den Berufsfeld-Katalogen der RWTH Aachen?",
        answer:
          "Ja, nach dem PDF-Upload deines RWTH-Modulhandbuchs werden alle Pflicht- und Berufsfeldmodule inklusive ECTS und Turnus automatisch strukturiert.",
      },
    ],
  },
  {
    slug: "tu-muenchen-informatik",
    university: "Technische Universität München (TUM)",
    shortUni: "TU München (TUM)",
    city: "München (Bayern)",
    program: "Informatik & Information Systems",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "TU München (TUM) Informatik Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "TUM Informatik & Wirtschaftsinformatik Modulhandbuch online planen: GOP-Module, Wahlkataloge, ECTS-Fortschrittskontrolle und KI/Cloud-Karrierepfade.",
    heroBadge: "TU München (TUM) • School of Computation, Information and Technology",
    heroTitle: "TU München (TUM) Informatik: Studienverlaufsplan & Modulhandbuch-Analyse",
    heroSubtitle:
      "Meistere GOP-Prüfungen, ECTS-Hürden und umfangreiche Master-Wahlkataloge an der TUM mit dem interaktiven Curriculum-Graphen von KarriereBuch.",
    keyModules: [
      { name: "Grundlagen der Programmierung & Algorithmen (GOP)", ects: 16, turnus: "WiSe", category: "GOP / Pflicht" },
      { name: "Diskrete Strukturen & Lineare Algebra für Informatik", ects: 16, turnus: "WiSe / SoSe", category: "Pflicht" },
      { name: "Operating Systems, Networks & Databases", ects: 18, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Machine Learning & Deep Learning Electives", ects: 24, turnus: "WiSe / SoSe", category: "Wahlpflicht" },
    ],
    specializations: [
      "Artificial Intelligence & Machine Learning",
      "Robotics, Cyber-Physical Systems & Autonomous Driving",
      "Distributed Systems, Cloud & Cybersecurity",
      "Software Engineering & Formal Methods",
    ],
    careerPaths: [
      { role: "AI / Machine Learning Engineer", salaryRange: "68.000 € – 92.000 €", demand: "Extrem hoch" },
      { role: "Distributed Systems / Cloud Architect", salaryRange: "66.000 € – 88.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "GOP-Module und Semester-ECTS-Mindestgrenzen nach FPSO müssen fristgerecht erreicht werden.",
      "Theorie-Quoten (THEO) im Master Informatik müssen bei der Wahlmodulplanung eingehalten werden.",
    ],
    faqs: [
      {
        question: "Kann ich meine TUM Wahlmodule und Theorie-ECTS mit KarriereBuch planen?",
        answer:
          "Ja, KarriereBuch prüft die ECTS-Summen pro Katalog und visualisiert dir sofort deinen gesamten 6- bzw. 4-semestrigen Studienverlauf.",
      },
    ],
  },
  {
    slug: "kit-karlsruhe-maschinenbau",
    university: "Karlsruher Institut für Technologie (KIT)",
    shortUni: "KIT Karlsruhe",
    city: "Karlsruhe (Baden-Württemberg)",
    program: "Maschinenbau & Mechatronik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "KIT Karlsruhe Maschinenbau Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "KIT Karlsruhe Maschinenbau & Mechatronik Modulhandbuch analysieren: Orientierungsprüfung, Schwerpunkte, Wahlpflichtmodule und ECTS-Verlaufsplan erstellen.",
    heroBadge: "KIT Karlsruhe • Fakultät für Maschinenbau",
    heroTitle: "KIT Karlsruhe Maschinenbau & Mechatronik: Modulhandbuch-Navigator",
    heroSubtitle:
      "Lade dein KIT-Modulhandbuch als PDF hoch und erstelle in Sekunden deinen optimalen Semesterplan inklusive Schwerpunkt-Abgleich und Voraussetzungsketten.",
    keyModules: [
      { name: "Höhere Mathematik I–III & Technische Mechanik I–IV", ects: 42, turnus: "WiSe / SoSe", category: "Orientierung / Pflicht" },
      { name: "Maschinenkonstruktionslehre (MKL I–IV)", ects: 20, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Mechatronik, Mess- und Regelungstechnik", ects: 14, turnus: "SoSe", category: "Kernpflicht" },
      { name: "KIT Master-Schwerpunkt & Wahlpflichtkataloge", ects: 36, turnus: "WiSe / SoSe", category: "Schwerpunkt" },
    ],
    specializations: [
      "Mechatronik, Robotik & Mikrosystemtechnik",
      "Produktionswissenschaft & Industrie 4.0",
      "Kraftfahrzeugtechnik & Mobile Arbeitsmaschinen",
      "Energie- und Umwelttechnik",
    ],
    careerPaths: [
      { role: "Mechatronics & Robotics R&D Engineer", salaryRange: "63.000 € – 80.000 €", demand: "Sehr hoch" },
      { role: "Autonomous Mobility Systems Engineer", salaryRange: "65.000 € – 84.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Orientierungsprüfungen in den ersten Semestern erfordern gezielte Workload-Planung.",
      "Mehrsemestrige Konstruktionsmodule (MKL) bauen strikt aufeinander auf.",
    ],
    faqs: [
      {
        question: "Unterstützt KarriereBuch die umfangreichen KIT-Modulhandbücher?",
        answer:
          "Ja, unsere KI-gestützte PDF-Analyse extrahiert die Kernmodule, Schwerpunkte und ECTS-Bedingungen aus offiziellen KIT-Modulhandbüchern.",
      },
    ],
  },
  {
    slug: "tu-berlin-wirtschaftsingenieurwesen",
    university: "Technische Universität Berlin",
    shortUni: "TU Berlin",
    city: "Berlin",
    program: "Wirtschaftsingenieurwesen & Informatik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "TU Berlin Wirtschaftsingenieurwesen Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "TU Berlin Wirtschaftsingenieurwesen & Informatik Modulhandbuch: Technische Studienrichtungen, BWL-Module, ECTS-Planung und Karrierepfade visualisieren.",
    heroBadge: "TU Berlin • Wirtschaft & Management / Ingenieurwissenschaften",
    heroTitle: "TU Berlin Wirtschaftsingenieurwesen: Modulhandbuch & Studienverlaufsplan",
    heroSubtitle:
      "Kombiniere Ingenieurwissenschaften, Informatik und BWL an der TU Berlin ohne Termin- und Voraussetzungskonflikte mit dem interaktiven Studienplaner.",
    keyModules: [
      { name: "Analysis & Lineare Algebra für Ingenieurwissenschaften", ects: 18, turnus: "WiSe / SoSe", category: "Pflicht" },
      { name: "Betriebswirtschaftslehre & Volkswirtschaftslehre", ects: 24, turnus: "WiSe / SoSe", category: "Wirtschaft" },
      { name: "Technische Studienrichtung (Informationstechnik / Maschinenbau / Logistik)", ects: 36, turnus: "WiSe / SoSe", category: "Technik-Profil" },
      { name: "Operations Research & Supply Chain Analytics", ects: 12, turnus: "WiSe", category: "Wahlpflicht" },
    ],
    specializations: [
      "Informationstechnik & Digital Business",
      "Logistik, Supply Chain & Produktionsmanagement",
      "Energie- und Ressourcenmanagement",
      "Maschinenbau & Produktentwicklung",
    ],
    careerPaths: [
      { role: "Technology & Strategy Consultant", salaryRange: "64.000 € – 85.000 €", demand: "Sehr hoch" },
      { role: "Technical Product Manager (AI / SaaS / Mobility)", salaryRange: "62.000 € – 82.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Ausgewogene Verteilung der ECTS zwischen Wirtschaftswissenschaften, Mathematik und technischer Studienrichtung.",
      "Überschneidungen zwischen Vorlesungszeiten verschiedener Fakultäten rechtzeitig im Semesterplan prüfen.",
    ],
    faqs: [
      {
        question: "Kann ich meine technische Studienrichtung an der TU Berlin mit KarriereBuch planen?",
        answer:
          "Ja, KarriereBuch bildet sowohl die wirtschaftswissenschaftlichen als auch die ingenieurwissenschaftlichen Wahlpflichtkataloge übersichtlich ab.",
      },
    ],
  },
  {
    slug: "rub-bochum-maschinenbau",
    university: "Ruhr-Universität Bochum (RUB)",
    shortUni: "RUB Bochum",
    city: "Bochum (NRW)",
    program: "Maschinenbau & Sales Engineering",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "RUB Bochum Maschinenbau Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    metaDescription:
      "Ruhr-Universität Bochum (RUB) Maschinenbau, IT-Sicherheit & Sales Engineering Modulhandbuch analysieren und optimalen ECTS-Studienplan erstellen.",
    heroBadge: "Ruhr-Universität Bochum (RUB) • Fakultät für Maschinenbau",
    heroTitle: "RUB Bochum Maschinenbau: Modulhandbuch & Vertiefungsrichtungen planen",
    heroSubtitle:
      "Analysiere dein RUB-Modulhandbuch im Handumdrehen, erkenne kritische Voraussetzungsketten und plane deine Vertiefung im Ruhrgebiet & DACH-Raum.",
    keyModules: [
      { name: "Höhere Mathematik & Technische Mechanik", ects: 36, turnus: "WiSe / SoSe", category: "Pflicht" },
      { name: "Konstruktions- und Automatisierungstechnik", ects: 24, turnus: "WiSe / SoSe", category: "Schwerpunkt" },
      { name: "Energie- und Verfahrenstechnik / Werkstoffengineering", ects: 24, turnus: "WiSe / SoSe", category: "Schwerpunkt" },
    ],
    specializations: [
      "Konstruktions- und Automatisierungstechnik",
      "Energie- und Verfahrenstechnik",
      "Werkstoff- und Microengineering",
      "Strömungsmechanik & Simulation",
    ],
    careerPaths: [
      { role: "Automation & Control Systems Engineer", salaryRange: "59.000 € – 75.000 €", demand: "Sehr hoch" },
      { role: "Materials & Simulation Engineer", salaryRange: "58.000 € – 74.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Frühzeitige Abstimmung von Wahlpflichtmodulen innerhalb des gewählten Schwerpunkts.",
    ],
    faqs: [
      {
        question: "Werden Modulhandbücher der Ruhr-Universität Bochum unterstützt?",
        answer:
          "Ja, du kannst jedes offizielle PDF-Modulhandbuch der RUB Bochum direkt in KarriereBuch hochladen und analysieren.",
      },
    ],
  },
  {
    slug: "uni-stuttgart-fahrzeugtechnik",
    university: "Universität Stuttgart",
    shortUni: "Uni Stuttgart",
    city: "Stuttgart (Baden-Württemberg)",
    program: "Maschinenbau & Fahrzeug- und Motorentechnik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Uni Stuttgart Maschinenbau & Fahrzeugtechnik Modulhandbuch | KarriereBuch",
    metaDescription:
      "Universität Stuttgart Maschinenbau & Fahrzeugtechnik Modulhandbuch online planen: Spezialisierungsfächer, ECTS-Regeln und Top-Automotive-Karrierepfade.",
    heroBadge: "Universität Stuttgart • Ingenieurwissenschaften",
    heroTitle: "Uni Stuttgart Maschinenbau & Fahrzeugtechnik: Studienverlaufsplan",
    heroSubtitle:
      "Optimiere deine Spezialisierungsfächer und Wahlmodule an der Universität Stuttgart für führende Entwicklungspositionen in der Automobil- und Hightech-Industrie.",
    keyModules: [
      { name: "Höhere Mathematik & Technische Mechanik I–IV", ects: 39, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Kraftfahrzeuge, Elektrische Antriebe & Fahrzeugdynamik", ects: 24, turnus: "WiSe / SoSe", category: "Spezialisierung" },
      { name: "Regelungs- und Steuerungstechnik / Software im Fahrzeug", ects: 18, turnus: "WiSe / SoSe", category: "Spezialisierung" },
    ],
    specializations: [
      "Kraftfahrzeugmechatronik & Elektrische Antriebe",
      "Automatisiertes und Vernetztes Fahren",
      "Konstruktionstechnik & Leichtbau",
      "Produktions- und Fabrikplanung",
    ],
    careerPaths: [
      { role: "E-Mobility & Powertrain Development Engineer", salaryRange: "65.000 € – 84.000 €", demand: "Sehr hoch" },
      { role: "ADAS / Autonomous Driving Software Engineer", salaryRange: "66.000 € – 86.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Kombination von Kern- und Ergänzungsfächern in den zwei gewählten Spezialisierungsrichtungen im Master.",
    ],
    faqs: [
      {
        question: "Kann ich mein Modulhandbuch der Universität Stuttgart hochladen?",
        answer:
          "Ja! KarriereBuch analysiert die Spezialisierungsfächer, Kernmodule und ECTS-Vorgaben der Uni Stuttgart vollautomatisch.",
      },
    ],
  },
  {
    slug: "tu-darmstadt-maschinenbau-informatik",
    university: "Technische Universität Darmstadt",
    shortUni: "TU Darmstadt",
    city: "Darmstadt (Hessen)",
    program: "Maschinenbau, Informatik & Wirtschaftsingenieurwesen",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "TU Darmstadt Maschinenbau & Informatik Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "TU Darmstadt Modulhandbuch (PDF) analysieren: Studien- und Prüfungsplan für Maschinenbau, Informatik und Wirtschaftsingenieurwesen mit ECTS-Graphen planen.",
    heroBadge: "TU Darmstadt • TU9 Exzellenz-Universität",
    heroTitle: "TU Darmstadt: Modulhandbuch & Studienverlaufsplan (Maschinenbau / Informatik)",
    heroSubtitle:
      "Entschlüssle die Studien- und Prüfungspläne der TU Darmstadt: Visualisiere Pflichtmodule, Wahlpflichtbereiche (Wahlkataloge I–III) und vermeide Verzögerungen vor der Thesis.",
    keyModules: [
      { name: "Mathematik I–III für Ingenieure / Informatik", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik I–III (Statik, Elastomechanik, Dynamik)", ects: 21, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Maschinenelemente & Mechatronik (MM I–II)", ects: 16, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Funktionale & Objektorientierte Programmierung (FOP / Algorithmen)", ects: 20, turnus: "WiSe / SoSe", category: "Informatik" },
    ],
    specializations: [
      "Digitalisierung, KI & Cyber-Physical Systems",
      "Luft- und Raumfahrttechnik & Mechatronik",
      "Produktions- und Werkstofftechnik",
      "Cybersecurity & Autonomous Systems",
    ],
    careerPaths: [
      { role: "AI & Cybersecurity Systems Engineer", salaryRange: "65.000 € – 86.000 €", demand: "Extrem hoch" },
      { role: "Mechatronics & Aerospace R&D Engineer", salaryRange: "63.000 € – 82.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Strikte Voraussetzungsketten zwischen Grundlagenmodulen und Advanced Design Projects (ADP) bzw. Praktika.",
      "Abstimmung der Wahlpflichtkataloge gemäß APB (Allgemeine Prüfungsbestimmungen der TU Darmstadt).",
    ],
    faqs: [
      {
        question: "Funktioniert KarriereBuch mit den TUCaN-Modulhandbüchern der TU Darmstadt?",
        answer:
          "Ja, du kannst die offiziellen PDF-Modulhandbücher und Studien- und Prüfungspläne der TU Darmstadt direkt hochladen und in Sekunden als Voraussetzungsgraphen darstellen.",
      },
    ],
  },
  {
    slug: "tu-dresden-ingenieurwissenschaften",
    university: "Technische Universität Dresden",
    shortUni: "TU Dresden",
    city: "Dresden (Sachsen)",
    program: "Maschinenbau, Elektrotechnik & Wirtschaftsinformatik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)", "Diplom (300 ECTS)"],
    ectsText: "180 ECTS (B.Sc.) / 120 ECTS (M.Sc.) / 300 ECTS (Diplom)",
    semestersText: "6–10 Semester",
    metaTitle: "TU Dresden Modulhandbuch & Studienablaufplan (Maschinenbau / Informatik) | KarriereBuch",
    metaDescription:
      "TU Dresden Modulhandbuch und Studienablaufplan online planen: ECTS-Credits, Pflichtmodule, Vertiefungsrichtungen und Halbleiter-/Robotik-Karrierepfade in Silicon Saxony.",
    heroBadge: "TU Dresden • Exzellenzuniversität (Silicon Saxony)",
    heroTitle: "TU Dresden: Modulhandbuch & Studienablaufplan interaktiv planen",
    heroSubtitle:
      "Ob Bachelor, Master oder Diplom an der TU Dresden: Analysiere deine Modulbeschreibungen, erkenne WiSe/SoSe-Turnus-Abhängigkeiten und richte dein Studium auf Top-Karrieren aus.",
    keyModules: [
      { name: "Höhere Mathematik & Numerische Methoden", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik & Konstruktionslehre", ects: 26, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Automatisierungstechnik, Mikroelektronik & Robotik", ects: 20, turnus: "WiSe / SoSe", category: "Profil" },
    ],
    specializations: [
      "Halbleitertechnik, Mikroelektronik & Nanoengineering",
      "Robotik, Mechatronik & Produktionssysteme",
      "Leichtbau & Werkstofftechnik",
      "Software Engineering & Wirtschaftsinformatik",
    ],
    careerPaths: [
      { role: "Semiconductor & Automation Engineer (Silicon Saxony)", salaryRange: "60.000 € – 79.000 €", demand: "Extrem hoch" },
      { role: "Robotics & Simulation Engineer", salaryRange: "58.000 € – 76.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Mehrsemestrige Module an der TU Dresden erstrecken sich oft über WiSe und SoSe mit gebündelter Modulprüfung am Ende.",
    ],
    faqs: [
      {
        question: "Werden sowohl Bachelor/Master als auch Diplom-Modulhandbücher der TU Dresden unterstützt?",
        answer:
          "Ja, KarriereBuch verarbeitet alle ECTS-basierten Modulbeschreibungen und Studienablaufpläne der TU Dresden.",
      },
    ],
  },
  {
    slug: "eth-zuerich-maschinenbau-informatik",
    university: "ETH Zürich (Eidgenössische Technische Hochschule)",
    shortUni: "ETH Zürich",
    city: "Zürich (Schweiz)",
    program: "Maschineningenieurwissenschaften (D-MAVT) & Informatik (D-INFK)",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (90 / 120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "ETH Zürich Wegleitung & Modulhandbuch planen (D-MAVT / D-INFK) | KarriereBuch",
    metaDescription:
      "ETH Zürich Studium planen: Basisprüfung, Prüfungsblöcke, Kernfächer und ECTS-Voraussetzungen für Maschineningenieurwissenschaften und Informatik visualisieren.",
    heroBadge: "ETH Zürich • Schweiz (DACH Top-Universität)",
    heroTitle: "ETH Zürich: Studienplan, Basisprüfung & ECTS-Navigator",
    heroSubtitle:
      "Plane dein Studium an der ETH Zürich (D-MAVT, D-INFK, D-ITET) strukturiert: Behalte Basisprüfungsblöcke, GESS-Fächer (Wissenschaft im Kontext) und Master-Vertiefungen im Griff.",
    keyModules: [
      { name: "Analysis I–II, Lineare Algebra & Informatik (Basisprüfung)", ects: 28, turnus: "HS / FS", category: "Basisjahr" },
      { name: "Mechanik I–III, Thermodynamik & Fluiddynamik", ects: 28, turnus: "HS / FS", category: "Kernfächer" },
      { name: "Regelungstechnik, Robotik & Machine Learning", ects: 24, turnus: "HS / FS", category: "Fokus / Wahl" },
      { name: "Wissenschaft im Kontext (SiP / GESS) & Fokusprojekt", ects: 20, turnus: "Jedes Semester", category: "Pflicht / Projekt" },
    ],
    specializations: [
      "Robotics, Systems and Control",
      "Machine Intelligence & Data Science",
      "Energy, Flows and Processes",
      "Design, Mechanics and Materials",
    ],
    careerPaths: [
      { role: "Robotics & AI Engineer (Zürich / Schweiz)", salaryRange: "95.000 CHF – 125.000 CHF", demand: "Extrem hoch" },
      { role: "Quantitative / Systems Software Engineer", salaryRange: "100.000 CHF – 135.000 CHF", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Prüfungsblöcke in der Basisprüfung und in den obligatorischen Fächern müssen als Gesamtschnitt bestanden werden.",
      "Rechtzeitige Einplanung der 'Wissenschaft im Kontext' (GESS) Credits vor dem Abschluss.",
    ],
    faqs: [
      {
        question: "Kann ich meine ETH Zürich Wegleitung bzw. mein Studienreglement als PDF hochladen?",
        answer:
          "Ja, KarriereBuch unterstützt alle ECTS-Studiengänge der Schweiz (ETH Zürich, EPFL, ZHAW, OST, FHNW) und visualisiert deine Semesterplanung.",
      },
    ],
  },
  {
    slug: "tu-wien-maschinenbau-informatik",
    university: "Technische Universität Wien (TU Wien)",
    shortUni: "TU Wien",
    city: "Wien (Österreich)",
    program: "Maschinenbau, Wirtschaftsingenieurwesen & Informatik",
    degrees: ["B.Sc. (180 ECTS)", "Dipl.-Ing. / M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master / Dipl.-Ing.)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "TU Wien Studienplan & Modulhandbuch (STEOP, Maschinenbau, Informatik) | KarriereBuch",
    metaDescription:
      "TU Wien Studienplan (TISS) als interaktiven Voraussetzungsgraphen planen: STEOP-Voraussetzungen, Pflichtmodule, Transferable Skills und ECTS-Verlauf optimieren.",
    heroBadge: "TU Wien • Österreich (Bologna & STEOP)",
    heroTitle: "TU Wien: Studienplan, STEOP-Voraussetzungen & ECTS-Planer",
    heroSubtitle:
      "Lade den offiziellen Studienplan der TU Wien als PDF hoch: Prüfe STEOP-Schranken, aufbauende VU/VO/UE-Lehrveranstaltungen und erstelle deinen optimalen Semesterplan.",
    keyModules: [
      { name: "STEOP-Pflichtmodule (Mathematik, Mechanik / Programmierung)", ects: 18, turnus: "WS / SS", category: "STEOP" },
      { name: "Maschinenelemente, Thermodynamik & Fluiddynamik (VO + UE)", ects: 28, turnus: "WS / SS", category: "Kernpflicht" },
      { name: "Algorithmen, Datenstrukturen & Software Engineering", ects: 24, turnus: "WS / SS", category: "Informatik" },
      { name: "Freie Wahlfächer & Transferable Skills", ects: 15, turnus: "Jedes Semester", category: "Wahl / Soft Skills" },
    ],
    specializations: [
      "Digital Engineering, Automation & Robotics",
      "Visual Computing, AI & Logic",
      "Energietechnik & Nachhaltige Mobilität",
      "Betriebswissenschaften & Industrial Engineering",
    ],
    careerPaths: [
      { role: "Automation & R&D Engineer (DACH / Wien)", salaryRange: "58.000 € – 76.000 €", demand: "Sehr hoch" },
      { role: "AI & Full-Stack Architect", salaryRange: "60.000 € – 80.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Vor vollständigem Abschluss der STEOP (Studieneingangs- und Orientierungsphase) dürfen nur begrenzt ECTS aus höheren Semestern absolviert werden.",
      "Getrennte Anmeldung und Voraussetzungen zwischen Vorlesung (VO) und Übung/Labor (UE/LU) im TISS beachten.",
    ],
    faqs: [
      {
        question: "Funktioniert KarriereBuch mit den Studienplänen der TU Wien?",
        answer:
          "Ja, du kannst die offiziellen PDF-Studienpläne der TU Wien direkt hochladen und siehst alle STEOP- und Modul-Abhängigkeiten auf einen Blick.",
      },
    ],
  },
  {
    slug: "tu-braunschweig-maschinenbau-informatik",
    university: "Technische Universität Braunschweig",
    shortUni: "TU Braunschweig",
    city: "Braunschweig (Niedersachsen)",
    program: "Maschinenbau, Luft- & Raumfahrttechnik & Informatik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "TU Braunschweig Modulhandbuch & Studienverlaufsplan (Maschinenbau / Informatik) | KarriereBuch",
    metaDescription:
      "TU Braunschweig Modulhandbuch (PDF) online analysieren: Vertiefungen in Luft- und Raumfahrttechnik, Fahrzeugtechnik und Informatik fehlerfrei mit ECTS-Graphen planen.",
    heroBadge: "TU Braunschweig • TU9 Traditionsuniversität",
    heroTitle: "TU Braunschweig: Modulhandbuch, Vertiefungen & Studienverlaufsplan",
    heroSubtitle:
      "Visualisiere das Modulhandbuch der TU Braunschweig für Maschinenbau, Wirtschaftsingenieurwesen oder Informatik: Prüfe WiSe/SoSe-Turnus, Wahlpflichtkataloge und Voraussetzungen für deine Thesis.",
    keyModules: [
      { name: "Ingenieurmathematik I–III & Numerik", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik (Statik, Festigkeitslehre, Kinetik)", ects: 21, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Maschinenelemente & Konstruktionsmethodik", ects: 16, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Algorithmen, Programmierung & Eingebettete Systeme", ects: 18, turnus: "WiSe / SoSe", category: "Informatik / Systemtechnik" },
    ],
    specializations: [
      "Luft- und Raumfahrttechnik (Aerospace Engineering)",
      "Kraftfahrzeugtechnik & Autonome Mobilität",
      "Mechatronik, Robotik & Produktionssysteme",
      "Software Engineering & Künstliche Intelligenz",
    ],
    careerPaths: [
      { role: "Automotive & Autonomous Driving R&D Engineer", salaryRange: "62.000 € – 80.000 €", demand: "Sehr hoch" },
      { role: "Aerospace Systems & Flight Control Engineer", salaryRange: "61.000 € – 79.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Vertiefungsrichtungen im Bachelor und Master setzen spezifische Wahlpflichtkombinationen und Laborpraktika voraus.",
      "Einige Spezialvorlesungen der Luft- und Raumfahrttechnik werden nur einmal jährlich im Wintersemester angeboten.",
    ],
    faqs: [
      {
        question: "Wie plane ich meine Vertiefungsrichtung an der TU Braunschweig mit KarriereBuch?",
        answer:
          "Lade dein offizielles PDF-Modulhandbuch der TU Braunschweig auf karrierebuch.app hoch. Der Algorithmus zeigt dir sofort alle Pflicht- und Wahlmodule deiner Vertiefung inkl. Turnus (WiSe/SoSe) an.",
      },
    ],
  },
  {
    slug: "uni-hannover-maschinenbau-informatik",
    university: "Leibniz Universität Hannover (LUH)",
    shortUni: "Uni Hannover (LUH)",
    city: "Hannover (Niedersachsen)",
    program: "Maschinenbau, Elektrotechnik & Informatik",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Leibniz Uni Hannover (LUH) Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "Leibniz Universität Hannover (LUH) Modulhandbuch analysieren: Kompetenzfelder, ECTS-Regeln, WiSe/SoSe-Turnus und Studienverlaufsplan für Maschinenbau & Informatik.",
    heroBadge: "Leibniz Universität Hannover • TU9",
    heroTitle: "Leibniz Uni Hannover (LUH): Modulhandbuch & Kompetenzfelder planen",
    heroSubtitle:
      "Behalte im Modulkatalog der Leibniz Universität Hannover den Überblick: Visualisiere Grundlagenmodule, Kompetenzfelder, Studienarbeiten und Master-Spezialisierungen.",
    keyModules: [
      { name: "Mathematik I–III für Ingenieure / Informatik", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik I–IV", ects: 24, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Konstruktionslehre I–III & CAD", ects: 18, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Studienarbeit & Bachelor-/Masterarbeit", ects: 30, turnus: "Jedes Semester", category: "Forschung / Abschluss" },
    ],
    specializations: [
      "Produktionstechnik & Optische Technologien",
      "Mechatronik, Robotik & Regelungstechnik",
      "Energie- und Verfahrenstechnik",
      "Data Science & Verteilte Systeme",
    ],
    careerPaths: [
      { role: "Production & Photonics Systems Engineer", salaryRange: "60.000 € – 77.000 €", demand: "Sehr hoch" },
      { role: "Robotics & Industrial AI Engineer", salaryRange: "62.000 € – 80.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Vor der Anmeldung zur Studienarbeit bzw. Bachelorarbeit müssen definierte Mindest-ECTS aus den Grundlagenmodulen vorliegen.",
      "Kompetenzfelder erfordern eine genaue Zuordnung von Pflicht- und Wahlkompetenzmodulen laut Prüfungsordnung.",
    ],
    faqs: [
      {
        question: "Kann ich den offiziellen Modulkatalog der Leibniz Uni Hannover (LUH) als PDF analysieren?",
        answer:
          "Ja, KarriereBuch liest die offiziellen PDF-Modulkataloge der LUH automatisch ein und erstellt daraus deinen interaktiven Voraussetzungsgraphen.",
      },
    ],
  },
  {
    slug: "uni-duisburg-essen-ingenieurwissenschaften-informatik",
    university: "Universität Duisburg-Essen (UDE)",
    shortUni: "Uni Duisburg-Essen",
    city: "Duisburg / Essen (NRW)",
    program: "Maschinenbau, Wirtschaftsingenieurwesen & Angewandte Informatik",
    degrees: ["B.Sc. (180 / 210 ECTS)", "M.Sc. (90 / 120 ECTS)"],
    ectsText: "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "Uni Duisburg-Essen (UDE) Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    metaDescription:
      "Universität Duisburg-Essen (UDE) Modulhandbuch online planen: ECTS-Voraussetzungen, Ergänzungsbereiche E1–E3, Vertiefungen und Studienverlaufsplan für Ingenieure & Informatik.",
    heroBadge: "Uni Duisburg-Essen (UDE) • Universitätsallianz Ruhr",
    heroTitle: "Uni Duisburg-Essen (UDE): Modulhandbuch & ECTS-Studienplan",
    heroSubtitle:
      "Plane dein Studium an der Universität Duisburg-Essen (Campus Duisburg & Essen) ohne Semesterverlust: Prüfe Voraussetzungsketten, E1–E3 Ergänzungsbereiche und deine optimale Vertiefung.",
    keyModules: [
      { name: "Höhere Mathematik I–III", ects: 24, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik & Thermodynamik", ects: 22, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Programmierung, Datenbanken & Softwaretechnik", ects: 20, turnus: "WiSe / SoSe", category: "Informatik" },
      { name: "Ergänzungsbereich (E1 Sprach-/Schlüsselkompetenzen, E2/E3 Studium liberale)", ects: 12, turnus: "Jedes Semester", category: "Übergreifend" },
    ],
    specializations: [
      "Allgemeiner Maschinenbau & Mechatronik",
      "Energie- und Verfahrenstechnik",
      "Schiffs- und Meerestechnik / Logistik",
      "Embedded Systems & Artificial Intelligence",
    ],
    careerPaths: [
      { role: "Automation & Process Engineer (Ruhrgebiet / NRW)", salaryRange: "58.000 € – 75.000 €", demand: "Sehr hoch" },
      { role: "Software & Cloud Solutions Engineer", salaryRange: "60.000 € – 78.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Vergessen der ECTS-Kontingente aus den Ergänzungsbereichen E1, E2 und E3 bis kurz vor der Thesis-Anmeldung.",
      "Turnus-Abhängigkeiten zwischen Winter- und Sommersemester bei einem Studienstart zum Sommersemester.",
    ],
    faqs: [
      {
        question: "Unterstützt KarriereBuch die Modulhandbücher der Uni Duisburg-Essen (UDE)?",
        answer:
          "Ja! Lade dein UDE-Modulhandbuch als PDF auf karrierebuch.app hoch, um Pflichtmodule, Wahlpflichtkataloge und E1–E3-Credits übersichtlich pro Semester zu planen.",
      },
    ],
  },
  {
    slug: "uni-paderborn-informatik-maschinenbau",
    university: "Universität Paderborn (UPB)",
    shortUni: "Uni Paderborn",
    city: "Paderborn (NRW)",
    program: "Informatik, Wirtschaftsinformatik & Maschinenbau",
    degrees: ["B.Sc. (180 ECTS)", "M.Sc. (120 ECTS)"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Uni Paderborn (UPB) Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    metaDescription:
      "Universität Paderborn (UPB) Modulhandbuch auswerten: Studienplan für Informatik, Wirtschaftsinformatik und Maschinenbau (PAUL) als interaktiven ECTS-Graphen planen.",
    heroBadge: "Universität Paderborn • IT- & Ingenieur-Standort OWL",
    heroTitle: "Uni Paderborn (UPB): Modulhandbuch & Studienplan-Navigator",
    heroSubtitle:
      "Analysiere dein PDF-Modulhandbuch der Universität Paderborn: Optimiere deine Semesterplanung für PAUL, erkenne Voraussetzungsketten und wähle die besten Schwerpunktgebiete.",
    keyModules: [
      { name: "Modellierung, Programmierung & Datenstrukturen", ects: 20, turnus: "WiSe / SoSe", category: "Informatik-Kern" },
      { name: "Mathematik für Informatiker / Ingenieure", ects: 22, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik, Werkstoffkunde & Maschinenelemente", ects: 26, turnus: "WiSe / SoSe", category: "Maschinenbau-Kern" },
      { name: "Projektgruppe (PG) & Abschlussarbeit", ects: 30, turnus: "Jedes Semester", category: "Projekt / Abschluss" },
    ],
    specializations: [
      "Software Engineering & Cyber-Physical Systems",
      "Data Science, High Performance Computing & AI",
      "Leichtbau, Kunststofftechnik & Additive Fertigung",
      "Mechatronik & Intelligente Technische Systeme (it's OWL)",
    ],
    careerPaths: [
      { role: "Intelligent Technical Systems (R&D) Engineer", salaryRange: "60.000 € – 78.000 €", demand: "Sehr hoch" },
      { role: "Software Architect & AI Engineer", salaryRange: "62.000 € – 80.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Die zweisemestrige Projektgruppe (PG) in der Informatik erfordert eine rechtzeitige Erfüllung der Grundlagen-Voraussetzungen.",
      "Abstimmung von Nebenfach- bzw. Wahlpflichtkatalogen laut aktueller Prüfungsordnung.",
    ],
    faqs: [
      {
        question: "Kann ich mein UPB-Modulhandbuch für die Planung neben PAUL nutzen?",
        answer:
          "Ja, KarriereBuch ergänzt das Campus-System perfekt, indem es dir langfristig über alle 6 bzw. 4 Semester zeigt, welche Module aufeinander aufbauen.",
      },
    ],
  },
  {
    slug: "fh-aachen-maschinenbau-informatik",
    university: "FH Aachen (University of Applied Sciences)",
    shortUni: "FH Aachen",
    city: "Aachen / Jülich (NRW)",
    program: "Maschinenbau, Luft- und Raumfahrttechnik, Elektrotechnik & Informatik",
    degrees: ["B.Eng. / B.Sc. (180 / 210 ECTS)", "M.Eng. / M.Sc. (90 / 120 ECTS)"],
    ectsText: "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6–7 Semester (Bachelor) / 3–4 Semester (Master)",
    metaTitle: "FH Aachen Modulhandbuch & Studienverlaufsplan (Maschinenbau / Informatik) | KarriereBuch",
    metaDescription:
      "FH Aachen Modulhandbuch (PDF) online planen: Kernstudium, Praxissemester, Wahlkataloge und ECTS-Voraussetzungen für Maschinenbau, Luftfahrttechnik & Informatik.",
    heroBadge: "FH Aachen • Top-Hochschule für Angewandte Wissenschaften",
    heroTitle: "FH Aachen: Modulhandbuch, Praxissemester & ECTS-Studienplan",
    heroSubtitle:
      "Strukturiere dein Studium an der FH Aachen: Behalte Mindest-ECTS-Hürden für höhere Semester, das Praxissemester bzw. Auslandssemester und deine Wahlmodule im Griff.",
    keyModules: [
      { name: "Höhere Mathematik I–III & Physik", ects: 22, turnus: "WiSe / SoSe", category: "Grundlagen" },
      { name: "Technische Mechanik, Konstruktion & Thermodynamik", ects: 26, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Grundlagen der Informatik, Softwaretechnik & Netze", ects: 20, turnus: "WiSe / SoSe", category: "Informatik" },
      { name: "Praxissemester / Praxisprojekt & Bachelorarbeit", ects: 30, turnus: "Jedes Semester", category: "Praxis & Abschluss" },
    ],
    specializations: [
      "Luft- und Raumfahrttechnik & Triebwerkstechnik",
      "Fahrzeug- und Antriebstechnik",
      "Produktions- und Automatisierungstechnik",
      "Embedded Systems, Cyber Security & Cloud Computing",
    ],
    careerPaths: [
      { role: "Praxisnahe R&D- & Entwicklungsingenieur/in (Automotive / Aerospace)", salaryRange: "58.000 € – 76.000 €", demand: "Sehr hoch" },
      { role: "Embedded & Full-Stack Software Engineer", salaryRange: "60.000 € – 78.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Für die Zulassung zu bestimmten Modulen ab dem 3./4. Semester sowie zum Praxissemester gelten klare Mindest-ECTS-Grenzen aus dem Grundstudium.",
    ],
    faqs: [
      {
        question: "Wie prüfe ich an der FH Aachen, ob ich genug ECTS für das Praxissemester habe?",
        answer:
          "Nutze den kostenlosen ECTS-Rechner auf karrierebuch.app/rechner oder lade dein PDF-Modulhandbuch der FH Aachen direkt auf der Startseite hoch.",
      },
    ],
  },
  {
    slug: "hochschule-muenchen-ingenieurwissenschaften-informatik",
    university: "Hochschule München (HM)",
    shortUni: "Hochschule München (HM)",
    city: "München (Bayern)",
    program: "Maschinenbau, Fahrzeugtechnik, Wirtschaftsingenieurwesen & Informatik",
    degrees: ["B.Eng. / B.Sc. (210 ECTS)", "M.Eng. / M.Sc. (90 ECTS)"],
    ectsText: "210 ECTS (Bachelor inkl. Praxissemester) / 90 ECTS (Master)",
    semestersText: "7 Semester (Bachelor) / 3 Semester (Master)",
    metaTitle: "Hochschule München (HM) Modulhandbuch & Studienplan (210 ECTS) | KarriereBuch",
    metaDescription:
      "Hochschule München (HM) Modulhandbuch und Studien- und Prüfungsordnung (SPO) planen: 210-ECTS-Bachelor, praktisches Studiensemester, AW-Fächer und Wahlmodule.",
    heroBadge: "Hochschule München (HM) • Bayern (210 ECTS Bachelor)",
    heroTitle: "Hochschule München (HM): Modulhandbuch, SPO & 210-ECTS-Planer",
    heroSubtitle:
      "Plane dein 7-semestriges Bachelorstudium (210 ECTS) oder deinen Master an der Hochschule München fehlerfrei: Prüfe Vorrückensgrenzen laut SPO, das praktische Studiensemester und AW-Module.",
    keyModules: [
      { name: "Ingenieurmathematik, Physik & Technische Mechanik", ects: 25, turnus: "WiSe / SoSe", category: "Grundstudium" },
      { name: "Maschinenelemente, Fertigungstechnik & Fahrzeugtechnik", ects: 25, turnus: "WiSe / SoSe", category: "Hauptstudium" },
      { name: "Software Engineering, Datenbanken & KI", ects: 20, turnus: "WiSe / SoSe", category: "Informatik" },
      { name: "Praktisches Studiensemester, AW-Fächer & Bachelorarbeit", ects: 42, turnus: "Jedes Semester", category: "Praxis, AW & Abschluss" },
    ],
    specializations: [
      "Fahrzeugtechnik, Elektromobilität & Luftfahrt",
      "Robotik, Mechatronik & Smart Production",
      "Software Engineering, Cloud & IT-Security",
      "Digital Engineering & Technologiemanagement",
    ],
    careerPaths: [
      { role: "Automotive & Mobility Systems Engineer (Raum München)", salaryRange: "64.000 € – 82.000 €", demand: "Extrem hoch" },
      { role: "Cloud & AI Software Engineer (München)", salaryRange: "66.000 € – 85.000 €", demand: "Extrem hoch" },
    ],
    pitfalls: [
      "Bayerische Prüfungsordnungen (RaPO / SPO der HM) beinhalten strikte Fristen für Grundlagen- und Orientierungsprüfungen sowie Vorrückensregelungen ins Hauptstudium und ins praktische Studiensemester.",
      "Allgemeinwissenschaftliche Wahlpflichtfächer (AW-Fächer) müssen rechtzeitig vor dem Abschluss eingeplant werden.",
    ],
    faqs: [
      {
        question: "Unterstützt KarriereBuch auch 7-semestrige Bachelor-Studiengänge mit 210 ECTS wie an der HM?",
        answer:
          "Ja! Sowohl der KI-Modulhandbuch-Navigator als auch der kostenlose ECTS-Rechner (/rechner) unterstützen 210-ECTS-Bachelorstudiengänge mit integriertem Praxissemester.",
      },
    ],
  },
  {
  "slug": "uni-saarland-informatik",
  "university": "Universität des Saarlandes",
  "shortUni": "Uni Saarland",
  "city": "Saarbrücken (SL)",
  "program": "Informatik & Cybersecurity (CISPA)",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Saarland Informatik & Cybersecurity Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität des Saarlandes Informatik & Cybersecurity Modulhandbuch interaktiv planen: CISPA Helmholtz-Zentrum, Max-Planck-Institute und ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Saarland • CISPA & MPI",
  "heroTitle": "Uni Saarland Informatik & Cybersecurity: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein Informatik- oder Cybersecurity-Studium an der Universität des Saarlandes im Spitzenumfeld von CISPA, MPI für Informatik und DFKI.",
  "keyModules": [
    {
      "name": "Programmierung 1 & 2 (Standard ML & Java)",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Grundlagen"
    },
    {
      "name": "Grundzüge der Algorithmen und Datenstrukturen",
      "ects": 9,
      "turnus": "WiSe",
      "category": "Theoretische Informatik"
    },
    {
      "name": "Cybersecurity & Cryptography Foundations",
      "ects": 9,
      "turnus": "WiSe / SoSe",
      "category": "Sicherheit"
    },
    {
      "name": "Verteilte Systeme & Netzwerke",
      "ects": 6,
      "turnus": "SoSe",
      "category": "Systeme"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Cybersecurity & Privacy (CISPA)",
    "Künstliche Intelligenz & Maschinelles Lernen",
    "Algorithmen & Komplexitätstheorie",
    "Visual Computing & Computergrafik"
  ],
  "careerPaths": [
    {
      "role": "Cybersecurity Analyst & Cryptographer",
      "salaryRange": "68.000 € – 88.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Security Software Architect",
      "salaryRange": "72.000 € – 95.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Programmierung 1 & 2 gelten als anspruchsvolle Siebprüfungen mit strikten Übungsblatt-Zulassungsschwellen.",
    "Fortgeschrittene Sicherheitsmodule am CISPA setzen fundierte Kryptographie-Kenntnisse voraus."
  ],
  "faqs": [
    {
      "question": "Sind die Curricula mit dem CISPA Helmholtz-Zentrum abgestimmt?",
      "answer": "Ja, die Module im Bereich Cybersecurity spiegeln die aktuellen Lehrstühle des CISPA wider."
    }
  ]
},
  {
  "slug": "uni-bonn-informatik",
  "university": "Rheinische Friedrich-Wilhelms-Universität Bonn",
  "shortUni": "Uni Bonn",
  "city": "Bonn (NRW)",
  "program": "Informatik & Cyber Security",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Bonn Informatik & Cyber Security Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Bonn Informatik & Cyber Security Modulhandbuch analysieren: Fraunhofer FKIE, Bundesamt für Sicherheit (BSI) und ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Bonn • Exzellenzuniversität",
  "heroTitle": "Uni Bonn Informatik: Modulhandbuch & Prüfungsordnung online",
  "heroSubtitle": "Plane dein Studium an der Exzellenzuniversität Bonn mit Fokus auf Algorithmen, Robotik und IT-Sicherheit in Bundesstadt-Nähe zum BSI.",
  "keyModules": [
    {
      "name": "Algorithmische Mathematik 1 & 2",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Systemnahe Informatik & Rechnerarchitektur",
      "ects": 9,
      "turnus": "WiSe",
      "category": "Systeme"
    },
    {
      "name": "IT-Sicherheit & Kryptographie (FKIE)",
      "ects": 9,
      "turnus": "SoSe",
      "category": "Sicherheit"
    },
    {
      "name": "Autonome Intelligente Systeme (AIS)",
      "ects": 6,
      "turnus": "WiSe",
      "category": "KI & Robotik"
    },
    {
      "name": "Bachelorarbeit Informatik",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "IT-Sicherheit & Cyber Defense (Koop BSI / FKIE)",
    "Autonome Systeme & Robotik",
    "Kognitive Systeme & Data Science",
    "Theoretische Informatik & Algorithmik"
  ],
  "careerPaths": [
    {
      "role": "IT-Sicherheitsberater / Penetration Tester (Bonn/Köln)",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Robotics & AI Software Engineer",
      "salaryRange": "66.000 € – 85.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Mathematische Module an der Uni Bonn haben Exzellenz-Niveau und erfordern frühe Klausurvorbereitung.",
    "Wahlpflichtmodule im Bereich Cyber Security erfordern oft Praktikumsnachweise."
  ],
  "faqs": [
    {
      "question": "Besteht Kooperation mit dem Fraunhofer FKIE und BSI?",
      "answer": "Ja, viele Dozenten und Prüfer kommen direkt aus den führenden Bonner Sicherheitsinstitutionen."
    }
  ]
},
  {
  "slug": "uni-tuebingen-informatik",
  "university": "Eberhard Karls Universität Tübingen",
  "shortUni": "Uni Tübingen",
  "city": "Tübingen (BW)",
  "program": "Informatik & Kognitionswissenschaft",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Tübingen Informatik & Kognitionswissenschaft Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Tübingen Informatik & Kognitionswissenschaft Modulhandbuch analysieren: Cyber Valley, MPI für Intelligente Systeme und ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Tübingen • Cyber Valley AI",
  "heroTitle": "Uni Tübingen Informatik: Modulhandbuch & Cyber Valley KI",
  "heroSubtitle": "Studiere im Herzen von Europas führendem KI-Forschungsverbund Cyber Valley, MPI-IS und kognitiven Neurowissenschaften.",
  "keyModules": [
    {
      "name": "Informatik 1 & 2 (Funktionale & Objektorientierte Programmierung)",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Grundlagen"
    },
    {
      "name": "Mathematik für Informatiker 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Maschinelles Lernen & Statistische Mustererkennung",
      "ects": 9,
      "turnus": "WiSe",
      "category": "Cyber Valley KI"
    },
    {
      "name": "Kognitive Systeme & Neuroinformatik",
      "ects": 6,
      "turnus": "SoSe",
      "category": "Kognition"
    },
    {
      "name": "Bachelor-Thesis & Seminar",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Maschinelles Lernen & Cyber Valley AI",
    "Kognitionswissenschaft & Neuroinformatik",
    "Bioinformatik & Medical Data Science",
    "Computergrafik & Visual Computing"
  ],
  "careerPaths": [
    {
      "role": "Machine Learning Researcher / Engineer",
      "salaryRange": "70.000 € – 92.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Cognitive Data Scientist (Stuttgart/Tübingen)",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Die Module im Bereich Machine Learning setzen fortgeschrittene Lineare Algebra und Wahrscheinlichkeitstheorie voraus.",
    "Kognitionswissenschaft erfordert zusätzliche interdisziplinäre Module aus Psychologie und Linguistik."
  ],
  "faqs": [
    {
      "question": "Kann man Vorlesungen am Cyber Valley belegen?",
      "answer": "Ja, Tübingen ist einer der Hauptstandorte von Cyber Valley mit direkter Lehre durch Max-Planck-Direktoren."
    }
  ]
},
  {
  "slug": "fau-erlangen-informatik-maschinenbau",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
  "shortUni": "FAU Erlangen",
  "city": "Erlangen (BY)",
  "program": "Informatik, AI & Medizintechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "FAU Erlangen Informatik & Medizintechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "FAU Erlangen Modulhandbuch online analysieren: Pattern Recognition Lab, Medical Valley, Siemens Healthineers und ECTS-Studienverlaufsplan.",
  "heroBadge": "FAU Erlangen • Medical Valley",
  "heroTitle": "FAU Erlangen Informatik & MedTech: Modulhandbuch & Studienplan",
  "heroSubtitle": "Visualisiere Module der FAU Erlangen im Innovationszentrum Medical Valley und High-Tech-Standort der Metropolregion Nürnberg.",
  "keyModules": [
    {
      "name": "Algorithmen und Datenstrukturen (AuD)",
      "ects": 10,
      "turnus": "WiSe",
      "category": "Grundlagen"
    },
    {
      "name": "Mathematik für Ingenieure / Informatiker 1–3",
      "ects": 22,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Mustererkennung & Deep Learning (Hornegger Schule)",
      "ects": 7.5,
      "turnus": "WiSe",
      "category": "KI"
    },
    {
      "name": "Medizinische Bildgebung (MRT/CT/Röntgen)",
      "ects": 5,
      "turnus": "SoSe",
      "category": "Medizintechnik"
    },
    {
      "name": "Bachelorarbeit FAU",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Artificial Intelligence & Mustererkennung",
    "Medizintechnik & Bildgebende Diagnostik",
    "Cyber-physische Systeme & Automotive",
    "Software Engineering & Cloud"
  ],
  "careerPaths": [
    {
      "role": "Medical AI & Imaging Specialist (Siemens Healthineers)",
      "salaryRange": "68.000 € – 88.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Embedded Automotive Engineer (Nürnberg/Erlangen)",
      "salaryRange": "65.000 € – 82.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Grundlagen- und Orientierungsprüfung (GOP) an der FAU erfordert das Bestehen definierter Module in den ersten Semestern.",
    "Laborplätze im Medical Valley erfordern rechtzeitige Anmeldung im Vorsemester."
  ],
  "faqs": [
    {
      "question": "Besteht enger Kontakt zu Siemens Healthineers in Erlangen?",
      "answer": "Ja, FAU Erlangen ist weltweit einer der engsten Forschungspartner für Medizintechnik und Mustererkennung."
    }
  ]
},
  {
  "slug": "tuhh-hamburg-informatik",
  "university": "Technische Universität Hamburg",
  "shortUni": "TUHH Hamburg",
  "city": "Hamburg (HH)",
  "program": "Informatik-Ingenieurwesen & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "TUHH Hamburg Informatik-Ingenieurwesen Modulhandbuch | KarriereBuch",
  "metaDescription": "TUHH Hamburg Modulhandbuch online planen: Cyber-physische Systeme, Luftfahrt, maritime IT und ECTS-Studienverlaufsplan.",
  "heroBadge": "TUHH Hamburg • Harburg Tech",
  "heroTitle": "TUHH Hamburg: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein Ingenieur- und Informatikstudium an der TUHH an der Schnittstelle zu Airbus, Hafenlogistik und regenerativen Offshore-Systemen.",
  "keyModules": [
    {
      "name": "Mathematik I–III für Ingenieurstudierende",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Technische Mechanik & Konstruktion",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Ingenieurwissenschaften"
    },
    {
      "name": "Prozedurale & Objektorientierte Programmierung",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Regelungstechnik & Signale und Systeme",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Regelungstechnik"
    },
    {
      "name": "Bachelorarbeit TUHH",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Cyber-physische Systeme & Robotik",
    "Luftfahrttechnik & Flugzeug-Systeme (Airbus Kooperation)",
    "Maritime Systeme & Hafenlogistik",
    "Energietechnik & Offshore-Wind"
  ],
  "careerPaths": [
    {
      "role": "Systems Engineer Avionics & Aerospace (Hamburg)",
      "salaryRange": "67.000 € – 86.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Robotics & Automation Engineer",
      "salaryRange": "65.000 € – 84.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Sehr anspruchsvolle Höhere Mathematik- und Technische Mechanik-Prüfungen im 1. und 2. Semester.",
    "Flugzeug-Systemtechnik erfordert frühzeitige Schwerpunktwahl ab dem 4. Semester."
  ],
  "faqs": [
    {
      "question": "Werden Luftfahrt-Spezialisierungen an der TUHH unterstützt?",
      "answer": "Ja, der Hamburger Luftfahrtcluster (ZAL, Airbus, Lufthansa Technik) ist direkt in Wahlkataloge eingebunden."
    }
  ]
},
  {
  "slug": "uni-kassel-informatik-maschinenbau",
  "university": "Universität Kassel",
  "shortUni": "Uni Kassel",
  "city": "Kassel (HE)",
  "program": "Mechatronik, Informatik & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Kassel Mechatronik & Maschinenbau Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Kassel Mechatronik Modulhandbuch online analysieren: E-Mobilität, Fraunhofer IEE, Windenergie und ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Kassel • Erneuerbare Energien",
  "heroTitle": "Uni Kassel Mechatronik: Modulhandbuch & Prüfungsordnung",
  "heroSubtitle": "Plane dein Studium an der Universität Kassel mit führender Expertise in erneuerbaren Energiesystemen und mechatronischer Aktorik.",
  "keyModules": [
    {
      "name": "Mathematik für Ingenieure 1–3",
      "ects": 21,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Technische Mechanik & Werkstoffkunde",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mechanik"
    },
    {
      "name": "Elektrotechnik & Messtechnik",
      "ects": 15,
      "turnus": "WiSe / SoSe",
      "category": "Elektrotechnik"
    },
    {
      "name": "Regelungstechnik & Aktorik",
      "ects": 10,
      "turnus": "SoSe",
      "category": "Regelungstechnik"
    },
    {
      "name": "Bachelorarbeit Mechatronik",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Elektromobilität & Antriebssysteme",
    "Windenergie & Fraunhofer IEE Netzinfrastruktur",
    "Sensorik & eingebettete Systeme",
    "Industrielle Automatisierung"
  ],
  "careerPaths": [
    {
      "role": "E-Mobility & Powertrain Engineer",
      "salaryRange": "64.000 € – 82.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Smart Grid & Renewable Energy Engineer",
      "salaryRange": "63.000 € – 80.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Interdisziplinäre Mechatronik-Studiengänge verlangen gleichzeitiges Bestehen von Mechanik- und Elektrotechnik-Modulen.",
    "Praktische Laborübungen haben begrenzte Teilnehmerzahlen je Semester."
  ],
  "faqs": [
    {
      "question": "Kooperiert die Uni Kassel mit dem Fraunhofer IEE?",
      "answer": "Ja, Kassel ist der bundesweite Schwerpunktstandort für Energiewirtschaft und Energiesystemtechnik."
    }
  ]
},
  {
  "slug": "tu-graz-informatik",
  "university": "Technische Universität Graz",
  "shortUni": "TU Graz",
  "city": "Graz (Steiermark)",
  "program": "Informatik & Elektrotechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "TU Graz Informatik & Elektrotechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "TU Graz Modulhandbuch online analysieren: IAIK Security, Silicon Austria Labs, Automotive Cluster und ECTS-Studienverlaufsplan.",
  "heroBadge": "TU Graz • IAIK Security & SAL",
  "heroTitle": "TU Graz Informatik & ET: Modulhandbuch & Studienplan",
  "heroSubtitle": "Plane dein Studium an der TU Graz – Heimat des weltbekannten IAIK IT-Sicherheitsinstituts und Silicon Austria Labs.",
  "keyModules": [
    {
      "name": "Einführung in die Strukturierte Programmierung (ESP) & OOP",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Programmierung"
    },
    {
      "name": "Analysis & Lineare Algebra für Informatiker",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "System Security & Cryptography (IAIK)",
      "ects": 9,
      "turnus": "WiSe",
      "category": "IT-Sicherheit"
    },
    {
      "name": "Visual Computing & Computer Graphics",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Visual Computing"
    },
    {
      "name": "Bachelorarbeit & Bachelorprojekt",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "System Security & Hardware Exploitation (IAIK)",
    "Visual Computing & Computergrafik",
    "Automotive Electronics & Sensorik (Steiermark Hub)",
    "Künstliche Intelligenz & Robotik"
  ],
  "careerPaths": [
    {
      "role": "Hardware & System Security Researcher (IAIK)",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Automotive Software Architect (Graz Cluster)",
      "salaryRange": "65.000 € – 84.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Strenge StEOP-Regelungen an österreichischen Universitäten müssen im ersten Studienjahr positiv absolviert werden.",
    "IAIK-Sicherheitsmodule zählen zu den forschungsintensivsten im gesamten DACH-Raum."
  ],
  "faqs": [
    {
      "question": "Gilt der Bologna-Abschluss der TU Graz EU-weit?",
      "answer": "Ja, alle Abschlüsse der TU Graz sind vollwertige Bologna-Studiengänge nach ECTS-Standard."
    }
  ]
},
  {
  "slug": "th-koeln-informatik",
  "university": "Technische Hochschule Köln",
  "shortUni": "TH Köln",
  "city": "Köln (NRW)",
  "program": "Informatik & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (90 / 120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
  "metaTitle": "TH Köln Informatik & Maschinenbau Modulhandbuch | KarriereBuch",
  "metaDescription": "TH Köln Modulhandbuch online planen: Campus Gummersbach & Deutz, Praxissemester, Software Engineering und ECTS-Studienverlaufsplan.",
  "heroBadge": "TH Köln • Campus Gummersbach & Deutz",
  "heroTitle": "TH Köln Informatik: Modulhandbuch & Praxisorientierung",
  "heroSubtitle": "Plane dein Studium an Deutschlands größter Fachhochschule für angewandte Wissenschaften mit direkter Industrie-Anbindung im Rheinland.",
  "keyModules": [
    {
      "name": "Mathematik für Informatiker 1 & 2",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Algorithmen und Programmierung 1 & 2",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Softwareentwicklung"
    },
    {
      "name": "Datenbanksysteme & Web-Architekturen",
      "ects": 10,
      "turnus": "SoSe",
      "category": "Web & Data"
    },
    {
      "name": "Praxisprojekt & Praxissemester",
      "ects": 18,
      "turnus": "Jedes Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Praxisorientiertes Software Engineering",
    "Web- & Cloud-Architekturen",
    "IT-Sicherheit & Netze",
    "Maschinenbau & Fertigungstechnik (Campus Deutz)"
  ],
  "careerPaths": [
    {
      "role": "Fullstack / Cloud Developer (Köln/Bonn)",
      "salaryRange": "60.000 € – 78.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "IT-Consultant & Solution Architect",
      "salaryRange": "62.000 € – 80.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Das Praxissemester erfordert rechtzeitige Bewerbung bei Partnerunternehmen bis zum 4. Semester.",
    "Campus Gummersbach und Campus Deutz haben getrennte Prüfungsämter und Raumpläne."
  ],
  "faqs": [
    {
      "question": "Werden sowohl Campus Gummersbach als auch Deutz abgedeckt?",
      "answer": "Ja, KarriereBuch umfasst sowohl Informatik (Gummersbach) als auch Maschinenbau (Deutz)."
    }
  ]
},
  {
  "slug": "oth-regensburg-informatik",
  "university": "Ostbayerische Technische Hochschule Regensburg",
  "shortUni": "OTH Regensburg",
  "city": "Regensburg (BY)",
  "program": "Informatik & Ingenieurwissenschaften",
  "degrees": [
    "B.Sc. (210 ECTS)",
    "M.Sc. (90 ECTS)"
  ],
  "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
  "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
  "metaTitle": "OTH Regensburg Informatik Modulhandbuch | KarriereBuch",
  "metaDescription": "OTH Regensburg Modulhandbuch online planen: TechCampus Regensburg, Automotive IT, 210 ECTS und ECTS-Studienverlaufsplan.",
  "heroBadge": "OTH Regensburg • TechCampus",
  "heroTitle": "OTH Regensburg Informatik: Modulhandbuch & 210 ECTS Planer",
  "heroSubtitle": "Plane dein 7-semestriges Studium am TechCampus Regensburg mit 20-wöchigem Industriepraxissemester im bayerischen High-Tech-Cluster.",
  "keyModules": [
    {
      "name": "Mathematik für Informatik 1 & 2",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Programmieren 1 & 2 (C++ / Java)",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Softwareentwicklung"
    },
    {
      "name": "Automotive Software Engineering & Embedded",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Automotive IT"
    },
    {
      "name": "Praktisches Studiensemester in der Industrie (20 Wochen)",
      "ects": 30,
      "turnus": "5. Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Bachelorseminar",
      "ects": 15,
      "turnus": "7. Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Automotive Software & Fahrerassistenz",
    "Cloud-Architekturen & Cybersecurity",
    "Künstliche Intelligenz & Data Science",
    "Industrielle Automatisierung & IoT"
  ],
  "careerPaths": [
    {
      "role": "Automotive Software Engineer (BMW/Continental Regensburg)",
      "salaryRange": "63.000 € – 80.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Embedded Systems Specialist",
      "salaryRange": "62.000 € – 79.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Bayerische RaPO-Regelungen: Zulassung zum Praxissemester im 5. Semester erfordert mindestens 90 ECTS aus den ersten Semestern.",
    "Strikte Orientierungsfristen in Mathematik und Programmieren."
  ],
  "faqs": [
    {
      "question": "Wie viele ECTS hat der Informatik-Bachelor an der OTH Regensburg?",
      "answer": "Der Bachelor umfasst 210 ECTS über 7 Semester inklusive eines vollständigen Praxissemesters in der Industrie."
    }
  ]
},
  {
  "slug": "hpi-potsdam-it-systems",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "shortUni": "HPI Potsdam",
  "city": "Potsdam (BB)",
  "program": "IT-Systems Engineering & Data Engineering",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "HPI Potsdam IT-Systems Engineering Modulhandbuch | KarriereBuch",
  "metaDescription": "Hasso-Plattner-Institut (HPI) Potsdam Modulhandbuch & Studienverlaufsplan: Software-Architektur, Design Thinking, Cloud & ECTS-Prüfungsordnung.",
  "heroBadge": "HPI Potsdam • Top IT-Exzellenz",
  "heroTitle": "HPI Potsdam: Modulhandbuch & IT-Systems Engineering Planer",
  "heroSubtitle": "Plane dein Studium an Deutschlands renommiertestem universitären Exzellenzzentrum für IT-Systems Engineering und Data Engineering am HPI Griebnitzsee.",
  "keyModules": [
    {
      "name": "Einführung in die Programmiertechnik I & II (C++ / Python)",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Softwaretechnik"
    },
    {
      "name": "Mathematik für IT-Systems Engineering I–III",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Betriebssysteme, Rechnerarchitektur & Netzwerke",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Systeme"
    },
    {
      "name": "Software-Architektur & Design Thinking",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Engineering"
    },
    {
      "name": "Bachelorprojekt & Bachelorarbeit am HPI",
      "ects": 30,
      "turnus": "5.–6. Semester",
      "category": "Abschluss & Praxis"
    }
  ],
  "specializations": [
    "Software-Architektur & Enterprise Systems",
    "Data & Cloud Engineering",
    "Cybersecurity & IT-Systems",
    "Human Computer Interaction & Design Thinking"
  ],
  "careerPaths": [
    {
      "role": "Lead Software Architect / CTO Track",
      "salaryRange": "75.000 € – 105.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Cloud & Systems Engineer (Berlin/Potsdam)",
      "salaryRange": "72.000 € – 98.000 €",
      "demand": "Extrem hoch"
    }
  ],
  "pitfalls": [
    "Das ganzjährige HPI-Bachelorprojekt im 5. und 6. Semester erfordert exzellentes Zeitmanagement im Team.",
    "Strikte HPI-Aufnahmekriterien und anspruchsvolle theoretische Programmierprüfungen."
  ],
  "faqs": [
    {
      "question": "Ist das HPI Teil der Universität Potsdam?",
      "answer": "Ja, das HPI bildet als Digital-Engineering-Fakultät die gemeinsame IT-Spitzenfakultät der Universität Potsdam."
    }
  ]
},
  {
  "slug": "goethe-uni-frankfurt-informatik",
  "university": "Goethe-Universität Frankfurt am Main",
  "shortUni": "Goethe-Uni Frankfurt",
  "city": "Frankfurt am Main (HE)",
  "program": "Informatik & Wirtschaftsinformatik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Goethe-Uni Frankfurt Informatik Modulhandbuch | KarriereBuch",
  "metaDescription": "Goethe-Universität Frankfurt Informatik Modulhandbuch & Studienverlaufsplan: Campus Riedberg, FinTech, Algorithmen & ECTS-Prüfungsordnung.",
  "heroBadge": "Goethe-Uni • Campus Riedberg & FinTech",
  "heroTitle": "Goethe-Uni Frankfurt: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein Informatik- und Wirtschaftsinformatik-Studium am naturwissenschaftlichen Campus Riedberg mit direkter Anbindung an Frankfurt FinTech & Banken.",
  "keyModules": [
    {
      "name": "Praktische Informatik 1–3 (Algorithmen & Programmierung)",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Kerninformatik"
    },
    {
      "name": "Diskrete Mathematik & Lineare Algebra",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Datenbanksysteme & Informationsmanagement",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Datenbanken"
    },
    {
      "name": "Software-Praktikum im Team",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Seminar",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "FinTech, Blockchain & Financial Data Science",
    "Künstliche Intelligenz & Maschinelles Lernen",
    "Verteilte Systeme & Cloud Computing",
    "IT-Sicherheit & Kryptographie"
  ],
  "careerPaths": [
    {
      "role": "Financial Software Engineer / Quant IT (Frankfurt)",
      "salaryRange": "68.000 € – 92.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Enterprise IT Architect",
      "salaryRange": "65.000 € – 88.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Praktische Informatik 1 & 2 haben hohe Durchfallquoten und verlangen wöchentliche Programmieraufgaben.",
    "Frankfurter Bankpraktika sollten bereits ab dem 4. Semester vorbereitet werden."
  ],
  "faqs": [
    {
      "question": "Finden die Informatik-Vorlesungen am Campus Riedberg statt?",
      "answer": "Ja, der Fachbereich Informatik und Mathematik der Goethe-Universität befindet sich am modernen Campus Riedberg."
    }
  ]
},
  {
  "slug": "uni-hamburg-informatik",
  "university": "Universität Hamburg",
  "shortUni": "Uni Hamburg",
  "city": "Hamburg (HH)",
  "program": "Informatik & Software-System-Entwicklung",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Hamburg Informatik Modulhandbuch & Studienverlaufsplan | KarriereBuch",
  "metaDescription": "Universität Hamburg Informatik Modulhandbuch online analysieren: Campus Stellingen, Software-System-Entwicklung, KI & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Hamburg • Exzellenzuniversität",
  "heroTitle": "Uni Hamburg Informatik: Modulhandbuch & Studienplan",
  "heroSubtitle": "Plane dein Informatikstudium an der Exzellenzuniversität Hamburg am Campus Stellingen mit Schwerpunkt auf modernen Software-Architekturen und KI.",
  "keyModules": [
    {
      "name": "Softwareentwicklung I & II (Java & funktionale Sprachen)",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Softwareentwicklung"
    },
    {
      "name": "Mathematik für Informatiker 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Rechnerarchitektur & Betriebssysteme",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Technische Informatik"
    },
    {
      "name": "Software-Projekt (Integriertes Teamprojekt)",
      "ects": 12,
      "turnus": "SoSe",
      "category": "Projekt"
    },
    {
      "name": "Bachelorarbeit & Abschlusskolloquium",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Software-System-Entwicklung & Cloud",
    "Kognitive Systeme & Natural Language Processing",
    "Sicherheit in verteilten Systemen",
    "Mensch-Computer-Interaktion & Medieninformatik"
  ],
  "careerPaths": [
    {
      "role": "Software Architect / Cloud Specialist (Hamburg)",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "NLP & AI Engineer",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Extrem hoch"
    }
  ],
  "pitfalls": [
    "Strikte Orientierungsprüfungen in den mathematischen Grundlagenfächern.",
    "Pendeln zwischen Campus Stellingen und Hauptcampus bei Nebenfächern rechtzeitig einplanen."
  ],
  "faqs": [
    {
      "question": "Bietet die Uni Hamburg einen separaten Software-System-Entwicklung Bachelor an?",
      "answer": "Ja, neben der allgemeinen Informatik gibt es den praxisnahen B.Sc. Software-System-Entwicklung."
    }
  ]
},
  {
  "slug": "uni-heidelberg-informatik",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "shortUni": "Uni Heidelberg",
  "city": "Heidelberg (BW)",
  "program": "Informatik & Scientific Computing",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Heidelberg Informatik Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Heidelberg Informatik Modulhandbuch analysieren: IWR, Scientific Computing, Medical Data Science & ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Heidelberg • Exzellenzuniversität",
  "heroTitle": "Uni Heidelberg Informatik: Modulhandbuch & Prüfungsordnung",
  "heroSubtitle": "Plane dein Informatikstudium an Deutschlands ältester Universität am Interdisziplinären Zentrum für Wissenschaftliches Rechnen (IWR).",
  "keyModules": [
    {
      "name": "Einführung in die Praktische Informatik (IPK)",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Praktische Informatik"
    },
    {
      "name": "Algorithmen und Datenstrukturen (IAD)",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Theoretische Informatik"
    },
    {
      "name": "Mathematik für Informatiker I & II",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Scientific Computing & Simulation",
      "ects": 8,
      "turnus": "WiSe",
      "category": "IWR Rechnen"
    },
    {
      "name": "Bachelor-Arbeit & Präsentation",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Scientific Computing & Parallele Algorithmen (IWR)",
    "Image Processing & Computer Vision (HCI Heidelberg)",
    "Medizinische Informatik (Kooperation DKFZ)",
    "Data Science & Maschinelles Lernen"
  ],
  "careerPaths": [
    {
      "role": "Scientific Computing Specialist / Simulation Engineer",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Medical AI & Computer Vision Engineer",
      "salaryRange": "67.000 € – 90.000 €",
      "demand": "Extrem hoch"
    }
  ],
  "pitfalls": [
    "Hoher mathematischer Anspruch durch Kooperation mit dem Mathematikon am Campus Im Neuenheimer Feld.",
    "IPK und IAD erfordern wöchentliche Programmier-Abgaben mit Testat."
  ],
  "faqs": [
    {
      "question": "Gibt es Kooperationen mit dem DKFZ und EMBL?",
      "answer": "Ja, Heidelberger Informatik-Studierende können Module und Abschlussarbeiten direkt am Deutschen Krebsforschungszentrum schreiben."
    }
  ]
},
  {
  "slug": "uni-freiburg-informatik-mikrosysteme",
  "university": "Albert-Ludwigs-Universität Freiburg",
  "shortUni": "Uni Freiburg",
  "city": "Freiburg (BW)",
  "program": "Informatik & Mikrosystemtechnik (IMTEK)",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Freiburg Informatik & Mikrosystemtechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Freiburg Informatik & IMTEK Mikrosystemtechnik Modulhandbuch analysieren: Robotik, Embedded Systems & ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Freiburg • Technische Fakultät (TF)",
  "heroTitle": "Uni Freiburg Informatik & IMTEK: Modulhandbuch & Studienplan",
  "heroSubtitle": "Plane dein Studium an der Technischen Fakultät am Flugplatz: Spitzenforschung in Robotik (Burgard-Schule), Embedded Systems und Mikrosystemtechnik.",
  "keyModules": [
    {
      "name": "Informatik I & II (Programmierung in Java & Python)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Grundlagen"
    },
    {
      "name": "Mathematik für Studierende der Informatik I & II",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Systemsoftware & Rechnernetze",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Systeme"
    },
    {
      "name": "Künstliche Intelligenz & Robotik",
      "ects": 6,
      "turnus": "WiSe",
      "category": "Autonome Systeme"
    },
    {
      "name": "Bachelor-Arbeit an der TF",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Autonome Intelligente Systeme & Robotik",
    "Embedded Systems & Cyber-Physical Engineering",
    "Mikrosystemtechnik & Sensorik (IMTEK)",
    "Bioinformatik & Maschinelles Lernen"
  ],
  "careerPaths": [
    {
      "role": "Robotics Software Developer (Süddeutschland / CH)",
      "salaryRange": "67.000 € – 89.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Embedded Systems & IoT Architect",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Der Campus Technische Fakultät liegt am Flugplatz; Pendelzeiten zur Innenstadt einplanen.",
    "GOP-Fristen der Technischen Fakultät erfordern das Bestehen von Kernmodulen bis zum 3. Semester."
  ],
  "faqs": [
    {
      "question": "Ist Freiburg besonders stark in autonomer Robotik?",
      "answer": "Ja, Freiburg gilt international als Pionierstandort für SLAM-Algorithmen und mobile Robotik."
    }
  ]
},
  {
  "slug": "uni-leipzig-informatik",
  "university": "Universität Leipzig",
  "shortUni": "Uni Leipzig",
  "city": "Leipzig (SN)",
  "program": "Informatik & Data Science",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Leipzig Informatik & Data Science Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Leipzig Informatik Modulhandbuch & Studienverlaufsplan: ScaDS.AI, Big Data, Augusteum Campus & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Leipzig • ScaDS.AI Exzellenzzentrum",
  "heroTitle": "Uni Leipzig Informatik: Modulhandbuch & Data Science Planer",
  "heroSubtitle": "Studiere im historischen Augusteum am Augustusplatz mit direktem Zugriff auf das nationale KI- und Big-Data-Zentrum ScaDS.AI.",
  "keyModules": [
    {
      "name": "Modellierung & Programmierung I & II",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Programmierung"
    },
    {
      "name": "Lineare Algebra & Analysis für Informatiker",
      "ects": 20,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Datenbanksysteme I (ScaDS.AI)",
      "ects": 10,
      "turnus": "WiSe",
      "category": "Datenbanken"
    },
    {
      "name": "Softwaretechnik-Praktikum",
      "ects": 10,
      "turnus": "SoSe",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit Informatik",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Big Data & Skalierbare Analytik (ScaDS.AI)",
    "Bioinformatik & Molekulares Rechnen",
    "Wissensrepräsentation & Semantic Web",
    "Software Engineering & Cloud Computing"
  ],
  "careerPaths": [
    {
      "role": "Big Data & AI Architect (Leipzig/Berlin)",
      "salaryRange": "63.000 € – 84.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Bioinformatics Data Scientist",
      "salaryRange": "62.000 € – 80.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Umfangreiche 10-ECTS-Modulblöcke verlangen hohe Kontinuität in den Klausurphasen.",
    "Leistungsnachweise im Softwaretechnik-Praktikum haben strenge Meilensteine."
  ],
  "faqs": [
    {
      "question": "Was ist ScaDS.AI in Leipzig?",
      "answer": "ScaDS.AI ist eines der fünf nationalen KI-Kompetenzzentren Deutschlands, getragen von Uni Leipzig und TU Dresden."
    }
  ]
},
  {
  "slug": "uni-bremen-informatik-produktion",
  "university": "Universität Bremen",
  "shortUni": "Uni Bremen",
  "city": "Bremen (HB)",
  "program": "Informatik & Produktionstechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Bremen Informatik & Produktionstechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Bremen Informatik Modulhandbuch & Studienverlaufsplan: DFKI, Kognitive Robotik, Raumfahrttechnik & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Bremen • DFKI & Fallturm",
  "heroTitle": "Uni Bremen Informatik: Modulhandbuch & Kognitive Systeme",
  "heroSubtitle": "Plane dein Informatik- oder Ingenieurstudium am Technologiepark Bremen in direkter Kooperation mit dem DFKI und ZARM Fallturm.",
  "keyModules": [
    {
      "name": "Praktische Informatik 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Informatiker 1 & 2",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Theoretische Informatik & Logik",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Theorie"
    },
    {
      "name": "Kognitive Robotik & Künstliche Intelligenz (DFKI)",
      "ects": 12,
      "turnus": "SoSe",
      "category": "Robotik"
    },
    {
      "name": "Bachelorarbeit & Bachelorprojekt",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Kognitive Systeme & Künstliche Intelligenz (DFKI Bremen)",
    "Raumfahrt-Systemtechnik & Automatisierung (ZARM)",
    "Digitale Medien & Mensch-Technik-Interaktion",
    "Produktionstechnik & Industrie 4.0"
  ],
  "careerPaths": [
    {
      "role": "Cognitive Robotics Engineer (DFKI / Industrie)",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Aerospace Software Engineer (Bremen Space Hub)",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Extrem hoch"
    }
  ],
  "pitfalls": [
    "Praktische Informatik 2 verlangt komplexe Programmierprojekte in C und Java.",
    "Raumfahrtbezogene Module setzen Kenntnisse in Regelungstechnik voraus."
  ],
  "faqs": [
    {
      "question": "Welche Rolle spielt das DFKI an der Uni Bremen?",
      "answer": "Das Deutsche Forschungszentrum für Künstliche Intelligenz (DFKI) betreibt in Bremen das Robotics Innovation Center."
    }
  ]
},
  {
  "slug": "uni-wuerzburg-informatik-games",
  "university": "Julius-Maximilians-Universität Würzburg",
  "shortUni": "Uni Würzburg",
  "city": "Würzburg (BY)",
  "program": "Informatik & Games Engineering",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Würzburg Informatik & Games Engineering Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Würzburg Informatik & Games Engineering Modulhandbuch analysieren: Hubland Campus, Satellitentechnik, VR/AR & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Würzburg • Games & Space Tech",
  "heroTitle": "Uni Würzburg Informatik: Modulhandbuch & Games Engineering",
  "heroSubtitle": "Plane dein Studium am Campus Hubland mit Pionier-Schwerpunkten in Games Engineering, Virtueller Realität und Kleinsatelliten-Robotik.",
  "keyModules": [
    {
      "name": "Grundgebiete der Informatik 1 & 2",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Informatiker 1 & 2",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "3D-Echtzeit-Computergrafik & Game Engines",
      "ects": 10,
      "turnus": "SoSe",
      "category": "Games Engineering"
    },
    {
      "name": "Interaktive Computergraphik & VR/AR",
      "ects": 10,
      "turnus": "WiSe",
      "category": "Visual Computing"
    },
    {
      "name": "Bachelor-Thesis & Abschlusskolloquium",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Games Engineering, C++ & Unreal Engine",
    "Virtual Reality, Augmented Reality & HCI",
    "Telematik, Kleinsatelliten & Raumfahrtsysteme",
    "Künstliche Intelligenz & Data Science"
  ],
  "careerPaths": [
    {
      "role": "Lead Game Developer / Graphics Programmer",
      "salaryRange": "60.000 € – 80.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Spatial Computing / VR-AR Software Architect",
      "salaryRange": "64.000 € – 85.000 €",
      "demand": "Extrem hoch"
    }
  ],
  "pitfalls": [
    "Bayerische GOP-Fristen erfordern das Erreichen einer Mindestpunktzahl in den ersten Semestern.",
    "Games Engineering erfordert fortgeschrittene Lineare Algebra für 3D-Transformationen."
  ],
  "faqs": [
    {
      "question": "Ist Games Engineering ein eigenständiger Bachelor an der Uni Würzburg?",
      "answer": "Ja, Würzburg gehört zu den wenigen Universitäten mit einem akkreditierten universitären B.Sc. Games Engineering."
    }
  ]
},
  {
  "slug": "uni-passau-informatik-ai",
  "university": "Universität Passau",
  "shortUni": "Uni Passau",
  "city": "Passau (BY)",
  "program": "Informatik & Artificial Intelligence",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Passau Informatik & Artificial Intelligence Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Passau Informatik & AI Modulhandbuch online planen: IT-Sicherheit, Software Engineering, Inn-Campus & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Passau • Campus am Inn",
  "heroTitle": "Uni Passau Informatik: Modulhandbuch & AI-Studienplan",
  "heroSubtitle": "Studiere am preisgekrönten Campus am Inn mit exzellenter Betreuung in IT-Sicherheit, Software Engineering und KI-Grundlagen.",
  "keyModules": [
    {
      "name": "Programmierung 1 & 2 (Algorithmen & OOP)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Informatiker 1–3",
      "ects": 20,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Grundlagen der Künstlichen Intelligenz",
      "ects": 8,
      "turnus": "WiSe",
      "category": "KI"
    },
    {
      "name": "IT-Sicherheit & Kryptographie",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Sicherheit"
    },
    {
      "name": "Bachelorarbeit & Seminar",
      "ects": 14,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Artificial Intelligence & Machine Learning",
    "IT-Sicherheit & Sichere Systeme",
    "Software Systems & Distributed Computing",
    "Data Science & Algorithmen"
  ],
  "careerPaths": [
    {
      "role": "AI & Data Engineer (München/Passau/AT)",
      "salaryRange": "64.000 € – 84.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "IT Security Consultant",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "GOP-Bestimmungen erfordern planmäßiges Absolvieren der ersten mathematischen Prüfungen.",
    "Hoher Praxisanteil im Programmier-Praktikum erfordert frühe Gruppenbildung."
  ],
  "faqs": [
    {
      "question": "Ist die Uni Passau grenznah zu Österreich vernetzt?",
      "answer": "Ja, Passau hat enge Kooperationen mit oberösterreichischen Tech-Unternehmen und der JKU Linz."
    }
  ]
},
  {
  "slug": "uni-augsburg-informatik-wing",
  "university": "Universität Augsburg",
  "shortUni": "Uni Augsburg",
  "city": "Augsburg (BY)",
  "program": "Informatik & Wirtschaftsingenieurwesen",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Augsburg Informatik & WIng Modulhandbuch | KarriereBuch",
  "metaDescription": "Uni Augsburg Informatik & Wirtschaftsingenieurwesen Modulhandbuch & Studienverlaufsplan: IT-Sicherheit, KI, Produktion & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Augsburg • Innovationspark",
  "heroTitle": "Uni Augsburg Informatik & WIng: Modulhandbuch online",
  "heroSubtitle": "Plane dein Studium an der Universität Augsburg am Innovationspark mit Schwerpunkten in Softwaretechnik, KI und Werkstoffproduktion.",
  "keyModules": [
    {
      "name": "Informatik 1 & 2 (Programmierung & Datenstrukturen)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Lineare Algebra & Analysis für Ingenieure",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Einführung in die Künstliche Intelligenz",
      "ects": 6,
      "turnus": "WiSe",
      "category": "KI"
    },
    {
      "name": "Software-Projekt im Team",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Software Engineering & Verteilte Systeme",
    "Künstliche Intelligenz & Organic Computing",
    "Wirtschaftsingenieurwesen & Produktionssysteme",
    "IT-Sicherheit & Verlässliche Systeme"
  ],
  "careerPaths": [
    {
      "role": "Software Developer & Cloud Engineer (Raum München/Augsburg)",
      "salaryRange": "65.000 € – 85.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Industrial Operations & Supply Chain Engineer",
      "salaryRange": "64.000 € – 83.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Strenge bayerische GOP-Fristen in den Grundlagenmodulen des 1. und 2. Semesters.",
    "Wahlmodule im WIng erfordern rechtzeitige Abstimmung zwischen Wirtschafts- und Informatikfakultät."
  ],
  "faqs": [
    {
      "question": "Wie nah liegt Augsburg am Münchner IT-Arbeitsmarkt?",
      "answer": "Mit 30 Minuten Bahnfahrt zum Münchner Hbf pendeln viele Studierende zu Praktika und Werkstudentenjobs nach München."
    }
  ]
},
  {
  "slug": "uni-konstanz-informatik",
  "university": "Universität Konstanz",
  "shortUni": "Uni Konstanz",
  "city": "Konstanz (BW)",
  "program": "Information Engineering & Informatik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Konstanz Information Engineering Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Konstanz Information Engineering Modulhandbuch & Studienverlaufsplan: Data Analytics, Visual Computing, Bodensee-Campus & ECTS.",
  "heroBadge": "Uni Konstanz • Exzellenzuniversität",
  "heroTitle": "Uni Konstanz Information Engineering: Modulhandbuch & Studienplan",
  "heroSubtitle": "Studiere an der Reformuniversität am Bodensee mit international führender Expertise in Visual Analytics, Data Science und Mensch-Maschine-Interaktion.",
  "keyModules": [
    {
      "name": "Algorithmen und Datenstrukturen I & II",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Lineare Algebra & Analysis für Information Engineers",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Visual Analytics & Information Visualization (Keim-Schule)",
      "ects": 9,
      "turnus": "WiSe",
      "category": "Visual Computing"
    },
    {
      "name": "Data Science & Maschinelles Lernen",
      "ects": 9,
      "turnus": "SoSe",
      "category": "Data Science"
    },
    {
      "name": "Bachelorarbeit & Disputation",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Visual Analytics & Datenvisualisierung",
    "Machine Learning & Big Data Engineering",
    "Mensch-Computer-Interaktion & Usability",
    "Sicherheit & Netzwerkinfrastrukturen"
  ],
  "careerPaths": [
    {
      "role": "Data Visualization & Analytics Specialist",
      "salaryRange": "67.000 € – 88.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Data Engineer / ML Engineer (Bodensee / CH)",
      "salaryRange": "72.000 € – 95.000 € (DACH/CH)",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Orientierungsprüfung bis zum Ende des 3. Semesters zwingend erforderlich.",
    "Der Studiengang Information Engineering verbindet Informatik und Statistik intensiv."
  ],
  "faqs": [
    {
      "question": "Gilt Konstanz als weltweites Zentrum für Visual Analytics?",
      "answer": "Ja, der Lehrstuhl von Prof. Daniel Keim in Konstanz gehört weltweit zu den einflussreichsten Instituten für visuelle Datenanalyse."
    }
  ]
},
  {
  "slug": "uni-ulm-informatik-elektrotechnik",
  "university": "Universität Ulm",
  "shortUni": "Uni Ulm",
  "city": "Ulm (BW)",
  "program": "Informatik & Elektrotechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Ulm Informatik & Elektrotechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Ulm Informatik & Elektrotechnik Modulhandbuch analysieren: Wissenschaftsstadt Ulm, Batterieforschung, Kognitive Systeme & ECTS.",
  "heroBadge": "Uni Ulm • Wissenschaftsstadt",
  "heroTitle": "Uni Ulm Informatik & ET: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein Studium an der Universität Ulm im Herzen der Wissenschaftsstadt mit Spitzenforschung in Batterietechnologie, KI und Sensorik.",
  "keyModules": [
    {
      "name": "Praktische Informatik I & II",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Höhere Mathematik I–III",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Grundlagen der Elektrotechnik I & II",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Elektrotechnik"
    },
    {
      "name": "Kognitive Systeme & Mensch-Maschine-Interaktion",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Kognition"
    },
    {
      "name": "Bachelorarbeit Uni Ulm",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Kognitive Systeme & Künstliche Intelligenz",
    "Batterietechnologie & Elektrochemische Energiespeicher (HIU)",
    "Automotive Sensorik & Fahrerassistenz",
    "Verteilte Softwaresysteme & Cloud"
  ],
  "careerPaths": [
    {
      "role": "Automotive Sensor & Software Engineer (Ulm/Stuttgart)",
      "salaryRange": "66.000 € – 87.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Battery Management Systems (BMS) Specialist",
      "salaryRange": "67.000 € – 89.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Orientierungsprüfung bis zum 3. Fachsemester laut SPO der Uni Ulm strikt einzuhalten.",
    "Umfangreiche Laborpraktika in der Wissenschaftsstadt erfordern Anwesenheitspflicht."
  ],
  "faqs": [
    {
      "question": "Welche Industrie-Partner sind in der Wissenschaftsstadt Ulm angesiedelt?",
      "answer": "Daimler TSS, BMW Car IT, Continental, Nokia Bell Labs und das Helmholtz-Institut Ulm (HIU)."
    }
  ]
},
  {
  "slug": "uni-luebeck-medizinische-informatik",
  "university": "Universität zu Lübeck",
  "shortUni": "Uni Lübeck",
  "city": "Lübeck (SH)",
  "program": "Medizinische Informatik & Robotik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Lübeck Medizinische Informatik Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität zu Lübeck Medizinische Informatik & Robotik Modulhandbuch: Life Science Campus, Medizintechnik, KI & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Lübeck • Life Science Campus",
  "heroTitle": "Uni Lübeck Medizinische Informatik: Modulhandbuch & Studienplan",
  "heroSubtitle": "Studiere an der renommierten Life-Science-Universität Lübeck an der Schnittstelle von Software Engineering, Chirurgie-Robotik und Medizintechnik.",
  "keyModules": [
    {
      "name": "Einführung in die Programmierung (Java & C++)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Informatiker 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Medizinische Informationssysteme & Standards (HL7/DICOM)",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Medizininformatik"
    },
    {
      "name": "Robotik und bildgeführte Interventionen",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Robotik"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Medizinische Bildverarbeitung & KI-Diagnostik",
    "Robotik in der Chirurgie & Mechatronik",
    "Klinische Informationssysteme & Datenschutz",
    "Kognitive Systeme & Neuroinformatik"
  ],
  "careerPaths": [
    {
      "role": "Medical Software Architect (Dräger / Philips / MedTech)",
      "salaryRange": "66.000 € – 88.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Healthcare IT & Compliance Specialist",
      "salaryRange": "64.000 € – 85.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Strikte Schnittstellen-Standards (DICOM, HL7, FHIR) erfordern präzise Einarbeitung in regulatorische Vorgaben.",
    "Mathematische Klausuren haben universitäres Exzellenzniveau."
  ],
  "faqs": [
    {
      "question": "Ist die Uni Lübeck auf Medizintechnik spezialisiert?",
      "answer": "Ja, Lübeck gilt im DACH-Raum als eine der führenden Life-Science- und Medizintechnik-Universitäten mit engem Klinik-Campus."
    }
  ]
},
  {
  "slug": "uni-siegen-informatik-maschinenbau",
  "university": "Universität Siegen",
  "shortUni": "Uni Siegen",
  "city": "Siegen (NW)",
  "program": "Informatik & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Siegen Informatik & Maschinenbau Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Siegen Informatik & Maschinenbau Modulhandbuch analysieren: Campus Hölderlin, Sensorik, Mittelstand 4.0 & ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Siegen • Campus Hölderlin",
  "heroTitle": "Uni Siegen Informatik & MB: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein Studium an der Universität Siegen mit starker Verzahnung zum südwestfälischen Weltmarktführer-Mittelstand.",
  "keyModules": [
    {
      "name": "Praktische Informatik I & II",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Ingenieure / Informatiker 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Technische Mechanik & Konstruktionslehre",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Ingenieurwissenschaften"
    },
    {
      "name": "Sensorik & Messdatenverarbeitung",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Sensorik"
    },
    {
      "name": "Bachelorarbeit Uni Siegen",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Eingebettete Systeme & Industrielle Sensorik",
    "Produktionstechnik & Digitale Fabrik (Südwestfalen)",
    "Software Engineering & Cloud-Plattformen",
    "Visual Computing & Virtual Reality"
  ],
  "careerPaths": [
    {
      "role": "Embedded Systems Developer (Hidden Champions)",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Smart Factory Automation Engineer",
      "salaryRange": "64.000 € – 84.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Prüfungsblöcke in Höherer Mathematik verlangen hohe Übungskontinuität.",
    "Campus Paul-Bonatz und Hölderlin erfordern rechtzeitige Wegeplanung."
  ],
  "faqs": [
    {
      "question": "Welche Vorteile hat Südwestfalen für Ingenieur-Absolventen?",
      "answer": "Südwestfalen ist Deutschlands Region mit der dritthöchsten Dichte an industriellen Weltmarktführern (Hidden Champions)."
    }
  ]
},
  {
  "slug": "uni-rostock-informatik-maschinenbau",
  "university": "Universität Rostock",
  "shortUni": "Uni Rostock",
  "city": "Rostock (MV)",
  "program": "Informatik & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Rostock Informatik & Maschinenbau Modulhandbuch | KarriereBuch",
  "metaDescription": "Universität Rostock Informatik & Maschinenbau Modulhandbuch: Maritime Systeme, Windkraft, Albert-Einstein-Straße & ECTS-Prüfungsordnung.",
  "heroBadge": "Uni Rostock • Hanse & Ostsee Tech",
  "heroTitle": "Uni Rostock: Modulhandbuch & Ingenieur-Studienplan",
  "heroSubtitle": "Plane dein Studium an der traditionsreichen Universität Rostock an der Ostsee mit maritimer Spitzentechnologie und regenerativer Offshore-Energie.",
  "keyModules": [
    {
      "name": "Informatik I & II (Grundlagen & Programmierung)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Ingenieure 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Technische Mechanik & Werkstofftechnik",
      "ects": 18,
      "turnus": "WiSe / SoSe",
      "category": "Mechanik"
    },
    {
      "name": "Maritime Systeme & Mechatronik",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Maritime Technik"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Maritime Systeme & Schiffstechnik",
    "Offshore-Windenergie & Regenerative Antriebe",
    "Software Engineering & Technische Informatik",
    "Sensorik & Unterwasser-Robotik"
  ],
  "careerPaths": [
    {
      "role": "Maritime Systems & Offshore Engineer",
      "salaryRange": "64.000 € – 84.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Software Developer Wind Energy & Utilities",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Anspruchsvolle Mechanik- und Mathematikprüfungen in den ersten Semestern.",
    "Maritime Spezialisierungen setzen solides Strömungsmechanik-Verständnis voraus."
  ],
  "faqs": [
    {
      "question": "Wie alt ist die Universität Rostock?",
      "answer": "Gegründet 1419, ist sie die älteste Universität im gesamten Ostseeraum."
    }
  ]
},
  {
  "slug": "cau-kiel-informatik-elektrotechnik",
  "university": "Christian-Albrechts-Universität zu Kiel",
  "shortUni": "CAU Kiel",
  "city": "Kiel (SH)",
  "program": "Informatik & Elektrotechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "CAU Kiel Informatik & Elektrotechnik Modulhandbuch | KarriereBuch",
  "metaDescription": "CAU Kiel Informatik & Elektrotechnik Modulhandbuch online analysieren: Technische Fakultät, Meeresforschung, Halbleiter & ECTS-Prüfungsordnung.",
  "heroBadge": "CAU Kiel • Technische Fakultät",
  "heroTitle": "CAU Kiel: Modulhandbuch & Technische Fakultät Planer",
  "heroSubtitle": "Plane dein Studium an der Technischen Fakultät der CAU Kiel an der Kieler Förde mit Schwerpunkten in Leistungselektronik, Sensorik und IT-Systemen.",
  "keyModules": [
    {
      "name": "Informatik I & II (Programmierung & Algorithmen)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Höhere Mathematik für Studierende der TF 1–3",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Elektrotechnik & Schaltungstechnik",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Elektrotechnik"
    },
    {
      "name": "Eingebettete Systeme & Mikroelektronik",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Systeme"
    },
    {
      "name": "Bachelor-Arbeit an der TF Kiel",
      "ects": 12,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Leistungselektronik & Erneuerbare Energien",
    "Sensorik, Nanotechnologie & Halbleiter",
    "Eingebettete Systeme & Maritime IT",
    "Software Engineering & Verteilte Systeme"
  ],
  "careerPaths": [
    {
      "role": "Power Electronics & Renewable Systems Engineer",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Embedded Software & Hardware Developer",
      "salaryRange": "64.000 € – 84.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Klausuren an der Technischen Fakultät haben hohe Anforderungen in Schaltungssimulation und Mathematik.",
    "Rechtzeitige Vorbereitung der Laborpraktika an der Förde."
  ],
  "faqs": [
    {
      "question": "Ist die Technische Fakultät räumlich vom Hauptcampus getrennt?",
      "answer": "Ja, die TF liegt am Ostufer der Kieler Förde auf einem modernen Forschungscampus."
    }
  ]
},
  {
  "slug": "htw-berlin-informatik-wing",
  "university": "Hochschule für Technik und Wirtschaft Berlin",
  "shortUni": "HTW Berlin",
  "city": "Berlin (BE)",
  "program": "Angewandte Informatik, WIng & Maschinenbau",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (90 / 120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
  "semestersText": "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
  "metaTitle": "HTW Berlin Angewandte Informatik & WIng Modulhandbuch | KarriereBuch",
  "metaDescription": "HTW Berlin Modulhandbuch & Studienverlaufsplan: Campus Wilhelminenhof, Spree-Campus, Software Engineering, Startups & ECTS.",
  "heroBadge": "HTW Berlin • Campus Wilhelminenhof",
  "heroTitle": "HTW Berlin: Modulhandbuch & Studienverlaufsplan",
  "heroSubtitle": "Plane dein praxisnahes Studium an Berlins größter Fachhochschule am Campus Wilhelminenhof direkt an der Spree mit bester Vernetzung zur Startup-Szene.",
  "keyModules": [
    {
      "name": "Grundlagen der Informatik & Programmierung 1 & 2",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Programmierung"
    },
    {
      "name": "Mathematik für Informatiker 1 & 2",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Web-Technologien & Cloud-Entwicklung",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Web Development"
    },
    {
      "name": "Betriebliches Praktikum in der Berliner Tech-Szene",
      "ects": 15,
      "turnus": "5. Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Kolloquium",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Web- & Mobile-Softwareentwicklung",
    "Wirtschaftsingenieurwesen & Supply Chain Management",
    "Künstliche Intelligenz & Data Science",
    "Regenerative Energiesysteme & Mechatronik"
  ],
  "careerPaths": [
    {
      "role": "Fullstack / Cloud Developer (Berliner Startups)",
      "salaryRange": "62.000 € – 80.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Operations & Supply Chain Manager",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Hohe Bewerberzahlen auf Vertiefungs-Wahlpflichtmodule; frühe Belegung im LSF erforderlich.",
    "Praktikumssemester muss vor Beginn vom Prüfungsamt freigegeben werden."
  ],
  "faqs": [
    {
      "question": "Welcher Campus ist für Informatik zuständig?",
      "answer": "Die meisten technischen und gestalterischen Studiengänge befinden sich am Campus Wilhelminenhof in Oberschöneweide."
    }
  ]
},
  {
  "slug": "bht-berlin-informatik-maschinenbau",
  "university": "Berliner Hochschule für Technik",
  "shortUni": "BHT Berlin",
  "city": "Berlin (BE)",
  "program": "Technische Informatik & Elektrotechnik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (90 / 120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
  "metaTitle": "BHT Berlin Technische Informatik Modulhandbuch | KarriereBuch",
  "metaDescription": "Berliner Hochschule für Technik (ehem. Beuth) Modulhandbuch analysieren: Campus Wedding, Robotik, Elektrotechnik & ECTS-Prüfungsordnung.",
  "heroBadge": "BHT Berlin • Campus Wedding",
  "heroTitle": "BHT Berlin: Modulhandbuch & Technische Informatik Planer",
  "heroSubtitle": "Plane dein anwendungsorientiertes Studium an der BHT Berlin (ehemals Beuth Hochschule) mit modernsten Laboren im Herzen von Berlin-Wedding.",
  "keyModules": [
    {
      "name": "Programmierung 1 & 2 (C/C++ & Java)",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Lineare Algebra & Analysis für Ingenieure",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Mikroprozessortechnik & Embedded Linux",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Hardware"
    },
    {
      "name": "Praxisphase im Berliner Mittelstand / Industrie",
      "ects": 15,
      "turnus": "5. Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Mündliche Prüfung",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Technische Informatik & Embedded Systems",
    "Automatisierungstechnik & Mechatronik",
    "Nachrichtentechnik & Hochfrequenz",
    "Industrieller Maschinenbau & Konstruktion"
  ],
  "careerPaths": [
    {
      "role": "Embedded Linux & Hardware Engineer (Berlin)",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Automation & Robotics Technician",
      "salaryRange": "61.000 € – 79.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Mikroprozessortechnik und Schaltungsanalyse erfordern praktische Laborprüfungen.",
    "Praxisphasen-Vertrag muss vor Semesterstart genehmigt sein."
  ],
  "faqs": [
    {
      "question": "Ist die BHT Berlin die frühere Beuth Hochschule?",
      "answer": "Ja, im Jahr 2021 wurde die traditionsreiche Beuth Hochschule in Berliner Hochschule für Technik (BHT) umbenannt."
    }
  ]
},
  {
  "slug": "haw-hamburg-informatik-automotive",
  "university": "Hochschule für Angewandte Wissenschaften Hamburg",
  "shortUni": "HAW Hamburg",
  "city": "Hamburg (HH)",
  "program": "Angewandte Informatik, Fahrzeugtechnik & Flugzeugbau",
  "degrees": [
    "B.Sc. (210 ECTS)",
    "M.Sc. (90 ECTS)"
  ],
  "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
  "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
  "metaTitle": "HAW Hamburg Informatik & Flugzeugbau Modulhandbuch | KarriereBuch",
  "metaDescription": "HAW Hamburg Modulhandbuch & Studienverlaufsplan: Campus Berliner Tor, Flugzeugbau, Automotive, 210 ECTS & ECTS-Prüfungsordnung.",
  "heroBadge": "HAW Hamburg • Campus Berliner Tor",
  "heroTitle": "HAW Hamburg: Modulhandbuch & Flugzeugbau / Automotive Planer",
  "heroSubtitle": "Plane dein 7-semestriges Studium am Campus Berliner Tor mit einzigartigen Schwerpunkten im Flugzeugbau, Fahrzeugtechnik und Angewandter Informatik.",
  "keyModules": [
    {
      "name": "Informatik 1 & 2 (Algorithmen & objektorientiertes Design)",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Ingenieurmathematik 1–3",
      "ects": 20,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Flugzeugbau / Fahrzeugdynamik",
      "ects": 10,
      "turnus": "WiSe",
      "category": "Mobility Engineering"
    },
    {
      "name": "Praxissemester in der Luftfahrt / Automotive (20 Wochen)",
      "ects": 30,
      "turnus": "5. Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelor-Thesis & Kolloquium",
      "ects": 15,
      "turnus": "7. Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Flugzeugbau & Kabinensysteme (Airbus Partner)",
    "Fahrzeugtechnik & Elektromobilität",
    "Softwareentwicklung & Cloud-Systeme",
    "Eingebettete Systeme & Avionik"
  ],
  "careerPaths": [
    {
      "role": "Aircraft Cabin & Systems Engineer (Airbus Hamburg)",
      "salaryRange": "66.000 € – 86.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Automotive Software & Testing Engineer",
      "salaryRange": "64.000 € – 83.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Das 20-wöchige Praxissemester erfordert mindestens 90 ECTS aus dem Grundstudium.",
    "Flugzeugbau-Module setzen exzellente Technische Mechanik-Kenntnisse voraus."
  ],
  "faqs": [
    {
      "question": "Welche Verbindung hat die HAW Hamburg zu Airbus?",
      "answer": "Der Campus Berliner Tor ist eine der wichtigsten Kaderschmieden für Ingenieure des Hamburger Airbus-Werks Finkenwerder."
    }
  ]
},
  {
  "slug": "frankfurt-uas-informatik-maschinenbau",
  "university": "Frankfurt University of Applied Sciences",
  "shortUni": "Frankfurt UAS",
  "city": "Frankfurt am Main (HE)",
  "program": "Informatik, Maschinenbau & Elektrotechnik",
  "degrees": [
    "B.Sc. (180 / 210 ECTS)",
    "M.Sc. (90 / 120 ECTS)"
  ],
  "ectsText": "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
  "semestersText": "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
  "metaTitle": "Frankfurt UAS Informatik & Maschinenbau Modulhandbuch | KarriereBuch",
  "metaDescription": "Frankfurt University of Applied Sciences Modulhandbuch: Nibelungenplatz Campus, FinTech IT, Maschinenbau & ECTS-Prüfungsordnung.",
  "heroBadge": "Frankfurt UAS • Campus Nibelungenplatz",
  "heroTitle": "Frankfurt UAS: Modulhandbuch & Ingenieur-Studienplan",
  "heroSubtitle": "Studiere an der Frankfurt UAS am Nibelungenplatz mit praxisorientierten Studiengängen in IT, Automatisierung und Maschinenbau in der Metropole Frankfurt.",
  "keyModules": [
    {
      "name": "Programmierung I & II",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Informatik"
    },
    {
      "name": "Mathematik für Ingenieure und Informatiker 1 & 2",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Rechnernetze & Verteilte Systeme",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Netzwerke"
    },
    {
      "name": "Industrieprojekt / Praxisphase",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Praxis"
    },
    {
      "name": "Bachelorarbeit & Bachelorkolloquium",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Wirtschaftsinformatik & Financial IT",
    "Maschinenbau & Digitale Konstruktion",
    "Elektrotechnik & Smart Grid",
    "IT-Sicherheit & Netzinfrastrukturen"
  ],
  "careerPaths": [
    {
      "role": "IT Developer & Systems Consultant (Rhein-Main)",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Mechanical Design Engineer",
      "salaryRange": "62.000 € – 80.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Strikte Klausurfristen und begrenzte Versuche laut hessischer Prüfungsordnung.",
    "Prüfungsanmeldungen über das Portal der Frankfurt UAS haben verbindliche Ausschlussfristen."
  ],
  "faqs": [
    {
      "question": "Wie groß ist die Frankfurt UAS?",
      "answer": "Mit über 15.000 Studierenden ist sie eine der größten anwendungsorientierten Hochschulen Hessens."
    }
  ]
},
  {
  "slug": "th-deggendorf-ai-mechatronik",
  "university": "Technische Hochschule Deggendorf",
  "shortUni": "TH Deggendorf (DIT)",
  "city": "Deggendorf (BY)",
  "program": "Artificial Intelligence & Mechatronik (English Track)",
  "degrees": [
    "B.Sc. (210 ECTS)",
    "M.Sc. (90 ECTS)"
  ],
  "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
  "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
  "metaTitle": "TH Deggendorf Artificial Intelligence Modulhandbuch | KarriereBuch",
  "metaDescription": "TH Deggendorf (DIT) Artificial Intelligence Modulhandbuch & Studienverlaufsplan: International Campus, 210 ECTS & ECTS-Prüfungsordnung.",
  "heroBadge": "TH Deggendorf • Top International Campus",
  "heroTitle": "TH Deggendorf: Modulhandbuch & AI-Studienplaner",
  "heroSubtitle": "Plane dein 7-semestriges, international ausgerichtetes Studium an der TH Deggendorf (DIT) mit vollständigen englischsprachigen AI- und Mechatronik-Tracks.",
  "keyModules": [
    {
      "name": "Programming in Python & C++",
      "ects": 14,
      "turnus": "WiSe / SoSe",
      "category": "Computer Science"
    },
    {
      "name": "Mathematics for AI & Machine Learning I–III",
      "ects": 20,
      "turnus": "WiSe / SoSe",
      "category": "Mathematics"
    },
    {
      "name": "Deep Learning & Computer Vision",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Artificial Intelligence"
    },
    {
      "name": "Practical Internship Semester in Industry (20 Weeks)",
      "ects": 30,
      "turnus": "5. Semester",
      "category": "Internship"
    },
    {
      "name": "Bachelor Thesis & Colloquium",
      "ects": 15,
      "turnus": "7. Semester",
      "category": "Thesis"
    }
  ],
  "specializations": [
    "Applied Artificial Intelligence & Data Science",
    "Autonomous Mechatronic Systems & Robotics",
    "High-Performance Computing & Cloud",
    "Embedded Intelligence & Edge AI"
  ],
  "careerPaths": [
    {
      "role": "International AI Software Engineer (Munich/Deggendorf/AT)",
      "salaryRange": "65.000 € – 86.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Mechatronics & Robotics Specialist",
      "salaryRange": "63.000 € – 82.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Bayerische RaPO-Regelungen: Fristen für GOP und Zulassungsvoraussetzungen zum 5. Praxissemester.",
    "Englischsprachige Prüfungen verlangen sicheres wissenschaftliches Englisch."
  ],
  "faqs": [
    {
      "question": "Bietet die DIT englischsprachige Bachelor-Studiengänge an?",
      "answer": "Ja, der B.Sc. Artificial Intelligence wird vollständig auf Englisch unterrichtet und zieht internationale Studierende an."
    }
  ]
},
  {
  "slug": "uni-wien-informatik-data-science",
  "university": "Universität Wien",
  "shortUni": "Uni Wien",
  "city": "Wien (Wien)",
  "program": "Informatik & Wirtschaftsinformatik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "Uni Wien Informatik Modulhandbuch & Curriculum | KarriereBuch",
  "metaDescription": "Universität Wien Informatik Modulhandbuch & Curriculum: Währinger Straße Campus, Data Science, StEOP & ECTS-Studienverlaufsplan.",
  "heroBadge": "Uni Wien • Fakultät für Informatik",
  "heroTitle": "Uni Wien Informatik: Modulhandbuch & Curriculum online",
  "heroSubtitle": "Plane dein Informatik- und Data-Science-Studium an der traditionsreichen Universität Wien an der Währinger Straße mit exzellenter algorithmischer Fundierung.",
  "keyModules": [
    {
      "name": "StEOP: Einführung in die Informatik & Programmierung",
      "ects": 15,
      "turnus": "WiSe",
      "category": "StEOP Grundlagen"
    },
    {
      "name": "Analysis & Lineare Algebra für Informatik",
      "ects": 16,
      "turnus": "WiSe / SoSe",
      "category": "Mathematik"
    },
    {
      "name": "Algorithmen und Datenstrukturen",
      "ects": 8,
      "turnus": "SoSe",
      "category": "Theorie"
    },
    {
      "name": "Data Science & Maschinelles Lernen",
      "ects": 8,
      "turnus": "WiSe",
      "category": "Data Science"
    },
    {
      "name": "Bachelorarbeit & Bachelorseminar",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Abschluss"
    }
  ],
  "specializations": [
    "Data Science & Scientific Computing",
    "Wirtschaftsinformatik & Digital Enterprise",
    "Software Architecture & Security",
    "Visual Computing & Mensch-Maschine-Interaktion"
  ],
  "careerPaths": [
    {
      "role": "Data Scientist / Software Engineer (Wien/München)",
      "salaryRange": "60.000 € – 84.000 €",
      "demand": "Sehr hoch"
    },
    {
      "role": "Business IT Architect & Consultant",
      "salaryRange": "61.000 € – 82.000 €",
      "demand": "Hoch"
    }
  ],
  "pitfalls": [
    "Studieneingangs- und Orientierungsphase (StEOP): Ohne positive StEOP-Prüfungen dürfen keine weiterführenden Module belegt werden.",
    "Prüfungsanmeldungen über u:space erfordern strikte Punktevergabe."
  ],
  "faqs": [
    {
      "question": "Wie unterscheidet sich die Informatik an der Uni Wien von der TU Wien?",
      "answer": "Die Uni Wien legt Schwerpunkte auf theoretische Informatik, Data Science und Wirtschaftsinformatik, während die TU Wien stärkere ingenieurnahe Vertiefungen bietet."
    }
  ]
},
  {
  "slug": "jku-linz-artificial-intelligence",
  "university": "Johannes Kepler Universität Linz",
  "shortUni": "JKU Linz",
  "city": "Linz (OÖ)",
  "program": "Artificial Intelligence, Informatik & Mechatronik",
  "degrees": [
    "B.Sc. (180 ECTS)",
    "M.Sc. (120 ECTS)"
  ],
  "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
  "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
  "metaTitle": "JKU Linz Artificial Intelligence Modulhandbuch | KarriereBuch",
  "metaDescription": "JKU Linz Artificial Intelligence Modulhandbuch & Curriculum: Sepp Hochreiter AI Lab, LSTM-Erfinder, Mechatronik & ECTS-Studienverlaufsplan.",
  "heroBadge": "JKU Linz • Sepp Hochreiter AI Lab",
  "heroTitle": "JKU Linz: Modulhandbuch & Artificial Intelligence Curriculum",
  "heroSubtitle": "Plane dein Studium an der Geburtsstätte des LSTM-Netzwerks von Prof. Sepp Hochreiter – Österreichs führendem Hotspot für KI, Deep Learning und Mechatronik.",
  "keyModules": [
    {
      "name": "StEOP: Introduction to Artificial Intelligence & Python",
      "ects": 12,
      "turnus": "WiSe",
      "category": "StEOP AI"
    },
    {
      "name": "Mathematics for AI (Linear Algebra, Calculus, Probability)",
      "ects": 24,
      "turnus": "WiSe / SoSe",
      "category": "Mathematics"
    },
    {
      "name": "Machine Learning & Deep Learning (Hochreiter Schule)",
      "ects": 12,
      "turnus": "WiSe / SoSe",
      "category": "Deep Learning"
    },
    {
      "name": "Symbolic AI & Knowledge Representation",
      "ects": 6,
      "turnus": "SoSe",
      "category": "Symbolic AI"
    },
    {
      "name": "Bachelor Thesis in AI",
      "ects": 15,
      "turnus": "Jedes Semester",
      "category": "Thesis"
    }
  ],
  "specializations": [
    "Deep Learning, Neural Networks & Generative AI",
    "Symbolic AI, Logic & Automated Reasoning",
    "Robotics, Autonomous Mechatronics & Control",
    "AI in Life Sciences & Medicine"
  ],
  "careerPaths": [
    {
      "role": "Deep Learning Research Engineer (Global / DACH)",
      "salaryRange": "72.000 € – 102.000 €",
      "demand": "Extrem hoch"
    },
    {
      "role": "Mechatronic AI Specialist (Linz Industrial Hub)",
      "salaryRange": "65.000 € – 88.000 €",
      "demand": "Sehr hoch"
    }
  ],
  "pitfalls": [
    "Das AI-Curriculum an der JKU ist mathematisch extrem anspruchsvoll und verlangt hohes Abstraktionsvermögen.",
    "StEOP-Prüfungen müssen im 1. Studienjahr positiv abgeschlossen werden."
  ],
  "faqs": [
    {
      "question": "Wer leitet das AI-Institut an der JKU Linz?",
      "answer": "Prof. Sepp Hochreiter, der Erfinder der Long Short-Term Memory (LSTM) Netzwerke, leitet das Institut für Machine Learning."
    }
  ]
},
  {
    "slug": "lmu-muenchen-informatik-data-science",
    "university": "Ludwig-Maximilians-Universität München",
    "shortUni": "LMU München",
    "city": "München (BY)",
    "program": "Informatik, Medieninformatik & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "LMU München Informatik & Data Science Modulhandbuch | KarriereBuch",
    "metaDescription": "LMU München Modulhandbuch & Prüfungsordnung: Medieninformatik, Data Science, Mensch-Maschine-Interaktion und ECTS-Studienverlaufsplan interaktiv analysieren.",
    "heroBadge": "LMU München • Exzellenzuniversität",
    "heroTitle": "LMU München: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Plane dein Studium an der LMU München im Institut für Informatik. Behalte Nebenfach-ECTS, Medieninformatik-Wahlpflichtkataloge und Data-Science-Pfad perfekt im Überblick.",
    "keyModules": [
      {
        "name": "Einführung in die Programmierung (Java/Python)",
        "ects": 6,
        "turnus": "WiSe",
        "category": "Grundlagen"
      },
      {
        "name": "Lineare Algebra & Diskrete Strukturen",
        "ects": 9,
        "turnus": "WiSe",
        "category": "Mathematik"
      },
      {
        "name": "Algorithmen und Datenstrukturen",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Kerninformatik"
      },
      {
        "name": "Mediengestaltung & Mensch-Maschine-Interaktion",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Medieninformatik"
      },
      {
        "name": "Statistisches Lernen & Data Science",
        "ects": 9,
        "turnus": "WiSe",
        "category": "Data Science"
      },
      {
        "name": "Bachelorarbeit Informatik / Medieninformatik",
        "ects": 15,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Medieninformatik & Human-Computer Interaction",
      "Data Science & Statistical Learning",
      "Datenbanksysteme & Big Data Management",
      "Theoretische Informatik & Logik"
    ],
    "careerPaths": [
      {
        "role": "Data Scientist / Machine Learning Engineer",
        "salaryRange": "65.000 € – 88.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "UX/UI Software Engineer & Creative Technologist",
        "salaryRange": "58.000 € – 76.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Full-Stack Software Entwickler (München Tech)",
        "salaryRange": "60.000 € – 82.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Nebenfach (z.B. BWL, Statistik, Medienwissenschaft) umfasst 30–60 ECTS und hat eigene Klausuranmeldefristen.",
      "Voraussetzungsketten in den Mathematischen Grundlagen für Fortgeschrittene Informatik."
    ],
    "faqs": [
      {
        "question": "Wie unterscheidet sich Informatik an der LMU von der TUM?",
        "answer": "Die LMU fokussiert sich stark auf Grundlagenforschung, Medieninformatik, Mensch-Maschine-Interaktion, Bioinformatik und interdisziplinäre Nebenfächer, während die TUM stark ingenieurwissenschaftlich und technisch geprägt ist."
      },
      {
        "question": "Kann ich das LMU Modulhandbuch als PDF direkt in KarriereBuch laden?",
        "answer": "Ja, lade die offizielle PDF der Prüfungsordnung hoch oder wähle die LMU München direkt aus unserer 300-Studiengänge-Bibliothek."
      }
    ]
  },
  {
    "slug": "uni-koeln-informatik-wirtschaftsinformatik",
    "university": "Universität zu Köln",
    "shortUni": "Uni Köln",
    "city": "Köln (NRW)",
    "program": "Informatik & Wirtschaftsinformatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Köln Informatik & Wirtschaftsinformatik Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität zu Köln Modulhandbuch & Prüfungsordnung: Wirtschaftsinformatik, Algorithmen, Informationssysteme und ECTS-Studienverlaufsplan verlässlich planen.",
    "heroBadge": "Uni Köln • Mathematisch-Naturwissenschaftliche Fakultät",
    "heroTitle": "Uni Köln: Modulhandbuch & Informatik-Studienplaner",
    "heroSubtitle": "Organisiere dein Bachelor- und Masterstudium an der traditionsreichen Universität zu Köln. Optimiere deine ECTS-Kombination aus Informatik, BWL und Data Analytics.",
    "keyModules": [
      {
        "name": "Programmierkurs & Grundlagen der Informatik",
        "ects": 9,
        "turnus": "WiSe",
        "category": "Grundlagen"
      },
      {
        "name": "Mathematik für Informatiker I & II",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Datenbanksysteme & Informationsmanagement",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Angewandte Informatik"
      },
      {
        "name": "Betriebliche Informationssysteme & ERP",
        "ects": 6,
        "turnus": "WiSe",
        "category": "Wirtschaftsinformatik"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Wirtschaftsinformatik & Digitale Transformation",
      "Data Science & Maschinelles Lernen",
      "Algorithmen & Theoretische Informatik",
      "Bioinformatik & Chemoinformatik"
    ],
    "careerPaths": [
      {
        "role": "IT-Unternehmensberater / Management Consultant",
        "salaryRange": "62.000 € – 85.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Enterprise Software & ERP Solutions Engineer",
        "salaryRange": "60.000 € – 80.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Strikte ECTS-Grenzen für die Anmeldung zu Vertiefungsmodulen im 5. Fachsemester.",
      "Mathematische Klausuren erfordern kontinuierliche Übungszettelabgaben."
    ],
    "faqs": [
      {
        "question": "Ist Wirtschaftsinformatik an der Uni Köln WiSo- oder Informatik-geführt?",
        "answer": "Es ist ein interdisziplinäres Kooperationsprogramm zwischen der renommierten WiSo-Fakultät und der Mathematisch-Naturwissenschaftlichen Fakultät."
      }
    ]
  },
  {
    "slug": "uni-muenster-informatik-geoinformatik",
    "university": "Universität Münster",
    "shortUni": "Uni Münster",
    "city": "Münster (NRW)",
    "program": "Informatik, Wirtschaftsinformatik & Geoinformatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Münster Informatik & Geoinformatik Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Münster Modulhandbuch online: Wirtschaftsinformatik, Geoinformatik, Software-Engineering und Studienverlaufsplan verifizieren.",
    "heroBadge": "Uni Münster • Spitzenforschung in NRW",
    "heroTitle": "Uni Münster: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Plane dein Informatik-, Wirtschaftsinformatik- oder Geoinformatik-Studium an der Universität Münster fehlerfrei mit graphbasiertem ECTS-Solver.",
    "keyModules": [
      {
        "name": "Praktische Informatik I & II",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Diskrete Mathematik & Lineare Algebra",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Geoinformationssysteme & Geodaten-Analyse",
        "ects": 9,
        "turnus": "SoSe",
        "category": "Geoinformatik"
      },
      {
        "name": "Unternehmensmodellierung & Business Process Management",
        "ects": 6,
        "turnus": "WiSe",
        "category": "Wirtschaftsinformatik"
      },
      {
        "name": "Bachelorarbeit & Präsentation",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Geoinformatik & Spatial Data Science",
      "Wirtschaftsinformatik & Process Mining",
      "Software Engineering & Verteilte Systeme"
    ],
    "careerPaths": [
      {
        "role": "GIS Software Developer & Spatial Analyst",
        "salaryRange": "56.000 € – 75.000 €",
        "demand": "Hoch"
      },
      {
        "role": "Business Intelligence Specialist",
        "salaryRange": "60.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Geoinformatik erfordert spezielle Programmierpraktika mit räumlichen Datenbanken (PostGIS).",
      "Wirtschaftsinformatik-Vorlesungen wechseln semesterweise die Anmeldephasen im QISPOS/HIS-Portal."
    ],
    "faqs": [
      {
        "question": "Gehört Münster in der Wirtschaftsinformatik zur Spitzenklasse?",
        "answer": "Ja, das ERCIS (European Research Center for Information Systems) an der Uni Münster belegt regelmäßig Spitzenplätze im CHE-Hochschulranking."
      }
    ]
  },
  {
    "slug": "uni-regensburg-informatik-data-science",
    "university": "Universität Regensburg",
    "shortUni": "Uni Regensburg",
    "city": "Regensburg (BY)",
    "program": "Informatik, Medieninformatik & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Regensburg Informatik & Data Science Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Regensburg Modulhandbuch: Medieninformatik, Data Science, Prüfungsordnung und ECTS-Studienverlaufsplan visualisieren.",
    "heroBadge": "Uni Regensburg • Fakultät für Informatik und Data Science",
    "heroTitle": "Uni Regensburg: Modulhandbuch & FIDS-Studienplaner",
    "heroSubtitle": "Plane dein Studium an der neu gegründeten Fakultät für Informatik und Data Science (FIDS) an der Universität Regensburg.",
    "keyModules": [
      {
        "name": "Grundlagen der Informatik I & II",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Kerninformatik"
      },
      {
        "name": "Mathematische Grundlagen für Data Science",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Machine Learning & Künstliche Intelligenz",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Data Science"
      },
      {
        "name": "Mensch-Computer-Interaktion & Usability",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Medieninformatik"
      },
      {
        "name": "Bachelorarbeit FIDS",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Data Science & Künstliche Intelligenz",
      "Medieninformatik & User Experience Design",
      "Bioinformatik & Medical Informatics"
    ],
    "careerPaths": [
      {
        "role": "Machine Learning Data Engineer",
        "salaryRange": "62.000 € – 84.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "UX Designer & Software Developer",
        "salaryRange": "55.000 € – 74.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Strenge Fristen bei der Grundlagen- und Orientierungsprüfung (GOP) im bayerischen Hochschulrecht."
    ],
    "faqs": [
      {
        "question": "Was ist das Besondere an der FIDS in Regensburg?",
        "answer": "Die Fakultät für Informatik und Data Science (FIDS) bündelt moderne KI-, Data-Science- und Medieninformatik-Studiengänge mit starker Industrieanbindung in der Tech-Region Regensburg."
      }
    ]
  },
  {
    "slug": "uni-bielefeld-kognitive-informatik",
    "university": "Universität Bielefeld",
    "shortUni": "Uni Bielefeld",
    "city": "Bielefeld (NRW)",
    "program": "Kognitive Informatik & Intelligente Systeme",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Bielefeld Kognitive Informatik Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Bielefeld Kognitive Informatik & Intelligente Systeme Modulhandbuch: CITEC, Robotik, KI, Neuroinformatik und ECTS-Studienplaner.",
    "heroBadge": "Uni Bielefeld • CITEC Zentrum für Kognitive Interaktionstechnologie",
    "heroTitle": "Uni Bielefeld: Kognitive Informatik Modulhandbuch",
    "heroSubtitle": "Plane dein Studium an Deutschlands Pionier-Standort für Kognitive Informatik, Robotik und Mensch-Maschine-Interaktion am Exzellenzcluster CITEC.",
    "keyModules": [
      {
        "name": "Grundlagen der Kognitiven Informatik",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Grundlagen"
      },
      {
        "name": "Neuroinformatik & Neuronale Netze",
        "ects": 8,
        "turnus": "SoSe",
        "category": "KI & Kognition"
      },
      {
        "name": "Kognitive Robotik & Sensorsysteme",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Robotik"
      },
      {
        "name": "Mathematik für Kognitionswissenschaftler",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Bachelorarbeit Kognitive Informatik",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Kognitive Robotik & Ambient Assisted Living",
      "Neuroinformatik & Deep Learning",
      "Interaktive Intelligente Systeme"
    ],
    "careerPaths": [
      {
        "role": "Robotics & Cognitive Systems Developer",
        "salaryRange": "64.000 € – 86.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Computer Vision & Deep Learning Specialist",
        "salaryRange": "66.000 € – 90.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Interdisziplinäre Module verlangen fundiertes biologisches/neurologisches Grundlagenverständnis neben reiner Informatik."
    ],
    "faqs": [
      {
        "question": "Was bedeutet Kognitive Informatik in Bielefeld?",
        "answer": "Es verbindet klassische Informatik mit Künstlicher Intelligenz, Kognitionspsychologie und Robotik, um Systeme zu schaffen, die menschliches Verhalten verstehen und mit Menschen intuitiv interagieren."
      }
    ]
  },
  {
    "slug": "uni-goettingen-informatik-data-science",
    "university": "Georg-August-Universität Göttingen",
    "shortUni": "Uni Göttingen",
    "city": "Göttingen (NI)",
    "program": "Angewandte Informatik & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Göttingen Informatik & Data Science Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Göttingen Modulhandbuch & Prüfungsordnung: Angewandte Informatik, Scientific Computing, GWDG und ECTS-Studienverlaufsplan verlässlich analysieren.",
    "heroBadge": "Uni Göttingen • Institut für Informatik",
    "heroTitle": "Uni Göttingen: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Optimiere dein Informatik-Studium an der Universität Göttingen. Nutze Spitzenforschung am Campus Göttingen und dem Hochleistungsrechenzentrum GWDG.",
    "keyModules": [
      {
        "name": "Praktische Informatik I & II",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Mathematik für Informatiker I & II",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Datenanalyse und Statistische Modellierung",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Data Science"
      },
      {
        "name": "High Performance Computing & Cloud",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Systeme"
      },
      {
        "name": "Bachelorarbeit Angewandte Informatik",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Data Science & Scientific Computing",
      "Telematik & Rechnernetze",
      "Bioinformatik & Ökoinformatik"
    ],
    "careerPaths": [
      {
        "role": "HPC & Cloud Infrastructure Engineer",
        "salaryRange": "64.000 € – 86.000 €",
        "demand": "Hoch"
      },
      {
        "role": "Data Scientist in Life Sciences / Pharma",
        "salaryRange": "63.000 € – 85.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Im Anwendungsfach (z.B. Physik, Biologie, BWL) müssen spezifische Anmeldefristen der jeweiligen Fakultät beachtet werden."
    ],
    "faqs": [
      {
        "question": "Welche Rolle spielt die GWDG in Göttingen?",
        "answer": "Die Gesellschaft für wissenschaftliche Datenverarbeitung mbH Göttingen (GWDG) ist Rechenzentrum der Uni Göttingen und der Max-Planck-Gesellschaft und bietet exzellente Praktika im High Performance Computing."
      }
    ]
  },
  {
    "slug": "hochschule-karlsruhe-technik-wirtschaft",
    "university": "Hochschule Karlsruhe (HKA)",
    "shortUni": "HKA Karlsruhe",
    "city": "Karlsruhe (BW)",
    "program": "Informatik, Mechatronik & Wirtschaftsinformatik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "7 Semester (B.Sc./B.Eng.) / 3 Semester (M.Sc.)",
    "metaTitle": "Hochschule Karlsruhe (HKA) Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "HKA Karlsruhe Modulhandbuch: 210 ECTS, 7 Semester, Praxissemester und Prüfungsordnung für Informatik, Mechatronik und Wirtschaftsinformatik.",
    "heroBadge": "HKA Karlsruhe • Top-HAW Baden-Württemberg",
    "heroTitle": "HKA Karlsruhe: Modulhandbuch & 210-ECTS-Planer",
    "heroSubtitle": "Plane dein praxisorientiertes Studium an der HKA Karlsruhe. Behalte das 30-ECTS-Praxissemester im 5. Semester und alle Zulassungshürden im Griff.",
    "keyModules": [
      {
        "name": "Algorithmen & Programmierung (Java/C++)",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Mathematik für Ingenieure und Informatiker",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Sensorik & Aktorik in Mechatroniksystemen",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Ingenieurwesen"
      },
      {
        "name": "Praxissemester Industrieunternehmen (30 ECTS)",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelor-Thesis & Kolloquium",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Engineering & Cloud Architectures",
      "Autonome Systeme & Mechatronik",
      "Digitale Geschäftsprozesse & ERP"
    ],
    "careerPaths": [
      {
        "role": "Embedded Systems & Automotive Developer",
        "salaryRange": "58.000 € – 77.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Software Architect & Cloud Engineer",
        "salaryRange": "62.000 € – 83.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Praxissemester-Zulassung erfordert mindestens 90 erfolgreich absolvierte ECTS aus den ersten drei Semestern."
    ],
    "faqs": [
      {
        "question": "Warum umfasst der Bachelor an der HKA Karlsruhe 210 ECTS?",
        "answer": "Fachhochschulen in Baden-Württemberg integrieren regulär ein volles 6-monatiges Industriepraxissemester (30 ECTS) in das 5. Semester, wodurch der Bachelor 7 Semester und 210 ECTS umfasst."
      }
    ]
  },
  {
    "slug": "hochschule-darmstadt-informatik-media",
    "university": "Hochschule Darmstadt (h_da)",
    "shortUni": "h_da Darmstadt",
    "city": "Darmstadt (HE)",
    "program": "Informatik, Data Science & Animation and Game",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
    "metaTitle": "Hochschule Darmstadt (h_da) Modulhandbuch | KarriereBuch",
    "metaDescription": "Hochschule Darmstadt (h_da) Modulhandbuch & Prüfungsordnung: Data Science, Animation & Game, Informatik, Praxisphase und ECTS-Studienplan.",
    "heroBadge": "h_da Darmstadt • Exzellenz in Praxis und Medien",
    "heroTitle": "h_da Darmstadt: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Visualisiere den Studienverlauf an der h_da Darmstadt. Strukturiere dein Informatik-, Data-Science- oder Game-Studium inklusive Berufspraktischer Phase (BPP).",
    "keyModules": [
      {
        "name": "Software Engineering & Clean Code",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Data Science & Machine Learning Pipeline",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Data Science"
      },
      {
        "name": "Game Engine Architecture & 3D Realtime",
        "ects": 10,
        "turnus": "SoSe",
        "category": "Game Tech"
      },
      {
        "name": "Berufspraktische Phase (BPP)",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Abschlusskolloquium",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Data Science & Künstliche Intelligenz",
      "Animation and Game / Realtime Graphics",
      "IT-Sicherheit & Netzinfrastrukturen"
    ],
    "careerPaths": [
      {
        "role": "Game Developer / Engine Programmer",
        "salaryRange": "52.000 € – 74.000 €",
        "demand": "Hoch"
      },
      {
        "role": "Data Engineer & Analytics Architect",
        "salaryRange": "60.000 € – 82.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Strenge Vorprüfungen vor Eintritt in die Berufspraktische Phase (BPP)."
    ],
    "faqs": [
      {
        "question": "Gehört der Game-Studiengang der h_da Darmstadt zu den führenden in Europa?",
        "answer": "Ja, der Studiengang Animation & Game am Mediencampus Dieburg der h_da gewinnt regelmäßig internationale Auszeichnungen (u.a. Deutscher Entwicklerpreis, Rookie Awards)."
      }
    ]
  },
  {
    "slug": "th-nuernberg-informatik-ki",
    "university": "Technische Hochschule Nürnberg Georg Simon Ohm",
    "shortUni": "TH Nürnberg",
    "city": "Nürnberg (BY)",
    "program": "Informatik, Wirtschaftsinformatik & KI",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
    "metaTitle": "TH Nürnberg Georg Simon Ohm Modulhandbuch | KarriereBuch",
    "metaDescription": "TH Nürnberg Informatik, KI & Wirtschaftsinformatik Modulhandbuch: 210 ECTS, 7 Semester, Praxissemester und ECTS-Studienverlaufsplan verifizieren.",
    "heroBadge": "TH Nürnberg • Georg Simon Ohm",
    "heroTitle": "TH Nürnberg: Modulhandbuch & 210-ECTS-Planer",
    "heroSubtitle": "Plane dein Studium an einer der größten Technischen Hochschulen Bayerns. Sichere deine Prüfungen vor der GOP und meistere das 5. Semester im Industriepraktikum.",
    "keyModules": [
      {
        "name": "Informatik I & II (C++ & Objektorientierung)",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Mathematik für Ingenieure I & II",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Künstliche Intelligenz & Neuronale Netze",
        "ects": 8,
        "turnus": "SoSe",
        "category": "KI"
      },
      {
        "name": "Praxissemester in der Metropolregion Nürnberg",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Bachelorseminar",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Künstliche Intelligenz & Machine Learning",
      "Softwarearchitektur & Verteilte Systeme",
      "Wirtschaftsinformatik & Supply Chain Analytics"
    ],
    "careerPaths": [
      {
        "role": "Software Engineer (Nürnberg Tech)",
        "salaryRange": "56.000 € – 76.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "AI Systems Engineer",
        "salaryRange": "62.000 € – 84.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Grundlagen- und Orientierungsprüfung (GOP) in Bayern: Nichtbestehen bis zum 3. Semester führt zur Exmatrikulation."
    ],
    "faqs": [
      {
        "question": "Wie viele ECTS hat der Bachelor an der TH Nürnberg?",
        "answer": "Regulär 210 ECTS auf 7 Semester verteilt, inklusive 30 ECTS Praxissemester in der Industrie."
      }
    ]
  },
  {
    "slug": "hochschule-esslingen-ingenieurwissenschaften",
    "university": "Hochschule Esslingen",
    "shortUni": "HS Esslingen",
    "city": "Esslingen (BW)",
    "program": "Softwaretechnik, Mechatronik & Fahrzeugtechnik",
    "degrees": [
      "B.Eng. (210 ECTS)",
      "M.Eng. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "7 Semester (B.Eng.) / 3 Semester (M.Eng.)",
    "metaTitle": "Hochschule Esslingen Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Esslingen Modulhandbuch & Prüfungsordnung: Softwaretechnik, Mechatronik, Automotive und 210 ECTS-Praxisplaner.",
    "heroBadge": "HS Esslingen • Spitzenreiter für Fahrzeug & Software",
    "heroTitle": "HS Esslingen: Modulhandbuch & Ingenieur-Studienplaner",
    "heroSubtitle": "Plane dein Ingenieur- und Software-Studium im industriellen Herzen Baden-Württembergs direkt an den Schnittstellen zu Mercedes-Benz, Porsche und Bosch.",
    "keyModules": [
      {
        "name": "Softwaretechnik I & II (C++ & Embedded Systems)",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Software"
      },
      {
        "name": "Ingenieurmathematik & Mechanik",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Autonome Fahrzeuge & Fahrerassistenzsysteme",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Automotive"
      },
      {
        "name": "Praxissemester im Automotive-Sektor",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit Esslingen",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Automotive Systems & Vernetzte Fahrzeuge",
      "Softwaretechnik & Medieninformatik",
      "Robotik & Mechatronik"
    ],
    "careerPaths": [
      {
        "role": "Automotive Software Architect (Stuttgart Region)",
        "salaryRange": "64.000 € – 86.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Mechatronics Development Engineer",
        "salaryRange": "60.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Strenge laborbegleitende Scheinklausuren vor der Zulassung zur schriftlichen Modulprüfung."
    ],
    "faqs": [
      {
        "question": "Wie angesehen ist die Hochschule Esslingen in der Automobilindustrie?",
        "answer": "Esslingen belegt seit Jahren Spitzenplätze im WirtschaftsWoche-Ranking für Hochschulen für Angewandte Wissenschaften im Bereich Maschinenbau und Elektrotechnik."
      }
    ]
  },
  {
    "slug": "hochschule-heilbronn-informatik",
    "university": "Hochschule Heilbronn (HHN)",
    "shortUni": "HHN Heilbronn",
    "city": "Heilbronn (BW)",
    "program": "Medizinische Informatik & Software Engineering",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "7 Semester (B.Sc.) / 3 Semester (M.Sc.)",
    "metaTitle": "Hochschule Heilbronn (HHN) Modulhandbuch | KarriereBuch",
    "metaDescription": "Hochschule Heilbronn Modulhandbuch: Medizinische Informatik (Kooperation mit Uni Heidelberg), Software Engineering und 210-ECTS-Studienplaner.",
    "heroBadge": "HHN Heilbronn • Kooperation mit Universität Heidelberg",
    "heroTitle": "HHN Heilbronn: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Plane dein Studium an Deutschlands erstem und ältestem Studiengang für Medizinische Informatik (gemeinsam mit der Uni Heidelberg) und modernem Software Engineering am Bildungscampus.",
    "keyModules": [
      {
        "name": "Programmierung & Softwareentwurf",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Medizinische Dokumentation & Klinische Informationssysteme",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Health Tech"
      },
      {
        "name": "Mathematik und Biometrie",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Mathematik"
      },
      {
        "name": "Praktisches Studiensemester (Klinik / Health Tech)",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit Medizinische Informatik",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Klinische Informationssysteme & E-Health",
      "Medical Data Analytics & KI in der Diagnostik",
      "Software Engineering & Cloud Computing"
    ],
    "careerPaths": [
      {
        "role": "Health IT Systems Specialist / E-Health Consultant",
        "salaryRange": "60.000 € – 82.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Clinical Data Analyst",
        "salaryRange": "58.000 € – 78.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Prüfungsordnung verlangt sowohl medizinische Grundkenntnisse als auch tiefgehende Informatik-Kompetenzen."
    ],
    "faqs": [
      {
        "question": "Was zeichnet den Studiengang Medizinische Informatik in Heilbronn aus?",
        "answer": "Er wird seit über 50 Jahren in einzigartiger Kooperation mit der Ruprecht-Karls-Universität Heidelberg angeboten und verbindet klinische Spitzenmedizin mit Informatik."
      }
    ]
  },
  {
    "slug": "hochschule-bonn-rhein-sieg-informatik",
    "university": "Hochschule Bonn-Rhein-Sieg (H-BRS)",
    "shortUni": "H-BRS Sankt Augustin",
    "city": "Sankt Augustin / Bonn (NRW)",
    "program": "Informatik & Cyber Security & Privacy",
    "degrees": [
      "B.Sc. (180 / 210 ECTS)",
      "M.Sc. (90 / 120 ECTS)"
    ],
    "ectsText": "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    "semestersText": "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    "metaTitle": "Hochschule Bonn-Rhein-Sieg (H-BRS) Modulhandbuch | KarriereBuch",
    "metaDescription": "H-BRS Modulhandbuch & Prüfungsordnung: Cyber Security, Autonomous Systems, Informatik und ECTS-Studienverlaufsplan verlässlich planen.",
    "heroBadge": "H-BRS • Cyber Security & Robotik-Spitzenreiter",
    "heroTitle": "H-BRS: Modulhandbuch & Informatik-Studienplaner",
    "heroSubtitle": "Plane dein Studium an der H-BRS in direkter Nachbarschaft zum Bundesamt für Sicherheit in der Informationstechnik (BSI) und nationalen Cyber-Sicherheitszentren.",
    "keyModules": [
      {
        "name": "Einführung in die Cyber Security & Kryptographie",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Sicherheit"
      },
      {
        "name": "Programmierung & Softwareentwicklung",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Netzsicherheit & Penetration Testing",
        "ects": 8,
        "turnus": "SoSe",
        "category": "Sicherheit"
      },
      {
        "name": "Praxisphase / Praxissemester",
        "ects": 18,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "6./7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Cyber Security & Privacy (BSI-Umfeld)",
      "Autonomous Systems & Künstliche Intelligenz",
      "Web Engineering & Cloud Architecture"
    ],
    "careerPaths": [
      {
        "role": "IT Security Analyst / Penetration Tester",
        "salaryRange": "64.000 € – 88.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Cloud Security Architect",
        "salaryRange": "68.000 € – 92.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Strenge Sicherheitsüberprüfungen und anspruchsvolle praktische Hacking-Labs."
    ],
    "faqs": [
      {
        "question": "Arbeitet die H-BRS mit dem BSI zusammen?",
        "answer": "Ja, durch die geografische Nähe in Bonn/Sankt Augustin gibt es enge Forschungskooperationen und direkte Einstiegsmöglichkeiten beim BSI und führenden Sicherheitsunternehmen."
      }
    ]
  },
  {
    "slug": "th-owl-informatik-technologie",
    "university": "Technische Hochschule Ostwestfalen-Lippe (TH OWL)",
    "shortUni": "TH OWL Lemgo",
    "city": "Lemgo (NRW)",
    "program": "Informatik, Data Science & Industrielle Automation",
    "degrees": [
      "B.Sc. (180 / 210 ECTS)",
      "M.Sc. (90 / 120 ECTS)"
    ],
    "ectsText": "180–210 ECTS (Bachelor) / 90–120 ECTS (Master)",
    "semestersText": "6–7 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    "metaTitle": "TH OWL Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TH OWL Lemgo Modulhandbuch: Industrielle Informationstechnik, Data Science, Industrie 4.0 und Prüfungsordnung interaktiv planen.",
    "heroBadge": "TH OWL • Spitzencluster it's OWL",
    "heroTitle": "TH OWL: Modulhandbuch & Industrie-4.0-Planer",
    "heroSubtitle": "Plane dein praxisnahes Studium im Fraunhofer- und Spitzencluster-Umfeld von 'it's OWL'. Behalte alle Prüfungen und Praxisphasen fehlerfrei im Blick.",
    "keyModules": [
      {
        "name": "Industrielle Informationstechnik & SPS",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Automation"
      },
      {
        "name": "Softwareentwicklung & Objektorientierung",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Informatik"
      },
      {
        "name": "Data Science & Industrial IoT",
        "ects": 8,
        "turnus": "SoSe",
        "category": "IoT"
      },
      {
        "name": "Praxisprojekt Industrie 4.0",
        "ects": 15,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "6./7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Industrielle Automation & Cyber-Physical Systems",
      "Data Science & Maschinelles Lernen",
      "Smart Factory & Industrial Communication"
    ],
    "careerPaths": [
      {
        "role": "Industrial IoT Solution Architect",
        "salaryRange": "60.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Automation & Robotics Engineer",
        "salaryRange": "58.000 € – 78.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Enge Verzahnung von Hardware- und Softwareklausuren im ersten Studienjahr."
    ],
    "faqs": [
      {
        "question": "Was ist der Spitzencluster it's OWL?",
        "answer": "Ein vom BMBF ausgezeichneter Exzellenzcluster für intelligente technische Systeme in Ostwestfalen-Lippe mit Beteiligung von über 200 Unternehmen und der TH OWL."
      }
    ]
  },
  {
    "slug": "uni-innsbruck-informatik-mechatronik",
    "university": "Leopold-Franzens-Universität Innsbruck",
    "shortUni": "Uni Innsbruck",
    "city": "Innsbruck (Österreich)",
    "program": "Informatik & Mechatronik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Innsbruck Informatik & Mechatronik Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Innsbruck Curriculum & Modulhandbuch: Informatik, Mechatronik, ECTS-Studienverlaufsplan und STEOP-Regelungen fehlerfrei visualisieren.",
    "heroBadge": "Uni Innsbruck • Exzellenz in den Alpen",
    "heroTitle": "Uni Innsbruck: Curriculum & ECTS-Studienplaner",
    "heroSubtitle": "Plane dein Informatik- oder Mechatronik-Studium an der Universität Innsbruck. Behalte STEOP-Voraussetzungen und Modulprüfungen der LFU verlässlich im Griff.",
    "keyModules": [
      {
        "name": "Einführung in die Programmierung (STEOP)",
        "ects": 8,
        "turnus": "WiSe",
        "category": "STEOP"
      },
      {
        "name": "Lineare Algebra und Diskrete Mathematik",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Mathematik"
      },
      {
        "name": "Algorithmen und Datenstrukturen",
        "ects": 8,
        "turnus": "SoSe",
        "category": "Informatik"
      },
      {
        "name": "Systemarchitektur & Verteilte Systeme",
        "ects": 8,
        "turnus": "WiSe",
        "category": "Systeme"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Intelligent Systems & Computational Logic",
      "Scientific Computing & Parallel Systems",
      "Mechatronik & Automatisierung"
    ],
    "careerPaths": [
      {
        "role": "Software Architect (DACH/Alpenregion)",
        "salaryRange": "56.000 € – 78.000 €",
        "demand": "Hoch"
      },
      {
        "role": "High-Performance Computing Engineer",
        "salaryRange": "62.000 € – 85.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Strikte STEOP (Studieneingangs- und Orientierungsphase): Vor erfolgreichem Abschluss dürfen keine weiterführenden Module absolviert werden."
    ],
    "faqs": [
      {
        "question": "Gilt an der Uni Innsbruck die österreichische STEOP-Regel?",
        "answer": "Ja, alle Studienanfänger müssen im ersten Semester die definierten STEOP-Lehrveranstaltungen positiv absolvieren, um das Studium fortsetzen zu dürfen."
      }
    ]
  },
  {
    "slug": "uni-basel-computer-science",
    "university": "Universität Basel",
    "shortUni": "Uni Basel",
    "city": "Basel (Schweiz)",
    "program": "Computer Science (Informatik)",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Basel Computer Science Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität Basel Computer Science Modulhandbuch: Life Science Informatics, Machine Learning, Swiss ECTS Credit System und Studienplaner.",
    "heroBadge": "Uni Basel • Schweiz Life Science & Tech Hub",
    "heroTitle": "Uni Basel: Computer Science Curriculum & ECTS-Planer",
    "heroSubtitle": "Plane dein Informatik-Studium an der ältesten Universität der Schweiz. Verknüpfe exzellente Grundlagenforschung mit Anwendungen im führenden Pharma- und Biotech-Cluster Basel.",
    "keyModules": [
      {
        "name": "Programming Paradigms & Algorithms",
        "ects": 12,
        "turnus": "Herbstsemester",
        "category": "Grundlagen"
      },
      {
        "name": "Discrete Mathematics & Analysis",
        "ects": 16,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Mathematik"
      },
      {
        "name": "Databases and Information Systems",
        "ects": 8,
        "turnus": "Frühjahrssemester",
        "category": "Systeme"
      },
      {
        "name": "Computational Life Sciences & Machine Learning",
        "ects": 8,
        "turnus": "Herbstsemester",
        "category": "Life Sciences"
      },
      {
        "name": "Bachelor Thesis in Computer Science",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Computational Biology & Life Sciences",
      "Machine Intelligence & Visual Computing",
      "Distributed Systems & Networks"
    ],
    "careerPaths": [
      {
        "role": "Bioinformatics & Machine Learning Specialist (Basel Pharma)",
        "salaryRange": "110.000 CHF – 145.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Software Engineer (Schweiz)",
        "salaryRange": "105.000 CHF – 135.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Schweizer Notensystem (1 bis 6, 6 ist Bestnote) und strikte Prüfungsblocks nach dem 1. Studienjahr."
    ],
    "faqs": [
      {
        "question": "Welche Vorteile bietet Basel für Informatiker?",
        "answer": "Die enge Anbindung an globale Pharma- und Biotech-Giganten wie Roche und Novartis bietet Spitzenchancen für Life Science Informatics und Bioinformatik."
      }
    ]
  },
  {
    "slug": "uni-bern-informatik",
    "university": "Universität Bern",
    "shortUni": "Uni Bern",
    "city": "Bern (Schweiz)",
    "program": "Informatik & Informationstechnologie",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Bern Informatik Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Universität Bern Informatik Modulhandbuch: Software Composition, Cyber Security, Swiss ECTS Credits und Studienverlaufsplan online berechnen.",
    "heroBadge": "Uni Bern • Institut für Informatik",
    "heroTitle": "Uni Bern: Informatik Modulhandbuch & Studienplaner",
    "heroSubtitle": "Plane dein Informatik-Studium an der Universität Bern in der Schweizer Bundeshauptstadt. Optimiere deine ECTS-Leistungsplanung für Bachelor und Master.",
    "keyModules": [
      {
        "name": "Einführung in die Programmierung (Java)",
        "ects": 10,
        "turnus": "Herbstsemester",
        "category": "Grundlagen"
      },
      {
        "name": "Mathematik für Informatik I & II",
        "ects": 16,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Mathematik"
      },
      {
        "name": "Software Engineering & Software Composition",
        "ects": 8,
        "turnus": "Frühjahrssemester",
        "category": "Software"
      },
      {
        "name": "Rechnernetze und Informationssicherheit",
        "ects": 8,
        "turnus": "Herbstsemester",
        "category": "Systeme"
      },
      {
        "name": "Bachelor-Arbeit Informatik",
        "ects": 15,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Composition & Languages",
      "Communication and Distributed Systems",
      "Computer Vision and Artificial Intelligence"
    ],
    "careerPaths": [
      {
        "role": "Software Architect & Security Officer (Swiss Gov & Finance)",
        "salaryRange": "112.000 CHF – 140.000 CHF",
        "demand": "Sehr hoch"
      },
      {
        "role": "Cloud & Systems Engineer",
        "salaryRange": "108.000 CHF – 136.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Major/Minor-System der Schweizer Universitäten: Nebenfächer müssen frühzeitig abgestimmt werden."
    ],
    "faqs": [
      {
        "question": "Wie ist das Informatik-Studium in Bern aufgebaut?",
        "answer": "Es basiert auf einem flexiblen Major/Minor-System, bei dem 120–150 ECTS auf das Hauptfach Informatik und 30–60 ECTS auf ein frei gewähltes Nebenfach entfallen."
      }
    ]
  },
  {
    "slug": "uzh-zuerich-informatik-wirtschaftsinformatik",
    "university": "Universität Zürich (UZH)",
    "shortUni": "UZH Zürich",
    "city": "Zürich (Schweiz)",
    "program": "Informatik, Wirtschaftsinformatik & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "UZH Zürich Informatik Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Universität Zürich (UZH) Modulhandbuch: Information Systems, Data Science, AI, Assessmentjahr und ECTS-Studienverlaufsplan fehlerfrei berechnen.",
    "heroBadge": "UZH Zürich • Department of Informatics (IFI)",
    "heroTitle": "UZH Zürich: Modulhandbuch & ECTS-Studienplaner",
    "heroSubtitle": "Plane dein Studium am traditionsreichen Institut für Informatik (IFI) der UZH. Meistere das Assessmentjahr und steuere deine Vertiefung in KI oder Finance & Information Systems.",
    "keyModules": [
      {
        "name": "Informatik I & II (Objektorientierte Modellierung)",
        "ects": 12,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Assessment"
      },
      {
        "name": "Lineare Algebra und Analysis für Informatiker",
        "ects": 14,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Mathematik"
      },
      {
        "name": "Data Structures and Algorithms",
        "ects": 6,
        "turnus": "Herbstsemester",
        "category": "Informatik"
      },
      {
        "name": "Künstliche Intelligenz und Deep Learning",
        "ects": 6,
        "turnus": "Frühjahrssemester",
        "category": "AI"
      },
      {
        "name": "Bachelorarbeit UZH",
        "ects": 15,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Artificial Intelligence & Machine Learning",
      "Information Systems & Financial Technology",
      "Software Systems & Distributed Computing"
    ],
    "careerPaths": [
      {
        "role": "FinTech Software Architect & Quantitative Engineer",
        "salaryRange": "120.000 CHF – 165.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "AI & Data Solutions Consultant (Zürich)",
        "salaryRange": "115.000 CHF – 150.000 CHF",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Das UZH Assessmentjahr erfordert das Bestehen aller Pflichtmodule im ersten Jahr ohne Vorrücken bei Defiziten."
    ],
    "faqs": [
      {
        "question": "Wie unterscheidet sich die Informatik an der UZH von der ETH Zürich?",
        "answer": "Die UZH fokussiert sich neben Software Systems stark auf Wirtschaftsinformatik, Finanztechnologie, KI und Mensch-Computer-Interaktion an der Wirtschaftswissenschaftlichen Fakultät, während die ETH stark mathematisch-naturwissenschaftlich ausgerichtet ist."
      }
    ]
  },
  {
    "slug": "epfl-lausanne-computer-engineering",
    "university": "École polytechnique fédérale de Lausanne (EPFL)",
    "shortUni": "EPFL Lausanne",
    "city": "Lausanne (Schweiz)",
    "program": "Computer Science & Communication Systems",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "EPFL Lausanne Computer Science & Systems Modulhandbuch | KarriereBuch",
    "metaDescription": "EPFL Lausanne Curriculum & Modulhandbuch: Computer Science, Communication Systems, Propédeutique, Swiss ECTS Credits und Studienplaner.",
    "heroBadge": "EPFL Lausanne • Schweizerische Elite-Hochschule",
    "heroTitle": "EPFL Lausanne: Modulhandbuch & ECTS-Studienplaner",
    "heroSubtitle": "Plane dein Informatik- und Kommunikationssysteme-Studium an der weltberühmten EPFL am Genfersee. Bestehe das Propédeutique-Jahr und plane Vertiefungen in Cyber-Sicherheit und KI.",
    "keyModules": [
      {
        "name": "Pratique de la programmation (C++ / Scala)",
        "ects": 10,
        "turnus": "Automne",
        "category": "Propédeutique"
      },
      {
        "name": "Analyse I & II et Algèbre linéaire",
        "ects": 18,
        "turnus": "Automne / Printemps",
        "category": "Mathématiques"
      },
      {
        "name": "Algorithms and Data Structures",
        "ects": 6,
        "turnus": "Printemps",
        "category": "Computer Science"
      },
      {
        "name": "Computer Architecture and Operating Systems",
        "ects": 8,
        "turnus": "Automne",
        "category": "Systems"
      },
      {
        "name": "Projet de Bachelor & Stage",
        "ects": 15,
        "turnus": "6ème Semestre",
        "category": "Projet final"
      }
    ],
    "specializations": [
      "Cybersecurity & Distributed Systems",
      "Machine Learning and Data Science",
      "Computer Engineering & Silicon Systems"
    ],
    "careerPaths": [
      {
        "role": "Global Tech Lead / Research Scientist",
        "salaryRange": "125.000 CHF – 170.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Security Architect (Romandie / Suisse)",
        "salaryRange": "120.000 CHF – 155.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das erste Studienjahr (Propédeutique) hat eine der härtesten Selektionsquoten in Europa (Notenschnitt >= 4.0 im Block)."
    ],
    "faqs": [
      {
        "question": "In welcher Sprache wird an der EPFL unterrichtet?",
        "answer": "Der Bachelor beginnt überwiegend auf Französisch mit zunehmendem Englisch-Anteil ab dem 2. Jahr; der Master wird vollständig auf Englisch unterrichtet."
      }
    ]
  },
  {
    "slug": "zhaw-school-engineering-informatik",
    "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
    "shortUni": "ZHAW Winterthur",
    "city": "Winterthur / Zürich (Schweiz)",
    "program": "Informatik, Data Science & Systemtechnik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "6 Semester (Vollzeit) / 8 Semester (Teilzeit)",
    "metaTitle": "ZHAW School of Engineering Modulhandbuch | KarriereBuch",
    "metaDescription": "ZHAW School of Engineering Modulhandbuch: Informatik, Data Science, Praxismodule und Swiss ECTS-Studienverlaufsplan verlässlich planen.",
    "heroBadge": "ZHAW School of Engineering • Schweizer Top-UAS",
    "heroTitle": "ZHAW School of Engineering: Modulhandbuch & ECTS-Planer",
    "heroSubtitle": "Plane dein praxisorientiertes Ingenieur- und Informatik-Studium an der ZHAW School of Engineering in Winterthur. Optimal für Vollzeit- und berufsbegleitende Teilzeit-Modelle.",
    "keyModules": [
      {
        "name": "Software-Entwicklung I & II (C# / Java)",
        "ects": 12,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Informatik"
      },
      {
        "name": "Analysis und Lineare Algebra für Ingenieure",
        "ects": 12,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Mathematik"
      },
      {
        "name": "Data Science Fundamentals & Cloud Platforms",
        "ects": 8,
        "turnus": "Herbstsemester",
        "category": "Data Science"
      },
      {
        "name": "Engineering Project (Praxisprojekt mit Partnern)",
        "ects": 10,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit ZHAW",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Cloud Systems & Secure Software Architecture",
      "Data Science & Applied Machine Learning",
      "Embedded Systems & IoT"
    ],
    "careerPaths": [
      {
        "role": "Lead Software Developer (Zürich Region)",
        "salaryRange": "105.000 CHF – 135.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Data Platform Engineer",
        "salaryRange": "110.000 CHF – 140.000 CHF",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Strikte Einhaltung der Zulassungsvoraussetzungen für die Teilnahme an den Praxis-Engineering-Projekten."
    ],
    "faqs": [
      {
        "question": "Kann man an der ZHAW berufsbegleitend studieren?",
        "answer": "Ja, die ZHAW bietet das Informatik- und Data-Science-Studium sowohl in 6 Semestern Vollzeit als auch in 8 Semestern praxisintegriert oder teilzeit an."
      }
    ]
  },
  {
    "slug": "hslu-luzern-informatik-cyber-security",
    "university": "Hochschule Luzern (HSLU)",
    "shortUni": "HSLU Informatik",
    "city": "Rotkreuz / Luzern (Schweiz)",
    "program": "Künstliche Intelligenz, Cyber Security & Informatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 90 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 3 Semester (M.Sc.)",
    "metaTitle": "HSLU Informatik Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Luzern (HSLU) Informatik Modulhandbuch: Information & Cyber Security, Artificial Intelligence & Machine Learning, Campus Rotkreuz ECTS-Planer.",
    "heroBadge": "HSLU Informatik • Campus Rotkreuz",
    "heroTitle": "HSLU Informatik: Modulhandbuch & ECTS-Studienplaner",
    "heroSubtitle": "Plane dein Studium am modernsten Schweizer Informatik-Campus in Rotkreuz. Entdecke spezialisierte Studiengänge in Cyber Security und Künstlicher Intelligenz.",
    "keyModules": [
      {
        "name": "Programmiergrundlagen & Objektorientierung",
        "ects": 12,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Informatik"
      },
      {
        "name": "Angewandte Mathematik & Statistik für KI",
        "ects": 12,
        "turnus": "Herbst-/Frühjahrssemester",
        "category": "Mathematik"
      },
      {
        "name": "Offensive & Defensive Cyber Security",
        "ects": 8,
        "turnus": "Herbstsemester",
        "category": "Security"
      },
      {
        "name": "Deep Learning & Neural Networks in Production",
        "ects": 8,
        "turnus": "Frühjahrssemester",
        "category": "AI"
      },
      {
        "name": "Bachelor-Thesis HSLU",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Information & Cyber Security",
      "Artificial Intelligence & Machine Learning",
      "Digital Ideation & Web Development"
    ],
    "careerPaths": [
      {
        "role": "Cyber Security Specialist & Ethical Hacker",
        "salaryRange": "110.000 CHF – 142.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Applied AI Engineer (Zentralschweiz / Zürich)",
        "salaryRange": "112.000 CHF – 145.000 CHF",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Laborprüfungen im Security- und KI-Track verlangen praktische Proof-of-Concepts unter Prüfungszeitdruck."
    ],
    "faqs": [
      {
        "question": "Wo befindet sich das Departement Informatik der HSLU?",
        "answer": "Das moderne Informatik-Departement der HSLU liegt direkt am Bahnhof Rotkreuz im Kanton Zug – im Herzen des Crypto Valley der Schweiz."
      }
    ]
  },
  {
    "slug": "uni-leipzig",
    "university": "Universität Leipzig",
    "shortUni": "Uni Leipzig",
    "city": "Leipzig (Sachsen)",
    "program": "Informatik & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Sachsen • Data Science & ScaDS.AI",
    "heroTitle": "Studienverlaufsplan Informatik & Data Science an der Universität Leipzig",
    "metaTitle": "Modulhandbuch Informatik Uni Leipzig • Studienplan & ECTS Tracker",
    "metaDescription": "Offizieller Studienverlaufsplan Informatik und Data Science an der Uni Leipzig mit ScaDS.AI Forschungsanbindung, ECTS-Rechner und Prüfungsvoraussetzungen.",
    "heroSubtitle": "Die Universität Leipzig verbindet historische Wissenschaftstradition mit zukunftsweisender KI- und Big-Data-Forschung am Spitzenforschungszentrum ScaDS.AI.",
    "keyModules": [
      {
        "name": "Algorithmen und Datenstrukturen 1 & 2",
        "ects": 10,
        "turnus": "WiSe / SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Machine Learning & Data Mining",
        "ects": 10,
        "turnus": "SoSe",
        "category": "Kernfach"
      },
      {
        "name": "Datenbanksysteme 1 & 2",
        "ects": 10,
        "turnus": "WiSe",
        "category": "Pflicht"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Big Data & ScaDS.AI",
      "Bioinformatik",
      "Verteilte Systeme & Cloud"
    ],
    "careerPaths": [
      {
        "role": "Data Scientist (Sachsen / Leipzig)",
        "salaryRange": "56.000 € – 76.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Software Architect Distributed Systems",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Klausuren im Modul Algorithmen und Datenstrukturen haben strikte Übungsschein-Voraussetzungen."
    ],
    "faqs": [
      {
        "question": "Was ist ScaDS.AI an der Uni Leipzig?",
        "answer": "ScaDS.AI ist eines der nationalen deutschen Spitzenzentren für Künstliche Intelligenz und Data Analytics mit Standorten in Leipzig und Dresden."
      }
    ]
  },
  {
    "slug": "uni-mainz",
    "university": "Johannes Gutenberg-Universität Mainz",
    "shortUni": "JGU Mainz",
    "city": "Mainz (Rheinland-Pfalz)",
    "program": "Informatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Rheinland-Pfalz • Exzellente Grundlagenforschung",
    "heroTitle": "Studienverlaufsplan Informatik an der JGU Mainz",
    "metaTitle": "Modulhandbuch Informatik JGU Mainz • Studienplan & ECTS Check",
    "metaDescription": "Vollständiges Curriculum Informatik an der Universität Mainz mit theoretischer Fundierung, Rechnerarchitektur und High Performance Computing.",
    "heroSubtitle": "Die JGU Mainz bietet ein forschungsstarkes Informatikstudium mit Spitzenanbindung an das Zentrum für Datenverarbeitung und High Performance Computing.",
    "keyModules": [
      {
        "name": "Theoretische Informatik 1 & 2",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Programmierung & Modellierung",
        "ects": 9,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Rechnerarchitektur und Betriebssysteme",
        "ects": 9,
        "turnus": "2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Bachelor-Thesis",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "High Performance Computing",
      "Wissenschaftliches Rechnen",
      "Visual Computing"
    ],
    "careerPaths": [
      {
        "role": "Systems Engineer HPC",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Core Software Developer",
        "salaryRange": "55.000 € – 75.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Theoretische Informatik erfordert hohe mathematische Beweiskompetenz im zweiten Studienjahr."
    ],
    "faqs": [
      {
        "question": "Gibt es Nebenfächer an der JGU Mainz?",
        "answer": "Ja, Studierende können Nebenfächer wie Physik, Mathematik, Biologie oder Wirtschaftswissenschaften flexibel integrieren."
      }
    ]
  },
  {
    "slug": "uni-jena",
    "university": "Friedrich-Schiller-Universität Jena",
    "shortUni": "Uni Jena",
    "city": "Jena (Thüringen)",
    "program": "Informatik & Bioinformatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Optics & Life Sciences Valley Jena",
    "heroTitle": "Studienverlaufsplan Informatik an der Friedrich-Schiller-Universität Jena",
    "metaTitle": "Modulhandbuch Informatik Uni Jena • Studienplan & ECTS Rechner",
    "metaDescription": "Informatik und Bioinformatik an der Uni Jena: Interdisziplinäre Verzahnung mit dem Jenaer Optik- und Life-Science-Cluster.",
    "heroSubtitle": "Die Uni Jena profitiert von der direkten Nachbarschaft zu Photonik- und Life-Science-Konzernen wie Zeiss, Jenoptik und Schott.",
    "keyModules": [
      {
        "name": "Einführung in die Informatik & Programmierung",
        "ects": 9,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Bioinformatik & Genomanalyse",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Datenbanksysteme",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Bioinformatik & Systembiologie",
      "Visual Computing & Bildverarbeitung",
      "Wissenschaftliches Rechnen"
    ],
    "careerPaths": [
      {
        "role": "Bioinformatics Scientist",
        "salaryRange": "57.000 € – 78.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Computer Vision Engineer (Optik/Photonik)",
        "salaryRange": "60.000 € – 84.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Bioinformatik kombiniert anspruchsvolle Genetikprüfungen mit Softwarepraktika."
    ],
    "faqs": [
      {
        "question": "Ist Jena ein starker IT-Standort?",
        "answer": "Jena zählt zu den dynamischsten Technologiestandorten Ostdeutschlands mit herausragender Dichte an Hightech- und Optik-Unternehmen."
      }
    ]
  },
  {
    "slug": "uni-wuppertal",
    "university": "Bergische Universität Wuppertal",
    "shortUni": "BUW Wuppertal",
    "city": "Wuppertal (NRW)",
    "program": "Informatik & Elektrotechnik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "NRW • Bergisches Städtedreieck",
    "heroTitle": "Studienverlaufsplan Informatik an der Bergischen Universität Wuppertal",
    "metaTitle": "Modulhandbuch Informatik BUW Wuppertal • Studienplan & ECTS Check",
    "metaDescription": "Modulhandbuch Informatik und Elektrotechnik an der BUW Wuppertal mit Fokus auf Web-Technologien, Smart Systems und Automatisierung.",
    "heroSubtitle": "Die Bergische Universität Wuppertal bietet eine praxisnahe akademische Ausbildung mit enger Industrieanbindung an das bergische Wirtschaftsnetzwerk.",
    "keyModules": [
      {
        "name": "Programmierung 1 (Java / C++)",
        "ects": 8,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Web- und Medientechnologien",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Wahl"
      },
      {
        "name": "Rechnernetze und Kommunikationssysteme",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Bachelor-Thesis",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Web & Cloud Technologies",
      "Smarte Sensorsysteme",
      "Theoretische Informatik"
    ],
    "careerPaths": [
      {
        "role": "Full Stack Engineer NRW",
        "salaryRange": "55.000 € – 74.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "IoT Solutions Specialist",
        "salaryRange": "56.000 € – 76.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Projektpraktika im 4. Semester erfordern Teamkoordination parallel zu Klausuren."
    ],
    "faqs": [
      {
        "question": "Bietet die BUW duale Studienmöglichkeiten?",
        "answer": "Ja, es gibt Kooperationsmodelle mit regionalen Industrie- und IT-Unternehmen."
      }
    ]
  },
  {
    "slug": "uni-siegen",
    "university": "Universität Siegen",
    "shortUni": "Uni Siegen",
    "city": "Siegen (NRW)",
    "program": "Informatik & Wirtschaftsinformatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "NRW • Hidden Champions Valley",
    "heroTitle": "Studienverlaufsplan Informatik an der Universität Siegen",
    "metaTitle": "Modulhandbuch Informatik Uni Siegen • Studienplan & ECTS Tracker",
    "metaDescription": "Studienverlaufsplan Informatik an der Uni Siegen: Embedded Systems, Mensch-Computer-Interaktion und IT-Sicherheit in Südwestfalen.",
    "heroSubtitle": "Südwestfalen ist die drittstärkste Industrieregion Deutschlands – die Uni Siegen versorgt über 150 Weltmarktführer mit IT- und Ingenieurtalenten.",
    "keyModules": [
      {
        "name": "Einführung in die praktische Informatik",
        "ects": 9,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Human-Computer Interaction (HCI)",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Eingebettete Systeme & Sensorik",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Human-Computer Interaction & CSCW",
      "Embedded Systems",
      "IT-Sicherheit"
    ],
    "careerPaths": [
      {
        "role": "Embedded Systems Developer (Mittelstand)",
        "salaryRange": "56.000 € – 78.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "UX/HCI Software Consultant",
        "salaryRange": "54.000 € – 72.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Embedded Hardwarepraktika setzen physikalische und schaltungstechnische Kenntnisse voraus."
    ],
    "faqs": [
      {
        "question": "Warum ist HCI an der Uni Siegen besonders bekannt?",
        "answer": "Die Siegener Wirtschaftsinformatik und Informatik gehört im Bereich soziotechnischer Systeme und CSCW zu den europäischen Spitzenstandorten."
      }
    ]
  },
  {
    "slug": "uni-augsburg",
    "university": "Universität Augsburg",
    "shortUni": "Uni Augsburg",
    "city": "Augsburg (Bayern)",
    "program": "Informatik & Wirtschaftsinformatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Bayern • KI & Finanzinformatik Hub",
    "heroTitle": "Studienverlaufsplan Informatik an der Universität Augsburg",
    "metaTitle": "Modulhandbuch Informatik Uni Augsburg • Studienplan & ECTS Rechner",
    "metaDescription": "Informatik und Wirtschaftsinformatik an der Universität Augsburg: Spitzenforschung in Pervasive Systems, KI und Finanzinformatik.",
    "heroSubtitle": "Die Universität Augsburg verbindet IT-Exzellenz mit Finanz- und Materialwissenschaften im dynamischen Wirtschaftsraum München-Schwaben.",
    "keyModules": [
      {
        "name": "Programmierung 1 & 2",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Pervasive & Smart Systems",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Finanz- & Informationsmanagement",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Wahl"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Pervasive Computing & Smart Systems",
      "Financial Information Management",
      "Künstliche Intelligenz"
    ],
    "careerPaths": [
      {
        "role": "FinTech Information Architect",
        "salaryRange": "60.000 € – 85.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Smart Systems Developer",
        "salaryRange": "58.000 € – 78.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die Mathematikprüfung im ersten Semester erfordert konsequente wöchentliche Übungsabgaben."
    ],
    "faqs": [
      {
        "question": "Was zeichnet den Elitenetzwerk-Master in FIM aus?",
        "answer": "Augsburg kooperiert im Studiengang Finance & Information Management direkt mit der TUM und führenden Finanzinstituten."
      }
    ]
  },
  {
    "slug": "uni-bayreuth",
    "university": "Universität Bayreuth",
    "shortUni": "Uni Bayreuth",
    "city": "Bayreuth (Bayern)",
    "program": "Angewandte Informatik & Materialwissenschaft",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Bayern • Campus-Universität mit Fokus",
    "heroTitle": "Studienverlaufsplan Angewandte Informatik an der Universität Bayreuth",
    "metaTitle": "Modulhandbuch Informatik Uni Bayreuth • Studienplan & ECTS Check",
    "metaDescription": "Modulhandbuch Angewandte Informatik Uni Bayreuth: Computergrafik, Robotik und Werkstoffwissenschaften auf einem grünen Campus.",
    "heroSubtitle": "Als moderne Campus-Universität zeichnet sich Bayreuth durch kurze Wege, enge Professorenbetreuung und internationale Spitzenforschung in Materialwissenschaften und Informatik aus.",
    "keyModules": [
      {
        "name": "Grundlagen der Informatik 1 & 2",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Computer Graphics & Visualisierung",
        "ects": 8,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Robotik und Automation",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Wahl"
      },
      {
        "name": "Bachelorarbeit & Seminar",
        "ects": 14,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Computergrafik & Bildverarbeitung",
      "Robotik & Eingebettete Systeme",
      "Werkstoff-Informatik"
    ],
    "careerPaths": [
      {
        "role": "Graphics Software Engineer",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Robotics & Automation Developer",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Grafik- und Shader-Praktika erfordern profunde Kenntnisse in linearer Algebra und C++."
    ],
    "faqs": [
      {
        "question": "Ist die Uni Bayreuth eine Volluniversität?",
        "answer": "Ja, Bayreuth ist eine forschungsorientierte Campus-Universität mit sieben Fakultäten."
      }
    ]
  },
  {
    "slug": "uni-trier",
    "university": "Universität Trier",
    "shortUni": "Uni Trier",
    "city": "Trier (Rheinland-Pfalz)",
    "program": "Wirtschaftsinformatik & Informatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Rheinland-Pfalz • Grenze zu Luxemburg / FinTech",
    "heroTitle": "Studienverlaufsplan Wirtschaftsinformatik an der Universität Trier",
    "metaTitle": "Modulhandbuch Wirtschaftsinformatik Uni Trier • ECTS Studienplan",
    "metaDescription": "Wirtschaftsinformatik und Informatik an der Uni Trier mit direktem Karrierezugang zum luxemburgischen Finanz- und Tech-Zentrum.",
    "heroSubtitle": "Dank der unmittelbaren Nähe zum Großherzogtum Luxemburg bietet die Universität Trier hervorragende Praktikums- und Einstiegschancen im europäischen Finanz- und Beratungssektor.",
    "keyModules": [
      {
        "name": "Einführung in die Wirtschaftsinformatik",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Business Intelligence & Data Mining",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Enterprise Systems & ERP",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Bachelor-Arbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Business Analytics & BI",
      "Data Mining & Wissensmanagement",
      "Finanz- & Dienstleistungs-IT"
    ],
    "careerPaths": [
      {
        "role": "Business Intelligence Consultant (Luxemburg)",
        "salaryRange": "65.000 € – 92.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Enterprise IT Architect",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Cross-Border-Praktika in Luxemburg erfordern häufig gute Französisch- oder Englischkenntnisse."
    ],
    "faqs": [
      {
        "question": "Welche Vorteile hat die Lage zu Luxemburg?",
        "answer": "Luxemburg ist das führende europäische Zentrum für Investmentfonds und FinTech mit überdurchschnittlichen Einstiegsgehältern."
      }
    ]
  },
  {
    "slug": "uni-bamberg",
    "university": "Otto-Friedrich-Universität Bamberg",
    "shortUni": "Uni Bamberg",
    "city": "Bamberg (Bayern)",
    "program": "Angewandte Informatik & Information Systems",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Bayern • WIAI Fakultät für Angewandte Informatik",
    "heroTitle": "Studienverlaufsplan Angewandte Informatik an der Universität Bamberg",
    "metaTitle": "Modulhandbuch Informatik Uni Bamberg (WIAI) • Studienplan & ECTS",
    "metaDescription": "Curriculum Angewandte Informatik an der WIAI Fakultät Bamberg: Kognitive Systeme, Medieninformatik, Social Networks und Softwarearchitektur.",
    "heroSubtitle": "Die Fakultät WIAI in Bamberg zählt zu den profiliertesten Fakultäten für anwendungsorientierte Informatik und Wirtschaftsinformatik im deutschsprachigen Raum.",
    "keyModules": [
      {
        "name": "Algorithmen und Datenstrukturen",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Kognitive Systeme & Interaktion",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Service-orientierte Architekturen",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Bachelorarbeit & Disputation",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Kognitive Systeme & KI",
      "Medieninformatik & Mensch-Technik",
      "Information Systems & SOA"
    ],
    "careerPaths": [
      {
        "role": "Cognitive Systems Specialist",
        "salaryRange": "56.000 € – 78.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Enterprise Software Architect",
        "salaryRange": "60.000 € – 82.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Interdisziplinäre Module verlangen sowohl Programmierung als auch empirische Sozial- und Kognitionsmethoden."
    ],
    "faqs": [
      {
        "question": "Was bedeutet das Kürzel WIAI?",
        "answer": "WIAI steht für Wirtschaftsinformatik und Angewandte Informatik, die renommierte Fakultät der Universität Bamberg."
      }
    ]
  },
  {
    "slug": "uni-potsdam",
    "university": "Universität Potsdam",
    "shortUni": "Uni Potsdam",
    "city": "Potsdam (Brandenburg)",
    "program": "Computational Science & Informatik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Brandenburg • Potsdam Science Park",
    "heroTitle": "Studienverlaufsplan Informatik an der Universität Potsdam",
    "metaTitle": "Modulhandbuch Informatik Uni Potsdam • Studienplan & ECTS Check",
    "metaDescription": "Offizieller Studienplan Informatik und Computational Science am Campus Griebnitzsee und Golm der Universität Potsdam.",
    "heroSubtitle": "Direkt an der Grenze zu Berlin vernetzt die Universität Potsdam ihre Informatikstudierenden mit dem Hasso-Plattner-Institut und Spitzeninstituten der Max-Planck-Gesellschaft.",
    "keyModules": [
      {
        "name": "Einführung in die Programmierung",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Computational Science Methoden",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Datenbanksysteme & Cloud",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Pflicht"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Computational Science",
      "Data Engineering & Analytics",
      "Intelligente Systeme"
    ],
    "careerPaths": [
      {
        "role": "Computational Scientist (Berlin/Potsdam)",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Data Engineer Capital Region",
        "salaryRange": "60.000 € – 84.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die Standorte Griebnitzsee und Golm erfordern bei fachübergreifenden Modulen Fahrzeiten mit der Regionalbahn."
    ],
    "faqs": [
      {
        "question": "Kooperiert die Uni Potsdam mit dem HPI?",
        "answer": "Ja, die Digital-Engineering-Fakultät wird gemeinsam mit dem Hasso-Plattner-Institut betrieben."
      }
    ]
  },
  {
    "slug": "uni-magdeburg",
    "university": "Otto-von-Guericke-Universität Magdeburg",
    "shortUni": "OVGU Magdeburg",
    "city": "Magdeburg (Sachsen-Anhalt)",
    "program": "Informatik & Künstliche Intelligenz",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Sachsen-Anhalt • Neuer KI- & Chip-Standort",
    "heroTitle": "Studienverlaufsplan Informatik an der OVGU Magdeburg",
    "metaTitle": "Modulhandbuch Informatik OVGU Magdeburg • Studienplan & ECTS",
    "metaDescription": "Studienverlaufsplan Informatik und Künstliche Intelligenz an der OVGU Magdeburg im dynamischen Umfeld des neuen Halbleiter-Clusters.",
    "heroSubtitle": "Mit hochmodernen Laboren für Datenbanktechnik, Software-Produktlinien und Künstliche Intelligenz bildet die OVGU Magdeburg Schlüsselkräfte für die Digitalisierung aus.",
    "keyModules": [
      {
        "name": "Algorithmen und Datenstrukturen",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Software-Produktlinien & Architektur",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Datenbanktechnologien",
        "ects": 6,
        "turnus": "WiSe",
        "category": "Pflicht"
      },
      {
        "name": "Bachelor-Thesis",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Engineering & Produktlinien",
      "Künstliche Intelligenz & Neuronal",
      "Datenbank-Interna & Storage"
    ],
    "careerPaths": [
      {
        "role": "Software Architect Semiconductor & Industrial",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "AI Software Developer",
        "salaryRange": "57.000 € – 79.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Hardware- und Compiler-Klausuren setzen fundierte C/C++-Praxis voraus."
    ],
    "faqs": [
      {
        "question": "Welche Rolle spielt die Halbleiterindustrie in Magdeburg?",
        "answer": "Magdeburg entwickelt sich zu einem europäischen Großzentrum für Halbleitertechnologie mit exzellenten Berufschancen für Informatiker und Ingenieure."
      }
    ]
  },
  {
    "slug": "uni-rostock",
    "university": "Universität Rostock",
    "shortUni": "Uni Rostock",
    "city": "Rostock (Mecklenburg-Vorpommern)",
    "program": "Informatik & Elektrotechnik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Ostsee • Älteste Universität des Ostseeraums (gegr. 1419)",
    "heroTitle": "Studienverlaufsplan Informatik an der Universität Rostock",
    "metaTitle": "Modulhandbuch Informatik Uni Rostock • Studienplan & ECTS Check",
    "metaDescription": "Informatik und Elektrotechnik an der traditionsreichen Universität Rostock: Maritime Informatik, Eingebettete Sensorsysteme und Softwaretechnik.",
    "heroSubtitle": "Die 1419 gegründete Universität Rostock verbindet 600 Jahre Wissenschaftsgeschichte mit hochmodernen maritimen und eingebetteten Informatiksystemen an der Ostseeküste.",
    "keyModules": [
      {
        "name": "Grundlagen der Programmierung (Java)",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Eingebettete Sensornetze",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Maritime Informationssysteme",
        "ects": 6,
        "turnus": "SoSe",
        "category": "Wahl"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Maritime Informatik & Sensornetze",
      "Systemprogrammierung",
      "Softwaretechnik"
    ],
    "careerPaths": [
      {
        "role": "Maritime Systems Engineer (Küste/Offshore)",
        "salaryRange": "56.000 € – 77.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Embedded Sensor Software Developer",
        "salaryRange": "55.000 € – 75.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Klausuren im Fach Systemprogrammierung verlangen hardwarenahe C-Programmierung ohne Hilfsmittel."
    ],
    "faqs": [
      {
        "question": "Was ist maritime Informatik?",
        "answer": "Maritime Informatik befasst sich mit Sensornetzen, autonomen Über- und Unterwasserfahrzeugen sowie Schifffahrtsleitsystemen."
      }
    ]
  },
  {
    "slug": "uni-kassel",
    "university": "Universität Kassel",
    "shortUni": "Uni Kassel",
    "city": "Kassel (Hessen)",
    "program": "Umweltingenieurwesen & Mechatronik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Hessen • Pionierhochschule für Nachhaltigkeit",
    "heroTitle": "Studienverlaufsplan Umweltingenieurwesen an der Universität Kassel",
    "metaTitle": "Modulhandbuch Umweltingenieurwesen Uni Kassel • Studienplan & ECTS",
    "metaDescription": "Modulhandbuch und Prüfungsordnung Umweltingenieurwesen an der Uni Kassel: Dezentrale Energien, Siedlungswasserbau und Ressourceneffizienz.",
    "heroSubtitle": "Kassel gilt als deutsche Pionieruniversität für ökologische Ingenieurwissenschaften und dezentrale Energiewandlungssysteme.",
    "keyModules": [
      {
        "name": "Dezentrale Energien & Umwelttechnik",
        "ects": 6,
        "turnus": "2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Hydromechanik & Wasserbau",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Ökologische Systeme & Modellierung",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Dezentrale Energien",
      "Siedlungswasser & Kreislauf",
      "Ökologisches Bauen"
    ],
    "careerPaths": [
      {
        "role": "Environmental Infrastructure Planner",
        "salaryRange": "55.000 € – 76.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Renewable Energy Project Manager",
        "salaryRange": "57.000 € – 78.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Hydraulik- und Strömungsprüfungen kombinieren komplexe Differenzialgleichungen mit Laborversuchen."
    ],
    "faqs": [
      {
        "question": "Warum genießt Kassel im Umweltbereich hohes Ansehen?",
        "answer": "Die Uni Kassel richtete bereits in den 1970er Jahren erste Schwerpunkte für Umwelttechnik und regenerative Energien ein."
      }
    ]
  },
  {
    "slug": "fh-muenster",
    "university": "FH Münster University of Applied Sciences",
    "shortUni": "FH Münster",
    "city": "Münster & Steinfurt (NRW)",
    "program": "Informatik, Biomedizin & Elektrotechnik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (7 Semester)",
    "semestersText": "7 Semester (inkl. Praxissemester)",
    "heroBadge": "NRW • Spitzen-HAW mit Technologiecampus Steinfurt",
    "heroTitle": "Studienverlaufsplan Informatik an der FH Münster",
    "metaTitle": "Modulhandbuch Informatik FH Münster • Studienplan & ECTS Check",
    "metaDescription": "Studienverlaufsplan Informatik und Biomedizinische Technik an der FH Münster mit integrierter Praxisphase und Kooperation mit regionalen Tech-Leadern.",
    "heroSubtitle": "Die FH Münster gehört regelmäßig zu den forschungs- und drittmittelstärksten Fachhochschulen Deutschlands mit modernstem Campus in Steinfurt.",
    "keyModules": [
      {
        "name": "Praktische Softwareentwicklung 1 & 2",
        "ects": 10,
        "turnus": "1./2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Praxisphase im Unternehmen",
        "ects": 15,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Mobile & Cloud Systems",
        "ects": 6,
        "turnus": "6. Semester",
        "category": "Wahl"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Engineering & Cloud",
      "Biomedizinische Technik",
      "Automatisierungstechnik"
    ],
    "careerPaths": [
      {
        "role": "Software Systems Engineer (Münsterland)",
        "salaryRange": "53.000 € – 74.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Medical Device Systems Specialist",
        "salaryRange": "55.000 € – 76.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das 7-semestrige Curriculum erfordert frühzeitige Bewerbung um die Praxissemesterstelle im 4. Semester."
    ],
    "faqs": [
      {
        "question": "Wo finden die Informatikvorlesungen statt?",
        "answer": "Die technischen und informatorischen Studiengänge sind auf dem Technologiecampus Steinfurt gebündelt."
      }
    ]
  },
  {
    "slug": "th-ingolstadt",
    "university": "Technische Hochschule Ingolstadt (THI)",
    "shortUni": "THI Ingolstadt",
    "city": "Ingolstadt & Neuburg (Bayern)",
    "program": "Künstliche Intelligenz, Elektromobilität & Cloud Tech",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (7 Semester)",
    "semestersText": "7 Semester (inkl. Praxisphase)",
    "heroBadge": "Bayern • Bayerisches Mobilitäts- & KI-Zentrum",
    "heroTitle": "Studienverlaufsplan Künstliche Intelligenz & Elektromobilität an der THI",
    "metaTitle": "Modulhandbuch KI & Mobilität THI Ingolstadt • Studienplan & ECTS",
    "metaDescription": "Offizieller Studienverlaufsplan an der TH Ingolstadt: KI, Elektromobilität, Autonomes Fahren und Cloud Applications in direkter Audi-Partnerschaft.",
    "heroSubtitle": "Die THI ist der offizielle Mobilitätsknotenpunkt im bayerischen KI-Netzwerk und kooperiert eng mit Fahrzeugherstellern und Tech-Giganten.",
    "keyModules": [
      {
        "name": "Machine Learning & Neuronale Netze",
        "ects": 8,
        "turnus": "2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Praxissemester Industrie (z.B. Automotive)",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Autonome Fahrzeuge & Sensorfusion",
        "ects": 6,
        "turnus": "6. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Künstliche Intelligenz & Autonomie",
      "Elektromobilität & Batterietechnik",
      "Cloud Coding Tech"
    ],
    "careerPaths": [
      {
        "role": "Automotive AI Engineer (Bayern)",
        "salaryRange": "62.000 € – 88.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "EV Battery System Architect",
        "salaryRange": "60.000 € – 85.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Industriepraktika bei Audi und Zulieferern setzen gute Vornoten in den ersten vier Semestern voraus."
    ],
    "faqs": [
      {
        "question": "Was ist das CARISSMA-Institut an der THI?",
        "answer": "CARISSMA ist das bundesweite Leitzentrum für Fahrzeugsicherheit und automatisierte Fahrsysteme an der THI."
      }
    ]
  },
  {
    "slug": "th-aschaffenburg",
    "university": "Technische Hochschule Aschaffenburg",
    "shortUni": "TH Aschaffenburg",
    "city": "Aschaffenburg (Bayern / Rhein-Main)",
    "program": "Software Design & Mechatronik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (7 Semester)",
    "semestersText": "7 Semester (inkl. Praxisphase)",
    "heroBadge": "Rhein-Main / Bayern • Spitzenwerte im CHE-Ranking",
    "heroTitle": "Studienverlaufsplan Software Design an der TH Aschaffenburg",
    "metaTitle": "Modulhandbuch Software Design TH Aschaffenburg • Studienplan & ECTS",
    "metaDescription": "Studienverlaufsplan Software Design und Mechatronik an der TH Aschaffenburg: Schnelle Wege in den IT-Großraum Frankfurt Rhein-Main.",
    "heroSubtitle": "Gelegen in der Metropolregion Frankfurt Rhein-Main bietet die TH Aschaffenburg erstklassige Betreuungsverhältnisse und top CHE-Rankingergebnisse.",
    "keyModules": [
      {
        "name": "Software Design Patterns & Clean Code",
        "ects": 6,
        "turnus": "2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Praxissemester im Unternehmen",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "UX Engineering & Prototyping",
        "ects": 6,
        "turnus": "6. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Design & Clean Architecture",
      "UX/UI Prototyping",
      "Mechatronische Systeme"
    ],
    "careerPaths": [
      {
        "role": "Software Designer (Frankfurt/Rhein-Main)",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Frontend & Design System Lead",
        "salaryRange": "56.000 € – 78.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die Pendleranbindung nach Frankfurt verleitet Studierende dazu, Praxistage und Klausurvorbereitung zeitlich zu überlasten."
    ],
    "faqs": [
      {
        "question": "Warum schneidet die TH Aschaffenburg im CHE so gut ab?",
        "answer": "Kleine Kursgrößen, moderne Laborausstattung und direkter Professorenkontakt garantieren Bestnoten bei Studierenden."
      }
    ]
  },
  {
    "slug": "th-rosenheim",
    "university": "Technische Hochschule Rosenheim",
    "shortUni": "TH Rosenheim",
    "city": "Rosenheim (Bayern)",
    "program": "Angewandte KI, Mechatronik & Informatik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (7 Semester)",
    "semestersText": "7 Semester (inkl. Praxissemester)",
    "heroBadge": "Bayern • Alpenregion & Industrie 4.0",
    "heroTitle": "Studienverlaufsplan Angewandte KI & Mechatronik an der TH Rosenheim",
    "metaTitle": "Modulhandbuch Informatik & Mechatronik TH Rosenheim • ECTS Plan",
    "metaDescription": "Modulhandbuch Angewandte KI und Mechatronik an der TH Rosenheim: Industrielle Automation, Holztechnik-Innovation und Robotik.",
    "heroSubtitle": "Die TH Rosenheim ist weltbekannt für Holztechnik und zugleich ein wachsendes Kraftzentrum für angewandte künstliche Intelligenz und Industrie 4.0 im bayerischen Voralpenland.",
    "keyModules": [
      {
        "name": "Künstliche Intelligenz in der Praxis",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Industriepraxis (Praxissemester)",
        "ects": 30,
        "turnus": "5. Semester",
        "category": "Praxis"
      },
      {
        "name": "Robotik & Computer Vision",
        "ects": 6,
        "turnus": "6. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit",
        "ects": 15,
        "turnus": "7. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Industrielle Künstliche Intelligenz",
      "Mechatronik & Robotik",
      "Smarte Sensorsysteme"
    ],
    "careerPaths": [
      {
        "role": "Industrial AI Engineer (München/Rosenheim)",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Mechatronic Automation Lead",
        "salaryRange": "57.000 € – 79.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die Doppelbelastung aus Konstruktionsprojekten und Programmierklausuren im 3. Semester erfordert präzises Zeitmanagement."
    ],
    "faqs": [
      {
        "question": "Welche Standorte hat die TH Rosenheim?",
        "answer": "Neben dem Hauptcampus Rosenheim gibt es Campusse in Burghausen, Mühldorf am Inn und Traunstein."
      }
    ]
  },
  {
    "slug": "boku-wien",
    "university": "Universität für Bodenkultur Wien (BOKU)",
    "shortUni": "BOKU Wien",
    "city": "Wien (Österreich)",
    "program": "Umwelt- und Bioressourcenmanagement",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Österreich • Universität des Lebens",
    "heroTitle": "Studienverlaufsplan Umwelt- und Bioressourcenmanagement an der BOKU Wien",
    "metaTitle": "Modulhandbuch BOKU Wien • Umweltmanagement & ECTS Studienplan",
    "metaDescription": "Offizieller Studienplan Umwelt- und Bioressourcenmanagement (UBRM) an der BOKU Wien: Bioökonomie, Klimaresilienz und Nachhaltigkeitsgovernance.",
    "heroSubtitle": "Die BOKU Wien ist Österreichs führende Lehr- und Forschungsstätte für erneuerbare Ressourcen, Bioökonomie und nachhaltige Umweltwissenschaften.",
    "keyModules": [
      {
        "name": "Grundlagen der Bioökonomie",
        "ects": 6,
        "turnus": "1. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Umweltrecht & Nachhaltigkeitspolitik",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Ökologische Modellierung",
        "ects": 6,
        "turnus": "4. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit & Defensio",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Bioressourcen & Kreislaufwirtschaft",
      "Klimaresiliente Agrarökologie",
      "Umweltökonomie & ESG"
    ],
    "careerPaths": [
      {
        "role": "ESG & Sustainability Manager (Wien/DACH)",
        "salaryRange": "54.000 € – 78.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Circular Economy Consultant",
        "salaryRange": "55.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Verbindet anspruchsvolle Naturwissenschaften (Chemie/Biologie) mit juristischen EU-Taxonomie-Vorschriften."
    ],
    "faqs": [
      {
        "question": "Welche Jobchancen bietet das UBRM-Studium?",
        "answer": "Absolventen sind in Industrie, Banken (ESG-Analysten), Umweltberatungen und internationalen Organisationen stark gefragt."
      }
    ]
  },
  {
    "slug": "montanuni-leoben",
    "university": "Montanuniversität Leoben",
    "shortUni": "Montanuni Leoben",
    "city": "Leoben (Steiermark, Österreich)",
    "program": "Rohstoffingenieurwesen & Werkstoffwissenschaft",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "Dipl.-Ing. / M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 / 120 ECTS",
    "semestersText": "6 / 4 Semester",
    "heroBadge": "Österreich • Weltspitze für Rohstoffe, Bergbau & Metalle",
    "heroTitle": "Studienverlaufsplan Rohstoffingenieurwesen an der Montanuniversität Leoben",
    "metaTitle": "Modulhandbuch Montanuni Leoben • Rohstoff & Werkstoffe ECTS Plan",
    "metaDescription": "Offizieller Studienplan Rohstoffingenieurwesen und Metallurgie an der Montanuniversität Leoben: Kritische Rohstoffe, Lithiumgewinnung und Circular Mining.",
    "heroSubtitle": "Die Montanuniversität Leoben genießt weltweites Renommee für Bergbau, Rohstoffsicherung, Metallurgie und Hochleistungswerkstoffe.",
    "keyModules": [
      {
        "name": "Gewinnung mineralischer Rohstoffe",
        "ects": 6,
        "turnus": "2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Aufbereitungstechnik & Trennverfahren",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Kritische Rohstoffe & Batteriemineralien",
        "ects": 6,
        "turnus": "5. Semester",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit & Fachkolloquium",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Kritische Rohstoffe & Circular Mining",
      "Werkstoffwissenschaft & Metallurgie",
      "Tiefbohr- & Geotechnik"
    ],
    "careerPaths": [
      {
        "role": "Mining & Raw Materials Engineer (International)",
        "salaryRange": "65.000 € – 95.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Battery Raw Materials Specialist",
        "salaryRange": "62.000 € – 90.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Sehr intensives Grundstudium in technischer Mechanik, Physik und Geologie."
    ],
    "faqs": [
      {
        "question": "Was bedeutet der Titel Dipl.-Ing. in Österreich?",
        "answer": "Der traditionsreiche Diplom-Ingenieur an der Montanuniversität ist dem internationalen Master of Science voll gleichgestellt."
      }
    ]
  },
  {
    "slug": "ost-schweiz",
    "university": "OST Ostschweizer Fachhochschule",
    "shortUni": "OST Schweiz",
    "city": "Rapperswil, St. Gallen & Buchs (Schweiz)",
    "program": "Informatik, Systemtechnik & Erneuerbare Energien",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "180 ECTS (6 Semester)",
    "semestersText": "6 Semester Vollzeit / 8 Teilzeit",
    "heroBadge": "Schweiz • Campus am Zürichsee & St. Gallen",
    "heroTitle": "Studienverlaufsplan Informatik an der OST Ostschweizer Fachhochschule",
    "metaTitle": "Modulhandbuch Informatik OST Ostschweizer Fachhochschule • ECTS",
    "metaDescription": "Offizieller Studienplan Informatik und Erneuerbare Energien an der OST Ostschweizer Fachhochschule (Rapperswil, St. Gallen, Buchs).",
    "heroSubtitle": "Direkt am Ufer des Zürichsees gelegen ist die OST das technische Hochschulzentrum der Ostschweiz mit starkem Praxisbezug und Hightech-Instituten.",
    "keyModules": [
      {
        "name": "Software Entwicklungspraxis 1 & 2",
        "ects": 10,
        "turnus": "1./2. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Systemarchitekturen & OS",
        "ects": 6,
        "turnus": "3. Semester",
        "category": "Pflicht"
      },
      {
        "name": "Alpine Photovoltaik & Netze",
        "ects": 6,
        "turnus": "5. Semester",
        "category": "Wahl"
      },
      {
        "name": "Bachelorarbeit & Präsentation",
        "ects": 12,
        "turnus": "6. Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Engineering & Cloud",
      "Systemtechnik & Robotik",
      "Erneuerbare Energien & Umwelt"
    ],
    "careerPaths": [
      {
        "role": "Software Engineer (Zürich / Ostschweiz)",
        "salaryRange": "105.000 CHF – 135.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Energy Systems Engineer Schweiz",
        "salaryRange": "102.000 CHF – 130.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das praxisorientierte Projektstudium verlangt enge Abstimmung in Industrieteams."
    ],
    "faqs": [
      {
        "question": "Aus welchen Hochschulen entstand die OST?",
        "answer": "Die OST entstand durch den Zusammenschluss der HSR Rapperswil, FHS St. Gallen und NTB Buchs."
      }
    ]
  },
  {
    "slug": "frankfurt-uas",
    "university": "Frankfurt University of Applied Sciences",
    "shortUni": "Frankfurt UAS",
    "city": "Frankfurt am Main (Hessen)",
    "program": "Informatik, Cyber Security & Logistik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 / 120 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc. / B.Eng.)",
    "metaTitle": "Frankfurt UAS Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Frankfurt UAS (Informatik, Cyber Security, Logistik & Mobilität) Modulhandbuch analysieren: Praxissemester, DE-CIX Netzwerke und ECTS-Studienverlaufsplan.",
    "heroBadge": "Frankfurt UAS • Metropole Rhein-Main",
    "heroTitle": "Frankfurt UAS: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Visualisiere Pflichtmodule, Praxissemester und Spezialisierungen an der Frankfurt University of Applied Sciences im Herzen der Metropolregion Rhein-Main.",
    "keyModules": [
      {
        "name": "Programmierung & Software Engineering",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Cyber Security & Netzwerksicherheit",
        "ects": 14,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Logistik & Supply Chain Management",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Cyber Security & Forensik",
      "Cloud & Web Applications",
      "Logistik & Mobilitätsmanagement"
    ],
    "careerPaths": [
      {
        "role": "Cyber Defense Analyst (Frankfurt Financial Area)",
        "salaryRange": "60.000 € – 88.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Supply Chain & Logistics Specialist",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das 20-wöchige Praxissemester im 5. Semester erfordert frühzeitige Unternehmensbewerbung im Rhein-Main-Gebiet."
    ],
    "faqs": [
      {
        "question": "Welche Vorteile bietet der Standort Frankfurt am Main?",
        "answer": "Die direkte Nähe zur Finanzbranche, dem Flughafen und dem weltgrößten Internetknoten DE-CIX bietet herausragende Praxis- und Karrierechancen."
      }
    ]
  },
  {
    "slug": "hs-pforzheim",
    "university": "Hochschule Pforzheim",
    "shortUni": "HS Pforzheim",
    "city": "Pforzheim (Baden-Württemberg)",
    "program": "Technische Informatik & Supply Chain Logistics",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "B.Eng. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit integriertem Praxissemester)",
    "semestersText": "7 Semester (B.Sc. / B.Eng.)",
    "metaTitle": "HS Pforzheim Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Pforzheim Modulhandbuch online analysieren: Technische Informatik, Embedded Systems, AACSB-akkreditierte Logistik und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Pforzheim • Technik & Wirtschaft",
    "heroTitle": "HS Pforzheim: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere an einer der führenden baden-württembergischen Hochschulen mit AACSB-Akkreditierung und starkem Embedded- und Logistikprofil.",
    "keyModules": [
      {
        "name": "Ingenieurmathematik & Algorithmen",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Embedded Linux & Hardware-Software-Entwurf",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Digital Logistics & Supply Chain Planning",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Embedded Systems & IoT",
      "Digital Supply Chain Management",
      "Software Engineering"
    ],
    "careerPaths": [
      {
        "role": "Embedded Systems Developer (Nordschwarzwald)",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Digital Supply Chain Consultant",
        "salaryRange": "57.000 € – 80.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Die Business School ist AACSB-akkreditiert – interdisziplinäre Module verlangen exakte ECTS-Leistungsnachweise."
    ],
    "faqs": [
      {
        "question": "Was zeichnet die HS Pforzheim besonders aus?",
        "answer": "Die seltene Kombination aus internationaler AACSB-Akkreditierung und exzellenter Ingenieurausbildung."
      }
    ]
  },
  {
    "slug": "hs-augsburg",
    "university": "Technische Hochschule Augsburg",
    "shortUni": "TH Augsburg",
    "city": "Augsburg (Bayern)",
    "program": "Informatik, AI & Data Engineering",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "TH Augsburg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TH Augsburg Informatik & AI Data Engineering Modulhandbuch analysieren: KI-Knotenpunkt Schwaben, Praxissemester und ECTS-Studienverlaufsplan.",
    "heroBadge": "TH Augsburg • KI-Knotenpunkt Bayern",
    "heroTitle": "TH Augsburg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Plane dein Studium an der TH Augsburg im dynamischen Wirtschaftsraum Bayerisch-Schwaben mit Fokus auf modernste KI- und Datentechnologien.",
    "keyModules": [
      {
        "name": "Mathematische Grundlagen & Algorithmen",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Deep Neural Networks & Machine Learning",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Data Engineering Pipelines & Cloud Platforms",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Artificial Intelligence & Deep Learning",
      "Data Engineering & Pipelines",
      "Cloud & Web Applications"
    ],
    "careerPaths": [
      {
        "role": "Data & ML Engineer (München/Augsburg)",
        "salaryRange": "60.000 € – 86.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Fullstack Software Architect",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Praxissemester im 5. Semester setzt das erfolgreiche Bestehen der mathematischen und programmiertechnischen Grundlagen der ersten 3 Semester voraus."
    ],
    "faqs": [
      {
        "question": "Warum ist die TH Augsburg ein Hotspot für KI?",
        "answer": "Augsburg ist offizieller KI-Knotenpunkt der Hightech Agenda Bayern mit eng vernetzten Forschungsinstituten."
      }
    ]
  },
  {
    "slug": "th-ulm",
    "university": "Technische Hochschule Ulm",
    "shortUni": "TH Ulm",
    "city": "Ulm (Baden-Württemberg)",
    "program": "Medizintechnik, Sensorik & Elektrotechnik",
    "degrees": [
      "B.Eng. (210 ECTS)",
      "B.Sc. (210 ECTS)",
      "M.Eng. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Eng.)",
    "metaTitle": "TH Ulm Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TH Ulm Modulhandbuch online analysieren: Medizintechnik, Biosensorik, Cluster Tuttlingen/Ulm und ECTS-Studienverlaufsplan.",
    "heroBadge": "TH Ulm • MedTech & Sensorik Hub",
    "heroTitle": "TH Ulm: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere im Weltzentrum der Medizintechnik zwischen Ulm und Tuttlingen mit erstklassiger Laborinfrastruktur und Industriekooperationen.",
    "keyModules": [
      {
        "name": "Ingenieurmathematik & Elektrotechnik",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Medizinische Sensorik & Schaltungstechnik",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Biokompatible Werkstoffe & MDR-Zulassung",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Medizinische Sensorik & Biosignale",
      "Mikrosystemtechnik",
      "Rehabilitation & Prothetik"
    ],
    "careerPaths": [
      {
        "role": "Medical Device Engineer (Ulm/Tuttlingen Cluster)",
        "salaryRange": "58.000 € – 84.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Sensorsystem-Entwickler",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Die strenge europäische Medizinprodukte-Verordnung (MDR) prägt die regulatorischen Module und Prüfungen."
    ],
    "faqs": [
      {
        "question": "Welche Rolle spielt die Region Tuttlingen für TH Ulm Studierende?",
        "answer": "Tuttlingen gilt als Welthauptstadt der Medizintechnik mit über 400 Unternehmen und engem Technologietransfer zur TH Ulm."
      }
    ]
  },
  {
    "slug": "fh-technikum-wien",
    "university": "FH Technikum Wien",
    "shortUni": "FH Technikum Wien",
    "city": "Wien (Österreich)",
    "program": "Biomedical Engineering, AI & Computer Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "FH Technikum Wien Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "FH Technikum Wien Modulhandbuch online analysieren: Größte technische FH Österreichs, Biomedical Engineering, KI, Informatik und ECTS-Studienverlaufsplan.",
    "heroBadge": "FH Technikum Wien • Österreichs größte Technik-FH",
    "heroTitle": "FH Technikum Wien: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Optimiere deinen Studienverlauf an Österreichs größter Fachhochschule für Technik mit Spitzenprogrammen in KI, Informatik und Biomedizintechnik.",
    "keyModules": [
      {
        "name": "Mathematische Grundlagen & Informatik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Biosignalanalyse & Medizintechnische Bildgebung",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Deep Learning & Neuronale Netze",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Software Engineering & Cloud Architecture",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Biomedical Engineering",
      "Künstliche Intelligenz",
      "Computer Science & Security"
    ],
    "careerPaths": [
      {
        "role": "AI Engineer (Wien)",
        "salaryRange": "54.000 € – 80.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Biomedical Systems Engineer",
        "salaryRange": "52.000 € – 76.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Strikte Anwesenheitspflichten in Laborübungen und Projektphasen müssen bei der Semesterplanung beachtet werden."
    ],
    "faqs": [
      {
        "question": "Wie hoch ist die Praxisrelevanz am Technikum Wien?",
        "answer": "Sehr hoch: Über 90% der Abschlussarbeiten entstehen in direkter Kooperation mit österreichischen Technologieunternehmen."
      }
    ]
  },
  {
    "slug": "fh-ooe-hagenberg",
    "university": "FH Oberösterreich – Campus Hagenberg",
    "shortUni": "FH OÖ Hagenberg",
    "city": "Hagenberg im Mühlkreis (Oberösterreich)",
    "program": "Software Engineering, Cyber Security & Data Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "FH OÖ Hagenberg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "FH OÖ Campus Hagenberg Modulhandbuch analysieren: Österreichs Software-Silicon-Valley, Cyber Security, Data Science und ECTS-Studienverlaufsplan.",
    "heroBadge": "FH OÖ Hagenberg • Silicon Valley Österreichs",
    "heroTitle": "FH OÖ Hagenberg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere im legendären Softwarepark Hagenberg: Höchste Standards in Software Engineering, Ethical Hacking und Intelligent Analytics.",
    "keyModules": [
      {
        "name": "C++ & Fortgeschrittenes Software Design",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Penetration Testing & Angewandte Kryptographie",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Big Data Analytics mit Apache Spark",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Compilerbau & Verteilte Systeme",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Vertiefung"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Engineering",
      "Sichere Informationssysteme (Cyber)",
      "Data Science & Intelligent Analytics"
    ],
    "careerPaths": [
      {
        "role": "Senior Software Architect (Hagenberg / Linz)",
        "salaryRange": "58.000 € – 88.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Penetration Tester & Security Auditor",
        "salaryRange": "56.000 € – 85.000 €",
        "demand": "Extrem hoch"
      }
    ],
    "pitfalls": [
      "Sehr anspruchsvolle Programmier- und Abgabetermine, insbesondere in den Hardware-nahen C++ und Security-Laboren."
    ],
    "faqs": [
      {
        "question": "Warum gilt Hagenberg als das 'Silicon Valley Österreichs'?",
        "answer": "Der Softwarepark Hagenberg vereint Forschungsinstitute (RISC, SCCH), über 75 High-Tech-Unternehmen und die FH auf einem gemeinsamen Campus."
      }
    ]
  },
  {
    "slug": "uni-salzburg",
    "university": "Paris-Lodron-Universität Salzburg",
    "shortUni": "Uni Salzburg",
    "city": "Salzburg (Österreich)",
    "program": "Computer Science & Image/Signal Processing",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Salzburg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Paris-Lodron-Universität Salzburg Modulhandbuch analysieren: Biometrie, Signalverarbeitung, Deep Vision und ECTS-Studienverlaufsplan.",
    "heroBadge": "Uni Salzburg • PLUS Informatics",
    "heroTitle": "Uni Salzburg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Exzellente universitäre Informatikausbildung und gemeinsame Masterprogramme mit der FH Salzburg im Bereich Biometrie und Signalverarbeitung.",
    "keyModules": [
      {
        "name": "Mathematische Methoden der Informatik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Digital Image Processing & Multichannel Filtering",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Biometrics & Media Security (Iris/Face/Voice)",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Deep Learning in Computer Vision",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Vertiefung"
      },
      {
        "name": "Masterarbeit & Kolloquium",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Biometrie & Mediengewährleistung",
      "Computer Vision & Deep Learning",
      "Geoinformatik & Signal Processing"
    ],
    "careerPaths": [
      {
        "role": "Biometric Vision Specialist",
        "salaryRange": "62.000 € – 88.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Computer Vision Engineer (Salzburg/München)",
        "salaryRange": "60.000 € – 85.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Der gemeinsame Master mit der FH Salzburg erfordert Pendel- und Zeitmanagement zwischen Universitäts- und Fachhochschulstandorten."
    ],
    "faqs": [
      {
        "question": "Welche Forschungsschwerpunkte dominieren an der PLUS Informatik?",
        "answer": "Biometrische Sicherheit, Multimedia-Forensik sowie raumbezogene Datenverarbeitung (Geoinformatik/Z_GIS)."
      }
    ]
  },
  {
    "slug": "uni-luebeck",
    "university": "Universität zu Lübeck",
    "shortUni": "Uni Lübeck",
    "city": "Lübeck (Schleswig-Holstein)",
    "program": "Medizinische Informatik & Biomedizintechnik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Uni Lübeck Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Universität zu Lübeck Modulhandbuch online analysieren: Life-Science-Universität, Medizinische Informatik, Biomedizintechnik und ECTS-Studienverlaufsplan.",
    "heroBadge": "Uni Lübeck • Life Science University",
    "heroTitle": "Uni Lübeck: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Lübeck verbindet Informatik und Technik unmittelbar mit der Spitzenmedizin des Universitätsklinikums Schleswig-Holstein (UKSH).",
    "keyModules": [
      {
        "name": "Mathematik & Programmierung für Medizininformatik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Klinische Informationssysteme (KIS) & eHealth",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Medizinische Bildgebung (MRT, CT, Biosignale)",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Medizingeräterecht, MDR & Qualitätsmanagement",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Regulierung"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Medizinische Informatik",
      "Biomedizintechnik",
      "Künstliche Intelligenz in der Medizin"
    ],
    "careerPaths": [
      {
        "role": "Medical Software Engineer (UKSH / MedTech)",
        "salaryRange": "60.000 € – 84.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Biomedical Systems Engineer",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die klinischen Module verlangen medizinisches Vokabular und fundiertes Verständnis der Anatomie und Physiologie."
    ],
    "faqs": [
      {
        "question": "Warum gilt Lübeck als Mekka der Medizintechnik im Norden?",
        "answer": "Durch die Bündelung von Life-Science-Fakultät, UKSH und Weltmarktführern wie Drägerwerk direkt am Hanse-Campus."
      }
    ]
  },
  {
    "slug": "meduni-wien",
    "university": "Medizinische Universität Wien",
    "shortUni": "MedUni Wien",
    "city": "Wien (Österreich)",
    "program": "Medical Informatics & Clinical Data Science",
    "degrees": [
      "M.Sc. (120 ECTS)",
      "Ph.D."
    ],
    "ectsText": "120 ECTS (Masterstudium)",
    "semestersText": "4 Semester (M.Sc.)",
    "metaTitle": "MedUni Wien Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "MedUni Wien Medical Informatics Modulhandbuch analysieren: AKH Wien Integration, CeMSIIS Zentrum, Clinical Decision Support und ECTS-Studienverlaufsplan.",
    "heroBadge": "MedUni Wien • AKH Wien & CeMSIIS",
    "heroTitle": "MedUni Wien: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere Medical Informatics am größten Universitätsklinikum Europas mit direkter Anbindung an das CeMSIIS Spitzenforschungszentrum.",
    "keyModules": [
      {
        "name": "Biomedical Data Mining & Machine Learning",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Clinical Decision Support Systems",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Healthcare Interoperability (HL7 FHIR & OMOP)",
        "ects": 12,
        "turnus": "SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "AKH Clinical Research Project",
        "ects": 18,
        "turnus": "WiSe",
        "category": "Praxis"
      },
      {
        "name": "Masterarbeit & Masterkolloquium",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Clinical Decision Support",
      "Statistische Genetik & Precision Medicine",
      "Healthcare Interoperability & FHIR"
    ],
    "careerPaths": [
      {
        "role": "Head of Clinical Data Science (AKH Wien)",
        "salaryRange": "68.000 € – 96.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Medical AI Solution Architect",
        "salaryRange": "65.000 € – 92.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Voraussetzung für den Master ist ein abgeschlossenes quantitatives Bachelorstudium (Informatik, Mathematik, Medizintechnik)."
    ],
    "faqs": [
      {
        "question": "Wie eng ist das Studium mit dem AKH Wien verknüpft?",
        "answer": "Studierende forschen direkt auf realen klinischen Datenstrukturen des Allgemeinen Krankenhauses der Stadt Wien."
      }
    ]
  },
  {
    "slug": "meduni-graz",
    "university": "Medizinische Universität Graz",
    "shortUni": "MedUni Graz",
    "city": "Graz (Österreich)",
    "program": "Digital Health & Telemedicine",
    "degrees": [
      "M.Sc. (120 ECTS)",
      "Ph.D."
    ],
    "ectsText": "120 ECTS (Masterstudium)",
    "semestersText": "4 Semester (M.Sc.)",
    "metaTitle": "MedUni Graz Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "MedUni Graz Digital Health Modulhandbuch online analysieren: Telemedizin, Biobanking, LKH-Universitätsklinikum und ECTS-Studienverlaufsplan.",
    "heroBadge": "MedUni Graz • Digital Health Flagship",
    "heroTitle": "MedUni Graz: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Erforsche die Zukunft vernetzter Gesundheitssysteme, DiGA-Evaluation und Biobank-Informatik an der Medizinischen Universität Graz.",
    "keyModules": [
      {
        "name": "Telemedicine & Remote Patient Monitoring",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Digital Health Application Design & Regulation",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Biobank Informatics & Big Data",
        "ects": 12,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Wearable Sensors & Edge AI in Healthcare",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Masterarbeit & Masterkolloquium",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Telemedizin & Remote Monitoring",
      "Biobank Informatics",
      "Health Technology Assessment (HTA)"
    ],
    "careerPaths": [
      {
        "role": "Digital Health Solution Architect",
        "salaryRange": "65.000 € – 92.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Clinical Trials & DiGA Manager",
        "salaryRange": "62.000 € – 88.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Starke Betonung regulatorischer Prüfungen (MDR, DiGA-Leitfaden, DSGVO im Gesundheitsbereich)."
    ],
    "faqs": [
      {
        "question": "Was zeichnet den Standort Graz in Digital Health aus?",
        "answer": "BBMRI-ERIC und die Biobank Graz gehören zu den weltweit größten und modernsten Biobanken für medizinische Forschung."
      }
    ]
  },
  {
    "slug": "fhnw-schweiz",
    "university": "Fachhochschule Nordwestschweiz FHNW",
    "shortUni": "FHNW Schweiz",
    "city": "Windisch / Brugg / Basel (Schweiz)",
    "program": "Data Science & Computer Science",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (90 / 120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor)",
    "semestersText": "6 Semester (B.Sc.)",
    "metaTitle": "FHNW Schweiz Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "FHNW Nordwestschweiz Modulhandbuch analysieren: Campus Brugg-Windisch, Data Science, Pharma- und Industriekorridor Basel und ECTS-Studienverlaufsplan.",
    "heroBadge": "FHNW • Campus Brugg-Windisch",
    "heroTitle": "FHNW Schweiz: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere praxisnah im innovativen Pharma- und Hightech-Gürtel zwischen Basel, Aargau und Zürich an der Fachhochschule Nordwestschweiz.",
    "keyModules": [
      {
        "name": "Mathematische Methoden & Programmierung",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Maschinelles Lernen & Modellierung",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Data Engineering & Big Data Technologien",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "FHNW Praxisprojekt Data Science",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Projekt"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Data Engineering",
      "Machine Learning & Deep Neural Nets",
      "Cloud & Web Architectures"
    ],
    "careerPaths": [
      {
        "role": "Data Engineer (Basel Pharma Hub)",
        "salaryRange": "95.000 CHF – 130.000 CHF",
        "demand": "Sehr hoch"
      },
      {
        "role": "Machine Learning Specialist Schweiz",
        "salaryRange": "98.000 CHF – 135.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Große Praxisprojekte verlangen enge Abstimmung mit Schweizer Industriepartnern bereits ab dem 4. Semester."
    ],
    "faqs": [
      {
        "question": "Welche Industrieanbindung hat die FHNW?",
        "answer": "Enge Partnerschaften mit globalen Pharma- (Novartis, Roche) und Technologieunternehmen im Dreiländereck."
      }
    ]
  },
  {
    "slug": "hs-kempten",
    "university": "Hochschule Kempten",
    "shortUni": "HS Kempten",
    "city": "Kempten (Bayern)",
    "program": "Fahrzeugtechnik & Mechatronik",
    "degrees": [
      "B.Eng. (210 ECTS)",
      "B.Sc. (210 ECTS)",
      "M.Eng. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Eng.)",
    "metaTitle": "HS Kempten Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Kempten Modulhandbuch online analysieren: Allgäu Automotive, Fahrwerksabstimmung, Motorsport und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Kempten • Allgäu Automotive",
    "heroTitle": "HS Kempten: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Fahrzeugtechnik und Mechatronik am Alpenrand: Motorsport-Tradition, moderne Prüfstände und enge Anbindung an ABT Sportsline.",
    "keyModules": [
      {
        "name": "Ingenieurmathematik & Technische Mechanik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Fahrwerktechnik & Fahrdynamikregelung",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Elektrische Antriebe & Batterietechnik",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Fahrwerktechnik & Fahrdynamik",
      "Elektrifizierte Antriebe",
      "Fahrerassistenz & Sensorik"
    ],
    "careerPaths": [
      {
        "role": "Chassis & Dynamics Engineer",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Hoch"
      },
      {
        "role": "E-Powertrain Test Engineer",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Praxissemester im 5. Semester sollte strategisch in der bayerischen oder schwäbischen Automobilzulieferindustrie platziert werden."
    ],
    "faqs": [
      {
        "question": "Welche Besonderheit bietet Kempten im Bereich Automotive?",
        "answer": "Das renommierte Allgäu Motorsport Team und die Nähe zu weltbekannten Renn- und Tuningbetrieben bieten ideale Erprobungsmöglichkeiten."
      }
    ]
  },
  {
    "slug": "hs-landshut",
    "university": "Hochschule Landshut",
    "shortUni": "HS Landshut",
    "city": "Landshut (Bayern)",
    "program": "Automobil- und Nutzfahrzeugtechnik",
    "degrees": [
      "B.Eng. (210 ECTS)",
      "M.Eng. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Eng.)",
    "metaTitle": "HS Landshut Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "HS Landshut Modulhandbuch online analysieren: Nutzfahrzeugtechnik, BMW Werk Dingolfing Partner, Leichtbau und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Landshut • BMW Dingolfing Hub",
    "heroTitle": "HS Landshut: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere Automobil- und Nutzfahrzeugtechnik in Niederbayern in unmittelbarer Nachbarschaft zum größten europäischen BMW-Werk Dingolfing.",
    "keyModules": [
      {
        "name": "Mathematik & Technische Mechanik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Nutzfahrzeugtechnik & Fahrwerkskonzepte",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Elektrische & Brennstoffzellen-Antriebe",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Nutzfahrzeugtechnik & Schwerlast",
      "Brennstoffzellen & E-Mobilität",
      "Leichtbau & FEM"
    ],
    "careerPaths": [
      {
        "role": "Commercial Vehicle Engineer (MAN/BMW/Daimler Truck)",
        "salaryRange": "58.000 € – 84.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Automotive Production Specialist",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Schwere Nutzfahrzeuge haben spezielle rechtliche und fahrdynamische Anforderungen, die fundiertes Mechanikwissen verlangen."
    ],
    "faqs": [
      {
        "question": "Wie wirkt sich die Nähe zu BMW Dingolfing aus?",
        "answer": "Studenten profitieren von exklusiven Werksführungen, Abschlussarbeiten und nahtlosem Direkteinstieg im Dingolfinger Werk."
      }
    ]
  },
  {
    "slug": "hs-flensburg",
    "university": "Hochschule Flensburg",
    "shortUni": "HS Flensburg",
    "city": "Flensburg (Schleswig-Holstein)",
    "program": "Angewandte Informatik & Energieinformatik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "HS Flensburg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Flensburg Modulhandbuch analysieren: Grenzregion Skandinavien, Energieinformatik, maritime Systeme und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Flensburg • Maritime & Energie IT",
    "heroTitle": "HS Flensburg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Informatik an der Förde: Verbindung von Windenergie-Informatik, maritimen Technologien und grenzüberschreitenden skandinavischen Projekten.",
    "keyModules": [
      {
        "name": "Mathematik & Programmierung I+II",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Energie- und Umweltinformatik",
        "ects": 15,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Webentwicklung & Cloud-Architekturen",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Energieinformatik & Smart Grids",
      "Maritime Systeme",
      "Web- & Mobile-Architekturen"
    ],
    "careerPaths": [
      {
        "role": "Energy Informatics Engineer (Windparks)",
        "salaryRange": "55.000 € – 78.000 €",
        "demand": "Hoch"
      },
      {
        "role": "Software Developer (Norddeutschland/Dänemark)",
        "salaryRange": "54.000 € – 77.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Praxissemester kann auch in dänischen Unternehmen absolviert werden, setzt jedoch frühzeitige Sprach- und Reiseplanung voraus."
    ],
    "faqs": [
      {
        "question": "Warum ist Flensburg stark in Energieinformatik?",
        "answer": "Die Region Schleswig-Holstein erzeugt über 150% ihres Strombedarfs aus Windkraft und ist Vorreiter bei Smart-Grid-Steuerungen."
      }
    ]
  },
  {
    "slug": "hs-mannheim",
    "university": "Hochschule Mannheim",
    "shortUni": "HS Mannheim",
    "city": "Mannheim (Baden-Württemberg)",
    "program": "Biotechnologie & Bioinformatik",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "HS Mannheim Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Mannheim Modulhandbuch analysieren: Rhein-Neckar Pharmahub, GMP-Reinraumlabore, Bioverfahrenstechnik und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Mannheim • Rhein-Neckar Biotech",
    "heroTitle": "HS Mannheim: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere Biotechnologie in der Metropolregion Rhein-Neckar mit exzellenter Laborausbildung und direkter Kooperation mit Roche und BASF.",
    "keyModules": [
      {
        "name": "Chemie, Biochemie & Mikrobiologie",
        "ects": 20,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Bioprozesstechnik & Fermentation",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Bioanalytik & Instrumentalanalytik",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Labor"
      },
      {
        "name": "Praxissemester in der Pharmaindustrie (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Bioprozesstechnik & Fermentation",
      "Bioanalytik & Qualitätskontrolle (GMP)",
      "Molekularbiologie & Bioinformatik"
    ],
    "careerPaths": [
      {
        "role": "Bioprocess Development Engineer (Roche/BASF)",
        "salaryRange": "58.000 € – 82.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "GMP Quality Assurance Specialist",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Sehr hoher Anteil an Präsenzlaborzeiten – sorgfältige Vorbereitung auf Sicherheitsprüfungen und Protokollabgaben zwingend."
    ],
    "faqs": [
      {
        "question": "Welche Vorteile bietet die Metropolregion Rhein-Neckar?",
        "answer": "Eines der stärksten europäischen Cluster für Chemie und Pharmazie mit tausenden Arbeitsplätzen in direkter Hochschulnähe."
      }
    ]
  },
  {
    "slug": "hs-offenburg",
    "university": "Hochschule Offenburg",
    "shortUni": "HS Offenburg",
    "city": "Offenburg (Baden-Württemberg)",
    "program": "Medizintechnische Informatik & Embedded Health",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "HS Offenburg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Offenburg Modulhandbuch online analysieren: Black Forest MedTech Valley, Embedded Health, ISO 13485 und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Offenburg • Black Forest MedTech",
    "heroTitle": "HS Offenburg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Verbinde Informatik mit modernster Medizintechnik im Schwarzwälder Hochtechnologiegürtel mit starker Ausrichtung auf vernetzte Systeme.",
    "keyModules": [
      {
        "name": "Mathematik & Programmierung (C++)",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Embedded Systems für Medizinprodukte",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Medizinische Softwareentwicklung & MDR",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Embedded Systems & Firmware",
      "Telemedizin & Biosignalanalyse",
      "Qualitätsmanagement ISO 13485"
    ],
    "careerPaths": [
      {
        "role": "Embedded Medical Developer",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Medical Software Quality Engineer",
        "salaryRange": "55.000 € – 78.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Das Zusammenspiel von Hardwaretreibern und strengen regulatorischen Vorgaben (MDR) verlangt höchste Dokumentationsdisziplin."
    ],
    "faqs": [
      {
        "question": "Warum ist der Schwarzwald für Medizintechnik berühmt?",
        "answer": "Aus der traditionellen Feinmechanik und Uhrmacherei entstand der weltweit führende Cluster für mikrochirurgische Instrumente und Medizintechnik."
      }
    ]
  },
  {
    "slug": "hs-fulda",
    "university": "Hochschule Fulda",
    "shortUni": "HS Fulda",
    "city": "Fulda (Hessen)",
    "program": "Digital Health & Data Science",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "HS Fulda Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Hochschule Fulda Modulhandbuch analysieren: Digital Health, FHIR Datenstandards, Versorgungsforschung und ECTS-Studienverlaufsplan.",
    "heroBadge": "HS Fulda • Digital Health",
    "heroTitle": "HS Fulda: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Gestalte die Digitalisierung des Gesundheitswesens: Schnittstelle zwischen Angewandter Informatik, Datenanalyse und Public Health.",
    "keyModules": [
      {
        "name": "Mathematische Grundlagen & Python-Programmierung",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Data Science & Maschinelles Lernen in Health",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Gesundheitsdatenstandards (FHIR, HL7, LOINC)",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Gesundheitssektor (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Gesundheitsdatenstandards (FHIR)",
      "DiGA-Konzeption & Evaluation",
      "Versorgungsforschung & Epidemiologie"
    ],
    "careerPaths": [
      {
        "role": "Healthcare Data Analyst (Krankenkassen/Kliniken)",
        "salaryRange": "55.000 € – 78.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Digital Health Product Manager",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Besonderer Fokus auf ethische Fragestellungen und strikte DSGVO-Regularien bei Patientendaten."
    ],
    "faqs": [
      {
        "question": "Was macht das Studium in Fulda besonders?",
        "answer": "Die interdisziplinäre Verzahnung zwischen dem Fachbereich Angewandte Informatik und dem Fachbereich Pflege und Gesundheit."
      }
    ]
  },
  {
    "slug": "fh-kiel",
    "university": "Fachhochschule Kiel",
    "shortUni": "FH Kiel",
    "city": "Kiel (Schleswig-Holstein)",
    "program": "Praktische Informatik & Cyber Security",
    "degrees": [
      "B.Sc. (210 ECTS)",
      "M.Sc. (90 ECTS)"
    ],
    "ectsText": "210 ECTS (Bachelor mit Praxissemester)",
    "semestersText": "7 Semester (B.Sc.)",
    "metaTitle": "FH Kiel Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Fachhochschule Kiel Modulhandbuch online analysieren: Förde-IT, Praktische Informatik, Software Engineering und ECTS-Studienverlaufsplan.",
    "heroBadge": "FH Kiel • Förde IT",
    "heroTitle": "FH Kiel: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere Informatik direkt an der Kieler Förde: Praxisnah, teamorientiert und eng mit den norddeutschen IT-Dienstleistern und Behörden verzahnt.",
    "keyModules": [
      {
        "name": "Mathematik & Programmierung I+II",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Software Engineering & Architektur",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "IT-Sicherheit & Kryptographie",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxissemester im Industrieunternehmen (20 Wochen)",
        "ects": 30,
        "turnus": "WiSe / SoSe",
        "category": "Praxis"
      },
      {
        "name": "Bachelorarbeit & Kolloquium",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Software Architecture & Cloud",
      "IT-Sicherheit & Forensik",
      "Web- & Mobile Engineering"
    ],
    "careerPaths": [
      {
        "role": "Software Developer Schleswig-Holstein",
        "salaryRange": "54.000 € – 78.000 €",
        "demand": "Hoch"
      },
      {
        "role": "IT Security Specialist",
        "salaryRange": "56.000 € – 80.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das Praxissemester erfordert frühe Abstimmung mit regionalen Arbeitgebern in Schleswig-Holstein oder Hamburg."
    ],
    "faqs": [
      {
        "question": "Warum ist Kiel attraktiv für IT-Studierende?",
        "answer": "Große Arbeitgeber wie Dataport (IT für die öffentliche Hand), TK und die maritime Industrie bieten hervorragende Karrierechancen."
      }
    ]
  },
  {
    "slug": "fh-salzburg",
    "university": "Fachhochschule Salzburg",
    "shortUni": "FH Salzburg",
    "city": "Puch bei Hallein / Salzburg (Österreich)",
    "program": "Informationstechnik & System-Management",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "FH Salzburg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "FH Salzburg Modulhandbuch analysieren: Campus Urstein, Cisco Netzwerktechnik, Cloud Infrastruktur und ECTS-Studienverlaufsplan.",
    "heroBadge": "FH Salzburg • Campus Urstein",
    "heroTitle": "FH Salzburg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Moderne IT-Ausbildung am Campus Urstein mit starkem Fokus auf Netzwerktechnologien, Cloud-Infrastrukturen und Smart Systems.",
    "keyModules": [
      {
        "name": "Mathematik & Programmierung I",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Netzwerktechnik & Routing (Cisco Standard)",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Cloud Infrastructure & Virtualisierung",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Praxisprojekt System-Management Salzburg",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Projekt"
      },
      {
        "name": "Bachelorarbeit & Verteidigung",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Netzwerktechnik & Cisco CCNA",
      "Cloud Infrastructure & DevOps",
      "Cyber Security"
    ],
    "careerPaths": [
      {
        "role": "Systems & Cloud Engineer (Salzburg/Bayern)",
        "salaryRange": "52.000 € – 75.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Network Security Administrator",
        "salaryRange": "50.000 € – 74.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Hands-on-Netzwerklabore verlangen eigenständige Übungszeiten an realen Routern und Switchen."
    ],
    "faqs": [
      {
        "question": "Welche Zertifizierungen können an der FH Salzburg erworben werden?",
        "answer": "Das Curriculum bereitet direkt auf internationale Industriezertifikate wie Cisco CCNA vor."
      }
    ]
  },
  {
    "slug": "supsi-schweiz",
    "university": "Scuola universitaria professionale della Svizzera italiana (SUPSI)",
    "shortUni": "SUPSI Schweiz",
    "city": "Lugano / Manno (Tessin, Schweiz)",
    "program": "Ingegneria informatica & Cyber Security",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (90 / 120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor)",
    "semestersText": "6 Semester (B.Sc.)",
    "metaTitle": "SUPSI Schweiz Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "SUPSI Schweiz Modulhandbuch online analysieren: Campus Est Lugano, Ingegneria informatica, Tessin Tech Hub und ECTS-Studienverlaufsplan.",
    "heroBadge": "SUPSI • Campus Est Lugano",
    "heroTitle": "SUPSI Schweiz: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Spitzenausbildung in Ingegneria informatica am neuen Campus Est Lugano-Viganello: Brückenkopf zwischen Schweizer Präzision und italienischer Dynamik.",
    "keyModules": [
      {
        "name": "Analisi matematica & Programmazione",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Ingegneria del software & Architetture",
        "ects": 16,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Sicurezza informatica & Crittografia",
        "ects": 15,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Progetto interdisciplinare SUPSI Lugano",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Projekt"
      },
      {
        "name": "Tesi di Bachelor & Discussione",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Ingegneria del software",
      "Sicurezza informatica & Cloud",
      "Intelligenza artificiale"
    ],
    "careerPaths": [
      {
        "role": "Software Engineer Ticino / Svizzera",
        "salaryRange": "92.000 CHF – 125.000 CHF",
        "demand": "Sehr hoch"
      },
      {
        "role": "Security Architect (Lugano Financial Hub)",
        "salaryRange": "95.000 CHF – 130.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Lehrveranstaltungen finden auf Italienisch und Englisch statt – bilinguale Kompetenz wird vorausgesetzt."
    ],
    "faqs": [
      {
        "question": "Welche Bedeutung hat der Campus Est Lugano?",
        "answer": "Der moderne Campus Est vereint SUPSI DTI und USI Fakultät für Informatik zu einem führenden Schweizer Forschungszentrum."
      }
    ]
  },
  {
    "slug": "bauhaus-uni-weimar",
    "university": "Bauhaus-Universität Weimar",
    "shortUni": "Bauhaus Weimar",
    "city": "Weimar (Thüringen)",
    "program": "Bauingenieurwesen, Baustoffe & Umwelttechnik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "Bauhaus-Universität Weimar Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Bauhaus-Universität Weimar (Bauingenieurwesen, Werkstoffprüfung, Baustatik) Modulhandbuch online analysieren: ECTS-Studienverlaufsplan und Voraussetzungen.",
    "heroBadge": "Bauhaus-Universität Weimar • Welterbe",
    "heroTitle": "Bauhaus-Universität Weimar: Modulhandbuch & Studienplan",
    "heroSubtitle": "Verbinde ingenieurwissenschaftliche Präzision mit der legendären Ästhetik des Bauhauses. Analysiere Baustatik, Werkstoffkunde und Sanierungsmethoden.",
    "keyModules": [
      {
        "name": "Mathematik & Technische Mechanik (Statik/Elastostatik)",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Baustatik I & II (Stäbe & Flächentragwerke)",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Massivbau & Stahlbetonbemessung",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Geotechnik, Bodenmechanik & Grundbau",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Bachelor-Thesis Bauingenieurwesen",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Konstruktiver Ingenieurbau",
      "Baustoffingenieurwissenschaften",
      "Umwelt und Ressourcen"
    ],
    "careerPaths": [
      {
        "role": "Tragwerksplaner & Statiker",
        "salaryRange": "55.000 € – 75.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Bauleiter & Projektingenieur Hochbau",
        "salaryRange": "54.000 € – 74.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Baustatik II baut modular auf Elastostatik und Baustatik I auf — unbedingte Einhaltung der Semesterkette empfohlen."
    ],
    "faqs": [
      {
        "question": "Was macht das Bauingenieurstudium in Weimar besonders?",
        "answer": "Die enge Zusammenarbeit zwischen Fakultät Bauingenieurwesen und Architektur an der historischen Geburtsstätte des Bauhauses."
      }
    ]
  },
  {
    "slug": "tu-freiberg",
    "university": "TU Bergakademie Freiberg",
    "shortUni": "TU Freiberg",
    "city": "Freiberg (Sachsen)",
    "program": "Werkstoffwissenschaft, Metallurgie & Nanotechnologie",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "TU Bergakademie Freiberg Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TU Bergakademie Freiberg Modulhandbuch online analysieren: Werkstoffwissenschaft, Gießereitechnik, Metallurgie und ECTS-Studienverlaufsplan.",
    "heroBadge": "TU Bergakademie Freiberg • Seit 1765",
    "heroTitle": "TU Bergakademie Freiberg: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Studiere an der ältesten noch existierenden montanwissenschaftlichen Universität der Welt mit weltweitem Renommee in Rohstoff- und Werkstofftechnik.",
    "keyModules": [
      {
        "name": "Höhere Mathematik & Technische Mechanik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Kristallographie & Thermodynamik der Werkstoffe",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Metallische Hochleistungswerkstoffe & Metallurgie",
        "ects": 14,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Keramik, Glas & Halbleitermaterialien",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Bachelorarbeit Werkstoffwissenschaft",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Metallische Werkstoffe und Schmelzmetallurgie",
      "Struktur- und Funktionskeramik",
      "Halbleitermaterialien"
    ],
    "careerPaths": [
      {
        "role": "Werkstoffentwickler Metallurgie & Batterie",
        "salaryRange": "55.000 € – 76.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Gießerei- und Qualitätsingenieur",
        "salaryRange": "53.000 € – 72.000 €",
        "demand": "Hoch"
      }
    ],
    "pitfalls": [
      "Thermodynamik der Werkstoffe und Gefügelehre erfordern fundiertes chemisch-physikalisches Grundwissen."
    ],
    "faqs": [
      {
        "question": "Warum ist Freiberg weltweit für Werkstoffe bekannt?",
        "answer": "Als Wiege moderner Mineralogie und Metallurgie verfügt Freiberg über einzigartige Versuchsgießereien und enge Kooperationen mit der sächsischen Halbleiterindustrie."
      }
    ]
  },
  {
    "slug": "tu-clausthal",
    "university": "TU Clausthal",
    "shortUni": "TU Clausthal",
    "city": "Clausthal-Zellerfeld (Niedersachsen)",
    "program": "Verfahrenstechnik, Chemieingenieurwesen & Batterie-Recycling",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "TU Clausthal Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TU Clausthal Modulhandbuch online analysieren: Verfahrenstechnik, Circular Economy, Batterierecycling am Cutec und ECTS-Studienverlaufsplan.",
    "heroBadge": "TU Clausthal • Circular Economy",
    "heroTitle": "TU Clausthal: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Spitzenforschung in Circular Economy, Batterie-Recycling und thermischer Verfahrenstechnik im Herzen des Harzes.",
    "keyModules": [
      {
        "name": "Mathematik & Technische Mechanik",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Technische Thermodynamik I & II",
        "ects": 14,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Mechanische & Thermische Verfahrenstechnik",
        "ects": 16,
        "turnus": "SoSe / WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Hydrometallurgie & Batterierecycling",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit Verfahrenstechnik",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Circular Economy & Recycling",
      "Chemische Prozesstechnik",
      "Energietechnik"
    ],
    "careerPaths": [
      {
        "role": "Recycling- und Batterieprozessingenieur",
        "salaryRange": "55.000 € – 75.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Verfahrensingenieur Chemieanlagen",
        "salaryRange": "54.000 € – 73.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Thermodynamik I und Strömungslehre weisen hohe Durchfallquoten auf — frühzeitige Übungsteilnahme essenziell."
    ],
    "faqs": [
      {
        "question": "Welche Rolle spielt das Cutec-Forschungszentrum?",
        "answer": "Das Cutec ist eines der führenden deutschen Umweltforschungszentren für Kreislaufwirtschaft und Batteriezellrecycling."
      }
    ]
  },
  {
    "slug": "tu-ilmenau",
    "university": "TU Ilmenau",
    "shortUni": "TU Ilmenau",
    "city": "Ilmenau (Thüringen)",
    "program": "Mechatronik, Präzisionstechnik & Sensorik",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "TU Ilmenau Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "TU Ilmenau Modulhandbuch online analysieren: Mechatronik, Nanopositionierung, Feinwerktechnik und ECTS-Studienverlaufsplan.",
    "heroBadge": "TU Ilmenau • Nanomesstechnik",
    "heroTitle": "TU Ilmenau: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Exzellente mechatronische Ausbildung mit Schwerpunkt auf Nanopositionierung, optischer Messtechnik und Embedded Systems.",
    "keyModules": [
      {
        "name": "Höhere Mathematik & Elektrotechnik I/II",
        "ects": 20,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Technische Mechanik & Schwingungslehre",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "Grundlagen"
      },
      {
        "name": "Regelungstechnik & Systemtheorie",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Präzisionsantriebe & Mikromechatronik (MEMS)",
        "ects": 14,
        "turnus": "SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Bachelorarbeit Mechatronik",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Präzisionstechnik und Nanopositionierung",
      "Mikromechatronik & MEMS",
      "Elektrische Antriebe"
    ],
    "careerPaths": [
      {
        "role": "Entwickler Präzisionsmechatronik & Optik",
        "salaryRange": "54.000 € – 74.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Embedded Control Engineer",
        "salaryRange": "55.000 € – 75.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Schwingungslehre und moderne Regelungstechnik erfordern fundiertes Verständnis der Differentialgleichungen."
    ],
    "faqs": [
      {
        "question": "Was zeichnet den Mechatronik-Standort Ilmenau aus?",
        "answer": "Ilmenau beherbergt das bundesweit renommierte Institut für Prozessmess- und Sensortechnik mit Spitzenforschung in der Nanopositionierung."
      }
    ]
  },
  {
    "slug": "uni-klagenfurt",
    "university": "Universität Klagenfurt (AAU)",
    "shortUni": "Uni Klagenfurt",
    "city": "Klagenfurt am Wörthersee (Kärnten, Österreich)",
    "program": "Robotics, Autonomous Aerial Systems & Informatik",
    "degrees": [
      "BSc (180 ECTS)",
      "MSc (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (BSc) / 4 Semester (MSc)",
    "metaTitle": "Universität Klagenfurt Modulhandbuch & Studienverlaufsplan | KarriereBuch",
    "metaDescription": "Universität Klagenfurt (AAU) Modulhandbuch online analysieren: Drohnenschwärme, Visual SLAM, Lakeside Park und ECTS-Studienverlaufsplan.",
    "heroBadge": "Uni Klagenfurt • Lakeside Park",
    "heroTitle": "Uni Klagenfurt: Modulhandbuch & Studienverlaufsplan",
    "heroSubtitle": "Spitzenforschung in Drohnenschwärmen, künstlicher Intelligenz und autonomen Robotern im direkten Umfeld des Lakeside Science & Technology Park.",
    "keyModules": [
      {
        "name": "STEOP: Einführung in die Informatik & Mathematik",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "STEOP"
      },
      {
        "name": "Algorithmen, Datenstrukturen & Softwareentwicklung",
        "ects": 18,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Autonome Luftfahrtsysteme & Drohnenschwärme",
        "ects": 14,
        "turnus": "WiSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Visual Odometry & Kamerabasierte SLAM",
        "ects": 12,
        "turnus": "SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit / Master Thesis Robotics",
        "ects": 15,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Autonomous Aerial Robotics",
      "Swarm Intelligence",
      "Game Studies and Engineering"
    ],
    "careerPaths": [
      {
        "role": "Drone Swarm & Robotics Engineer",
        "salaryRange": "58.000 € – 80.000 €",
        "demand": "Sehr hoch"
      },
      {
        "role": "Computer Vision & Visual SLAM Scientist",
        "salaryRange": "60.000 € – 84.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Die STEOP-Prüfungen müssen im ersten Studienjahr erfolgreich absolviert werden."
    ],
    "faqs": [
      {
        "question": "Warum ist Klagenfurt ein Hotspot für Drohnenforschung?",
        "answer": "Das Institut für Vernetzte und Eingebettete Systeme betreibt eine der modernsten Drohnenflug-Arenen Europas im Lakeside Science & Technology Park."
      }
    ]
  },
  {
    "slug": "wu-wien",
    "university": "WU Wien (Wirtschaftsuniversität Wien)",
    "shortUni": "WU Wien",
    "city": "Wien (Österreich)",
    "program": "Wirtschafts- und Sozialwissenschaften (BWL, IBWL) & Quantitative Finance",
    "degrees": [
      "B.Sc. (180 ECTS)",
      "M.Sc. (120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 120 ECTS (Master)",
    "semestersText": "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    "metaTitle": "WU Wien B.Sc. WiSo & Quantitative Finance Modulhandbuch | KarriereBuch",
    "metaDescription": "WU Wien Studienverlaufsplan & Modulhandbuch: STEOP-Phase, Spezielle BWL (SBWL), Quantitative Finance & ECTS-Planer für den Campus Welthandelsplatz.",
    "heroBadge": "WU Wien • Welthandelsplatz Campus",
    "heroTitle": "WU Wien: Modulhandbuch, STEOP & SBWL-Planer",
    "heroSubtitle": "Plane dein Studium an Europas größter Wirtschaftsuniversität mit STEOP-Überblick, SBWL-Kombinationen und Quantitative-Finance-Pfaden.",
    "keyModules": [
      {
        "name": "STEOP: Einführung in die Betriebswirtschaft & Statistik",
        "ects": 16,
        "turnus": "WiSe / SoSe",
        "category": "STEOP"
      },
      {
        "name": "Accounting & Management Control (AMC)",
        "ects": 12,
        "turnus": "WiSe / SoSe",
        "category": "Kernpflicht"
      },
      {
        "name": "Corporate Finance & Kapitalmärkte",
        "ects": 10,
        "turnus": "WiSe / SoSe",
        "category": "Finance"
      },
      {
        "name": "SBWL I & II (Spezielle BWL-Vertiefungen)",
        "ects": 40,
        "turnus": "WiSe / SoSe",
        "category": "Schwerpunkt"
      },
      {
        "name": "Bachelorarbeit WU Wien",
        "ects": 15,
        "turnus": "Jedes Semester",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Finance, Banking & Quantitative Finance",
      "Strategy, Innovation & Management Control",
      "International Business & CEE Economics",
      "Data Science & Business Analytics"
    ],
    "careerPaths": [
      {
        "role": "Strategy Consultant / Investment Banking Analyst (Wien/Frankfurt/Zürich)",
        "salaryRange": "60.000 € – 92.000 €",
        "demand": "Extrem hoch"
      },
      {
        "role": "Quantitative Risk & Asset Management Specialist",
        "salaryRange": "65.000 € – 105.000 €",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Ohne vollständigen STEOP-Abschluss besteht eine strikte Anmeldungssperre für alle Hauptstudiums-Kurse und SBWLs.",
      "Plätze in begehrten SBWLs (z.B. Finance, Strategy) erfordern frühzeitige Noten- und Voraussetzungsplanung."
    ],
    "faqs": [
      {
        "question": "Wie funktioniert das SBWL-System an der WU Wien?",
        "answer": "Nach der STEOP und dem Common Body of Knowledge wählen Studierende zwei Spezielle Betriebswirtschaftslehren (SBWL zu je 20 ECTS), die das Karriereprofil stark prägen."
      }
    ]
  },
  {
    "slug": "hsg-st-gallen",
    "university": "Universität St. Gallen (HSG)",
    "shortUni": "HSG St. Gallen",
    "city": "St. Gallen (Schweiz)",
    "program": "Business Administration, Banking and Finance & Economics",
    "degrees": [
      "B.A. HSG (180 ECTS)",
      "M.A. HSG (90 / 120 ECTS)"
    ],
    "ectsText": "180 ECTS (Bachelor) / 90 ECTS (MBF Master)",
    "semestersText": "6 Semester (B.A.) / 3 Semester (M.A. MBF)",
    "metaTitle": "HSG St. Gallen BWL & MBF Banking and Finance Modulhandbuch | KarriereBuch",
    "metaDescription": "Universität St. Gallen (HSG) Studienverlaufsplan: Assessmentjahr, St. Galler Management-Modell, Kontextstudium & Master in Banking and Finance (MBF).",
    "heroBadge": "HSG St. Gallen • Rosenberg Campus",
    "heroTitle": "HSG St. Gallen: Modulhandbuch, Assessment & MBF-Planer",
    "heroSubtitle": "Plane das anspruchsvolle Assessmentjahr, dein Major-Studium in Business Administration sowie das Kontextstudium an der führenden Business School im DACH-Raum.",
    "keyModules": [
      {
        "name": "Assessmentjahr: BWL, VWL, Recht & Mathematik",
        "ects": 60,
        "turnus": "WiSe / SoSe",
        "category": "Assessment"
      },
      {
        "name": "Corporate Finance, Valuation & Capital Markets",
        "ects": 12,
        "turnus": "WiSe",
        "category": "Kernpflicht"
      },
      {
        "name": "St. Galler Management-Modell & Strategy",
        "ects": 10,
        "turnus": "SoSe",
        "category": "Strategie"
      },
      {
        "name": "Kontextstudium (Geistes-/Sozialwissenschaften)",
        "ects": 24,
        "turnus": "WiSe / SoSe",
        "category": "Kontext"
      },
      {
        "name": "Bachelor- / Masterarbeit HSG",
        "ects": 24,
        "turnus": "WiSe / SoSe",
        "category": "Abschluss"
      }
    ],
    "specializations": [
      "Banking and Finance (MBF)",
      "Strategy & International Management (SIM)",
      "Accounting and Finance (MAccFin)",
      "Business Innovation & Entrepreneurship"
    ],
    "careerPaths": [
      {
        "role": "Investment Banking / M&A Associate (Zürich/London/Frankfurt)",
        "salaryRange": "105.000 CHF – 145.000 CHF",
        "demand": "Extrem hoch"
      },
      {
        "role": "Strategy Consultant (McKinsey/BCG/Bain)",
        "salaryRange": "100.000 CHF – 130.000 CHF",
        "demand": "Sehr hoch"
      }
    ],
    "pitfalls": [
      "Das zweisemestrige Assessmentjahr ist die kritische Selektionshürde vor dem Hauptstudium und erlaubt kaum Verzögerungen.",
      "Im MBF (90 ECTS, 3 Semester) müssen Pflicht-, Wahlpflicht- und Kontextstudium-Quoten exakt ausbalanciert werden."
    ],
    "faqs": [
      {
        "question": "Was ist das Besondere am Kontextstudium an der HSG?",
        "answer": "Alle HSG-Studierenden belegen neben Kernfächern Kurse in Philosophie, Recht, Geschichte oder Kulturwissenschaften, um ganzheitliche Führungskompetenz aufzubauen."
      }
    ]
  },
  {
    slug: "uni-mannheim-bwl",
    university: "Universität Mannheim",
    shortUni: "Uni Mannheim",
    city: "Mannheim (BaWü)",
    program: "Betriebswirtschaftslehre & Management (MMM)",
    degrees: ["B.Sc. BWL (180 ECTS)", "M.Sc. MMM (120 ECTS)", "B.Sc. Psychologie"],
    ectsText: "180 ECTS (B.Sc.) / 120 ECTS (MMM)",
    semestersText: "6 Semester (Bachelor) / 4 Semester (Master)",
    metaTitle: "Universität Mannheim BWL & MMM Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "Universität Mannheim BWL (B.Sc.) & Mannheim Master in Management (MMM): Pflichtfächer, Auslandssemester, quantitative Module, GMAT/Ranking und Studienverlaufsplan.",
    heroBadge: "Mannheim Business School • Triple Crown",
    heroTitle: "Universität Mannheim BWL & Management (B.Sc. / MMM)",
    heroSubtitle:
      "Deutschlands führende Fakultät für Betriebswirtschaftslehre mit Fokus auf Quantitative Finance, Accounting, Marketing, Auslandssemester und selektiven Mannheim Master in Management (MMM).",
    keyModules: [
      { name: "Finanzwirtschaft & Corporate Finance", ects: 6, turnus: "WiSe", category: "Kernpflicht" },
      { name: "Grundlagen der Volkswirtschaftslehre & Ökonometrie", ects: 8, turnus: "WiSe / SoSe", category: "Quantitativ" },
      { name: "Internes & Externes Rechnungswesen (IFRS)", ects: 6, turnus: "WiSe", category: "Accounting" },
      { name: "Internationales Auslandssemester (Partneruni)", ects: 24, turnus: "5. Semester", category: "International" },
      { name: "Bachelorarbeit / Master Thesis", ects: 12, turnus: "6. Semester", category: "Abschluss" },
    ],
    specializations: [
      "Corporate Finance & Banking",
      "Accounting & Taxation",
      "Strategic Management & Consulting",
      "Marketing & Operations Analytics",
    ],
    careerPaths: [
      { role: "Investment Banking / Private Equity Analyst", salaryRange: "75.000 € – 105.000 €", demand: "Extrem hoch" },
      { role: "Strategy Consultant (MBB / Tier-2)", salaryRange: "70.000 € – 92.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Das 5. Semester ist im Mannheimer B.Sc. BWL fest für ein integriertes Auslandssemester oder ein anspruchsvolles Inlands-/Wahlprogramm vorgesehen.",
      "Quantitative Vorlesungen (Statistik I/II, Finanzmathematik, Operations) haben direkte Auswirkungen auf das GMAT/MMM-Ranking.",
    ],
    faqs: [
      {
        question: "Wie viele WiWi-ECTS braucht man für den Mannheim Master in Management (MMM)?",
        answer: "Der MMM verlangt bereits ab 36 ECTS in BWL/VWL eine grundlegende fachliche Eignung, selektiert aber stark über Bachelornote, GMAT/GRE-Score und Auslandssemester."
      }
    ],
  },
  {
    slug: "hu-berlin-informatik",
    university: "Humboldt-Universität zu Berlin",
    shortUni: "HU Berlin",
    city: "Berlin (Adlershof / Mitte)",
    program: "Informatik, Wirtschaftswissenschaften & Psychologie",
    degrees: ["B.Sc. Informatik (180 ECTS)", "B.Sc. BWL", "B.Sc. Psychologie"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "HU Berlin Informatik, BWL & Psychologie Modulhandbuch | KarriereBuch",
    metaDescription:
      "Humboldt-Universität zu Berlin Studienverlaufspläne & Modulhandbücher: Campus Adlershof (Informatik/Mathe) und Campus Mitte (WiWi/Psychologie) mit ECTS-Struktur.",
    heroBadge: "Humboldt-Universität • Exzellenzuniversität Berlin",
    heroTitle: "Humboldt-Universität zu Berlin (Informatik, WiWi & Psychologie)",
    heroSubtitle:
      "Forschungsstarke Hauptstadtuniversität mit modernem Naturwissenschafts-Campus Adlershof sowie renommierter Wirtschaftswissenschaftlicher Fakultät in Berlin-Mitte.",
    keyModules: [
      { name: "Grundlagen der Programmierung & Algorithmen", ects: 10, turnus: "WiSe", category: "Kernpflicht" },
      { name: "Analysis & Lineare Algebra für Informatik", ects: 16, turnus: "WiSe / SoSe", category: "Mathematik" },
      { name: "Statistik & Ökonometrie / Forschungsmethoden", ects: 12, turnus: "SoSe", category: "Empirie" },
      { name: "Bachelorarbeit inkl. Kolloquium", ects: 12, turnus: "WiSe / SoSe", category: "Abschluss" },
    ],
    specializations: [
      "Algorithmik & Theoretische Informatik",
      "Data Science & Machine Learning (BIFOLD)",
      "Quantitative BWL & FinTech Berlin",
      "Klinische Psychologie & Neurowissenschaft",
    ],
    careerPaths: [
      { role: "AI / Software Engineer (Berlin Tech Ecosystem)", salaryRange: "58.000 € – 78.000 €", demand: "Sehr hoch" },
      { role: "Quantitative Analyst / Research Scientist", salaryRange: "62.000 € – 82.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Der Mathematik-Anteil am Campus Adlershof entspricht Volluniversitäts-Niveau — Übungsscheine sind meist zwingende Prüfungsvorleistung.",
      "Zwischen Berlin-Mitte (WiWi) und Adlershof (Informatik) liegen ca. 40 Min. S-Bahn-Fahrt bei Modul-Kombinationen.",
    ],
    faqs: [
      {
        question: "Wo finden Informatik-Vorlesungen der HU Berlin statt?",
        answer: "Die Institute für Informatik, Mathematik und Psychologie befinden sich überwiegend am Wissenschaftsstandort Berlin-Adlershof, Wirtschaftswissenschaften in der Spandauer Straße (Mitte)."
      }
    ],
  },
  {
    slug: "fu-berlin-informatik",
    university: "Freie Universität Berlin",
    shortUni: "FU Berlin",
    city: "Berlin (Dahlem)",
    program: "Informatik, Data Science, BWL & Psychologie",
    degrees: ["B.Sc. Informatik (180 ECTS)", "B.Sc. BWL", "B.Sc. Psychologie"],
    ectsText: "180 ECTS (Bachelor) / 120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "FU Berlin Informatik, BWL & Psychologie Modulhandbuch | KarriereBuch",
    metaDescription:
      "Freie Universität Berlin Curricula & ECTS-Studienverlaufspläne: Informatik, Bioinformatik, BWL und Psychologie am Campus Dahlem.",
    heroBadge: "FU Berlin • Berlin University Alliance",
    heroTitle: "Freie Universität Berlin (Informatik, BWL & Psychologie)",
    heroSubtitle:
      "Interdisziplinärer Campus in Berlin-Dahlem mit starken Schwerpunkten in Bioinformatik, Data Science, Neurokognition und international vernetzten Wirtschafts- und Sozialwissenschaften.",
    keyModules: [
      { name: "Funktionale & Objektorientierte Programmierung", ects: 10, turnus: "WiSe", category: "Kernpflicht" },
      { name: "Mathematik für Informatiker I–III", ects: 24, turnus: "WiSe / SoSe", category: "Mathematik" },
      { name: "Berufsvorbereitung / Allgemeine Berufsvorbereitung (ABV)", ects: 30, turnus: "WiSe / SoSe", category: "ABV-Bereich" },
      { name: "Bachelorarbeit + Verteidigung", ects: 12, turnus: "WiSe / SoSe", category: "Abschluss" },
    ],
    specializations: [
      "Data Science & KI / Machine Learning",
      "Bioinformatik & Life Sciences",
      "Allgemeine Berufsvorbereitung (ABV) & Sprachen",
      "Finance, Accounting & Taxation",
    ],
    careerPaths: [
      { role: "Machine Learning / Bioinformatik Engineer", salaryRange: "58.000 € – 76.000 €", demand: "Sehr hoch" },
      { role: "IT & Strategy Consultant", salaryRange: "56.000 € – 72.000 €", demand: "Hoch" },
    ],
    pitfalls: [
      "Das Modulbereichs-Konzept ABV (Allgemeine Berufsvorbereitung, oft 30 ECTS inkl. Berufspraktikum) muss frühzeitig eingeplant werden.",
      "Viele Grundlagenkurse werden nur einmal im Jahr (WiSe bzw. SoSe) angeboten.",
    ],
    faqs: [
      {
        question: "Was bedeutet ABV im Bachelorstudium der FU Berlin?",
        answer: "Die Allgemeine Berufsvorbereitung (ABV, i. d. R. 30 ECTS) umfasst ein Pflichtpraktikum sowie Kompetenzbereiche wie IT, Fremdsprachen, Management oder Recht."
      }
    ],
  },
  {
    slug: "uni-koeln-bwl",
    university: "Universität zu Köln",
    shortUni: "Uni Köln",
    city: "Köln (NRW)",
    program: "Betriebswirtschaftslehre & Volkswirtschaftslehre (WiSo)",
    degrees: ["B.Sc. BWL (180 ECTS)", "B.Sc. VWL (180 ECTS)", "CEMS MIM"],
    ectsText: "180 ECTS (B.Sc.) / 120 ECTS (M.Sc.)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Universität zu Köln WiSo-Fakultät BWL & VWL Studienplan | KarriereBuch",
    metaDescription:
      "Uni Köln WiSo-Fakultät: B.Sc. BWL & B.Sc. VWL Modulhandbuch, Basis-/Aufbaubereich, Maluspunkte-/Versuchsregeln, CEMS & Schwerpunktstudium interaktiv planen.",
    heroBadge: "WiSo-Fakultät Köln • EQUIS & CEMS",
    heroTitle: "Universität zu Köln WiSo (BWL, VWL & Wirtschaftspädagogik)",
    heroSubtitle:
      "Eine der größten und forschungsstärksten Wirtschafts- und Sozialwissenschaftlichen Fakultäten Europas — mit modularem Basis-, Aufbau-, Schwerpunkt- und Studium-Integrale-Konzept.",
    keyModules: [
      { name: "Basisbereich BWL (Marketing, Finance, Supply Chain)", ects: 48, turnus: "WiSe / SoSe", category: "Basis" },
      { name: "Statistik & Ökonometrie (Basis + Aufbau)", ects: 18, turnus: "WiSe / SoSe", category: "Quantitativ" },
      { name: "Aufbau- & Schwerpunktbereich (Corporate Development / Finance)", ects: 36, turnus: "3.–6. Sem.", category: "Schwerpunkt" },
      { name: "Studium Integrale & Bachelorarbeit", ects: 18, turnus: "WiSe / SoSe", category: "Abschluss" },
    ],
    specializations: [
      "Finance, Corporate Development & Accounting",
      "Supply Chain Management & Energy Economics",
      "Econometrics & Behavioral Economics",
      "CEMS Master in International Management",
    ],
    careerPaths: [
      { role: "Corporate Finance / Wirtschaftsprüfung (Big 4)", salaryRange: "54.000 € – 72.000 €", demand: "Sehr hoch" },
      { role: "Management & Digital Consultant", salaryRange: "60.000 € – 80.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Der WiSo-Basisbereich muss sauber abgeschlossen werden, bevor fortgeschrittene Seminare und Auslandsplätze vergeben werden.",
      "Die starke Gewichtung von Statistik, Mathematik und Mikro-/Makroökonomik wird von Erstsemestern häufig unterschätzt.",
    ],
    faqs: [
      {
        question: "Wie ist der B.Sc. BWL an der Uni Köln gegliedert?",
        answer: "Der 180-ECTS-Bachelor unterteilt sich in Basis- und Aufbaubereich (Methoden + BWL/VWL-Kerne), einen wählbaren Schwerpunktbereich, das überfachliche Studium Integrale sowie die Bachelorarbeit (12 ECTS)."
      }
    ],
  },
  {
    slug: "goethe-uni-frankfurt-bwl",
    university: "Goethe-Universität Frankfurt am Main",
    shortUni: "Goethe-Uni Frankfurt",
    city: "Frankfurt am Main (Campus Westend)",
    program: "Wirtschaftswissenschaften & Quantitative Finance",
    degrees: ["B.Sc. WiWi (180 ECTS)", "M.Sc. Money & Finance", "B.Sc. Architektur/Psychologie"],
    ectsText: "180 ECTS (B.Sc.) / 120 ECTS (M.Sc.)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Goethe-Uni Frankfurt WiWi / Finance Modulhandbuch & Studienplan | KarriereBuch",
    metaDescription:
      "Goethe-Universität Frankfurt Campus Westend: B.Sc. Wirtschaftswissenschaften & Master Finance — Orientierungsphase, Quant-Schwerpunkte und Banking-Karrierepfade.",
    heroBadge: "Campus Westend • Finance Hub Frankfurt",
    heroTitle: "Goethe-Universität Frankfurt (WiWi & Finance)",
    heroSubtitle:
      "Studieren direkt im europäischen Finanzzentrum: Der Studiengang Wirtschaftswissenschaften vereint im gemeinsamen Grundstudium BWL und VWL vor der Spezialisierung in Finance, Accounting oder Management.",
    keyModules: [
      { name: "Einführung BWL, VWL & Recht (Orientierungsphase)", ects: 35, turnus: "WiSe / SoSe", category: "Orientierung" },
      { name: "Mathematik & Statistik für WiWi I–II", ects: 15, turnus: "WiSe / SoSe", category: "Quantitativ" },
      { name: "Major Finance & Money (Capital Markets, Banking)", ects: 45, turnus: "4.–6. Sem.", category: "Vertiefung" },
      { name: "Bachelorarbeit (9 Wochen)", ects: 12, turnus: "6. Semester", category: "Abschluss" },
    ],
    specializations: [
      "Finance, Monetary Economics & Financial Markets",
      "Management, Organization & Marketing",
      "Economics & Empirical Econometrics",
      "Accounting & Auditing",
    ],
    careerPaths: [
      { role: "Investment Banking / Treasury Analyst (Frankfurt)", salaryRange: "65.000 € – 95.000 €", demand: "Extrem hoch" },
      { role: "Financial Risk & EZB/RegTech Specialist", salaryRange: "58.000 € – 78.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Die Orientierungsprüfung im 1./2. Semester verlangt eine definierte Mindestanzahl bestandener Grundlagenklausuren rechtzeitig vor dem 3./4. Semester.",
      "Viele Studierende kombinieren das Studium am Westend früh mit Werkstudentenstellen bei Banken oder Beratungen — ECTS-Last pro Semester realistisch halten!",
    ],
    faqs: [
      {
        question: "Wann wählt man den Major an der Goethe-Uni Frankfurt?",
        answer: "Nach der dreisemestrigen gemeinsamen Orientierungs- und Qualifikationsphase wählst du ab dem 4. Semester deinen Major (z. B. Finance & Money, Management oder Economics)."
      }
    ],
  },
  {
    slug: "uni-muenster-bwl",
    university: "Universität Münster (School of Business & Economics)",
    shortUni: "Uni Münster",
    city: "Münster (NRW)",
    program: "Betriebswirtschaftslehre & Wirtschaftsinformatik",
    degrees: ["B.Sc. BWL (180 ECTS)", "M.Sc. BWL (Major/Minor)", "B.Sc. WInfo"],
    ectsText: "180 ECTS (B.Sc.) / 120 ECTS (M.Sc.)",
    semestersText: "6 Semester (B.Sc.) / 4 Semester (M.Sc.)",
    metaTitle: "Universität Münster BWL & Master Major/Minor Modulhandbuch | KarriereBuch",
    metaDescription:
      "Uni Münster BWL Studienverlaufsplan (B.Sc. & M.Sc.): Pflichtmodule in BWL, VWL & Quantitativen Methoden sowie spezialisierte Accounting/Finance/Marketing-Majors.",
    heroBadge: "Münster School of Business • AACSB",
    heroTitle: "Universität Münster BWL & Management (B.Sc. / M.Sc.)",
    heroSubtitle:
      "AACSB-akkreditierte Spitzenfakultät mit klar strukturiertem Methoden- und Pflichtfundament im Bachelor sowie dem flexiblen Major-/Minor-System im Masterstudium.",
    keyModules: [
      { name: "Grundlagen der BWL (Investition, Absatz, Unternehmensführung)", ects: 36, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Quantitative Methoden & Empirische Wirtschaftsforschung", ects: 18, turnus: "WiSe / SoSe", category: "Methoden" },
      { name: "Vertiefung Accounting / Finance / Marketing / Management", ects: 36, turnus: "4.–6. Sem.", category: "Major" },
      { name: "Bachelorarbeit", ects: 12, turnus: "6. Semester", category: "Abschluss" },
    ],
    specializations: [
      "Accounting & Finance Center Münster",
      "Marketing Center Münster (MCM)",
      "Management & Digital Innovation",
      "Operations & Data Analytics",
    ],
    careerPaths: [
      { role: "Brand / Marketing & Strategy Manager", salaryRange: "54.000 € – 72.000 €", demand: "Sehr hoch" },
      { role: "Transaction Advisory / Corporate Finance", salaryRange: "58.000 € – 78.000 €", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Im Master BWL muss frühzeitig entschieden werden, welcher Major (Accounting, Finance, Management, Marketing) mit welchen Vorleistungen aus dem Bachelor angesteuert wird.",
    ],
    faqs: [
      {
        question: "Welche Besonderheit hat der BWL-Master in Münster?",
        answer: "Der 120-ECTS-Master kombiniert einen tiefen Major (60 ECTS) in Accounting, Finance, Management oder Marketing mit passenden Minor-Fächern und Auslandsoptionen."
      }
    ],
  },
  {
    slug: "uni-zuerich-bwl",
    university: "Universität Zürich (UZH)",
    shortUni: "Uni Zürich",
    city: "Zürich (Schweiz)",
    program: "Wirtschaftswissenschaften (BWL / Banking & Finance / Psychologie)",
    degrees: ["B.A. Wirtschaftswissenschaften (180 ECTS)", "M.A. Banking & Finance", "B.Sc. Psychologie"],
    ectsText: "180 ECTS (B.A.) / 120 ECTS (M.A.)",
    semestersText: "6 Semester (Bachelor) / 4 Semester (Master)",
    metaTitle: "Universität Zürich (UZH) BWL, Finance & Psychologie Studienplan | KarriereBuch",
    metaDescription:
      "UZH Zürich Modulhandbücher & Assessment-Regeln: B.A. Wirtschaftswissenschaften (Banking & Finance, BWL, VWL), 6er-Notenskala und Psychologie.",
    heroBadge: "Universität Zürich • Oec & Psychologie",
    heroTitle: "Universität Zürich (Wirtschaftswissenschaften & Psychologie)",
    heroSubtitle:
      "Die Wirtschaftswissenschaftliche Fakultät (WWF) und das Department of Banking and Finance der UZH zählen zu den forschungsstärksten Einrichtungen Kontinentaleuropas.",
    keyModules: [
      { name: "Assessmentstufe Wirtschaftswissenschaften", ects: 60, turnus: "WiSe / SoSe", category: "Assessment" },
      { name: "Corporate Finance & Asset Management", ects: 15, turnus: "WiSe / SoSe", category: "Banking & Finance" },
      { name: "Statistik, Ökonometrie & Mathematik für Ökonomen", ects: 18, turnus: "1.–3. Sem.", category: "Quantitativ" },
      { name: "Bachelorarbeit UZH", ects: 18, turnus: "6. Semester", category: "Abschluss" },
    ],
    specializations: [
      "Banking & Finance (Asset Pricing, Risk)",
      "Business Administration & Data Analytics",
      "Experimental & Neuro-Economics",
      "Klinische & Kognitive Psychologie",
    ],
    careerPaths: [
      { role: "Quantitative Portfolio / Risk Analyst (Zürich)", salaryRange: "95.000 CHF – 130.000 CHF", demand: "Extrem hoch" },
      { role: "Strategy / Financial Services Consultant", salaryRange: "92.000 CHF – 118.000 CHF", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "An der UZH gelten strenge Fehlversuchs- und Assessment-Fristen; die Schweizer Notenskala reicht von 6,0 (Bestnote) bis 4,0 (unterste Bestehensnote).",
    ],
    faqs: [
      {
        question: "Worin unterscheidet sich das Assessment an der UZH von der HSG?",
        answer: "An der UZH wird die Assessmentstufe (60 ECTS) ebenfalls modular über das erste Studienjahr absolviert und schaltet erst bei Bestehen die Major-/Minor-Aufbaustufe frei."
      }
    ],
  },
  {
    slug: "uni-basel-informatik",
    university: "Universität Basel",
    shortUni: "Uni Basel",
    city: "Basel (Schweiz)",
    program: "Computer Science, BWL & Pharmazeutische Wissenschaften",
    degrees: ["B.Sc. Computer Science (180 ECTS)", "B.Sc. Pharmazie", "B.Sc. Wirtschaft"],
    ectsText: "180 ECTS (Bachelor) / 90–120 ECTS (Master)",
    semestersText: "6 Semester (B.Sc.) / 3–4 Semester (M.Sc.)",
    metaTitle: "Universität Basel Informatik, Wirtschaft & Life Sciences | KarriereBuch",
    metaDescription:
      "Universität Basel Studienverlaufspläne & Modulhandbücher: Computer Science, Machine Intelligence, Life Sciences / Pharmazie und Wirtschaft am Standort Basel.",
    heroBadge: "Universität Basel • Life Sciences & Tech",
    heroTitle: "Universität Basel (Informatik, Wirtschaft & Life Sciences)",
    heroSubtitle:
      "Älteste Universität der Schweiz mit einzigartiger Verzahnung von Informatik (Machine Intelligence, Distributed Systems), Wirtschaft und weltweit führender Life-Sciences-/Pharma-Forschung.",
    keyModules: [
      { name: "Grundlagen der Programmierung & Algorithmen", ects: 16, turnus: "WiSe / SoSe", category: "Kernpflicht" },
      { name: "Mathematische Grundlagen (Analysis & Lineare Algebra)", ects: 20, turnus: "WiSe / SoSe", category: "Mathematik" },
      { name: "Distributed Systems / Biomedical Informatics", ects: 12, turnus: "4.–5. Sem.", category: "Vertiefung" },
      { name: "Bachelorarbeit Universität Basel", ects: 12, turnus: "6. Semester", category: "Abschluss" },
    ],
    specializations: [
      "Distributed Systems & High-Performance Computing",
      "Machine Intelligence & Computer Vision",
      "Pharmazeutische Wissenschaften & Biozentrum",
      "Quantitative Economics & Management",
    ],
    careerPaths: [
      { role: "Software / Bioinformatics Engineer (Novartis/Roche Hub)", salaryRange: "92.000 CHF – 122.000 CHF", demand: "Sehr hoch" },
      { role: "Data Scientist & R&D Specialist", salaryRange: "90.000 CHF – 115.000 CHF", demand: "Sehr hoch" },
    ],
    pitfalls: [
      "Besondere Anmeldefristen für Prüfungsbelegungen über MONA/ADAM früh im Semester beachten.",
    ],
    faqs: [
      {
        question: "Welche Spezialisierungen bietet die Uni Basel für Informatik und Life Sciences?",
        answer: "Durch die Nähe zu Biozentrum, Departement Pharmazeutische Wissenschaften und Basler Pharma-Unternehmen sind Schwerpunkte in Machine Intelligence und Bioinformatik besonders stark vertreten."
      }
    ],
  },
];

export function getUniversityBySlug(slug: string): UniversitySeoPage | undefined {
  return SEO_UNIVERSITIES.find((u) => u.slug === slug);
}
