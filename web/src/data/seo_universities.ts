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
];

export function getUniversityBySlug(slug: string): UniversitySeoPage | undefined {
  return SEO_UNIVERSITIES.find((u) => u.slug === slug);
}
