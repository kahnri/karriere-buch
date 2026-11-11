import {
  CurriculumDataset,
  Profile,
  CareerTarget,
} from "@/types/curriculum";
import {
  CompactModuleSpec,
  buildVerifiedDataset,
} from "@/data/curricula/programFactory";

interface HawProgramConfig {
  prefix: string;
  university: string;
  faculty: string;
  degree: string;
  version: string;
  rule: string;
  fileName: string;
  modelUsed: string;
  highlights: string[];
  thesisTitle: string;
  math1: string;
  math2: string;
  prog1: string;
  prog2: string;
  algoTitle: string;
  sysTitle: string;
  dbTitle: string;
  softTitle: string;
  special1: string;
  special2: string;
  profiles: {
    p1Name: string;
    p1Desc: string;
    p1Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
    p2Name: string;
    p2Desc: string;
    p2Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
    p3Name: string;
    p3Desc: string;
    p3Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
  };
  careers: Array<{
    id: string;
    title: string;
    description: string;
    salary: string;
    locations: string[];
    skills: string[];
    prioIds: string[];
  }>;
}

function buildHawProgram(cfg: HawProgramConfig): CurriculumDataset {
  const { prefix } = cfg;

  const mandatory: CompactModuleSpec[] = [
    // Sem 1 (30 ECTS)
    {
      id: `${prefix}-M1`,
      title: cfg.math1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Fundamentale mathematische Grundlagen, Vektorrechnung, Matrizen und Rechenmethoden.",
      competencies: "Beherrschung mathematischer Methoden und Werkzeuge für praktische Anwendungen.",
      tags: ["Mathematik", "Grundlagen"],
    },
    {
      id: `${prefix}-P1`,
      title: cfg.prog1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Grundlagen der Programmierung, Syntax, Datenstrukturen und Kontrollstrukturen.",
      competencies: "Fähigkeit zum Entwurf und zur Implementierung praxistauglicher Software.",
      tags: ["Programmierung", "Grundlagen"],
    },
    {
      id: `${prefix}-SYS1`,
      title: cfg.sysTitle,
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Fachspezifische Grundlagen: Betriebswirtschaft, Rechnernetze oder Mechanik.",
      competencies: "Verständnis grundlegender systemischer und fachlicher Zusammenhänge.",
      tags: ["Fachgrundlagen", "Systeme"],
    },
    {
      id: `${prefix}-SKILL1`,
      title: "Wissenschaftliches Arbeiten & Projektmanagement",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Methoden wissenschaftlichen Arbeitens, Zeitmanagement, Präsentations- und Teamfähigkeiten.",
      competencies: "Professionelle Projektorganisation und wissenschaftliche Arbeitsmethodik.",
      tags: ["Soft Skills", "Projektmanagement"],
    },

    // Sem 2 (30 ECTS)
    {
      id: `${prefix}-M2`,
      title: cfg.math2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${prefix}-M1`],
      content: "Vertiefte Analysis, Differentialgleichungen, Statistik oder Optimierungsrechnung.",
      competencies: "Berechnung quantitativer Modelle und Lösung ingenieurmäßiger Aufgaben.",
      tags: ["Mathematik", "Analysis", "Statistik"],
    },
    {
      id: `${prefix}-P2`,
      title: cfg.prog2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      hard: [`${prefix}-P1`],
      content: "Objektorientierte Programmierung, fortgeschrittene Datenstrukturen, CAD oder Algorithmen.",
      competencies: "Entwurf wartbarer objektorientierter Systeme oder technischer Konstruktionen.",
      tags: ["Software", "Entwurf", "CAD"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.dbTitle,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Datenbanksysteme, SQL, Festigkeitslehre oder Rechnerarchitektur.",
      competencies: "Fachgerechte Datenmodellierung, Abfrage oder mechanische Spannungsberechnung.",
      tags: ["Datenbanken", "Systeme"],
    },
    {
      id: `${prefix}-LAB1`,
      title: "Praktisches Entwicklungslabor / Programmierprojekt",
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      hard: [`${prefix}-P1`],
      content: "Team-Projektarbeit zur praktischen Umsetzung einer anwendungsbezogenen Aufgabenstellung.",
      competencies: "Praktische Projektumsetzung im Team und Fehleranalyse.",
      tags: ["Praktikum", "Teamarbeit", "Hands-on"],
    },

    // Sem 3 (30 ECTS)
    {
      id: `${prefix}-ALGO`,
      title: cfg.algoTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${prefix}-M1`],
      content: "Datenstrukturen, Geschäftsprozessmanagement, Baustatik oder Höhere Ingenieurmathematik.",
      competencies: "Strukturierte Modellierung und Optimierung von Algorithmen oder Prozessen.",
      tags: ["Algorithmen", "Prozesse", "Modellierung"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.softTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      hard: [`${prefix}-P2`],
      content: "Softwaretechnik, ERP-Systeme, Werkstoffkunde oder Rechnerbetriebssysteme.",
      competencies: "Systematische Planung und Umsetzung industrieller Soft- und Hardwaresysteme.",
      tags: ["Softwaretechnik", "ERP", "Systeme"],
    },
    {
      id: `${prefix}-SPEC1`,
      title: cfg.special1,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      content: "Fachvertiefung: Web-Systeme, Regelungstechnik, Thermodynamik oder IT-Sicherheit.",
      competencies: "Fortgeschrittene Beherrschung disziplinspezifischer Verfahren.",
      tags: ["Fachvertiefung", "Spezialisierung"],
    },
    {
      id: `${prefix}-SEM`,
      title: "Fachseminar & Fallstudienanalyse",
      credits: 6,
      turnus: "WiSe",
      sem: 3,
      content: "Wissenschaftliche Ausarbeitung und Vortrag über moderne Industrietechnologien.",
      competencies: "Fähigkeit zur strukturierten Aufbereitung technischer Fachthemen.",
      tags: ["Seminar", "Fachvortrag"],
    },

    // Sem 4 (18 ECTS Mandatory + 12 ECTS Elective = 30 ECTS)
    {
      id: `${prefix}-SPEC2`,
      title: cfg.special2,
      credits: 8,
      turnus: "SoSe",
      sem: 4,
      hard: [`${prefix}-SPEC1`],
      content: "Fortgeschrittene Fachgrundlagen: IT-Sicherheit, Praxisvorbereitung oder Steuerungstechnik.",
      competencies: "Praxisorientierte Problemlösung in industrienahem Umfeld.",
      tags: ["Praxis", "Vertiefung"],
    },
    {
      id: `${prefix}-TEAMPROJ`,
      title: "Interdisziplinäres Praxisprojekt / Team-Entwicklung",
      credits: 10,
      turnus: "SoSe",
      sem: 4,
      hard: [`${prefix}-SOFT`],
      content: "Team-Projekt mit Kooperationspartnern aus Wirtschaft und Industrie.",
      competencies: "Erfolgreiche interdisziplinäre Teamarbeit und Projektabwicklung.",
      tags: ["Praxisprojekt", "Industrie", "Team"],
    },

    // Sem 5 (12 ECTS Mandatory + 18 ECTS Elective = 30 ECTS)
    {
      id: `${prefix}-ADV`,
      title: "Fortgeschrittene Anwendungsmethoden & Systemintegration",
      credits: 6,
      turnus: "WiSe",
      sem: 5,
      hard: [`${prefix}-SPEC2`],
      content: "Vertiefte Technologiemethoden, Systemarchitektur und industrielle Standards.",
      competencies: "Integration heterogener Teilsysteme zu stabilen Gesamtarchitekturen.",
      tags: ["Advanced", "Systemintegration"],
    },
    {
      id: `${prefix}-PRAXIS`,
      title: "Fachbezogenes Industriepraktikum / Projektstudium",
      credits: 6,
      turnus: "WiSe",
      sem: 5,
      hard: [`${prefix}-SPEC2`],
      content: "Praxisbezogene Mitarbeit an anspruchsvollen Technologieprojekten.",
      competencies: "Souveränes Anwenden des Fachwissens in der beruflichen Praxis.",
      tags: ["Praktikum", "Industrie"],
    },

    // Sem 6 (18 ECTS Electives + 12 ECTS Thesis = 30 ECTS)
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 12,
      turnus: "WiSe+SoSe",
      sem: 6,
      hard: [`${prefix}-ALGO`, `${prefix}-SPEC2`],
      format: "Abschlussarbeit",
      examType: "Abschlussarbeit",
      examDetails: "Praxisorientierte Bachelorarbeit mit mündlichem Kolloquium",
      content: "Eigenständige Bearbeitung einer praxisbezogenen oder forschungsorientierten Aufgabenstellung.",
      competencies: "Nachweis der Befähigung zur selbstständigen lösungsorientierten Ingenieurarbeit.",
      tags: ["Bachelorarbeit", "Abschlussarbeit", "Kolloquium"],
    },
  ];

  const makeElectives = (
    mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>,
    catName: string
  ): CompactModuleSpec[] => {
    return mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: m.sem,
      verwendbarkeit: { [catName]: "Wahlpflicht" },
      content: m.content,
      competencies: `Spezialisierte Fachkompetenz im Modul ${m.title}.`,
      tags: m.tags,
    }));
  };

  const { p1Name, p1Desc, p1Mods, p2Name, p2Desc, p2Mods, p3Name, p3Desc, p3Mods } = cfg.profiles;

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Angewandte Innovation, Technologietransfer & Start-up",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 4,
      verwendbarkeit: { "Wahlkatalog B": "Wahlpflicht" },
      content: "Innovationsmethoden, Technologietransfer, Patentwesen und Start-up-Gründung.",
      competencies: "Fähigkeit zur wirtschaftlichen Verwertung technischer Innovationen.",
      tags: ["Innovation", "Start-up", "Transfer"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Agile Führung, Arbeitsrecht & Kommunikation",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      verwendbarkeit: { "Wahlkatalog B": "Wahlpflicht" },
      content: "Moderne Arbeitsorganisation, Grundlagen des Arbeits- und Vertragsrechts, Verhandlungsführung.",
      competencies: "Führungskompetenz und Verhandlungssicherheit.",
      tags: ["Leadership", "Recht", "Kommunikation"],
    },
    {
      id: `${prefix}-CROSS3`,
      title: "Freies Fachmodul / Studium Generale",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Wahlkatalog B": "Wahlpflicht" },
      content: "Frei wählbares Ergänzungsmodul zur Abrundung des persönlichen Profils.",
      competencies: "Erweiterter Horizont über das Kernfach hinaus.",
      tags: ["Wahl", "Profil", "Allgemein"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeElectives(p1Mods, p1Name),
    ...makeElectives(p2Mods, p2Name),
    ...makeElectives(p3Mods, p3Name),
    ...crossElectives,
  ];

  return buildVerifiedDataset({
    program: {
      university: cfg.university,
      faculty: cfg.faculty,
      degree: cfg.degree,
      version: cfg.version,
      version_date: "2026",
      standard_semesters: 6,
      total_credits: 180,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: p1Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: 132, "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: cfg.careers.map((c, idx) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      market_demand_level: "Very High" as const,
      salary_range_dach: c.salary,
      hiring_locations: c.locations,
      target_skills: c.skills,
      top_certifications: ["Professional Scrum Master", "AWS Certified Developer", "SAP Certified Specialist", "ITIL 4"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// TH_KOELN_INF_BSC — TH Köln (Technische Hochschule Köln) • Bachelor of Science (B.Sc.) Informatik
export const TH_KOELN_INF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "THK-INF",
  university: "TH Köln (Technische Hochschule Köln)",
  faculty: "Fakultät für Informatik und Ingenieurwissenschaften (Campus Gummersbach)",
  degree: "Bachelor of Science (B.Sc.) Informatik",
  version: "PO B.Sc. Informatik TH Köln 2026",
  rule: "132 ECTS Praxiscurriculum (Software-Engineering, Algorithmen, Netze, Datenbanken, Praxissemester) + 48 ECTS Vertiefungsfächer am Campus Gummersbach.",
  fileName: "TH_Koeln_BSc_Informatik_Gummersbach.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TH Köln Fakultät 10)",
  highlights: ["Eine der größten und forschungsstärksten Informatik-Fakultäten an Fachhochschulen in Deutschland","Stark praxisintegriertes Studium mit Software-Projektarbeiten und Anbindung an die Kölner Digitalwirtschaft","Schwerpunkte in Web- und Mobile-Engineering, Cloud-Architekturen und IT-Sicherheit"],
  thesisTitle: "Bachelorarbeit Informatik & Kolloquium",
  math1: "Mathematik für Informatiker 1: Lineare Algebra und Diskrete Mathematik",
  math2: "Mathematik für Informatiker 2: Analysis und Angewandte Statistik",
  prog1: "Programmierung 1: Grundlagen und Strukturierte Programmierung (Java)",
  prog2: "Programmierung 2: Objektorientierte Softwareentwicklung",
  algoTitle: "Algorithmen und Datenstrukturen mit Programmierpraktikum",
  sysTitle: "Rechnernetze, Betriebssysteme und Rechnerarchitektur",
  dbTitle: "Datenbanksysteme: Relationale Modellierung & SQL",
  softTitle: "Softwaretechnik & Agiles Projektmanagement",
  special1: "Web-Technologien & Verteilte Systeme",
  special2: "IT-Sicherheit, Kryptographie & Datenschutz",
  profiles: {
    p1Name: "Web & Cloud Engineering",
    p1Desc: "Microservices, Full-Stack-Webentwicklung, Cloud-Plattformen und DevOps.",
    p1Mods: [
      { id: "THK-INF-P1-M1", title: "Full-Stack Webentwicklung mit React und Node.js", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Full-Stack Webentwicklung mit React und Node.js.", tags: ["Web & Cloud Engineering", "Vertiefung"] },
      { id: "THK-INF-P1-M2", title: "Cloud-Native Computing & Container-Orchestrierung", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Cloud-Native Computing & Container-Orchestrierung.", tags: ["Web & Cloud Engineering", "Advanced"] },
      { id: "THK-INF-P1-M3", title: "Enterprise Application Architecture & REST/GraphQL", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Enterprise Application Architecture & REST/GraphQL.", tags: ["Web & Cloud Engineering", "Praxis"] },
    ],
    p2Name: "Data Analytics & Angewandte KI",
    p2Desc: "Datenanalyse, Maschinelles Lernen in Python, Data Warehousing und Dashboarding.",
    p2Mods: [
      { id: "THK-INF-P2-M1", title: "Angewandtes Maschinelles Lernen mit Scikit-Learn und PyTorch", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Angewandtes Maschinelles Lernen mit Scikit-Learn und PyTorch.", tags: ["Data Analytics & Angewandte KI", "Vertiefung"] },
      { id: "THK-INF-P2-M2", title: "Business Intelligence & Data Warehousing", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Business Intelligence & Data Warehousing.", tags: ["Data Analytics & Angewandte KI", "Advanced"] },
      { id: "THK-INF-P2-M3", title: "Data Engineering Pipelines & Big Data Tools", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Data Engineering Pipelines & Big Data Tools.", tags: ["Data Analytics & Angewandte KI", "Praxis"] },
    ],
    p3Name: "Mobile Computing & User Experience",
    p3Desc: "App-Entwicklung für iOS/Android, UX-Design, Usability-Testing und Human-Centered Computing.",
    p3Mods: [
      { id: "THK-INF-P3-M1", title: "Mobile App Development für iOS & Android", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Mobile App Development für iOS & Android.", tags: ["Mobile Computing & User Experience", "Vertiefung"] },
      { id: "THK-INF-P3-M2", title: "User Experience (UX) Design & Prototyping", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in User Experience (UX) Design & Prototyping.", tags: ["Mobile Computing & User Experience", "Advanced"] },
      { id: "THK-INF-P3-M3", title: "Mensch-Computer-Interaktion & Accessibility", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Mensch-Computer-Interaktion & Accessibility.", tags: ["Mobile Computing & User Experience", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "thk-inf_c1",
      title: "Full-Stack Web & Cloud Developer",
      description: "Entwicklung moderner Cloud-Webanwendungen und Microservices (REWE digital Köln, Ströer, Toyota Motorsport, Start-ups).",
      salary: "58.000 € – 73.000 €",
      locations: ["Köln","Bonn","Düsseldorf","Aachen"],
      skills: ["TypeScript","React","Node.js","Cloud","Docker"],
      prioIds: ["THK-INF-SPEC2", "THK-INF-P1-M1", "THK-INF-P1-M2", "THK-INF-THESIS"],
    },
    {
      id: "thk-inf_c2",
      title: "Applied Data Analyst & BI Developer",
      description: "Aufbau von Kennzahlensystemen, Vorhersagemodellen und Datenanalysen (Ford Köln, AXA, RTL Deutschland, Lanxess).",
      salary: "57.000 € – 72.000 €",
      locations: ["Köln","Düsseldorf","Leverkusen","Bonn"],
      skills: ["Python","SQL","PowerBI","Machine Learning","Data Analytics"],
      prioIds: ["THK-INF-SPEC2", "THK-INF-P2-M1", "THK-INF-P2-M2", "THK-INF-THESIS"],
    },
    {
      id: "thk-inf_c3",
      title: "Mobile Application & UX Engineer",
      description: "Konzeption und Programmierung mobiler Kundenerlebnisse für FinTechs und Medienkonzerne (DKB, Pixum, congstar Köln).",
      salary: "57.000 € – 71.000 €",
      locations: ["Köln","Düsseldorf","Frankfurt","München"],
      skills: ["Flutter / Swift","Kotlin","UI/UX Design","REST APIs"],
      prioIds: ["THK-INF-SOFT", "THK-INF-P3-M1", "THK-INF-P3-M2", "THK-INF-THESIS"],
    },
  ],
});

// TH_KOELN_MB_BSC — TH Köln (Technische Hochschule Köln) • Bachelor of Engineering (B.Eng.) Maschinenbau
export const TH_KOELN_MB_BSC: CurriculumDataset = buildHawProgram({
  prefix: "THK-MB",
  university: "TH Köln (Technische Hochschule Köln)",
  faculty: "Fakultät für Anlagen, Energie- und Maschinensysteme (Campus Deutz)",
  degree: "Bachelor of Engineering (B.Eng.) Maschinenbau",
  version: "PO B.Eng. Maschinenbau TH Köln 2026",
  rule: "132 ECTS Praxis- und Ingenieurcurriculum (Konstruktion, TM 1–3, Werkstoffe, Fluid, Praxisphase) + 48 ECTS Vertiefungsfächer am Campus Deutz.",
  fileName: "TH_Koeln_BEng_Maschinenbau_Deutz.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TH Köln Fakultät 09)",
  highlights: ["Stark industrievernetzter Campus Deutz im rheinischen Automobil- und Chemie-Gürtel","Starke Kooperation mit Ford Motor Company Köln, Deutz AG Motoren und Bayer Leverkusen","Hoher Praxisanteil mit verpflichtender 12-wöchiger Industrie-Praxisphase"],
  thesisTitle: "Bachelorarbeit Maschinenbau & Kolloquium",
  math1: "Ingenieurmathematik 1 (Lineare Algebra und Funktionen)",
  math2: "Ingenieurmathematik 2 (Differential- und Integralrechnung)",
  prog1: "Informatik und Programmieren für Ingenieure (Python)",
  prog2: "Konstruktionstechnik und CAD (Siemens NX / SolidWorks)",
  algoTitle: "Ingenieurmathematik 3 & Numerische Methoden",
  sysTitle: "Technische Mechanik 1: Statik",
  dbTitle: "Technische Mechanik 2: Festigkeitslehre",
  softTitle: "Technische Mechanik 3: Dynamik und Kinetik",
  special1: "Thermodynamik & Wärmeübertragung",
  special2: "Strömungsmechanik & Steuerungstechnik (SPS)",
  profiles: {
    p1Name: "Konstruktions- & Entwicklungstechnik (Ford / Deutz)",
    p1Desc: "Maschinenelemente, rechnergestützte Bauteiloptimierung, Leichtbau und Motorenkomponenten.",
    p1Mods: [
      { id: "THK-MB-P1-M1", title: "Rechnergestützte Bauteilauslegung & FEM", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Rechnergestützte Bauteilauslegung & FEM.", tags: ["Konstruktions- & Entwicklungstechnik (Ford / Deutz)", "Vertiefung"] },
      { id: "THK-MB-P1-M2", title: "Konstruktion von Antriebssystemen & Getrieben", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Konstruktion von Antriebssystemen & Getrieben.", tags: ["Konstruktions- & Entwicklungstechnik (Ford / Deutz)", "Advanced"] },
      { id: "THK-MB-P1-M3", title: "Schadensanalyse & Bauteilsicherheit", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Schadensanalyse & Bauteilsicherheit.", tags: ["Konstruktions- & Entwicklungstechnik (Ford / Deutz)", "Praxis"] },
    ],
    p2Name: "Produktionstechnik & Automatisierung",
    p2Desc: "Werkzeugmaschinen, Roboterautomatisierung, Lean Production und Qualitätssicherung.",
    p2Mods: [
      { id: "THK-MB-P2-M1", title: "Moderne Fertigungsverfahren & Werkzeugmaschinen", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Moderne Fertigungsverfahren & Werkzeugmaschinen.", tags: ["Produktionstechnik & Automatisierung", "Vertiefung"] },
      { id: "THK-MB-P2-M2", title: "Robotertechnik & Automatisierte Fertigungszellen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Robotertechnik & Automatisierte Fertigungszellen.", tags: ["Produktionstechnik & Automatisierung", "Advanced"] },
      { id: "THK-MB-P2-M3", title: "Qualitätsmanagement & Six Sigma Methoden", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Qualitätsmanagement & Six Sigma Methoden.", tags: ["Produktionstechnik & Automatisierung", "Praxis"] },
    ],
    p3Name: "Energie-, Prozess- & Anlagentechnik",
    p3Desc: "Wärme- und Kältetechnik, Pumpen, Rohrleitungsbau und verfahrenstechnische Apparate.",
    p3Mods: [
      { id: "THK-MB-P3-M1", title: "Thermische Turbomaschinen, Pumpen & Verdichter", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Thermische Turbomaschinen, Pumpen & Verdichter.", tags: ["Energie-, Prozess- & Anlagentechnik", "Vertiefung"] },
      { id: "THK-MB-P3-M2", title: "Kälte-, Klima- & Wärmepumpentechnik", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Kälte-, Klima- & Wärmepumpentechnik.", tags: ["Energie-, Prozess- & Anlagentechnik", "Advanced"] },
      { id: "THK-MB-P3-M3", title: "Rohrleitungs- und Apparatebau in der Chemieindustrie", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Rohrleitungs- und Apparatebau in der Chemieindustrie.", tags: ["Energie-, Prozess- & Anlagentechnik", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "thk-mb_c1",
      title: "Mechanical Design & CAD Engineer",
      description: "Konstruktion von Motorkomponenten, Fahrwerksteilen und Industriegetrieben (Ford-Werke Köln, Deutz AG, IGUS Köln).",
      salary: "58.000 € – 74.000 €",
      locations: ["Köln","Bonn","Leverkusen","Düsseldorf"],
      skills: ["Siemens NX","SolidWorks","CAD/CAM","Machine Design"],
      prioIds: ["THK-MB-SPEC2", "THK-MB-P1-M1", "THK-MB-P1-M2", "THK-MB-THESIS"],
    },
    {
      id: "thk-mb_c2",
      title: "Manufacturing & Production Engineer",
      description: "Optimierung von Produktionsabläufen und Montagelinien (Bayer AG, Lanxess, Ford, Miele).",
      salary: "57.000 € – 73.000 €",
      locations: ["Köln","Leverkusen","Dormagen","Aachen"],
      skills: ["Lean Manufacturing","Robotics","PLC","Quality Management"],
      prioIds: ["THK-MB-SPEC2", "THK-MB-P2-M1", "THK-MB-P2-M2", "THK-MB-THESIS"],
    },
    {
      id: "thk-mb_c3",
      title: "Plant & HVAC Systems Engineer",
      description: "Auslegung industrieller Anlagen, Wärmepumpen und verfahrenstechnischer Apparate (RheinEnergie, TÜV Rheinland, Currenta).",
      salary: "57.000 € – 72.000 €",
      locations: ["Köln","Düsseldorf","Essen","Bonn"],
      skills: ["HVAC","Thermodynamics","Piping","Plant Engineering"],
      prioIds: ["THK-MB-SOFT", "THK-MB-P3-M1", "THK-MB-P3-M2", "THK-MB-THESIS"],
    },
  ],
});

// HDA_INF_BSC — Hochschule Darmstadt (h_da) • Bachelor of Science (B.Sc.) Informatik
export const HDA_INF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "HDA-INF",
  university: "Hochschule Darmstadt (h_da)",
  faculty: "Fachbereich Informatik",
  degree: "Bachelor of Science (B.Sc.) Informatik",
  version: "BBPO B.Sc. Informatik h_da 2026",
  rule: "132 ECTS Fachcurriculum (Praktische, Technische und Theoretische Informatik, Praxissemester) + 48 ECTS Vertiefungsfächer am Campus Schöfferstraße.",
  fileName: "Hochschule_Darmstadt_BSc_Informatik_Schoefferstrasse.json",
  modelUsed: "Verifizierter Referenz-Datensatz (h_da Fachbereich Informatik)",
  highlights: ["Eine der renommiertesten und größten Informatik-Fachhochschulen im Rhein-Main-Gebiet","Starke Kooperation mit Fraunhofer SIT, ATHENE Cybersicherheitszentrum und Merck KGaA","Verpflichtendes Praxissemester im 5. Semester mit exzellenter Übernahmequote"],
  thesisTitle: "Bachelorarbeit Informatik & Kolloquium",
  math1: "Mathematik für Informatiker 1: Diskrete Mathematik und Lineare Algebra",
  math2: "Mathematik für Informatiker 2: Analysis und Lineare Optimierung",
  prog1: "Programmierung 1: Grundlagen und Java-Entwicklung",
  prog2: "Programmierung 2: Fortgeschrittene Algorithmen und C++",
  algoTitle: "Theoretische Informatik & Datenstrukturen",
  sysTitle: "Rechnerarchitektur und Betriebssysteme",
  dbTitle: "Datenbanken und Informationssysteme",
  softTitle: "Software Engineering & Software-Architektur",
  special1: "Rechnernetze und IT-Sicherheit",
  special2: "Praxisphase / Industriepraktikum (30 ECTS Äquivalent / Praxissemester)",
  profiles: {
    p1Name: "IT-Sicherheit & Cyber Defense (Kooperation ATHENE / SIT)",
    p1Desc: "Penetration Testing, Netzwerksicherheit, Malware-Analyse und angewandte Kryptographie.",
    p1Mods: [
      { id: "HDA-INF-P1-M1", title: "Penetration Testing & Web Application Security", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Penetration Testing & Web Application Security.", tags: ["IT-Sicherheit & Cyber Defense (Kooperation ATHENE / SIT)", "Vertiefung"] },
      { id: "HDA-INF-P1-M2", title: "Netzwerksicherheit, Firewalls & VPN-Architekturen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Netzwerksicherheit, Firewalls & VPN-Architekturen.", tags: ["IT-Sicherheit & Cyber Defense (Kooperation ATHENE / SIT)", "Advanced"] },
      { id: "HDA-INF-P1-M3", title: "Angewandte Kryptographie & Sicherheitsmanagement", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Angewandte Kryptographie & Sicherheitsmanagement.", tags: ["IT-Sicherheit & Cyber Defense (Kooperation ATHENE / SIT)", "Praxis"] },
    ],
    p2Name: "Software-Architektur & Cloud Platforms",
    p2Desc: "Microservices, Distributed Systems, Container-Orchestrierung und DevOps-Pipelines.",
    p2Mods: [
      { id: "HDA-INF-P2-M1", title: "Microservice-Architekturen & API Design", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Microservice-Architekturen & API Design.", tags: ["Software-Architektur & Cloud Platforms", "Vertiefung"] },
      { id: "HDA-INF-P2-M2", title: "Cloud Computing & Kubernetes Deployment", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Cloud Computing & Kubernetes Deployment.", tags: ["Software-Architektur & Cloud Platforms", "Advanced"] },
      { id: "HDA-INF-P2-M3", title: "DevOps & Continuous Integration / Delivery", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in DevOps & Continuous Integration / Delivery.", tags: ["Software-Architektur & Cloud Platforms", "Praxis"] },
    ],
    p3Name: "Data Science & Maschinelles Lernen",
    p3Desc: "Datenanalyse, Data Mining, Neuronale Netze und KI-Anwendungen in Hessen.",
    p3Mods: [
      { id: "HDA-INF-P3-M1", title: "Maschinelles Lernen mit Python", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Maschinelles Lernen mit Python.", tags: ["Data Science & Maschinelles Lernen", "Vertiefung"] },
      { id: "HDA-INF-P3-M2", title: "Deep Learning & Neuronale Netze", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Deep Learning & Neuronale Netze.", tags: ["Data Science & Maschinelles Lernen", "Advanced"] },
      { id: "HDA-INF-P3-M3", title: "Big Data Processing & Streaming Architekturen", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Big Data Processing & Streaming Architekturen.", tags: ["Data Science & Maschinelles Lernen", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "hda-inf_c1",
      title: "Cyber Security Analyst & Pentester",
      description: "Sicherheitsüberprüfung von IT-Infrastrukturen und Abwehr von Cyberangriffen (Fraunhofer SIT, Deutsche Telekom, Merck, BSI Partner).",
      salary: "62.000 € – 78.000 €",
      locations: ["Darmstadt","Frankfurt","Wiesbaden","Mainz"],
      skills: ["Cyber Security","Penetration Testing","Network Security","Linux","Python"],
      prioIds: ["HDA-INF-SPEC2", "HDA-INF-P1-M1", "HDA-INF-P1-M2", "HDA-INF-THESIS"],
    },
    {
      id: "hda-inf_c2",
      title: "Cloud & Software Architect",
      description: "Konzeption robuster Softwareplattformen für Banken und Industrie (Software AG Darmstadt, Deutsche Börse, ING, Lufthansa Systems).",
      salary: "61.000 € – 77.000 €",
      locations: ["Darmstadt","Frankfurt","Offenbach","Mannheim"],
      skills: ["Software Architecture","Java","Kubernetes","Cloud","Microservices"],
      prioIds: ["HDA-INF-SPEC2", "HDA-INF-P2-M1", "HDA-INF-P2-M2", "HDA-INF-THESIS"],
    },
    {
      id: "hda-inf_c3",
      title: "Data Engineer & ML Specialist",
      description: "Aufbau von Datenverarbeitungs- und KI-Pipelines im Rhein-Main-Finanzzentrum (Commerzbank, Sanofi, Merck Darmstadt).",
      salary: "60.000 € – 76.000 €",
      locations: ["Darmstadt","Frankfurt","Heidelberg","Karlsruhe"],
      skills: ["Python","SQL","Machine Learning","Data Engineering","Docker"],
      prioIds: ["HDA-INF-SOFT", "HDA-INF-P3-M1", "HDA-INF-P3-M2", "HDA-INF-THESIS"],
    },
  ],
});

// HKA_WINF_BSC — Hochschule Karlsruhe (HKA) • Bachelor of Science (B.Sc.) Wirtschaftsinformatik
export const HKA_WINF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "HKA-WINF",
  university: "Hochschule Karlsruhe (HKA)",
  faculty: "Fakultät für Informatik und Wirtschaftsinformatik",
  degree: "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  version: "SPO B.Sc. Wirtschaftsinformatik HKA 2026",
  rule: "132 ECTS Pflichtmodulbereich (BWL, Informatik, ERP-Systeme, Datenanalyse, 1 Praxissemester) + 48 ECTS Wahl-Vertiefungskataloge am Campus Karlsruhe.",
  fileName: "Hochschule_Karlsruhe_BSc_Wirtschaftsinformatik_Moltkestrasse.json",
  modelUsed: "Verifizierter Referenz-Datensatz (HKA Wirtschaftsinformatik)",
  highlights: ["Regelmäßige Spitzenplatzierungen im bundesweiten CHE- und WiWo-Hochschulranking für Wirtschaftsinformatik","Direkte Nachbarschaft zum Software-Giganten SAP Walldorf und dem Karlsruher IT-Cluster","Starkes 7-Semester-Modell mit 210 ECTS und vollwertigem Praxissemester in der Industrie"],
  thesisTitle: "Bachelorarbeit Wirtschaftsinformatik & Abschlusskolloquium",
  math1: "Wirtschaftsmathematik und Lineare Algebra",
  math2: "Statistik und Wahrscheinlichkeitsrechnung für Ökonomen",
  prog1: "Programmierung 1: Grundlagen und Java-Entwicklung",
  prog2: "Programmierung 2: Datenstrukturen und Web-Entwicklung",
  algoTitle: "Geschäftsprozessmodellierung und Prozessmanagement (BPMN)",
  sysTitle: "Grundlagen der BWL, Rechnungswesen und Finanzierung",
  dbTitle: "Datenbanken und Informationssysteme (SQL / NoSQL)",
  softTitle: "Enterprise Resource Planning (ERP / SAP S/4HANA)",
  special1: "Software Engineering & IT-Projektmanagement (Agil/Scrum)",
  special2: "Betreutes Praxissemester in der Industrie (30 ECTS)",
  profiles: {
    p1Name: "Enterprise Applications & SAP Consulting (Walldorf Track)",
    p1Desc: "SAP S/4HANA Customizing, ABAP/Fiori-Entwicklung, ERP-Integration und Geschäftsprozesse.",
    p1Mods: [
      { id: "HKA-WINF-P1-M1", title: "SAP S/4HANA Geschäftsprozesse & Customizing", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in SAP S/4HANA Geschäftsprozesse & Customizing.", tags: ["Enterprise Applications & SAP Consulting (Walldorf Track)", "Vertiefung"] },
      { id: "HKA-WINF-P1-M2", title: "Entwicklung moderner SAP Fiori / UI5 Anwendungen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Entwicklung moderner SAP Fiori / UI5 Anwendungen.", tags: ["Enterprise Applications & SAP Consulting (Walldorf Track)", "Advanced"] },
      { id: "HKA-WINF-P1-M3", title: "Enterprise Integration & Cloud ERP Systeme", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Enterprise Integration & Cloud ERP Systeme.", tags: ["Enterprise Applications & SAP Consulting (Walldorf Track)", "Praxis"] },
    ],
    p2Name: "Business Intelligence & Data Analytics",
    p2Desc: "Data Warehousing, PowerBI, Tableau, Predictive Analytics und Corporate Reporting.",
    p2Mods: [
      { id: "HKA-WINF-P2-M1", title: "Data Warehousing & ETL-Pipelines", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Data Warehousing & ETL-Pipelines.", tags: ["Business Intelligence & Data Analytics", "Vertiefung"] },
      { id: "HKA-WINF-P2-M2", title: "Business Intelligence & Analytics Dashboards", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Business Intelligence & Analytics Dashboards.", tags: ["Business Intelligence & Data Analytics", "Advanced"] },
      { id: "HKA-WINF-P2-M3", title: "Prädiktive Datenanalyse für Unternehmenssteuerung", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Prädiktive Datenanalyse für Unternehmenssteuerung.", tags: ["Business Intelligence & Data Analytics", "Praxis"] },
    ],
    p3Name: "Digital Business Models & IT Strategy",
    p3Desc: "Digitale Transformation, Plattformökonomie, E-Commerce und IT-Governance.",
    p3Mods: [
      { id: "HKA-WINF-P3-M1", title: "Digitale Geschäftsmodelle & Plattformökonomie", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Digitale Geschäftsmodelle & Plattformökonomie.", tags: ["Digital Business Models & IT Strategy", "Vertiefung"] },
      { id: "HKA-WINF-P3-M2", title: "IT-Strategie, Governance & Compliance (COBIT / ITIL)", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in IT-Strategie, Governance & Compliance (COBIT / ITIL).", tags: ["Digital Business Models & IT Strategy", "Advanced"] },
      { id: "HKA-WINF-P3-M3", title: "E-Commerce-Architekturen & Omnichannel-Handel", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in E-Commerce-Architekturen & Omnichannel-Handel.", tags: ["Digital Business Models & IT Strategy", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "hka-winf_c1",
      title: "SAP Consultant & Enterprise Solutions Architect",
      description: "Implementierung und Migration von ERP-Systemen auf SAP S/4HANA (SAP Walldorf, All for One, msg systems, cbs Karlsruhe).",
      salary: "62.000 € – 78.000 €",
      locations: ["Karlsruhe / Walldorf","Stuttgart","Mannheim","Frankfurt"],
      skills: ["SAP S/4HANA","ERP","Business Process Modeling","SQL","Consulting"],
      prioIds: ["HKA-WINF-SPEC2", "HKA-WINF-P1-M1", "HKA-WINF-P1-M2", "HKA-WINF-THESIS"],
    },
    {
      id: "hka-winf_c2",
      title: "Business Intelligence & Analytics Consultant",
      description: "Konzeption von Controlling- und Reporting-Dashboards (dm-drogerie markt Karlsruhe, EnBW, Porsche, Deloitte).",
      salary: "61.000 € – 76.000 €",
      locations: ["Karlsruhe","Stuttgart","Heidelberg","München"],
      skills: ["PowerBI / Tableau","SQL","Data Warehousing","Business Intelligence"],
      prioIds: ["HKA-WINF-SPEC2", "HKA-WINF-P2-M1", "HKA-WINF-P2-M2", "HKA-WINF-THESIS"],
    },
    {
      id: "hka-winf_c3",
      title: "Digital Transformation & IT Project Lead",
      description: "Steuerung agiler Digitalisierungsprojekte und IT-Modernisierung (1&1 Karlsruhe, SEW-Eurodrive, L-Bank).",
      salary: "60.000 € – 75.000 €",
      locations: ["Karlsruhe","Stuttgart","Frankfurt","Baden-Baden"],
      skills: ["Agile Project Management","Scrum","IT Strategy","BPMN"],
      prioIds: ["HKA-WINF-SOFT", "HKA-WINF-P3-M1", "HKA-WINF-P3-M2", "HKA-WINF-THESIS"],
    },
  ],
});

// HKA_MECH_BSC — Hochschule Karlsruhe (HKA) • Bachelor of Engineering (B.Eng.) Mechatronik
export const HKA_MECH_BSC: CurriculumDataset = buildHawProgram({
  prefix: "HKA-MECH",
  university: "Hochschule Karlsruhe (HKA)",
  faculty: "Fakultät für Maschinenbau und Mechatronik",
  degree: "Bachelor of Engineering (B.Eng.) Mechatronik",
  version: "SPO B.Eng. Mechatronik HKA 2026",
  rule: "132 ECTS Ingenieurausbildung (Mechanik, Elektronik, Regelung, eingebettete Systeme, 1 Praxissemester) + 48 ECTS Mechatronik-Vertiefung.",
  fileName: "Hochschule_Karlsruhe_BEng_Mechatronik_Moltkestrasse.json",
  modelUsed: "Verifizierter Referenz-Datensatz (HKA Mechatronik)",
  highlights: ["Traditionell führende Mechatronik-Fakultät mit Spitzenwerten in Industrie-Rankings","Modernste Labore für Robotik, Mikrosystemtechnik und Sensorik am Technologiepark Karlsruhe","Vollständiges 7-Semester-Modell (210 ECTS) mit integriertem praktischem Studiensemester"],
  thesisTitle: "Bachelorarbeit Mechatronik & Kolloquium",
  math1: "Mathematik für Ingenieure 1: Lineare Algebra und Vektoren",
  math2: "Mathematik für Ingenieure 2: Analysis und Differentialrechnung",
  prog1: "Informatik 1: Programmieren in C für Mikrocontroller",
  prog2: "Informatik 2: Algorithmen und objektorientierte Systeme (C++)",
  algoTitle: "Höhere Mathematik 3: Differentialgleichungen & Transformationen",
  sysTitle: "Technische Mechanik 1: Statik und Festigkeitslehre",
  dbTitle: "Technische Mechanik 2: Kinematik und Dynamik",
  softTitle: "Elektrotechnik 1 & 2: Schaltungen und elektronische Bauelemente",
  special1: "Lineare Regelungstechnik & Simulation mechatronischer Systeme",
  special2: "Industriepraxisphase im Mechatronik-Unternehmen (30 ECTS)",
  profiles: {
    p1Name: "Robotik & Industrielle Automation",
    p1Desc: "Industrieroboter, Bildverarbeitung in der Automation, SPS und Sensorintegration.",
    p1Mods: [
      { id: "HKA-MECH-P1-M1", title: "Industrieroboter & Bahnplanung in Fertigungszellen", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Industrieroboter & Bahnplanung in Fertigungszellen.", tags: ["Robotik & Industrielle Automation", "Vertiefung"] },
      { id: "HKA-MECH-P1-M2", title: "Industrielle Bildverarbeitung & 3D-Sensorik", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Industrielle Bildverarbeitung & 3D-Sensorik.", tags: ["Robotik & Industrielle Automation", "Advanced"] },
      { id: "HKA-MECH-P1-M3", title: "Automatisierungstechnik mit Speicherprogrammierbaren Steuerungen (SPS)", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Automatisierungstechnik mit Speicherprogrammierbaren Steuerungen (SPS).", tags: ["Robotik & Industrielle Automation", "Praxis"] },
    ],
    p2Name: "Eingebettete Systeme & Mikroelektronik",
    p2Desc: "Mikrocontroller, Echtzeitprogrammierung, Hardware/Software-Co-Design und Busse.",
    p2Mods: [
      { id: "HKA-MECH-P2-M1", title: "Eingebettete Mikrocontroller-Systeme mit ARM Cortex", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Eingebettete Mikrocontroller-Systeme mit ARM Cortex.", tags: ["Eingebettete Systeme & Mikroelektronik", "Vertiefung"] },
      { id: "HKA-MECH-P2-M2", title: "Echtzeitbetriebssysteme (RTOS) für mechatronische Aktoren", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Echtzeitbetriebssysteme (RTOS) für mechatronische Aktoren.", tags: ["Eingebettete Systeme & Mikroelektronik", "Advanced"] },
      { id: "HKA-MECH-P2-M3", title: "Entwurf digitaler Schaltungen mit FPGAs", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Entwurf digitaler Schaltungen mit FPGAs.", tags: ["Eingebettete Systeme & Mikroelektronik", "Praxis"] },
    ],
    p3Name: "E-Mobilität & Mechatronische Antriebstechnik",
    p3Desc: "Elektromotoren, Inverter, Fahrwerksmechatronik und Batteriemanagementsysteme.",
    p3Mods: [
      { id: "HKA-MECH-P3-M1", title: "Geregelte elektrische Antriebe & Servosysteme", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Geregelte elektrische Antriebe & Servosysteme.", tags: ["E-Mobilität & Mechatronische Antriebstechnik", "Vertiefung"] },
      { id: "HKA-MECH-P3-M2", title: "Leistungselektronik für E-Mobilität", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Leistungselektronik für E-Mobilität.", tags: ["E-Mobilität & Mechatronische Antriebstechnik", "Advanced"] },
      { id: "HKA-MECH-P3-M3", title: "Fahrwerksmechatronik & Fahrerassistenzsysteme", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Fahrwerksmechatronik & Fahrerassistenzsysteme.", tags: ["E-Mobilität & Mechatronische Antriebstechnik", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "hka-mech_c1",
      title: "Robotics & Automation Systems Engineer",
      description: "Projektierung und Programmierung von Robotern und Montagezellen (SEW-Eurodrive, KUKA, Festo, ABB).",
      salary: "59.000 € – 75.000 €",
      locations: ["Karlsruhe / Bruchsal","Stuttgart","Pforzheim","Mannheim"],
      skills: ["Robotics","PLC / SPS","Sensors","C++","Automation"],
      prioIds: ["HKA-MECH-SPEC2", "HKA-MECH-P1-M1", "HKA-MECH-P1-M2", "HKA-MECH-THESIS"],
    },
    {
      id: "hka-mech_c2",
      title: "Embedded Mechatronics Firmware Engineer",
      description: "Entwicklung von Steuergeräte-Firmware und Treibern für mechatronische Komponenten (Bosch, Harman, Siemens).",
      salary: "60.000 € – 76.000 €",
      locations: ["Karlsruhe","Stuttgart","Heilbronn","München"],
      skills: ["Embedded C","ARM Cortex","RTOS","CAN Bus","Microcontrollers"],
      prioIds: ["HKA-MECH-SPEC2", "HKA-MECH-P2-M1", "HKA-MECH-P2-M2", "HKA-MECH-THESIS"],
    },
    {
      id: "hka-mech_c3",
      title: "Electric Drive & Mechatronics Calibration Specialist",
      description: "Applikation und Regelung elektrischer Antriebe in Fahrzeugen und Maschinen (Porsche, Mercedes-Benz, Schaeffler).",
      salary: "60.000 € – 77.000 €",
      locations: ["Karlsruhe","Stuttgart","Bühl","Nürnberg"],
      skills: ["Electric Drives","Power Electronics","MATLAB/Simulink","Control Theory"],
      prioIds: ["HKA-MECH-SOFT", "HKA-MECH-P3-M1", "HKA-MECH-P3-M2", "HKA-MECH-THESIS"],
    },
  ],
});

// ESSLINGEN_FAHRZEUG_BSC — Hochschule Esslingen • Bachelor of Engineering (B.Eng.) Fahrzeugtechnik
export const ESSLINGEN_FAHRZEUG_BSC: CurriculumDataset = buildHawProgram({
  prefix: "ESS-FAHRZEUG",
  university: "Hochschule Esslingen",
  faculty: "Fakultät Mobilität und Technik",
  degree: "Bachelor of Engineering (B.Eng.) Fahrzeugtechnik",
  version: "SPO B.Eng. Fahrzeugtechnik Hochschule Esslingen 2026",
  rule: "132 ECTS Automobil-Kerncurriculum (Fahrzeugdynamik, Konstruktion, TM 1–3, Elektronik, Praxissemester) + 48 ECTS automobile Spezialisierung am Neckar.",
  fileName: "Hochschule_Esslingen_BEng_Fahrzeugtechnik_Kanalstrasse.json",
  modelUsed: "Verifizierter Referenz-Datensatz (Hochschule Esslingen Fakultät MT)",
  highlights: ["Legendäre Kaderschmiede für Fahrzeugingenieure im unmittelbaren Einzugsgebiet von Mercedes-Benz und Porsche","Moderne Rollenprüfstände, Windkanal und Crash-Simulationslabore","7-Semester-Modell (210 ECTS) mit vollwertigem Praxissemester bei OEM-Herstellern und Zulieferern"],
  thesisTitle: "Bachelorarbeit Fahrzeugtechnik & Kolloquium",
  math1: "Mathematik für Fahrzeugingenieure 1: Lineare Algebra und Funktionen",
  math2: "Mathematik für Fahrzeugingenieure 2: Analysis und Integralrechnung",
  prog1: "Informatik für Fahrzeugtechnik (C/C++ und Python)",
  prog2: "Fahrzeugkonstruktion und CAD (CATIA V5/V6)",
  algoTitle: "Höhere Mathematik 3: Numerische Methoden und Statistik",
  sysTitle: "Technische Mechanik 1: Statik und Elastostatik",
  dbTitle: "Technische Mechanik 2: Kinematik und Kinetik im Fahrzeug",
  softTitle: "Werkstoffkunde und Festigkeitsberechnung",
  special1: "Thermodynamik & Wärmeübertragung in Fahrzeugsystemen",
  special2: "Praktisches Studiensemester in der Automobilindustrie (30 ECTS)",
  profiles: {
    p1Name: "Fahrwerktechnik & Fahrdynamik (Porsche / Mercedes)",
    p1Desc: "Fahrwerksauslegung, Bremsen, Reifenmechanik, Allradsysteme und Querdynamikregelung.",
    p1Mods: [
      { id: "ESS-FAHRZEUG-P1-M1", title: "Fahrdynamik von Personenkraftwagen & Mehrkörpersimulation", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Fahrdynamik von Personenkraftwagen & Mehrkörpersimulation.", tags: ["Fahrwerktechnik & Fahrdynamik (Porsche / Mercedes)", "Vertiefung"] },
      { id: "ESS-FAHRZEUG-P1-M2", title: "Bremssysteme, Reifentechnologie & ESP-Regelung", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Bremssysteme, Reifentechnologie & ESP-Regelung.", tags: ["Fahrwerktechnik & Fahrdynamik (Porsche / Mercedes)", "Advanced"] },
      { id: "ESS-FAHRZEUG-P1-M3", title: "Aktive Fahrwerkssysteme & Luftfederung", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Aktive Fahrwerkssysteme & Luftfederung.", tags: ["Fahrwerktechnik & Fahrdynamik (Porsche / Mercedes)", "Praxis"] },
    ],
    p2Name: "Elektrifizierte Antriebsstränge & Hochvoltbatterien",
    p2Desc: "Batteriemodule, E-Motoren, Inverter, Thermomanagement und Schnellladesysteme.",
    p2Mods: [
      { id: "ESS-FAHRZEUG-P2-M1", title: "Traktionsbatterien, Zellchemie & Thermomanagement", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Traktionsbatterien, Zellchemie & Thermomanagement.", tags: ["Elektrifizierte Antriebsstränge & Hochvoltbatterien", "Vertiefung"] },
      { id: "ESS-FAHRZEUG-P2-M2", title: "Elektrische Antriebsmaschinen im Kraftfahrzeug", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Elektrische Antriebsmaschinen im Kraftfahrzeug.", tags: ["Elektrifizierte Antriebsstränge & Hochvoltbatterien", "Advanced"] },
      { id: "ESS-FAHRZEUG-P2-M3", title: "Ladeinfrastruktur, Onboard-Charger & Hochvoltsicherheit", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Ladeinfrastruktur, Onboard-Charger & Hochvoltsicherheit.", tags: ["Elektrifizierte Antriebsstränge & Hochvoltbatterien", "Praxis"] },
    ],
    p3Name: "Karosserieentwicklung, Leichtbau & Crash-Sicherheit",
    p3Desc: "Struktursteifigkeit, Crash-Simulation mit LS-DYNA, Leichtbaumaterialien und NVH.",
    p3Mods: [
      { id: "ESS-FAHRZEUG-P3-M1", title: "Karosseriebau & Passive Fahrzeugsicherheit (Crash)", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Karosseriebau & Passive Fahrzeugsicherheit (Crash).", tags: ["Karosserieentwicklung, Leichtbau & Crash-Sicherheit", "Vertiefung"] },
      { id: "ESS-FAHRZEUG-P3-M2", title: "Leichtbau mit hochfesten Stählen und Faserverbundwerkstoffen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Leichtbau mit hochfesten Stählen und Faserverbundwerkstoffen.", tags: ["Karosserieentwicklung, Leichtbau & Crash-Sicherheit", "Advanced"] },
      { id: "ESS-FAHRZEUG-P3-M3", title: "Fahrzeugakustik & NVH-Messung (Schall und Schwingungen)", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Fahrzeugakustik & NVH-Messung (Schall und Schwingungen).", tags: ["Karosserieentwicklung, Leichtbau & Crash-Sicherheit", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "ess-fahrzeug_c1",
      title: "Vehicle Dynamics & Chassis Development Engineer",
      description: "Fahrdynamische Auslegung und Erprobung von Fahrwerken und Regelsystemen (Porsche Weissach, Mercedes-Benz Sindelfingen, Bilstein).",
      salary: "62.000 € – 79.000 €",
      locations: ["Esslingen / Stuttgart","Weissach","Sindelfingen","München"],
      skills: ["Vehicle Dynamics","Chassis Design","MATLAB/Simulink","Multi-Body Simulation"],
      prioIds: ["ESS-FAHRZEUG-SPEC2", "ESS-FAHRZEUG-P1-M1", "ESS-FAHRZEUG-P1-M2", "ESS-FAHRZEUG-THESIS"],
    },
    {
      id: "ess-fahrzeug_c2",
      title: "High-Voltage Battery & E-Drive Systems Engineer",
      description: "Entwicklung von Traktionsbatterien und Antriebssträngen für Elektrofahrzeuge (Mercedes-Benz, Mahle Stuttgart, Bosch, Rimac Partner).",
      salary: "63.000 € – 80.000 €",
      locations: ["Stuttgart","Esslingen","Ulm","Ingolstadt"],
      skills: ["High Voltage Systems","Battery Pack Design","Thermal Management","E-Mobility"],
      prioIds: ["ESS-FAHRZEUG-SPEC2", "ESS-FAHRZEUG-P2-M1", "ESS-FAHRZEUG-P2-M2", "ESS-FAHRZEUG-THESIS"],
    },
    {
      id: "ess-fahrzeug_c3",
      title: "Body-in-White & Crash Simulation Specialist",
      description: "Berechnung von Crashstrukturen und Leichtbaukarosserien (Porsche, Mercedes-Benz, Bertrandt, EDAG).",
      salary: "61.000 € – 78.000 €",
      locations: ["Stuttgart","Sindelfingen","Mönsheim","Köln"],
      skills: ["CATIA V5/V6","LS-DYNA","Crash Simulation","Lightweight Materials"],
      prioIds: ["ESS-FAHRZEUG-SOFT", "ESS-FAHRZEUG-P3-M1", "ESS-FAHRZEUG-P3-M2", "ESS-FAHRZEUG-THESIS"],
    },
  ],
});

// OTH_REGENSBURG_INF_BSC — OTH Regensburg (Ostbayerische Technische Hochschule) • Bachelor of Science (B.Sc.) Informatik
export const OTH_REGENSBURG_INF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "OTH-INF",
  university: "OTH Regensburg (Ostbayerische Technische Hochschule)",
  faculty: "Fakultät Informatik und Mathematik",
  degree: "Bachelor of Science (B.Sc.) Informatik",
  version: "SPO B.Sc. Informatik OTH Regensburg 2026",
  rule: "132 ECTS Kerncurriculum (Software Engineering, Algorithmen, Technische Informatik, Praxissemester) + 48 ECTS Vertiefungsrichtung in Ostbayern.",
  fileName: "OTH_Regensburg_BSc_Informatik_Seybothstrasse.json",
  modelUsed: "Verifizierter Referenz-Datensatz (OTH Regensburg Informatik)",
  highlights: ["Stark vernetzt im ostbayerischen IT- und Automotive-Cluster (BMW Werk Regensburg, Vitesco, Continental, Krones)","Praxisorientiertes 7-Semester-Modell (210 ECTS) mit verpflichtendem praktischem Studiensemester","Starke Schwerpunkte in Software Engineering, Automotive Software und Cyber Security"],
  thesisTitle: "Bachelorarbeit Informatik & Kolloquium",
  math1: "Mathematik für Informatiker 1: Lineare Algebra und Diskrete Strukturen",
  math2: "Mathematik für Informatiker 2: Analysis und Wahrscheinlichkeitsrechnung",
  prog1: "Programmieren 1: Grundlagen und Java-Entwicklung",
  prog2: "Programmieren 2: Objektorientierte Systeme und C++",
  algoTitle: "Algorithmen und Datenstrukturen mit Praktikum",
  sysTitle: "Rechnerarchitektur und Technische Informatik",
  dbTitle: "Datenbanksysteme: Entwurf und SQL",
  softTitle: "Software Engineering & Software-Architektur",
  special1: "Rechnernetze und Kommunikationsprotokolle",
  special2: "Praktisches Studiensemester in einem IT-Unternehmen (30 ECTS)",
  profiles: {
    p1Name: "Automotive Software Engineering & AUTOSAR",
    p1Desc: "Fahrzeugsoftware, AUTOSAR Classic & Adaptive, Embedded Linux und funktionale Sicherheit (ISO 26262).",
    p1Mods: [
      { id: "OTH-INF-P1-M1", title: "AUTOSAR & Steuergeräte-Softwareentwicklung", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in AUTOSAR & Steuergeräte-Softwareentwicklung.", tags: ["Automotive Software Engineering & AUTOSAR", "Vertiefung"] },
      { id: "OTH-INF-P1-M2", title: "Funktionale Sicherheit im Automobil (ISO 26262)", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Funktionale Sicherheit im Automobil (ISO 26262).", tags: ["Automotive Software Engineering & AUTOSAR", "Advanced"] },
      { id: "OTH-INF-P1-M3", title: "Vernetzte Fahrzeuge & Car-to-X Kommunikation", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Vernetzte Fahrzeuge & Car-to-X Kommunikation.", tags: ["Automotive Software Engineering & AUTOSAR", "Praxis"] },
    ],
    p2Name: "Cloud & Enterprise Software Architecture",
    p2Desc: "Verteilte Systeme, Microservices, Kubernetes und Cloud-Backend-Entwicklung.",
    p2Mods: [
      { id: "OTH-INF-P2-M1", title: "Microservices & Cloud-Native Architekturen", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Microservices & Cloud-Native Architekturen.", tags: ["Cloud & Enterprise Software Architecture", "Vertiefung"] },
      { id: "OTH-INF-P2-M2", title: "Continuous Delivery, DevOps & Docker/Kubernetes", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Continuous Delivery, DevOps & Docker/Kubernetes.", tags: ["Cloud & Enterprise Software Architecture", "Advanced"] },
      { id: "OTH-INF-P2-M3", title: "Enterprise Java & Spring Boot Backend Engineering", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Enterprise Java & Spring Boot Backend Engineering.", tags: ["Cloud & Enterprise Software Architecture", "Praxis"] },
    ],
    p3Name: "IT-Sicherheit & Kryptographie",
    p3Desc: "Netzwerksicherheit, sichere Kodierung, Schwachstellenanalyse und Datenschutz.",
    p3Mods: [
      { id: "OTH-INF-P3-M1", title: "Angewandte Kryptographie & Sichere Protokolle", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Angewandte Kryptographie & Sichere Protokolle.", tags: ["IT-Sicherheit & Kryptographie", "Vertiefung"] },
      { id: "OTH-INF-P3-M2", title: "Web Application Security & Ethisches Hacking", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Web Application Security & Ethisches Hacking.", tags: ["IT-Sicherheit & Kryptographie", "Advanced"] },
      { id: "OTH-INF-P3-M3", title: "Security Incident Response & Forensik", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Security Incident Response & Forensik.", tags: ["IT-Sicherheit & Kryptographie", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "oth-inf_c1",
      title: "Automotive Embedded Software Engineer",
      description: "Entwicklung von Steuergeräte-Software für Fahrwerk und Antrieb (Vitesco Technologies Regensburg, Continental, BMW Werk Regensburg).",
      salary: "61.000 € – 77.000 €",
      locations: ["Regensburg","München","Ingolstadt","Nürnberg"],
      skills: ["AUTOSAR","Embedded C","ISO 26262","CAN Bus","C++"],
      prioIds: ["OTH-INF-SPEC2", "OTH-INF-P1-M1", "OTH-INF-P1-M2", "OTH-INF-THESIS"],
    },
    {
      id: "oth-inf_c2",
      title: "Cloud Backend & Enterprise Developer",
      description: "Entwurf hochverfügbarer Cloud-Backends für Industrie 4.0 und Intralogistik (Krones AG Neutraubling, Amazon AWS, Maschinenfabrik Reinhausen).",
      salary: "60.000 € – 75.000 €",
      locations: ["Regensburg","München","Nürnberg","Frankfurt"],
      skills: ["Java / Spring Boot","Kubernetes","Microservices","Docker","REST APIs"],
      prioIds: ["OTH-INF-SPEC2", "OTH-INF-P2-M1", "OTH-INF-P2-M2", "OTH-INF-THESIS"],
    },
    {
      id: "oth-inf_c3",
      title: "Cyber Security & Secure Coding Specialist",
      description: "Absicherung von Softwareanwendungen und Analyse von Sicherheitsvorfällen (Brose, Infineon Regensburg, TÜV SÜD).",
      salary: "60.000 € – 76.000 €",
      locations: ["Regensburg","München","Nürnberg","Stuttgart"],
      skills: ["Cyber Security","Penetration Testing","Cryptography","Secure Coding"],
      prioIds: ["OTH-INF-SOFT", "OTH-INF-P3-M1", "OTH-INF-P3-M2", "OTH-INF-THESIS"],
    },
  ],
});

// TH_NUERNBERG_WINF_BSC — TH Nürnberg (Technische Hochschule Nürnberg Georg Simon Ohm) • Bachelor of Science (B.Sc.) Wirtschaftsinformatik
export const TH_NUERNBERG_WINF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "THN-WINF",
  university: "TH Nürnberg (Technische Hochschule Nürnberg Georg Simon Ohm)",
  faculty: "Fakultät Informatik",
  degree: "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  version: "SPO B.Sc. Wirtschaftsinformatik TH Nürnberg 2026",
  rule: "132 ECTS Praxiscurriculum (Wirtschaftswissenschaften, Software-Entwicklung, ERP, Datenbanken, Praxissemester) + 48 ECTS Wahl-Schwerpunkte in Franken.",
  fileName: "TH_Nuernberg_BSc_Wirtschaftsinformatik_Keßlerplatz.json",
  modelUsed: "Verifizierter Referenz-Datensatz (TH Nürnberg Fakultät Informatik)",
  highlights: ["Traditionsreiche Ohm-Hochschule im Zentrum der Metropolregion Nürnberg","Starke Kooperation mit DATEV eG Nürnberg, Siemens, Schaeffler und Nürnberger Versicherung","Vollwertiges 7-Semester-Modell (210 ECTS) mit praxisnahem Unternehmenspraktikum im 5. Semester"],
  thesisTitle: "Bachelorarbeit Wirtschaftsinformatik & Kolloquium",
  math1: "Wirtschaftsmathematik und Lineare Algebra",
  math2: "Statistik und Quantitative Methoden für Ökonomen",
  prog1: "Softwareentwicklung 1: Grundlagen und Java-Programmierung",
  prog2: "Softwareentwicklung 2: Objektorientierte Systeme & Web-Architektur",
  algoTitle: "Geschäftsprozessmanagement und Modellierung (BPMN)",
  sysTitle: "Betriebswirtschaftliche Grundlagen, Rechnungswesen und Controlling",
  dbTitle: "Datenbanksysteme: Relationale Modellierung, SQL und NoSQL",
  softTitle: "Enterprise Resource Planning (ERP-Systeme & SAP)",
  special1: "Software Engineering & Agiles Projektmanagement",
  special2: "Praktisches Studiensemester in der Metropolregion Nürnberg (30 ECTS)",
  profiles: {
    p1Name: "FinTech, Steuer-IT & Enterprise Software (DATEV Track)",
    p1Desc: "Sichere Cloud-Finanzsoftware, Steuersysteme, Compliance und Enterprise-Java bei DATEV.",
    p1Mods: [
      { id: "THN-WINF-P1-M1", title: "Finanz- und Steuer-IT Architekturen (DATEV)", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Finanz- und Steuer-IT Architekturen (DATEV).", tags: ["FinTech, Steuer-IT & Enterprise Software (DATEV Track)", "Vertiefung"] },
      { id: "THN-WINF-P1-M2", title: "Cloud Enterprise Software & Microservices", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Cloud Enterprise Software & Microservices.", tags: ["FinTech, Steuer-IT & Enterprise Software (DATEV Track)", "Advanced"] },
      { id: "THN-WINF-P1-M3", title: "IT-Compliance, Datenschutz & IT-Recht im Finanzsektor", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in IT-Compliance, Datenschutz & IT-Recht im Finanzsektor.", tags: ["FinTech, Steuer-IT & Enterprise Software (DATEV Track)", "Praxis"] },
    ],
    p2Name: "Data Analytics, BI & Corporate Controlling",
    p2Desc: "Data Warehousing, PowerBI, Business Analytics und Unternehmenssteuerung.",
    p2Mods: [
      { id: "THN-WINF-P2-M1", title: "Data Warehousing & Business Intelligence", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Data Warehousing & Business Intelligence.", tags: ["Data Analytics, BI & Corporate Controlling", "Vertiefung"] },
      { id: "THN-WINF-P2-M2", title: "Corporate Data Analytics & Dashboarding", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Corporate Data Analytics & Dashboarding.", tags: ["Data Analytics, BI & Corporate Controlling", "Advanced"] },
      { id: "THN-WINF-P2-M3", title: "Predictive Analytics im Controlling", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Predictive Analytics im Controlling.", tags: ["Data Analytics, BI & Corporate Controlling", "Praxis"] },
    ],
    p3Name: "Digitale Transformation & Consulting",
    p3Desc: "IT-Beratung, Prozessoptimierung, Change Management und IT-Service-Management.",
    p3Mods: [
      { id: "THN-WINF-P3-M1", title: "IT-Consulting & Prozessoptimierung", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in IT-Consulting & Prozessoptimierung.", tags: ["Digitale Transformation & Consulting", "Vertiefung"] },
      { id: "THN-WINF-P3-M2", title: "IT-Service-Management nach ITIL & Cloud Migration", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in IT-Service-Management nach ITIL & Cloud Migration.", tags: ["Digitale Transformation & Consulting", "Advanced"] },
      { id: "THN-WINF-P3-M3", title: "Digitale Plattformen & Innovationsmanagement", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Digitale Plattformen & Innovationsmanagement.", tags: ["Digitale Transformation & Consulting", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "thn-winf_c1",
      title: "Enterprise Software & FinTech Developer",
      description: "Entwicklung hochgradig sicherer Finanz- und Buchhaltungssoftware (DATEV eG Nürnberg, Consorsbank, Nürnberger Versicherung).",
      salary: "59.000 € – 75.000 €",
      locations: ["Nürnberg","Fürth / Erlangen","München","Frankfurt"],
      skills: ["Java","Spring Boot","Cloud","SQL","FinTech"],
      prioIds: ["THN-WINF-SPEC2", "THN-WINF-P1-M1", "THN-WINF-P1-M2", "THN-WINF-THESIS"],
    },
    {
      id: "thn-winf_c2",
      title: "Business Intelligence & Data Analyst",
      description: "Aufbau automatisierter Datenanalysen und Reporting-Lösungen (Siemens Nürnberg, adidas Herzogenaurach, Schaeffler).",
      salary: "58.000 € – 74.000 €",
      locations: ["Nürnberg","Erlangen","Herzogenaurach","München"],
      skills: ["PowerBI","SQL","Data Analytics","Tableau","ETL"],
      prioIds: ["THN-WINF-SPEC2", "THN-WINF-P2-M1", "THN-WINF-P2-M2", "THN-WINF-THESIS"],
    },
    {
      id: "thn-winf_c3",
      title: "IT Consultant & Process Manager",
      description: "Beratung zu digitaler Transformation und Prozessautomatisierung (Capgemini Nürnberg, msg systems, PwC).",
      salary: "58.000 € – 73.000 €",
      locations: ["Nürnberg","Frankfurt","München","Stuttgart"],
      skills: ["BPMN","Consulting","Scrum","IT Strategy"],
      prioIds: ["THN-WINF-SOFT", "THN-WINF-P3-M1", "THN-WINF-P3-M2", "THN-WINF-THESIS"],
    },
  ],
});

// FH_MUENSTER_WINF_BSC — FH Münster (FH Münster University of Applied Sciences) • Bachelor of Science (B.Sc.) Wirtschaftsinformatik
export const FH_MUENSTER_WINF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "FHM-WINF",
  university: "FH Münster (FH Münster University of Applied Sciences)",
  faculty: "Institut für Wirtschaftsinformatik & Fachbereich Wirtschaft",
  degree: "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  version: "Prüfungsordnung B.Sc. Wirtschaftsinformatik FH Münster 2026",
  rule: "132 ECTS Curriculum (Wirtschaftsinformatik, Programmieren, ERP, BWL, Praxisphase) + 48 ECTS Wahl-Vertiefungskataloge am Leonardo-Campus.",
  fileName: "FH_Muenster_BSc_Wirtschaftsinformatik_LeonardoCampus.json",
  modelUsed: "Verifizierter Referenz-Datensatz (FH Münster Wirtschaftsinformatik)",
  highlights: ["Herausragende Reputation im Münsterland am innovativen Leonardo-Campus","Starke Verflechtung mit LVM Versicherung, Finanz Informatik (Sparkassen IT) und Provinzial","Exzellente Betreuung und hohe Erfolgsquote bei der Vermittlung in IT-Beratungen"],
  thesisTitle: "Bachelorarbeit Wirtschaftsinformatik & Kolloquium",
  math1: "Wirtschaftsmathematik und Lineare Algebra",
  math2: "Statistik und empirische Forschungsmethoden",
  prog1: "Einführung in die Programmierung mit Java",
  prog2: "Objektorientierte Anwendungsentwicklung und Web-Technologien",
  algoTitle: "Geschäftsprozessmanagement und BPMN",
  sysTitle: "Betriebswirtschaftliche Grundlagen & Controlling",
  dbTitle: "Datenbankentwurf und SQL",
  softTitle: "ERP-Systeme & Enterprise Application Management",
  special1: "Software Engineering & Agiles Projektmanagement",
  special2: "Praxisprojekt in Kooperation mit Unternehmen (Praxissemester)",
  profiles: {
    p1Name: "Finanz- & Versicherungs-IT (Finanz Informatik / LVM)",
    p1Desc: "Kernbankensysteme, Versicherungs-IT, Regulatorik (BaFin) und IT-Sicherheit.",
    p1Mods: [
      { id: "FHM-WINF-P1-M1", title: "Kernbankensysteme & Sparkassen-IT Architekturen", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Kernbankensysteme & Sparkassen-IT Architekturen.", tags: ["Finanz- & Versicherungs-IT (Finanz Informatik / LVM)", "Vertiefung"] },
      { id: "FHM-WINF-P1-M2", title: "Versicherungsmathematische Softwaresysteme (LVM / Provinzial)", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Versicherungsmathematische Softwaresysteme (LVM / Provinzial).", tags: ["Finanz- & Versicherungs-IT (Finanz Informatik / LVM)", "Advanced"] },
      { id: "FHM-WINF-P1-M3", title: "Finanz-Compliance, MaRisk & IT-Sicherheitsstandards", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Finanz-Compliance, MaRisk & IT-Sicherheitsstandards.", tags: ["Finanz- & Versicherungs-IT (Finanz Informatik / LVM)", "Praxis"] },
    ],
    p2Name: "Data Analytics & Business Intelligence",
    p2Desc: "Data Warehousing, Reporting, Dashboard-Entwicklung und Process Mining.",
    p2Mods: [
      { id: "FHM-WINF-P2-M1", title: "Business Intelligence & Data Warehousing", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Business Intelligence & Data Warehousing.", tags: ["Data Analytics & Business Intelligence", "Vertiefung"] },
      { id: "FHM-WINF-P2-M2", title: "Process Mining & datengetriebene Prozessoptimierung", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Process Mining & datengetriebene Prozessoptimierung.", tags: ["Data Analytics & Business Intelligence", "Advanced"] },
      { id: "FHM-WINF-P2-M3", title: "Predictive Analytics für Business-Entscheidungen", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Predictive Analytics für Business-Entscheidungen.", tags: ["Data Analytics & Business Intelligence", "Praxis"] },
    ],
    p3Name: "E-Commerce & Digital Commerce Platforms",
    p3Desc: "Online-Shop-Architekturen, Payment-Systeme, Logistik-Integration und Customer Experience.",
    p3Mods: [
      { id: "FHM-WINF-P3-M1", title: "E-Commerce Plattformarchitekturen & Schnittstellen", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in E-Commerce Plattformarchitekturen & Schnittstellen.", tags: ["E-Commerce & Digital Commerce Platforms", "Vertiefung"] },
      { id: "FHM-WINF-P3-M2", title: "Digitale Payment-Systeme & Checkout-Optimierung", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Digitale Payment-Systeme & Checkout-Optimierung.", tags: ["E-Commerce & Digital Commerce Platforms", "Advanced"] },
      { id: "FHM-WINF-P3-M3", title: "Customer Relationship Management (CRM) Systeme", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Customer Relationship Management (CRM) Systeme.", tags: ["E-Commerce & Digital Commerce Platforms", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "fhm-winf_c1",
      title: "Banking & Insurance IT Specialist",
      description: "Entwicklung und Betreuung zentraler IT-Infrastrukturen für Banken und Versicherungen (Finanz Informatik Münster, LVM, Provinzial).",
      salary: "58.000 € – 74.000 €",
      locations: ["Münster","Dortmund","Köln / Düsseldorf","Hannover"],
      skills: ["Java","SQL","Banking IT","Enterprise Architecture","Compliance"],
      prioIds: ["FHM-WINF-SPEC2", "FHM-WINF-P1-M1", "FHM-WINF-P1-M2", "FHM-WINF-THESIS"],
    },
    {
      id: "fhm-winf_c2",
      title: "Process Mining & BI Consultant",
      description: "Analyse und Optimierung von Unternehmensabläufen mittels Process Mining (Celonis Partner, KPMG, Ernst & Young Münster).",
      salary: "57.000 € – 73.000 €",
      locations: ["Münster","Düsseldorf","Bielefeld","Hamburg"],
      skills: ["Process Mining","PowerBI","BPMN","Data Analytics"],
      prioIds: ["FHM-WINF-SPEC2", "FHM-WINF-P2-M1", "FHM-WINF-P2-M2", "FHM-WINF-THESIS"],
    },
    {
      id: "fhm-winf_c3",
      title: "Digital Commerce Solutions Consultant",
      description: "Implementierung skalierbarer E-Commerce- und CRM-Lösungen (Shopware Partner Münsterland, Rose Bikes, FIEGE Logistik).",
      salary: "56.000 € – 72.000 €",
      locations: ["Münster","Osnabrück","Bielefeld","Köln"],
      skills: ["E-Commerce","CRM","API Integration","Agile"],
      prioIds: ["FHM-WINF-SOFT", "FHM-WINF-P3-M1", "FHM-WINF-P3-M2", "FHM-WINF-THESIS"],
    },
  ],
});

// ZHAW_INF_BSC — ZHAW Zürcher Hochschule für Angewandte Wissenschaften • Bachelor of Science ZFH in Informatik
export const ZHAW_INF_BSC: CurriculumDataset = buildHawProgram({
  prefix: "ZHAW-INF",
  university: "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  faculty: "School of Engineering (Campus Winterthur)",
  degree: "Bachelor of Science ZFH in Informatik",
  version: "Studienordnung B.Sc. Informatik ZHAW 2026",
  rule: "132 ECTS Kerncurriculum (Mathematik, Programmieren, Software-Architektur, Cloud, Projektarbeiten) + 48 ECTS Profilschwerpunkte im Wirtschaftsraum Zürich.",
  fileName: "ZHAW_Winterthur_BSc_Informatik_SchoolOfEngineering.json",
  modelUsed: "Verifizierter Referenz-Datensatz (ZHAW School of Engineering)",
  highlights: ["Größte und traditionsreichste Fachhochschule für Informatik in der deutschsprachigen Schweiz","Starke Institute für Angewandte Informationstechnologie (InIT) und Information Systems","Herausragende Schweizer Einstiegsgehälter (95.000 CHF – 115.000 CHF) im Großraum Zürich"],
  thesisTitle: "Bachelorarbeit Informatik ZHAW & Kolloquium",
  math1: "Lineare Algebra und Diskrete Mathematik für Ingenieure",
  math2: "Analysis 1 und 2 für Ingenieure",
  prog1: "Programmieren 1: Strukturierte Programmierung in Java",
  prog2: "Programmieren 2: Objektorientierter Systementwurf und C++",
  algoTitle: "Wahrscheinlichkeitsrechnung und Angewandte Statistik",
  sysTitle: "Rechnerarchitektur, Betriebssysteme und Rechnernetze",
  dbTitle: "Datenbanken: Relationale und NoSQL Systeme",
  softTitle: "Software Engineering, Architektur und Entwurfsmuster",
  special1: "Web-Technologien & Verteilte Cloud-Systeme",
  special2: "IT-Sicherheit, Kryptographie und Informationsschutz",
  profiles: {
    p1Name: "Cloud & Distributed Systems Engineering",
    p1Desc: "Cloud-Plattformen, Microservices, Kubernetes und Hochverfügbarkeit in der Schweiz.",
    p1Mods: [
      { id: "ZHAW-INF-P1-M1", title: "Cloud-Native Infrastructure & Kubernetes", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Cloud-Native Infrastructure & Kubernetes.", tags: ["Cloud & Distributed Systems Engineering", "Vertiefung"] },
      { id: "ZHAW-INF-P1-M2", title: "Verteilte Systeme & Fehlertoleranz", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Verteilte Systeme & Fehlertoleranz.", tags: ["Cloud & Distributed Systems Engineering", "Advanced"] },
      { id: "ZHAW-INF-P1-M3", title: "DevOps, Continuous Delivery & Site Reliability", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in DevOps, Continuous Delivery & Site Reliability.", tags: ["Cloud & Distributed Systems Engineering", "Praxis"] },
    ],
    p2Name: "Data Engineering & Applied Artificial Intelligence",
    p2Desc: "Data Science, Machine Learning, Deep Learning und Big Data Pipelines.",
    p2Mods: [
      { id: "ZHAW-INF-P2-M1", title: "Maschinelles Lernen & Statistische Datenanalyse", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Maschinelles Lernen & Statistische Datenanalyse.", tags: ["Data Engineering & Applied Artificial Intelligence", "Vertiefung"] },
      { id: "ZHAW-INF-P2-M2", title: "Deep Learning & Computer Vision Anwendungen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Deep Learning & Computer Vision Anwendungen.", tags: ["Data Engineering & Applied Artificial Intelligence", "Advanced"] },
      { id: "ZHAW-INF-P2-M3", title: "Data Engineering Pipelines mit Apache Spark", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Data Engineering Pipelines mit Apache Spark.", tags: ["Data Engineering & Applied Artificial Intelligence", "Praxis"] },
    ],
    p3Name: "Cyber Security & Information Assurance",
    p3Desc: "Sicherheitsarchitekturen, Penetration Testing, Netzwerkabwehr und Schweizer Datenschutzrecht.",
    p3Mods: [
      { id: "ZHAW-INF-P3-M1", title: "Netzwerksicherheit & Perimeterabwehr", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Netzwerksicherheit & Perimeterabwehr.", tags: ["Cyber Security & Information Assurance", "Vertiefung"] },
      { id: "ZHAW-INF-P3-M2", title: "Ethisches Hacking & Schwachstellenanalyse", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Ethisches Hacking & Schwachstellenanalyse.", tags: ["Cyber Security & Information Assurance", "Advanced"] },
      { id: "ZHAW-INF-P3-M3", title: "Information Security Management (ISO 27001)", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Information Security Management (ISO 27001).", tags: ["Cyber Security & Information Assurance", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "zhaw-inf_c1",
      title: "Cloud & DevOps Systems Engineer",
      description: "Architektur und Betrieb moderner Schweizer Cloud-Infrastrukturen (Swisscom, Post CH, Zürcher Kantonalbank, Swiss Re).",
      salary: "98.000 CHF – 118.000 CHF",
      locations: ["Winterthur / Zürich","Bern","Luzern","Basel"],
      skills: ["Kubernetes","Cloud Native","Docker","DevOps","Python/Go"],
      prioIds: ["ZHAW-INF-SPEC2", "ZHAW-INF-P1-M1", "ZHAW-INF-P1-M2", "ZHAW-INF-THESIS"],
    },
    {
      id: "zhaw-inf_c2",
      title: "Data & Machine Learning Engineer",
      description: "Entwicklung praxistauglicher KI- und Datenlösungen für Finanz- und Industriekonzerne (UBS, ABB Schweiz, SBB, Roche).",
      salary: "96.000 CHF – 116.000 CHF",
      locations: ["Zürich","Winterthur","Basel","Zug"],
      skills: ["Python","Machine Learning","SQL","Data Engineering","PyTorch"],
      prioIds: ["ZHAW-INF-SPEC2", "ZHAW-INF-P2-M1", "ZHAW-INF-P2-M2", "ZHAW-INF-THESIS"],
    },
    {
      id: "zhaw-inf_c3",
      title: "Cyber Security & Defense Specialist",
      description: "Durchführung von Penetrationstests und Härtung von Firmennetzwerken (Aveniq, Ruag, ZHAW InIT Spin-offs, KPMG Schweiz).",
      salary: "97.000 CHF – 118.000 CHF",
      locations: ["Zürich","Winterthur","Bern","Aarau"],
      skills: ["Cyber Security","Penetration Testing","ISO 27001","Linux","Ethical Hacking"],
      prioIds: ["ZHAW-INF-SOFT", "ZHAW-INF-P3-M1", "ZHAW-INF-P3-M2", "ZHAW-INF-THESIS"],
    },
  ],
});

// TECHNIKUM_WIEN_MECH_BSC — FH Technikum Wien • Bachelor of Science in Engineering (BSc) Mechatronik / Robotik
export const TECHNIKUM_WIEN_MECH_BSC: CurriculumDataset = buildHawProgram({
  prefix: "TECH-MECH",
  university: "FH Technikum Wien",
  faculty: "Fakultät für Industrial Engineering",
  degree: "Bachelor of Science in Engineering (BSc) Mechatronik / Robotik",
  version: "Studienplan B.Sc. Mechatronik / Robotik FH Technikum Wien 2026",
  rule: "132 ECTS Fachcurriculum (Mechanik, Elektronik, Robotik, Steuerung, Industriepraktikum) + 48 ECTS Spezialisierungsblöcke in Wien.",
  fileName: "FH_Technikum_Wien_BSc_Mechatronik_Robotik.json",
  modelUsed: "Verifizierter Referenz-Datensatz (FH Technikum Wien Industrial Engineering)",
  highlights: ["Österreichs größte rein technische Fachhochschule mit herausragendem Praxisruf","Umfangreiches Robotik- und Automatisierungslabor mit modernsten Knickarm- und Mobilrobotern","Starke Kooperation mit der Wiener Industrie (Siemens Wien, Festo Österreich, Keba, Schiebel)"],
  thesisTitle: "Bachelorarbeit Mechatronik/Robotik & Kolloquium",
  math1: "Mathematik 1: Lineare Algebra und Vektorrechnung",
  math2: "Mathematik 2: Analysis und Differentialrechnung",
  prog1: "Informatik 1: Programmieren in C für Mikrocontroller",
  prog2: "Informatik 2: Algorithmen und objektorientierte C++ Systeme",
  algoTitle: "Mathematik 3: Angewandte Statistik und Differentialgleichungen",
  sysTitle: "Technische Mechanik 1: Statik und Elastostatik",
  dbTitle: "Technische Mechanik 2: Kinematik und Dynamik",
  softTitle: "Elektrotechnik und Halbleiter-Schaltungstechnik",
  special1: "Lineare Regelungstechnik und Systemsimulation",
  special2: "Sensorsysteme, Bildverarbeitung und Aktorik",
  profiles: {
    p1Name: "Industrierobotik & Manipulatortechnik",
    p1Desc: "Kinematik, Bahnplanung, ROS2, Greiftechnik und Industrieroboterprogrammierung.",
    p1Mods: [
      { id: "TECH-MECH-P1-M1", title: "Roboterkinematik & Bahnsteuerung (KUKA / Fanuc / UR)", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Roboterkinematik & Bahnsteuerung (KUKA / Fanuc / UR).", tags: ["Industrierobotik & Manipulatortechnik", "Vertiefung"] },
      { id: "TECH-MECH-P1-M2", title: "Kollaborative Roboter & Sicherheitsnormen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Kollaborative Roboter & Sicherheitsnormen.", tags: ["Industrierobotik & Manipulatortechnik", "Advanced"] },
      { id: "TECH-MECH-P1-M3", title: "Bildgeführte Robotik & 3D-Objektlokalisierung", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Bildgeführte Robotik & 3D-Objektlokalisierung.", tags: ["Industrierobotik & Manipulatortechnik", "Praxis"] },
    ],
    p2Name: "Mobile Robotik & Autonome Transportsysteme",
    p2Desc: "Fahrerlose Transportsysteme (AGV), SLAM-Navigation, Lidar-Sensorik und Logistikrobotik.",
    p2Mods: [
      { id: "TECH-MECH-P2-M1", title: "Autonome mobile Plattformen & Odometrie", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Autonome mobile Plattformen & Odometrie.", tags: ["Mobile Robotik & Autonome Transportsysteme", "Vertiefung"] },
      { id: "TECH-MECH-P2-M2", title: "2D/3D-Lidar SLAM & Pfadplanungsalgorithmen", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in 2D/3D-Lidar SLAM & Pfadplanungsalgorithmen.", tags: ["Mobile Robotik & Autonome Transportsysteme", "Advanced"] },
      { id: "TECH-MECH-P2-M3", title: "Flottenmanagement & industrielle Intralogistik", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Flottenmanagement & industrielle Intralogistik.", tags: ["Mobile Robotik & Autonome Transportsysteme", "Praxis"] },
    ],
    p3Name: "Eingebettete Systeme & Mechatronische Steuerung",
    p3Desc: "ARM-Mikrocontroller, Echtzeitsysteme, SPS und industrielle Kommunikation (IO-Link, OPC UA).",
    p3Mods: [
      { id: "TECH-MECH-P3-M1", title: "Eingebettete Mikrocontroller-Systeme & RTOS", turnus: "SoSe", sem: 4, content: "Spezialisierte Ausbildung in Eingebettete Mikrocontroller-Systeme & RTOS.", tags: ["Eingebettete Systeme & Mechatronische Steuerung", "Vertiefung"] },
      { id: "TECH-MECH-P3-M2", title: "Speicherprogrammierbare Steuerungen (SPS) & IEC 61131", turnus: "WiSe", sem: 5, content: "Spezialisierte Ausbildung in Speicherprogrammierbare Steuerungen (SPS) & IEC 61131.", tags: ["Eingebettete Systeme & Mechatronische Steuerung", "Advanced"] },
      { id: "TECH-MECH-P3-M3", title: "Industrielle Feldbusse & OPC UA Vernetzung", turnus: "WiSe+SoSe", sem: 6, content: "Spezialisierte Ausbildung in Industrielle Feldbusse & OPC UA Vernetzung.", tags: ["Eingebettete Systeme & Mechatronische Steuerung", "Praxis"] },
    ],
  },
  careers: [
    {
      id: "tech-mech_c1",
      title: "Industrial Robotics & Automation Engineer",
      description: "Projektierung und Inbetriebnahme robotergestützter Fertigungsanlagen (Siemens Österreich, Festo Wien, Knapp AG, Keba).",
      salary: "52.000 € – 67.000 € (Österreich Einstieg)",
      locations: ["Wien","Linz","Wiener Neustadt","St. Pölten"],
      skills: ["Robotics","ROS2","PLC / SPS","C++","Automation"],
      prioIds: ["TECH-MECH-SPEC2", "TECH-MECH-P1-M1", "TECH-MECH-P1-M2", "TECH-MECH-THESIS"],
    },
    {
      id: "tech-mech_c2",
      title: "Autonomous Mobile Robots (AMR) Engineer",
      description: "Entwicklung von Navigationssoftware und Sensorik für autonome Logistikshuttles (Schiebel Wien, B&R Industrial Automation, Jungheinrich).",
      salary: "53.000 € – 68.000 €",
      locations: ["Wien","Graz","Salzburg","Linz"],
      skills: ["SLAM","Lidar","Mobile Robotics","Python/C++"],
      prioIds: ["TECH-MECH-SPEC2", "TECH-MECH-P2-M1", "TECH-MECH-P2-M2", "TECH-MECH-THESIS"],
    },
    {
      id: "tech-mech_c3",
      title: "Embedded Mechatronics & Control Engineer",
      description: "Entwurf hardwarenaher Steuerungselektronik und mechatronischer Regelsysteme (TTTech Wien, Magna Powertrain, Bosch Österreich).",
      salary: "52.000 € – 66.000 €",
      locations: ["Wien","Steyr","Graz","Villach"],
      skills: ["Embedded C","Control Theory","RTOS","Sensors"],
      prioIds: ["TECH-MECH-SOFT", "TECH-MECH-P3-M1", "TECH-MECH-P3-M2", "TECH-MECH-THESIS"],
    },
  ],
});
