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
];

export function getUniversityBySlug(slug: string): UniversitySeoPage | undefined {
  return SEO_UNIVERSITIES.find((u) => u.slug === slug);
}
