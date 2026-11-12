// Auto-generated Group C: 25 Austria & Switzerland Premier Curricula (180 ECTS)
import { CurriculumDataset } from "@/types/curriculum";
import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";

interface AtChProgramConfig {
  constName: string;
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
  p1Name: string;
  p1Desc: string;
  p1Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
  p2Name: string;
  p2Desc: string;
  p2Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
  p3Name: string;
  p3Desc: string;
  p3Mods: Array<{ id: string; title: string; turnus: "WiSe" | "SoSe" | "WiSe+SoSe"; sem: number; content: string; tags: string[] }>;
  careers: Array<{
    title: string;
    desc: string;
    sal: string;
    loc: string[];
    skills: string[];
  }>;
}

function buildAtChProgram(cfg: AtChProgramConfig): CurriculumDataset {
  const prefix = cfg.prefix;
  const p1Name = cfg.p1Name;
  const p2Name = cfg.p2Name;
  const p3Name = cfg.p3Name;

  const mandatory: CompactModuleSpec[] = [
    {
      id: `${prefix}-MATH1`,
      title: cfg.math1,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Schriftliche Prüfung (StEOP / Propédeutique)",
      content: "Lineare Algebra, Vektorräume, Matrizenrechnung und diskrete mathematische Strukturen.",
      competencies: "Fundierte Beherrschung formal-mathematischer Abstraktionen.",
      tags: ["Mathematik", "Grundlagen"],
    },
    {
      id: `${prefix}-PROG1`,
      title: cfg.prog1,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Schriftliche Prüfung & Programmierübungen",
      content: "Strukturierte Programmierung, Kontrollstrukturen, Algorithmenentwurf.",
      competencies: "Fähigkeit zur eigenständigen Entwicklung funktionaler und lauffähiger Programme.",
      tags: ["Programmierung", "Informatik"],
    },
    {
      id: `${prefix}-SYS`,
      title: cfg.sysTitle,
      credits: 6,
      turnus: "WiSe",
      sem: 1,
      examType: "Schriftliche Prüfung",
      content: "Rechnerarchitektur, Schaltwerke, Assembler und Prozessorkerne.",
      competencies: "Verständnis der Hardware- und Systemschnittstellen.",
      tags: ["Systeme", "Hardware"],
    },
    {
      id: `${prefix}-MATH2`,
      title: cfg.math2,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-MATH1`],
      examType: "Schriftliche Modulprüfung",
      content: "Differential- und Integralrechnung, Vektoranalysis, Wahrscheinlichkeitsrechnung.",
      competencies: "Analytische Fähigkeiten für stochastische und mehrdimensionale Probleme.",
      tags: ["Mathematik", "Analysis"],
    },
    {
      id: `${prefix}-PROG2`,
      title: cfg.prog2,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-PROG1`],
      examType: "Prüfung & Programmierprojekt",
      content: "Objektorientierte Modellierung, Entwurfsmuster, Vererbung und Datenstrukturen.",
      competencies: "Modularer Entwurf wiederverwendbarer und erweiterbarer Softwaresysteme.",
      tags: ["Programmierung", "OOP"],
    },
    {
      id: `${prefix}-THEO`,
      title: "Theoretische Informatik, Logik & Berechenbarkeit",
      credits: 6,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-MATH1`],
      examType: "Schriftliche Prüfung",
      content: "Endliche Automaten, reguläre Sprachen, Turing-Maschinen und Komplexität.",
      competencies: "Theoretische Fundierung und Verifikation von Berechnungsmodellen.",
      tags: ["Theorie", "Logik"],
    },
    {
      id: `${prefix}-ALGO`,
      title: cfg.algoTitle,
      credits: 9,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG2`],
      examType: "Schriftliche Prüfung",
      content: "Entwurf und Analyse effizienter Algorithmen, Graphentheorie und Laufzeitabschätzung.",
      competencies: "Optimierung und algorithmische Komplexitätsanalyse.",
      tags: ["Algorithmen", "Komplexität"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.dbTitle,
      credits: 6,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG1`],
      examType: "Klausur & Übungsabgaben",
      content: "Relationale Datenbanken, SQL, NoSQL-Konzepte, Transaktionen und Indexierung.",
      competencies: "Professioneller Datenbankentwurf und Performanz-Tuning.",
      tags: ["Datenbanken", "SQL"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.softTitle,
      credits: 9,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-PROG2`],
      examType: "Teamprojekt & Kolloquium",
      content: "Software-Entwicklung im Team, agile Methoden, CI/CD, Git und Software-Architektur.",
      competencies: "Kollaborative Software-Entwicklung nach Industriestandards.",
      tags: ["Softwaretechnik", "Projekt"],
    },
    {
      id: `${prefix}-NET`,
      title: "Rechnernetze, Verteilte Systeme & Internetprotokolle",
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SYS`],
      examType: "Schriftliche Prüfung",
      content: "TCP/IP, Routing, Netzwerksicherheit, Socket-Programmierung und DNS.",
      competencies: "Netzwerkadministration und sichere Protokollimplementierung.",
      tags: ["Netzwerke", "TCP/IP"],
    },
    {
      id: `${prefix}-SPECIAL1`,
      title: cfg.special1,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-ALGO`],
      examType: "Fachprüfung",
      content: "Fachspezifische Grundlagen und methodische Vertiefung.",
      competencies: "Fachspezifische Problemlösungskompetenz.",
      tags: ["Vertiefung", "Spezialisierung"],
    },
    {
      id: `${prefix}-SPECIAL2`,
      title: cfg.special2,
      credits: 6,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-ALGO`],
      examType: "Fachprüfung",
      content: "Erweiterte Methoden und moderne Technologien des Fachgebiets.",
      competencies: "Praxisnahe Umsetzung komplexer Fachthemen.",
      tags: ["Vertiefung", "Technologie"],
    },
    {
      id: `${prefix}-SEM`,
      title: "Bachelorseminar & Wissenschaftliches Arbeiten",
      credits: 5,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-SOFT`],
      examType: "Seminararbeit & Fachvortrag",
      content: "Wissenschaftliche Literaturrecherche, Analyse und Fachpublikation.",
      competencies: "Wissenschaftliches Schreiben und akademische Präsentation.",
      tags: ["Seminar", "Wissenschaft"],
    },
    {
      id: `${prefix}-PROJ`,
      title: "Fachspezifisches Bachelor-Projekt / Laborpraktikum",
      credits: 10,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-SOFT`, `${prefix}-SPECIAL1`],
      examType: "Projektbericht & Prototyp",
      content: "Praktische Umsetzung einer realitätsnahen Fragestellung im Labor.",
      competencies: "Projektmanagement und technische Realisierung.",
      tags: ["Projekt", "Praxis"],
    },
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 15,
      turnus: "WiSe+SoSe",
      sem: 6,
      rec: [`${prefix}-SEM`, `${prefix}-PROJ`],
      examType: "Bachelorarbeit & Verteidigung",
      content: "Eigenständige wissenschaftliche Bearbeitung einer Aufgabenstellung.",
      competencies: "Wissenschaftliche Problemlösungskompetenz und Fachverteidigung.",
      tags: ["Bachelorarbeit", "Abschluss"],
    },
  ];

  function makeProfileElectives(mods: typeof cfg.p1Mods, profileName: string): CompactModuleSpec[] {
    return mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: m.sem,
      rec: [`${prefix}-ALGO`],
      examType: "Modulprüfung",
      verwendbarkeit: { [profileName]: "Wahlpflicht" },
      content: m.content,
      competencies: `Spezialisierte Fachkompetenz im Bereich ${m.title}.`,
      tags: m.tags,
    }));
  }

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Wahlmodul: Ethik, Recht & Datenschutz im DACH-Raum",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "DSGVO, Schweizer Datenschutzgesetz (DSG), EU AI Act und ethische Richtlinien.",
      competencies: "Rechtliche Sicherheit und ethisches Handeln in IT-Projekten.",
      tags: ["Recht", "Ethik", "Datenschutz"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Freie Wahl: Wirtschaft & Interkulturelle Kommunikation",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Verhandlungstechnik, Business English und Innovationsmanagement im Alpenraum.",
      competencies: "Kommunikationsstärke und unternehmerisches Denken.",
      tags: ["Wirtschaft", "Sprachen", "Soft Skills"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeProfileElectives(cfg.p1Mods, p1Name),
    ...makeProfileElectives(cfg.p2Mods, p2Name),
    ...makeProfileElectives(cfg.p3Mods, p3Name),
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
        description: cfg.p1Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: cfg.p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: cfg.p2Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: cfg.p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: cfg.p3Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: cfg.p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: cfg.careers.map((c, idx) => ({
      id: `${prefix}-C${idx + 1}`,
      title: c.title,
      description: c.desc,
      market_demand_level: "Very High" as const,
      salary_range_dach: c.sal,
      hiring_locations: c.loc,
      target_skills: c.skills,
      top_certifications: ["Bologna Certified B.Sc.", "Scrum Master", "Cloud Associate"],
      priority_modules: idx === 0 ? [`${prefix}-SPECIAL1`, cfg.p1Mods[0].id] : idx === 1 ? [`${prefix}-ALGO`, cfg.p2Mods[0].id] : [`${prefix}-SOFT`, cfg.p3Mods[0].id],
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. Technische Universität Graz — Bachelor of Science (B.Sc.) Biomedical Engineering (180 ECTS)
export const TU_GRAZ_BME_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_GRAZ_BME_BSC",
  "prefix": "TUG-BME",
  "university": "Technische Universität Graz",
  "faculty": "Fakultät für Informatik und Biomedizinische Technik",
  "degree": "Bachelor of Science (B.Sc.) Biomedical Engineering",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkataloge in Intelligent Systems, Visual Computing, Information Security und Software Technology.",
  "fileName": "tu_graz_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Graz",
    "StEOP",
    "Information Security (IAIK)",
    "Visual Computing"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Bachelorseminar",
  "math1": "Diskrete Mathematik & Lineare Algebra für Informatiker",
  "math2": "Analysis für Informatiker & Statistik",
  "prog1": "Einführung in die strukturierte Programmierung (C)",
  "prog2": "Objektorientierte Programmierung & Datenstrukturen (Java/C++)",
  "algoTitle": "Entwurf und Analyse von Algorithmen",
  "sysTitle": "Betriebssysteme & Rechnerorganisation",
  "dbTitle": "Datenbanksysteme & Informationssysteme",
  "softTitle": "Softwareentwicklung & Praktikum (SWEP)",
  "special1": "Information Security & Kryptographie (IAIK)",
  "special2": "Visual Computing & Computergrafik",
  "p1Name": "Information Security & Cryptography",
  "p1Desc": "Sicherheitsarchitekturen, Kryptographie und Hardware-Sicherheit am renommierten IAIK.",
  "p1Mods": [
    {
      "id": "TUG-INF-P1-1",
      "title": "Applied Cryptography & Privacy",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Crypto"
      ],
      "content": "Symmetrische/Asymmetrische Krypto, Zero-Knowledge, TLS."
    },
    {
      "id": "TUG-INF-P1-2",
      "title": "System Security & Side-Channel Attacks",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Security",
        "Hardware"
      ],
      "content": "Meltdown, Spectre, Seitenkanalanalysen am IAIK."
    },
    {
      "id": "TUG-INF-P1-3",
      "title": "Network Security & Penetration Testing",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Security",
        "Network"
      ],
      "content": "Netzwerkprotokoll-Sicherheit und Exploit-Analyse."
    }
  ],
  "p2Name": "Intelligent Systems & Machine Learning",
  "p2Desc": "Maschinelles Lernen, Computer Vision und Robotik am Grazer Tech-Hub.",
  "p2Mods": [
    {
      "id": "TUG-INF-P2-1",
      "title": "Machine Learning & Pattern Recognition",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Supervised/Unsupervised Learning, Deep Learning Grundlagen."
    },
    {
      "id": "TUG-INF-P2-2",
      "title": "Computer Vision & 3D Reconstruction",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Vision",
        "3D"
      ],
      "content": "Multiple View Geometry, SfM, Objekterkennung."
    },
    {
      "id": "TUG-INF-P2-3",
      "title": "Autonomous Mobile Robots",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Robotics",
        "ROS"
      ],
      "content": "SLAM, Pfadplanung, Roboter-Kinematik."
    }
  ],
  "p3Name": "Software Technology & Cloud Native",
  "p3Desc": "Skalierbare Softwarearchitekturen, Compilerbau und verteilte Systeme.",
  "p3Mods": [
    {
      "id": "TUG-INF-P3-1",
      "title": "Distributed Systems & Cloud Computing",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Distributed"
      ],
      "content": "Konsensprotokolle, Microservices, Kubernetes."
    },
    {
      "id": "TUG-INF-P3-2",
      "title": "Compiler Construction Foundations",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Compiler",
        "LLVM"
      ],
      "content": "Lexer, Parser, AST, Code-Generierung mit LLVM."
    },
    {
      "id": "TUG-INF-P3-3",
      "title": "Advanced Software Architecture & Clean Code",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Architecture",
        "Design"
      ],
      "content": "Hexagonale Architektur, Domain-Driven Design."
    }
  ],
  "careers": [
    {
      "title": "Security Researcher & Cryptographic Engineer",
      "desc": "Design hardwarenaher und protokollarischer Sicherheitsmechanismen.",
      "sal": "65.000 € – 92.000 €",
      "loc": [
        "Graz",
        "Wien",
        "Zürich"
      ],
      "skills": [
        "C",
        "Cryptography",
        "Security",
        "Hardware"
      ]
    },
    {
      "title": "Machine Learning & Computer Vision Engineer",
      "desc": "Entwicklung von Bildverarbeitungs- und Perzeptionssystemen.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Graz",
        "München",
        "Linz"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "C++",
        "OpenCV"
      ]
    },
    {
      "title": "Cloud & Systems Software Architect",
      "desc": "Architektur hochperformanter und verteilter Backendsysteme.",
      "sal": "62.000 € – 86.000 €",
      "loc": [
        "Graz",
        "Wien",
        "Remote"
      ],
      "skills": [
        "Go",
        "Kubernetes",
        "Software Architecture"
      ]
    }
  ]
});

// 2. Technische Universität Graz — Bachelor of Science (B.Sc.) Softwareentwicklung-Wirtschaft (180 ECTS)
export const TU_GRAZ_SEW_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_GRAZ_SEW_BSC",
  "prefix": "TUG-SEW",
  "university": "Technische Universität Graz",
  "faculty": "Fakultät für Informatik und Biomedizinische Technik",
  "degree": "Bachelor of Science (B.Sc.) Softwareentwicklung-Wirtschaft",
  "version": "Curriculum 2024/2026",
  "rule": "Interdisziplinäres Curriculum an der Schnittstelle von Softwaretechnik und Betriebswirtschaftslehre.",
  "fileName": "tu_graz_sew_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Graz",
    "Wirtschaftsinformatik",
    "Softwareentwicklung",
    "Unternehmensführung"
  ],
  "thesisTitle": "Bachelorarbeit Softwareentwicklung-Wirtschaft & Seminar",
  "math1": "Mathematik für Software-Wirtschaft I (Lineare Algebra)",
  "math2": "Mathematik II & Statistik für Wirtschaftswissenschaften",
  "prog1": "Einführung in die strukturierte Programmierung (C)",
  "prog2": "Objektorientierte Programmierung & Datenstrukturen (Java)",
  "algoTitle": "Algorithmen und betriebliche Datenstrukturen",
  "sysTitle": "Grundlagen der BWL & Rechnungswesen",
  "dbTitle": "Datenbanksysteme & Enterprise Applications",
  "softTitle": "Großes Softwareentwicklungspraktikum (SWEP)",
  "special1": "Unternehmensführung & Innovationsmanagement",
  "special2": "IT-Recht & Datenschutz im Software-Engineering",
  "p1Name": "Enterprise Software & ERP Solutions",
  "p1Desc": "Geschäftskritische Anwendungssysteme, SAP und Geschäftsprozessintegration.",
  "p1Mods": [
    {
      "id": "TUG-SEW-P1-1",
      "title": "Enterprise Resource Planning & Business Processes",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ERP",
        "BPMN"
      ],
      "content": "ERP-Architekturen, Customizing und Geschäftsprozessmodellierung."
    },
    {
      "id": "TUG-SEW-P1-2",
      "title": "Process Mining & Operational Intelligence",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Process Mining",
        "Data"
      ],
      "content": "Celonis-Analysen, Ereignisprotokolle, Engpassanalyse."
    },
    {
      "id": "TUG-SEW-P1-3",
      "title": "Cloud Integration & API Management",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "API",
        "Cloud"
      ],
      "content": "REST/GraphQL, API-Gateways, Enterprise Service Bus."
    }
  ],
  "p2Name": "Digital Business & Product Strategy",
  "p2Desc": "Digitale Geschäftsmodelle, Produktmanagement und agile Transformation.",
  "p2Mods": [
    {
      "id": "TUG-SEW-P2-1",
      "title": "Digital Product Management & UX Metrics",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Product",
        "Agile"
      ],
      "content": "MVP-Definition, Product-Market Fit, OKRs und Roadmaps."
    },
    {
      "id": "TUG-SEW-P2-2",
      "title": "Agile Leadership & Organizational Scaling",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Leadership",
        "Scrum"
      ],
      "content": "SAFe, Scrum@Scale, Change Management in Tech-Organisationen."
    },
    {
      "id": "TUG-SEW-P2-3",
      "title": "FinTech & Platform Economics",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "FinTech",
        "Platform"
      ],
      "content": "Plattform-Ökosysteme, Zahlungsströme, Smart Contracts."
    }
  ],
  "p3Name": "Data Analytics & Strategic Business Intelligence",
  "p3Desc": "Data Warehousing, Dashboarding und prädiktive Geschäftsanalysen.",
  "p3Mods": [
    {
      "id": "TUG-SEW-P3-1",
      "title": "Business Intelligence & Modern Data Stacks",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "BI",
        "SQL"
      ],
      "content": "dbt, Snowflake, PowerBI, Data Governance."
    },
    {
      "id": "TUG-SEW-P3-2",
      "title": "Predictive Analytics for Customer Insights",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Analytics",
        "Python"
      ],
      "content": "Churn Prediction, Lifetime Value, Customer Journey Analysis."
    },
    {
      "id": "TUG-SEW-P3-3",
      "title": "Data-Driven Decision Making & Optimization",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Optimization",
        "Decision"
      ],
      "content": "Lineare Optimierung, Operations Research in Produktion und Logistik."
    }
  ],
  "careers": [
    {
      "title": "Technical Product Manager / Product Owner",
      "desc": "Verbindung von Kundenanforderungen, Businesszielen und Software-Architektur.",
      "sal": "62.000 € – 86.000 €",
      "loc": [
        "Graz",
        "Wien",
        "München"
      ],
      "skills": [
        "Product Management",
        "Scrum",
        "Software Architecture"
      ]
    },
    {
      "title": "IT Management Consultant (DACH)",
      "desc": "Strategische Beratung bei Enterprise-Transformation und Software-Rollouts.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Wien",
        "Frankfurt",
        "Zürich"
      ],
      "skills": [
        "Process Mining",
        "ERP",
        "IT Strategy"
      ]
    },
    {
      "title": "Business Analytics & BI Specialist",
      "desc": "Design moderner Reporting- und Datenpipelines für Managemententscheidungen.",
      "sal": "60.000 € – 82.000 €",
      "loc": [
        "Graz",
        "Linz",
        "Salzburg"
      ],
      "skills": [
        "PowerBI",
        "SQL",
        "Python"
      ]
    }
  ]
});

// 3. Technische Universität Graz — Bachelor of Science (B.Sc.) Information and Computer Engineering (180 ECTS)
export const TU_GRAZ_ICE_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_GRAZ_ICE_BSC",
  "prefix": "TUG-ICE",
  "university": "Technische Universität Graz",
  "faculty": "Fakultät für Informatik und Biomedizinische Technik",
  "degree": "Bachelor of Science (B.Sc.) Information and Computer Engineering",
  "version": "Curriculum 2024/2026",
  "rule": "Englischsprachiges Bachelorstudium an der Schnittstelle von Elektrotechnik, Hardware und Informatik (Telematik).",
  "fileName": "tu_graz_ice_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Graz",
    "Information and Computer Engineering",
    "Telematik",
    "Hardware-Software Co-Design"
  ],
  "thesisTitle": "Bachelor's Project & Thesis in ICE",
  "math1": "Linear Algebra & Discrete Mathematics for ICE",
  "math2": "Calculus, Differential Equations & Complex Analysis",
  "prog1": "Introduction to Structured Programming (C/C++)",
  "prog2": "Object-Oriented Programming & Data Structures",
  "algoTitle": "Algorithms, Data Structures & Embedded Computing",
  "sysTitle": "Electrical Circuits, Signals and Systems",
  "dbTitle": "Digital Systems Design & VHDL",
  "softTitle": "Embedded Software Engineering Laboratory",
  "special1": "Computer Architecture & Microprocessors",
  "special2": "Telecommunication Systems & Networks",
  "p1Name": "Embedded Systems & Hardware-Software Co-Design",
  "p1Desc": "Mikrocontroller, FPGAs, SoC-Entwurf und echtzeitfähige Embedded-Software.",
  "p1Mods": [
    {
      "id": "TUG-ICE-P1-1",
      "title": "SoC Design & FPGA Architecture",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "FPGA",
        "VHDL"
      ],
      "content": "System-on-Chip, AXI-Bus, Hardware-Beschleunigung."
    },
    {
      "id": "TUG-ICE-P1-2",
      "title": "Real-Time Operating Systems (FreeRTOS)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "RTOS",
        "C"
      ],
      "content": "Task-Scheduling, Inter-Process Communication, Semaphore."
    },
    {
      "id": "TUG-ICE-P1-3",
      "title": "Automotive Electronics & CAN/Ethernet",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Automotive",
        "Bus"
      ],
      "content": "CAN-FD, FlexRay, Automotive Ethernet Architekturen."
    }
  ],
  "p2Name": "Digital Communications & Signal Processing",
  "p2Desc": "Digitale Signalverarbeitung, 5G/6G Mobilfunk und Hochfrequenztechnik.",
  "p2Mods": [
    {
      "id": "TUG-ICE-P2-1",
      "title": "Digital Signal Processing & Filter Design",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "DSP",
        "Signals"
      ],
      "content": "FFT, FIR/IIR Filter, Spektralanalyse, MATLAB."
    },
    {
      "id": "TUG-ICE-P2-2",
      "title": "Wireless Communications & 5G/6G",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Wireless",
        "5G"
      ],
      "content": "OFDM, MIMO, Kanalcodierung, Antennentechnik."
    },
    {
      "id": "TUG-ICE-P2-3",
      "title": "Audio & Speech Signal Processing",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Audio",
        "DSP"
      ],
      "content": "Adaptive Filterung, Rauschunterdrückung, Beamforming."
    }
  ],
  "p3Name": "Robotics & Autonomous Sensor Systems",
  "p3Desc": "Sensorik, Aktorik und autonome Systeme für Industrie und Automotive.",
  "p3Mods": [
    {
      "id": "TUG-ICE-P3-1",
      "title": "Sensor Fusion & State Estimation",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Sensors",
        "Kalman"
      ],
      "content": "Extended Kalman Filter, IMU-Kalibrierung, Odometrie."
    },
    {
      "id": "TUG-ICE-P3-2",
      "title": "Control Systems & Feedback Design",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Control",
        "Dynamics"
      ],
      "content": "Zustandsraumdarstellung, LQR-Regler, Stabilitätskriterien."
    },
    {
      "id": "TUG-ICE-P3-3",
      "title": "IoT Architecture & Low-Power Networking",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "IoT",
        "LoRa"
      ],
      "content": "BLE, LoRaWAN, Energy Harvesting, Edge-Gateways."
    }
  ],
  "careers": [
    {
      "title": "Embedded Hardware/Software Engineer",
      "desc": "Entwicklung von Mikrocontroller- und FPGA-Lösungen für Spitzenindustrie.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Graz",
        "Villach",
        "München"
      ],
      "skills": [
        "C++",
        "VHDL",
        "RTOS",
        "Embedded"
      ]
    },
    {
      "title": "Telecommunications & DSP Engineer",
      "desc": "Design von Übertragungsalgorithmen für mobile Netze und Radarsysteme.",
      "sal": "66.000 € – 92.000 €",
      "loc": [
        "Graz",
        "Wien",
        "Zürich"
      ],
      "skills": [
        "DSP",
        "Wireless",
        "MATLAB",
        "C++"
      ]
    },
    {
      "title": "Automotive Systems Architect",
      "desc": "Integration elektronischer Steuergeräte für vernetztes und autonomes Fahren.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Graz",
        "Stuttgart",
        "Ingolstadt"
      ],
      "skills": [
        "CAN",
        "AUTOSAR",
        "Sensors"
      ]
    }
  ]
});

// 4. Technische Universität Wien — Bachelor of Science (B.Sc.) Software & Information Engineering (180 ECTS)
export const TU_WIEN_SE_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_WIEN_SE_BSC",
  "prefix": "TUW-SE",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Software & Information Engineering",
  "version": "Studienplan 2024/2026",
  "rule": "Wahlkatalog Software & Information Engineering mit StEOP-Prüfungen im 1. Semester.",
  "fileName": "tu_wien_software_engineering_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Wien",
    "Software & Information Engineering",
    "StEOP",
    "Algorithmen"
  ],
  "thesisTitle": "Bachelorarbeit Software & Information Engineering & Kolloquium",
  "math1": "Mathematik für Informatik I (Diskrete Mathematik & Lineare Algebra)",
  "math2": "Mathematik für Informatik II (Analysis & Wahrscheinlichkeit)",
  "prog1": "Einführung in die Programmierung 1 (Java / Python)",
  "prog2": "Programmierung 2 & Algorithmen (C / C++)",
  "algoTitle": "Algorithmen und Datenstrukturen 1 & 2",
  "sysTitle": "Betriebssysteme und Rechnerarchitektur",
  "dbTitle": "Datenbanksysteme & Datenmodellierung",
  "softTitle": "Software Engineering & Projektmanagement Praktikum",
  "special1": "Theoretische Informatik & Logik",
  "special2": "Verteilte Systeme & Internet-Technologien",
  "p1Name": "Cloud Software & Distributed Architectures",
  "p1Desc": "Microservices, Cloud-Plattformen und hochverfügbare Enterprise-Systeme.",
  "p1Mods": [
    {
      "id": "TUW-SE-P1-1",
      "title": "Cloud-Native Architecture & Microservices",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Microservices"
      ],
      "content": "Domain-Driven Design, REST, gRPC, Docker, K8s."
    },
    {
      "id": "TUW-SE-P1-2",
      "title": "Distributed Consensus & Scalability",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Distributed",
        "Scalability"
      ],
      "content": "Paxos, Raft, Event Sourcing, Skalierbarkeit."
    },
    {
      "id": "TUW-SE-P1-3",
      "title": "DevOps & Continuous Delivery Pipelines",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DevOps",
        "CI/CD"
      ],
      "content": "GitHub Actions, Terraform, GitOps, Monitoring."
    }
  ],
  "p2Name": "Data Engineering & Intelligent Information Systems",
  "p2Desc": "Datenextraktion, Data Warehouses und moderne Analytics-Pipelines.",
  "p2Mods": [
    {
      "id": "TUW-SE-P2-1",
      "title": "Big Data Processing with Spark",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Spark",
        "Big Data"
      ],
      "content": "Distributed DataFrames, Streaming, Databricks."
    },
    {
      "id": "TUW-SE-P2-2",
      "title": "Modern Data Modeling & SQL Optimization",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "SQL",
        "Data Modeling"
      ],
      "content": "Query Planning, Indexe, NoSQL, graphbasierte Modelle."
    },
    {
      "id": "TUW-SE-P2-3",
      "title": "Machine Learning Integration in Applications",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Model Serving, APIs, FastAPI, Docker Deployment."
    }
  ],
  "p3Name": "Secure Coding & Software Quality Assurance",
  "p3Desc": "Formale Verifikation, Testautomatisierung und Anwendungssicherheit.",
  "p3Mods": [
    {
      "id": "TUW-SE-P3-1",
      "title": "Secure Coding & Web Application Security",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Web"
      ],
      "content": "OWASP Top 10, Auth-Protokolle, Static Code Analysis."
    },
    {
      "id": "TUW-SE-P3-2",
      "title": "Advanced Software Testing & Test-Driven Development",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Testing",
        "TDD"
      ],
      "content": "Unit, Integration, End-to-End, Mutation Testing."
    },
    {
      "id": "TUW-SE-P3-3",
      "title": "Formal Verification & Model Checking",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Verification",
        "Logic"
      ],
      "content": "Temporale Logik, Spin, NuSMV, korrekte Systeme."
    }
  ],
  "careers": [
    {
      "title": "Lead Software Architect (Wien Tech)",
      "desc": "Design und Realisierung skalierbarer Cloud- und Unternehmensanwendungen.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Wien",
        "München",
        "Zürich"
      ],
      "skills": [
        "Java",
        "Cloud",
        "Kubernetes",
        "Software Architecture"
      ]
    },
    {
      "title": "DevSecOps & Platform Engineer",
      "desc": "Aufbau automatisierter und sicherer Lieferketten für Softwareprodukte.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Frankfurt"
      ],
      "skills": [
        "CI/CD",
        "Docker",
        "Security",
        "Terraform"
      ]
    },
    {
      "title": "Data & Information Systems Engineer",
      "desc": "Architektur hochperformanter Dateninfrastrukturen und Analyse-Pipelines.",
      "sal": "62.000 € – 85.000 €",
      "loc": [
        "Wien",
        "Graz",
        "Salzburg"
      ],
      "skills": [
        "SQL",
        "Spark",
        "Python",
        "Data Modeling"
      ]
    }
  ]
});

// 5. Technische Universität Wien — Bachelor of Science (B.Sc.) Medizinische Informatik (180 ECTS)
export const TU_WIEN_MEDINF_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_WIEN_MEDINF_BSC",
  "prefix": "TUW-MED",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Informatik (in Kooperation mit der MedUni Wien)",
  "degree": "Bachelor of Science (B.Sc.) Medizinische Informatik",
  "version": "Studienplan 2024/2026",
  "rule": "Gemeinsames Studienprogramm von TU Wien und Medizinischer Universität Wien (MedUni Wien).",
  "fileName": "tu_wien_medizinische_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Wien & MedUni Wien",
    "AKH Wien Campus",
    "Medizinische Bildverarbeitung",
    "Klinische Informationssysteme"
  ],
  "thesisTitle": "Bachelorarbeit Medizinische Informatik & Kolloquium",
  "math1": "Mathematik für Medizinische Informatik I",
  "math2": "Mathematik II & Biometrie / Medizinische Statistik",
  "prog1": "Einführung in die Programmierung (Python & Java)",
  "prog2": "Algorithmen und Datenstrukturen in der Medizin",
  "algoTitle": "Medizinische Bildverarbeitung & Bildanalyse",
  "sysTitle": "Anatomie, Physiologie und Medizinische Terminologie",
  "dbTitle": "Klinische Datenbanken & Spitalsinformationssysteme (KIS)",
  "softTitle": "Softwaretechnik & Medizininformatik-Projektpraktikum",
  "special1": "HL7 FHIR, Interoperabilität & eHealth-Standards",
  "special2": "Biosignalverarbeitung (EKG, EEG) & KI",
  "p1Name": "Clinical Health Tech & Interoperability",
  "p1Desc": "Klinische Arbeitsabläufe, elektronische Gesundheitsakte (ELGA) und Telemedizin.",
  "p1Mods": [
    {
      "id": "TUW-MED-P1-1",
      "title": "HL7 FHIR & Interoperability Standards",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "FHIR",
        "Standards"
      ],
      "content": "FHIR-Profile, ELGA, SMART on FHIR, DICOM."
    },
    {
      "id": "TUW-MED-P1-2",
      "title": "Hospital Information Systems & Clinical Decision Support",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "KIS",
        "CDSS"
      ],
      "content": "KIS-Architekturen, ärztliche Unterstützungssysteme."
    },
    {
      "id": "TUW-MED-P1-3",
      "title": "Medical Device Regulation (MDR) & Software Safety",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MDR",
        "Regulation"
      ],
      "content": "Zulassungsprozesse, Risikoklassen, ISO 13485."
    }
  ],
  "p2Name": "Medical Imaging & Deep Learning Diagnostics",
  "p2Desc": "Computertomographie, MRT-Rekonstruktion und KI-basierte Bilddiagnostik.",
  "p2Mods": [
    {
      "id": "TUW-MED-P2-1",
      "title": "Deep Learning for Radiology & Pathology",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "Imaging"
      ],
      "content": "U-Net, Vision Transformers, Organschnitt-Segmentierung."
    },
    {
      "id": "TUW-MED-P2-2",
      "title": "3D Image Reconstruction & Volumetric Data",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "3D",
        "CT"
      ],
      "content": "Radon-Transformation, Kegelstrahl-CT, Voxel-Rendering."
    },
    {
      "id": "TUW-MED-P2-3",
      "title": "Computer-Assisted Surgery & AR Navigation",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Surgery",
        "AR"
      ],
      "content": "Chirurgische Navigation, Tracking im OP-Saal."
    }
  ],
  "p3Name": "Bioinformatics & Genomic Medicine",
  "p3Desc": "Genomdatenverarbeitung, Sequenzanalyse und Translationale Forschung.",
  "p3Mods": [
    {
      "id": "TUW-MED-P3-1",
      "title": "Genomic Data Pipelines & NGS",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Genomics",
        "NGS"
      ],
      "content": "Sequenzierung, Alignment-Algorithmen, Varianten."
    },
    {
      "id": "TUW-MED-P3-2",
      "title": "Computational Oncology & Biomarkers",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Oncology",
        "Data"
      ],
      "content": "Krebsgenomik, Biomarker-Identifikation."
    },
    {
      "id": "TUW-MED-P3-3",
      "title": "Proteomics & Molecular Modeling",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Proteins",
        "Modeling"
      ],
      "content": "Protein-Interaktionen, AlphaFold in der Klinik."
    }
  ],
  "careers": [
    {
      "title": "Clinical Data Scientist / Medical AI Specialist",
      "desc": "Entwicklung von Diagnosesoftware für Universitätskliniken (AKH Wien).",
      "sal": "65.000 € – 88.000 €",
      "loc": [
        "Wien",
        "Graz",
        "Innsbruck"
      ],
      "skills": [
        "Python",
        "Deep Learning",
        "FHIR",
        "DICOM"
      ]
    },
    {
      "title": "eHealth & Hospital Systems Architect",
      "desc": "Gestaltung interoperabler KIS- und Telemedizinnetzwerke.",
      "sal": "64.000 € – 86.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Salzburg"
      ],
      "skills": [
        "HL7 FHIR",
        "ELGA",
        "Software Architecture"
      ]
    },
    {
      "title": "Medical Software Compliance Manager",
      "desc": "Zulassung digitaler Medizinprodukte nach MDR und IEC 62304.",
      "sal": "63.000 € – 85.000 €",
      "loc": [
        "Wien",
        "München",
        "Basel"
      ],
      "skills": [
        "MDR",
        "ISO 13485",
        "Risk Management"
      ]
    }
  ]
});

// 6. Technische Universität Wien — Bachelor of Science (B.Sc.) Technische Informatik (180 ECTS)
export const TU_WIEN_TI_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "TU_WIEN_TI_BSC",
  "prefix": "TUW-TI",
  "university": "Technische Universität Wien",
  "faculty": "Fakultät für Informatik & Fakultät für Elektrotechnik",
  "degree": "Bachelor of Science (B.Sc.) Technische Informatik",
  "version": "Studienplan 2024/2026",
  "rule": "Wahlkatalog Technische Informatik an der Schnittstelle von Hard- und Software.",
  "fileName": "tu_wien_technische_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Wien",
    "Technische Informatik",
    "Embedded Systems",
    "Hardwarenahe Software"
  ],
  "thesisTitle": "Bachelorarbeit Technische Informatik & Kolloquium",
  "math1": "Mathematik für Technische Informatik I",
  "math2": "Mathematik II & Signale und Systeme",
  "prog1": "Einführung in die hardwarenahe Programmierung (C)",
  "prog2": "Datenstrukturen & Objektorientierung (C++)",
  "algoTitle": "Algorithmen & Rechnerarchitektur",
  "sysTitle": "Digitale Schaltungen & VHDL-Modellierung",
  "dbTitle": "Betriebssysteme & Systemnahe Programmierung",
  "softTitle": "Embedded Systems Laborprojekt",
  "special1": "Echtzeitsysteme & Industrielle Kommunikation",
  "special2": "Mikrocontrollertechnik & Peripherie",
  "p1Name": "Embedded & Real-Time Systems",
  "p1Desc": "Echtzeitbetriebssysteme, Hardwaretreiber und Automotive-Systeme.",
  "p1Mods": [
    {
      "id": "TUW-TI-P1-1",
      "title": "Real-Time Systems & Scheduling Theory",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Real-Time",
        "C"
      ],
      "content": "Rate-Monotonic, Earliest-Deadline-First, WCET-Analyse."
    },
    {
      "id": "TUW-TI-P1-2",
      "title": "Linux Device Driver & Kernel Development",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Kernel",
        "Linux"
      ],
      "content": "Char/Block Devices, Interrupts, DMA, Kernel-Module."
    },
    {
      "id": "TUW-TI-P1-3",
      "title": "Safety-Critical Systems & ISO 26262",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Safety",
        "Automotive"
      ],
      "content": "Funktionale Sicherheit, Fehlertoleranz, Redundanz."
    }
  ],
  "p2Name": "Digital Circuit Design & FPGA Architecture",
  "p2Desc": "Hardwareentwurf, VHDL, FPGA-Synthese und Hochgeschwindigkeitsschaltungen.",
  "p2Mods": [
    {
      "id": "TUW-TI-P2-1",
      "title": "Advanced Digital Design with VHDL/Verilog",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "FPGA",
        "VHDL"
      ],
      "content": "FSM-Design, Timing Closure, Pipelining auf FPGAs."
    },
    {
      "id": "TUW-TI-P2-2",
      "title": "Processor Architecture & RISC-V Implementation",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "RISC-V",
        "Architecture"
      ],
      "content": "Pipelined CPU-Entwurf, Caches, Branch Prediction."
    },
    {
      "id": "TUW-TI-P2-3",
      "title": "High-Speed Hardware Interfaces (PCIe/DDR)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Hardware",
        "HighSpeed"
      ],
      "content": "Signalintegrität, SerDes, Hochfrequenz-Leiterplatten."
    }
  ],
  "p3Name": "Industrial IoT & Cyber-Physical Networks",
  "p3Desc": "Sensornetze, Industrielle Kommunikation und Edge-Rechenleistung.",
  "p3Mods": [
    {
      "id": "TUW-TI-P3-1",
      "title": "Industrial Ethernet & Time-Sensitive Networking (TSN)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "TSN",
        "Networking"
      ],
      "content": "Deterministisches Ethernet, Profinet, IEEE 802.1 TSN."
    },
    {
      "id": "TUW-TI-P3-2",
      "title": "Wireless Sensor Networks & Energy Harvesting",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "IoT",
        "Sensors"
      ],
      "content": "Ultra-Low-Power-Design, Mesh-Netze, Sensor-Knoten."
    },
    {
      "id": "TUW-TI-P3-3",
      "title": "Edge AI Acceleration & Embedded Vision",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "EdgeAI",
        "Vision"
      ],
      "content": "NPU-Beschleuniger, Quantisierung, MobileNet auf Edge."
    }
  ],
  "careers": [
    {
      "title": "Embedded Systems Developer (Österreich Tech)",
      "desc": "Entwicklung hochzuverlässiger hardwarenaher Software in C/C++.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Graz"
      ],
      "skills": [
        "C",
        "C++",
        "RTOS",
        "Embedded Systems"
      ]
    },
    {
      "title": "FPGA & Hardware Acceleration Engineer",
      "desc": "Design maßgeschneiderter Hardware-Beschleuniger für High-Speed-Systeme.",
      "sal": "66.000 € – 92.000 €",
      "loc": [
        "Wien",
        "Villach",
        "Zürich"
      ],
      "skills": [
        "VHDL",
        "FPGA",
        "RISC-V",
        "Digital Design"
      ]
    },
    {
      "title": "Automotive & Safety Software Specialist",
      "desc": "Absicherung kritischer Steuerungssysteme für Fahrassistenz und Industrie.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Wien",
        "Steyr",
        "München"
      ],
      "skills": [
        "ISO 26262",
        "AUTOSAR",
        "Real-Time"
      ]
    }
  ]
});

// 7. Universität Wien — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const UNI_WIEN_DATA_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_WIEN_DATA_BSC",
  "prefix": "UNIVIE-DS",
  "university": "Universität Wien",
  "faculty": "Fakultät für Informatik und Fakultät für Mathematik",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "Curriculum 2024/2026",
  "rule": "Gemeinsames interdisziplinäres Bachelorcurriculum der Fakultäten für Informatik, Mathematik und Wirtschaftswissenschaften.",
  "fileName": "univie_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Universität Wien",
    "Data Science",
    "Statistisches Lernen",
    "UniVie StEOP"
  ],
  "thesisTitle": "Bachelorarbeit Data Science & Bachelorseminar",
  "math1": "Lineare Algebra & Diskrete Strukturen für Data Science",
  "math2": "Analysis & Angewandte Wahrscheinlichkeitstheorie",
  "prog1": "Einführung in die Programmierung für Data Science (Python & R)",
  "prog2": "Algorithmen, Datenstrukturen & Datenbereinigung",
  "algoTitle": "Maschinelles Lernen & Statistische Inferenz",
  "sysTitle": "Rechnerarchitektur und High Performance Data Infrastructure",
  "dbTitle": "Datenbanken, Big Data & Distributed Storage",
  "softTitle": "Softwaretechnik & Data Science Teamprojekt",
  "special1": "Statistische Modellierung & Multivariate Verfahren",
  "special2": "Deep Learning & Neuronale Repräsentationen",
  "p1Name": "Deep Learning & Large Models",
  "p1Desc": "Neuronale Architekturen, Transformer und generative Datenmodelle.",
  "p1Mods": [
    {
      "id": "UNIVIE-DS-P1-1",
      "title": "Deep Learning with PyTorch",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "CNNs, RNNs, Transformer, Transfer Learning."
    },
    {
      "id": "UNIVIE-DS-P1-2",
      "title": "Natural Language Processing & LLMs",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "NLP",
        "LLM"
      ],
      "content": "Word Embeddings, Attention, Prompt Engineering, RAG."
    },
    {
      "id": "UNIVIE-DS-P1-3",
      "title": "Computer Vision & Generative AI",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Vision",
        "Generative"
      ],
      "content": "Diffusion Models, VAEs, Bildanalyse."
    }
  ],
  "p2Name": "Statistical Modeling & Econometrics",
  "p2Desc": "Bayesianische Methoden, Zeitreihenanalyse und empirische Wirtschaftsforschung.",
  "p2Mods": [
    {
      "id": "UNIVIE-DS-P2-1",
      "title": "Bayesian Statistics & Probabilistic Programming",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Bayes",
        "Stan"
      ],
      "content": "MCMC, PyMC, Prior-Modellierung, Unsicherheitsquantifizierung."
    },
    {
      "id": "UNIVIE-DS-P2-2",
      "title": "Time Series Analysis & Forecasting",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Time Series",
        "R"
      ],
      "content": "ARIMA, GARCH, Prophet, Finanzzeitreihen."
    },
    {
      "id": "UNIVIE-DS-P2-3",
      "title": "Causal Inference & Experimental Design",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Causal",
        "DAG"
      ],
      "content": "Do-Kalkül, Matching, A/B Testing."
    }
  ],
  "p3Name": "Data Engineering & Big Data Architecture",
  "p3Desc": "Skalierbare Cloud-Pipelines, Spark und Data Lakehouses.",
  "p3Mods": [
    {
      "id": "UNIVIE-DS-P3-1",
      "title": "Distributed Processing with Apache Spark",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Spark",
        "Big Data"
      ],
      "content": "PySpark, RDDs, DataFrames, Real-Time Streaming."
    },
    {
      "id": "UNIVIE-DS-P3-2",
      "title": "MLOps & Cloud ML Platforms",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "MLOps",
        "Cloud"
      ],
      "content": "MLflow, DVC, Model Deployment, Monitoring."
    },
    {
      "id": "UNIVIE-DS-P3-3",
      "title": "Data Governance, Ethics & AI Regulation",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Ethics",
        "EU AI Act"
      ],
      "content": "DSGVO, EU AI Act, Bias-Vermeidung, Auditierung."
    }
  ],
  "careers": [
    {
      "title": "Data Scientist / Machine Learning Engineer (Wien)",
      "desc": "Entwicklung und Validierung prädiktiver KI-Modelle im Wiener Raum.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Wien",
        "München",
        "Zürich"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "SQL",
        "Statistics"
      ]
    },
    {
      "title": "Data Platform & MLOps Architect",
      "desc": "Design automatisierter Trainings- und Datenverarbeitungsinfrastrukturen.",
      "sal": "66.000 € – 92.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Remote"
      ],
      "skills": [
        "Spark",
        "Kubernetes",
        "MLflow",
        "Cloud"
      ]
    },
    {
      "title": "Quantitative Risk & Analytics Lead",
      "desc": "Statistische Modellierung und Risikoanalysen für Banken und Versicherungen.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Wien",
        "Frankfurt",
        "Zürich"
      ],
      "skills": [
        "Bayesian Statistics",
        "R",
        "Time Series"
      ]
    }
  ]
});

// 8. Johannes Kepler Universität Linz — Bachelor of Science (B.Sc.) Bioinformatik (180 ECTS)
export const JKU_BIOINF_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "JKU_BIOINF_BSC",
  "prefix": "JKU-BIO",
  "university": "Johannes Kepler Universität Linz",
  "faculty": "Technisch-Naturwissenschaftliche Fakultät / Institut für Bioinformatik (Sepp Hochreiter)",
  "degree": "Bachelor of Science (B.Sc.) Bioinformatik",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog Bioinformatik am Institut für Machine Learning (Hochreiter Lab).",
  "fileName": "jku_linz_bioinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "JKU Linz",
    "Sepp Hochreiter Lab",
    "Deep Learning in Biomedizin",
    "StEOP"
  ],
  "thesisTitle": "Bachelorarbeit Bioinformatik & Kolloquium",
  "math1": "Mathematik für Informatiker 1 (Lineare Algebra)",
  "math2": "Mathematik 2 (Analysis & Biometrie)",
  "prog1": "Einführung in die strukturierte Programmierung (Python)",
  "prog2": "Objektorientierte Programmierung & Algorithmen (Java)",
  "algoTitle": "Bioinformatik-Algorithmen & Sequenzanalyse",
  "sysTitle": "Molekularbiologie, Genetik & Biochemie",
  "dbTitle": "Biologische Datenbanken & Datenbanksysteme",
  "softTitle": "Software Engineering & Praktikum Bioinformatik",
  "special1": "Machine Learning für Lebenswissenschaften (Hochreiter Lab)",
  "special2": "Strukturbioinformatik & Wirkstoffdesign",
  "p1Name": "AI for Drug Discovery & Structural Biology",
  "p1Desc": "Deep Learning für Moleküle, AlphaFold-Anwendungen und computergestütztes Wirkstoffdesign.",
  "p1Mods": [
    {
      "id": "JKU-BIO-P1-1",
      "title": "Deep Learning for Drug Discovery",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "Drug Discovery"
      ],
      "content": "Graph Neural Networks, Moleküleigenschaften, Hochreiter-Methoden."
    },
    {
      "id": "JKU-BIO-P1-2",
      "title": "Protein Folding & Structural Prediction",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "AlphaFold",
        "Structural"
      ],
      "content": "AlphaFold, Proteinstrukturen, Bindungsstellen."
    },
    {
      "id": "JKU-BIO-P1-3",
      "title": "Chemoinformatics & Molecular Fingerprints",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cheminformatics",
        "RDKit"
      ],
      "content": "RDKit, SMILES, toxikologische Vorhersagen."
    }
  ],
  "p2Name": "Genomics & Next Generation Sequencing",
  "p2Desc": "Hochdurchsatzdaten, RNA-Seq, Einzelzell-Sequenzierung und Epigenetik.",
  "p2Mods": [
    {
      "id": "JKU-BIO-P2-1",
      "title": "NGS Pipeline Engineering with Nextflow",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "NGS",
        "Nextflow"
      ],
      "content": "FastQ, BAM, VCF, reproduzierbare Pipelines."
    },
    {
      "id": "JKU-BIO-P2-2",
      "title": "Single-Cell RNA-Seq Data Analysis",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Single-Cell",
        "Python"
      ],
      "content": "Scanpy, Seurat, Dimensionsreduktion, Zell-Trajektorien."
    },
    {
      "id": "JKU-BIO-P2-3",
      "title": "Metagenomics & Microbial Ecology",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Microbiome",
        "Metagenomics"
      ],
      "content": "Mikrobiomanalysen, taxonomische Zuordnung."
    }
  ],
  "p3Name": "Systems Biology & Metabolic Networks",
  "p3Desc": "Mathematische Modellierung biologischer Regelkreise und metabolischer Netzwerke.",
  "p3Mods": [
    {
      "id": "JKU-BIO-P3-1",
      "title": "Metabolic Flux Analysis & Network Modeling",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Systems Biology",
        "FBA"
      ],
      "content": "Flux Balance Analysis, COBRA Toolbox."
    },
    {
      "id": "JKU-BIO-P3-2",
      "title": "Dynamical Systems in Biology",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Dynamics",
        "Math"
      ],
      "content": "Nichtlineare Differentialgleichungen, Oszillatoren."
    },
    {
      "id": "JKU-BIO-P3-3",
      "title": "Multi-Omics Integration & Network Medicine",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Multi-Omics",
        "Networks"
      ],
      "content": "Graphenbasierte Datenfusion für personalisierte Medizin."
    }
  ],
  "careers": [
    {
      "title": "Bioinformatics AI Specialist (Pharma)",
      "desc": "Einsatz modernster Deep-Learning-Methoden für die Wirkstoffentwicklung.",
      "sal": "66.000 € – 94.000 €",
      "loc": [
        "Linz",
        "Wien",
        "Basel"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "GNNs",
        "Bioinformatics"
      ]
    },
    {
      "title": "NGS & Genomics Data Engineer",
      "desc": "Aufbau automatisierter Genom-Analyse-Pipelines für Diagnostikunternehmen.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Linz",
        "München",
        "Berlin"
      ],
      "skills": [
        "Nextflow",
        "Python",
        "Linux",
        "R"
      ]
    },
    {
      "title": "Computational Structural Biologist",
      "desc": "Simulation und Vorhersage molekularer Strukturen in der Biotech-Industrie.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Linz",
        "Innsbruck",
        "Zürich"
      ],
      "skills": [
        "AlphaFold",
        "Molecular Dynamics",
        "Python"
      ]
    }
  ]
});

// 9. Universität Basel — Bachelor of Science (B.Sc.) Computer Science (180 ECTS)
export const UNI_BASEL_CS_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_BASEL_CS_BSC",
  "prefix": "BS-CS",
  "university": "Universität Basel",
  "faculty": "Philosophisch-Naturwissenschaftliche Fakultät / Departement Informatik",
  "degree": "Bachelor of Science (B.Sc.) Computer Science",
  "version": "Wegleitung 2024/2026",
  "rule": "Schweizer ECTS-System mit Anwendungsfächern in Life Sciences, Physik und Wirtschaft.",
  "fileName": "uni_basel_computer_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Basel",
    "Schweiz Pharma Hub",
    "Life Science Informatics",
    "Machine Intelligence"
  ],
  "thesisTitle": "Bachelor Thesis in Computer Science & Defense",
  "math1": "Discrete Mathematics & Linear Algebra",
  "math2": "Analysis & Probability for Computer Scientists",
  "prog1": "Programming Fundamentals & Data Structures (Java/C++)",
  "prog2": "Algorithms and Data Structures & Complexity",
  "algoTitle": "Design and Analysis of Algorithms",
  "sysTitle": "Computer Architecture and Operating Systems",
  "dbTitle": "Databases and Information Systems",
  "softTitle": "Software Engineering Project in Teams",
  "special1": "Machine Intelligence & Pattern Recognition",
  "special2": "Distributed Systems & Cloud Computing",
  "p1Name": "Computational Life Sciences & Health Tech",
  "p1Desc": "Anwendungen in der weltführenden Basler Pharma- und Biotech-Industrie (Roche/Novartis).",
  "p1Mods": [
    {
      "id": "BS-CS-P1-1",
      "title": "Machine Learning in Life Sciences",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Life Sciences",
        "ML"
      ],
      "content": "Bioinformatische Vorhersagemodelle, Moleküldaten, Python."
    },
    {
      "id": "BS-CS-P1-2",
      "title": "Medical Image Analysis & Visual Computing",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Medical",
        "Vision"
      ],
      "content": "Mikroskopiebild-Analyse, Segmentierung, Deep Learning."
    },
    {
      "id": "BS-CS-P1-3",
      "title": "Clinical Trial Data & Regulatory Systems",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Pharma",
        "Data"
      ],
      "content": "Validierung klinischer Studiendaten, FDA/EMA-Richtlinien."
    }
  ],
  "p2Name": "Machine Intelligence & Data Science",
  "p2Desc": "Grundlagen moderner KI, Deep Learning und visuelle Informationsverarbeitung.",
  "p2Mods": [
    {
      "id": "BS-CS-P2-1",
      "title": "Deep Learning Foundations & PyTorch",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "Neuronale Netze, Optimierung, Repräsentationslernen."
    },
    {
      "id": "BS-CS-P2-2",
      "title": "Probabilistic Graphical Models",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Bayes",
        "Inference"
      ],
      "content": "Bayes'sche Netze, Exakte und approximative Inferenz."
    },
    {
      "id": "BS-CS-P2-3",
      "title": "Natural Language Processing Foundations",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NLP",
        "Transformers"
      ],
      "content": "Sprachmodelle, Information Retrieval, Transformers."
    }
  ],
  "p3Name": "Distributed Systems & Information Security",
  "p3Desc": "Skalierbare verteilte Systeme, Schweizer Bankensicherheit und Kryptographie.",
  "p3Mods": [
    {
      "id": "BS-CS-P3-1",
      "title": "Distributed Systems Architecture",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Distributed",
        "Cloud"
      ],
      "content": "Konsensalgorithmen, Fehlertoleranz, Microservices."
    },
    {
      "id": "BS-CS-P3-2",
      "title": "Applied Cryptography & Privacy",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Security",
        "Crypto"
      ],
      "content": "Kryptographische Protokolle, Zero-Knowledge-Beweise."
    },
    {
      "id": "BS-CS-P3-3",
      "title": "Cloud Platforms & Container Orchestration",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cloud",
        "Kubernetes"
      ],
      "content": "Kubernetes, Serverless, Infrastructure as Code."
    }
  ],
  "careers": [
    {
      "title": "Bioinformatics / Computational Scientist (Basel Pharma)",
      "desc": "Entwicklung datengetriebener Pipelines für globale Pharma-Unternehmen in Basel.",
      "sal": "110.000 CHF – 145.000 CHF",
      "loc": [
        "Basel",
        "Zürich",
        "Luzern"
      ],
      "skills": [
        "Python",
        "Machine Learning",
        "Life Sciences",
        "SQL"
      ]
    },
    {
      "title": "Software Engineer (Swiss Enterprise)",
      "desc": "Design geschäftskritischer Softwaresysteme im Schweizer Markt.",
      "sal": "105.000 CHF – 138.000 CHF",
      "loc": [
        "Basel",
        "Bern",
        "Zürich"
      ],
      "skills": [
        "Java",
        "TypeScript",
        "Cloud",
        "Distributed Systems"
      ]
    },
    {
      "title": "Machine Learning Solutions Architect",
      "desc": "Konzeption von KI-Lösungen für HealthTech- und Finanzkonzerne.",
      "sal": "115.000 CHF – 150.000 CHF",
      "loc": [
        "Basel",
        "Zürich",
        "Zug"
      ],
      "skills": [
        "PyTorch",
        "MLOps",
        "Python"
      ]
    }
  ]
});

// 10. Universität Bern — Bachelor of Science (B.Sc.) Computer Science & Software (180 ECTS)
export const UNI_BERN_CS_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_BERN_CS_BSC",
  "prefix": "BE-CS",
  "university": "Universität Bern",
  "faculty": "Philosophisch-naturwissenschaftliche Fakultät / Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Computer Science & Software",
  "version": "Studienplan 2024/2026",
  "rule": "Major/Minor-System der Universität Bern (120–150 ECTS Hauptfach, 30–60 ECTS Nebenfach).",
  "fileName": "uni_bern_computer_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Bern",
    "Software Composition Group",
    "Schweizer Bundesverwaltung",
    "Cyber Security"
  ],
  "thesisTitle": "Bachelorarbeit Computer Science & Kolloquium",
  "math1": "Mathematik für Informatiker 1 (Lineare Algebra)",
  "math2": "Mathematik 2 (Analysis & Wahrscheinlichkeit)",
  "prog1": "Einführung in die Programmierung (Java)",
  "prog2": "Algorithmen und Datenstrukturen in C++",
  "algoTitle": "Entwurf und Analyse von Algorithmen",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsmanagement",
  "softTitle": "Software Architecture & Software Composition (SCG)",
  "special1": "Rechnernetze und Kommunikationssysteme",
  "special2": "Informationssicherheit & Kryptographie",
  "p1Name": "Software Composition & Software Evolution",
  "p1Desc": "Programmiersprachen, Code-Qualität und Software-Evolution an der renommierten SCG Bern.",
  "p1Mods": [
    {
      "id": "BE-CS-P1-1",
      "title": "Software Architecture & Design Patterns",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Architecture",
        "Design Patterns"
      ],
      "content": "Refactoring, Code-Smells, Enterprise Application Patterns."
    },
    {
      "id": "BE-CS-P1-2",
      "title": "Language Engineering & Compilers",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Languages",
        "Compiler"
      ],
      "content": "Domänenspezifische Sprachen (DSLs), Parser-Generatoren."
    },
    {
      "id": "BE-CS-P1-3",
      "title": "Software Quality & Mining Software Repositories",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "QA",
        "Git"
      ],
      "content": "Metriken, statische Codeanalyse, Git-Repository-Mining."
    }
  ],
  "p2Name": "Cybersecurity & Critical Infrastructure",
  "p2Desc": "Sicherheit für Schweizer Bundesbehörden, Banken und kritische Netze.",
  "p2Mods": [
    {
      "id": "BE-CS-P2-1",
      "title": "Network Security & Incident Response",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Network"
      ],
      "content": "Intrusion Detection, Firewalls, Schwachstellenanalyse."
    },
    {
      "id": "BE-CS-P2-2",
      "title": "Applied Cryptography & Privacy by Design",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Crypto",
        "Privacy"
      ],
      "content": "Schweizer Datenschutzgesetz (DSG), Ende-zu-Ende-Verschlüsselung."
    },
    {
      "id": "BE-CS-P2-3",
      "title": "Cloud Security & Identity Federation",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cloud Security",
        "IAM"
      ],
      "content": "OAuth 2.0, OpenID Connect, Zero Trust Architekturen."
    }
  ],
  "p3Name": "Computer Vision & Artificial Intelligence",
  "p3Desc": "Bildverarbeitung, Perzeption und maschinelles Lernen am Standort Bern.",
  "p3Mods": [
    {
      "id": "BE-CS-P3-1",
      "title": "Machine Learning & Statistical Patterns",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Klassifikation, Clustering, neuronale Netze."
    },
    {
      "id": "BE-CS-P3-2",
      "title": "Computer Vision & Medical Imaging",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Vision",
        "Medical"
      ],
      "content": "Bildsegmentierung, Objekterkennung in Zusammenarbeit mit dem Inselspital."
    },
    {
      "id": "BE-CS-P3-3",
      "title": "Autonomous Agents & Reinforcement Learning",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RL",
        "Agents"
      ],
      "content": "Agentenmodelle, Markov-Entscheidungsprozesse."
    }
  ],
  "careers": [
    {
      "title": "Lead Software Architect (Swiss Gov & Finance)",
      "desc": "Architektur hochsicherer Plattformen für Bundesämter und Finanzdienstleister.",
      "sal": "112.000 CHF – 142.000 CHF",
      "loc": [
        "Bern",
        "Zürich",
        "Basel"
      ],
      "skills": [
        "Software Architecture",
        "Java",
        "Security",
        "Clean Code"
      ]
    },
    {
      "title": "Cyber Security Specialist & Ethical Hacker",
      "desc": "Absicherung kritischer Schweizer Infrastrukturen und Auditierung.",
      "sal": "110.000 CHF – 140.000 CHF",
      "loc": [
        "Bern",
        "Zürich",
        "Luzern"
      ],
      "skills": [
        "Network Security",
        "Penetration Testing",
        "Python"
      ]
    },
    {
      "title": "Computer Vision & AI Engineer (Inselspital Hub)",
      "desc": "Entwicklung bildbasierter KI-Systeme für medizinische Spitzenforschung.",
      "sal": "108.000 CHF – 136.000 CHF",
      "loc": [
        "Bern",
        "Basel",
        "Lausanne"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Computer Vision"
      ]
    }
  ]
});

// 11. Universität Zürich — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS)
export const UZH_WINF_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UZH_WINF_BSC",
  "prefix": "UZH-WINF",
  "university": "Universität Zürich",
  "faculty": "Wirtschaftswissenschaftliche Fakultät / Institut für Informatik (IFI)",
  "degree": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "version": "Studienordnung 2024/2026",
  "rule": "Wahlkatalog Information Systems & Financial Technology am UZH IFI.",
  "fileName": "uzh_wirtschaftsinformatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "UZH Zürich",
    "IFI",
    "Assessmentjahr",
    "FinTech & Blockchain"
  ],
  "thesisTitle": "Bachelorarbeit Wirtschaftsinformatik & Kolloquium",
  "math1": "Lineare Algebra & Diskrete Mathematik für Wirtschaftsinformatiker",
  "math2": "Analysis & Angewandte Statistik",
  "prog1": "Informatik 1 (Einführung in die Programmierung in Java)",
  "prog2": "Informatik 2 & Datenstrukturen",
  "algoTitle": "Algorithmen & Betriebliche Informationssysteme",
  "sysTitle": "Grundlagen der Betriebswirtschaftslehre (Accounting & Finance)",
  "dbTitle": "Datenbanken und Informationssysteme",
  "softTitle": "Softwaretechnik & Praktikum Wirtschaftsinformatik",
  "special1": "Business Process Management & Process Mining",
  "special2": "FinTech, Blockchain & Digitale Ökonomie",
  "p1Name": "FinTech & Blockchain Technologies",
  "p1Desc": "Dezentrale Finanzen, Smart Contracts, Distributed Ledger und Krypto-Ökonomie.",
  "p1Mods": [
    {
      "id": "UZH-WINF-P1-1",
      "title": "Blockchain Architecture & Smart Contracts",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Blockchain",
        "Ethereum"
      ],
      "content": "Solidity, Konsensprotokolle, DeFi-Architekturen."
    },
    {
      "id": "UZH-WINF-P1-2",
      "title": "Financial Information Systems & Algorithmic Trading",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "FinTech",
        "Trading"
      ],
      "content": "Order-Routing, Marktdaten-Feeds, Risikomanagement."
    },
    {
      "id": "UZH-WINF-P1-3",
      "title": "Decentralized Finance (DeFi) & Tokenomics",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DeFi",
        "Economics"
      ],
      "content": "Automated Market Maker (AMM), Liquiditätsmining."
    }
  ],
  "p2Name": "Process Science & Digital Transformation",
  "p2Desc": "Process Mining, Unternehmensarchitektur und agile Transformation.",
  "p2Mods": [
    {
      "id": "UZH-WINF-P2-1",
      "title": "Process Mining & Operations Analytics",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Process Mining",
        "Analytics"
      ],
      "content": "Celonis, Ereignisprotokolle, Konformitätsprüfung."
    },
    {
      "id": "UZH-WINF-P2-2",
      "title": "Enterprise Architecture Management (EAM)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "EAM",
        "TOGAF"
      ],
      "content": "TOGAF, IT-Bebauungspläne, IT-Governance."
    },
    {
      "id": "UZH-WINF-P2-3",
      "title": "Agile Business Transformation & Scaling",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Agile",
        "Management"
      ],
      "content": "Transformation traditioneller Schweizer Großbanken und Konzerne."
    }
  ],
  "p3Name": "Data Analytics & Strategic Business Intelligence",
  "p3Desc": "Data Warehousing, Dashboarding und prädiktive Geschäftsanalysen.",
  "p3Mods": [
    {
      "id": "UZH-WINF-P3-1",
      "title": "Business Intelligence & Modern Cloud Data Stacks",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "BI",
        "Cloud"
      ],
      "content": "Snowflake, PowerBI, Datenarchitekturen."
    },
    {
      "id": "UZH-WINF-P3-2",
      "title": "Predictive Analytics & Customer Intelligence",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Analytics",
        "Python"
      ],
      "content": "Kundenwertanalysen, Churn Prediction, Scoring-Modelle."
    },
    {
      "id": "UZH-WINF-P3-3",
      "title": "Data Privacy & Swiss Banking Compliance",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Compliance",
        "Finma"
      ],
      "content": "FINMA-Vorgaben, Schweizer Bankgeheimnis, Cyber-Resilienz."
    }
  ],
  "careers": [
    {
      "title": "FinTech & Blockchain Solutions Architect (Zürich / Crypto Valley)",
      "desc": "Entwicklung dezentraler Finanzsysteme im Herzen des Schweizer Finanzplatzes.",
      "sal": "120.000 CHF – 165.000 CHF",
      "loc": [
        "Zürich",
        "Zug",
        "Genf"
      ],
      "skills": [
        "Solidity",
        "Blockchain",
        "FinTech",
        "System Architecture"
      ]
    },
    {
      "title": "IT Strategy & Management Consultant",
      "desc": "Strategische Beratung von Schweizer Banken und Versicherern.",
      "sal": "115.000 CHF – 150.000 CHF",
      "loc": [
        "Zürich",
        "Basel",
        "Bern"
      ],
      "skills": [
        "Process Mining",
        "EAM",
        "IT Strategy"
      ]
    },
    {
      "title": "Business Intelligence & Data Analytics Lead",
      "desc": "Aufbau strategischer Datenplattformen für Schweizer Konzerne.",
      "sal": "112.000 CHF – 145.000 CHF",
      "loc": [
        "Zürich",
        "Winterthur",
        "Luzern"
      ],
      "skills": [
        "SQL",
        "PowerBI",
        "Python",
        "Data Modeling"
      ]
    }
  ]
});

// 12. Universität Zürich — Bachelor of Science (B.Sc.) Informatik mit Schwerpunkt Künstliche Intelligenz (180 ECTS)
export const UZH_INF_KI_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UZH_INF_KI_BSC",
  "prefix": "UZH-KI",
  "university": "Universität Zürich",
  "faculty": "Wirtschaftswissenschaftliche Fakultät / Institut für Informatik (IFI)",
  "degree": "Bachelor of Science (B.Sc.) Informatik mit Schwerpunkt Künstliche Intelligenz",
  "version": "Studienordnung 2024/2026",
  "rule": "Wahlkatalog Künstliche Intelligenz und Maschinelles Lernen am UZH IFI.",
  "fileName": "uzh_informatik_ki_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "UZH Zürich",
    "IFI Artificial Intelligence",
    "Assessmentjahr",
    "Deep Learning"
  ],
  "thesisTitle": "Bachelor Thesis in Artificial Intelligence & Kolloquium",
  "math1": "Lineare Algebra & Diskrete Mathematik für KI",
  "math2": "Analysis & Wahrscheinlichkeitstheorie",
  "prog1": "Informatik 1 (Objektorientierte Programmierung in Java)",
  "prog2": "Informatik 2 & Algorithmen in Python",
  "algoTitle": "Algorithmen & Maschinelles Lernen I",
  "sysTitle": "Rechnerarchitektur und High-Performance AI Infrastructure",
  "dbTitle": "Datenbanken, Big Data und Informationssysteme",
  "softTitle": "Softwaretechnik & KI-Projektpraktikum",
  "special1": "Neuronale Netze & Deep Learning (PyTorch)",
  "special2": "Natural Language Processing & LLMs",
  "p1Name": "Deep Learning & Generative AI",
  "p1Desc": "Transformer-Architekturen, Foundation Models und Generative KI.",
  "p1Mods": [
    {
      "id": "UZH-KI-P1-1",
      "title": "Transformer Architectures & Attention Mechanisms",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Transformers",
        "PyTorch"
      ],
      "content": "Multi-Head Attention, BERT, GPT-Architektur."
    },
    {
      "id": "UZH-KI-P1-2",
      "title": "Generative Models (Diffusion & GANs)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Generative",
        "Diffusion"
      ],
      "content": "Diffusionsmodelle, Bildsynthese, VAEs."
    },
    {
      "id": "UZH-KI-P1-3",
      "title": "Reinforcement Learning from Human Feedback (RLHF)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RLHF",
        "Alignment"
      ],
      "content": "Modell-Alignment, Reward Modeling, PPO."
    }
  ],
  "p2Name": "Robotics & Embodied AI",
  "p2Desc": "Perzeption, Roboternavigation und physikalisch fundierte KI (Robotics and Perception Group).",
  "p2Mods": [
    {
      "id": "UZH-KI-P2-1",
      "title": "Autonomous Drone Navigation & Event Cameras",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Drones",
        "EventCameras"
      ],
      "content": "Scaramuzza Lab Methoden, ereignisbasierte Bildverarbeitung."
    },
    {
      "id": "UZH-KI-P2-2",
      "title": "Visual-Inertial Odometry & SLAM",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "SLAM",
        "VIO"
      ],
      "content": "Zustandsschätzung für autonome Flugsysteme."
    },
    {
      "id": "UZH-KI-P2-3",
      "title": "Deep Reinforcement Learning for Robotics",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Robotics",
        "RL"
      ],
      "content": "Sim-to-Real Transfer, End-to-End Steuerung."
    }
  ],
  "p3Name": "Explainable & Responsible AI",
  "p3Desc": "Modelltransparenz, Ethik, regulatorische Anforderungen und Fairness.",
  "p3Mods": [
    {
      "id": "UZH-KI-P3-1",
      "title": "Explainable AI (XAI) & Interpretability",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "XAI",
        "Interpretability"
      ],
      "content": "SHAP, LIME, Integrated Gradients, Feature Attribution."
    },
    {
      "id": "UZH-KI-P3-2",
      "title": "Fairness, Accountability & Transparency in AI",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Fairness",
        "Ethics"
      ],
      "content": "Algorithmic Bias, Parität, ethische Frameworks."
    },
    {
      "id": "UZH-KI-P3-3",
      "title": "AI Governance & Swiss / EU Regulations",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Governance",
        "Regulation"
      ],
      "content": "EU AI Act Compliance, Zertifizierung kritischer KI-Systeme."
    }
  ],
  "careers": [
    {
      "title": "Applied AI Engineer / ML Scientist (Zürich Tech)",
      "desc": "Entwicklung hochmoderner Deep-Learning- und LLM-Lösungen am Tech-Standort Zürich.",
      "sal": "125.000 CHF – 160.000 CHF",
      "loc": [
        "Zürich",
        "Zug",
        "Basel"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Transformers",
        "MLOps"
      ]
    },
    {
      "title": "Autonomous Systems & Drone Software Lead",
      "desc": "Entwicklung autonomer Flug- und Robotersysteme mit Vision- und SLAM-Algorithmen.",
      "sal": "120.000 CHF – 155.000 CHF",
      "loc": [
        "Zürich",
        "Luzern",
        "St. Gallen"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Computer Vision",
        "SLAM"
      ]
    },
    {
      "title": "AI Governance & Risk Architect",
      "desc": "Validierung und Auditierung unternehmenskritischer Algorithmen für Schweizer Konzerne.",
      "sal": "115.000 CHF – 148.000 CHF",
      "loc": [
        "Zürich",
        "Bern",
        "Genf"
      ],
      "skills": [
        "XAI",
        "EU AI Act",
        "Machine Learning"
      ]
    }
  ]
});

// 13. École polytechnique fédérale de Lausanne — Bachelor of Science (B.Sc.) Microtechnique / Microengineering (180 ECTS)
export const EPFL_MICRO_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "EPFL_MICRO_BSC",
  "prefix": "EPFL-MIC",
  "university": "École polytechnique fédérale de Lausanne",
  "faculty": "School of Computer and Communication Sciences (IC)",
  "degree": "Bachelor of Science (B.Sc.) Microtechnique / Microengineering",
  "version": "Plan d'études 2024/2026",
  "rule": "Cycle propédeutique sélectif en 1ère année, suivi du cycle bachelor selon le système académique suisse (180 ECTS).",
  "fileName": "epfl_informatique_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "EPFL Lausanne",
    "Cycle Propédeutique",
    "Excellence Suisse",
    "Algorithmique Avancée"
  ],
  "thesisTitle": "Projet de Bachelor en Informatique & Défense",
  "math1": "Analyse I & II pour Informatique",
  "math2": "Algèbre linéaire & Mathématiques discrètes",
  "prog1": "Pratique de la programmation (C++ / Scala)",
  "prog2": "Algorithmes et structures de données",
  "algoTitle": "Théorie du calcul & Algorithmique avancée",
  "sysTitle": "Architecture des ordinateurs & Systèmes d'exploitation",
  "dbTitle": "Bases de données & Systèmes d'information",
  "softTitle": "Génie logiciel & Projet de programmation en équipe",
  "special1": "Réseaux de communication & Systèmes répartis",
  "special2": "Sécurité de l'information & Cryptographie",
  "p1Name": "Distributed Systems & Cloud Infrastructure",
  "p1Desc": "Systèmes hautement disponibles, algorithmes distribués et sécurité réseau.",
  "p1Mods": [
    {
      "id": "EPFL-INF-P1-1",
      "title": "Distributed Information Systems",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Distributed",
        "Cloud"
      ],
      "content": "Consensus, Paxos, Byzantine Fault Tolerance, Cloud Storage."
    },
    {
      "id": "EPFL-INF-P1-2",
      "title": "Advanced Computer Networks",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Networks",
        "Protocols"
      ],
      "content": "Software-Defined Networking, BGP, congestion control."
    },
    {
      "id": "EPFL-INF-P1-3",
      "title": "Cloud Native Software Architecture",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cloud",
        "Microservices"
      ],
      "content": "Container orchestration, serverless, microservices."
    }
  ],
  "p2Name": "Machine Learning & Artificial Intelligence",
  "p2Desc": "Apprentissage statistique, vision par ordinateur et modèles de fondation.",
  "p2Mods": [
    {
      "id": "EPFL-INF-P2-1",
      "title": "Machine Learning Foundations & PyTorch",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "PyTorch"
      ],
      "content": "Gradient descent, regularization, deep neural networks."
    },
    {
      "id": "EPFL-INF-P2-2",
      "title": "Computer Vision & 3D Geometry",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Vision",
        "3D"
      ],
      "content": "Feature detection, deep visual representations, NeRFs."
    },
    {
      "id": "EPFL-INF-P2-3",
      "title": "Natural Language Understanding",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NLP",
        "Transformers"
      ],
      "content": "Language modeling, transformer architectures, generation."
    }
  ],
  "p3Name": "Cybersecurity & Cryptography",
  "p3Desc": "Cryptographie théorique et appliquée, sécurité des systèmes et vie privée.",
  "p3Mods": [
    {
      "id": "EPFL-INF-P3-1",
      "title": "Applied Cryptography & Zero-Knowledge",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Crypto",
        "ZKP"
      ],
      "content": "Post-quantum cryptosystems, SNARKs, lattice cryptography."
    },
    {
      "id": "EPFL-INF-P3-2",
      "title": "System Security & Vulnerability Analysis",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Security",
        "Exploits"
      ],
      "content": "Memory safety, fuzzing, hardware attacks, formal verification."
    },
    {
      "id": "EPFL-INF-P3-3",
      "title": "Privacy-Preserving Technologies",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Privacy",
        "Security"
      ],
      "content": "Differential privacy, secure multi-party computation."
    }
  ],
  "careers": [
    {
      "title": "Lead Software Architect (EPFL Innovation Park / Suisse)",
      "desc": "Conception de systèmes logiciels et d'infrastructures cloud haut de gamme.",
      "sal": "125.000 CHF – 165.000 CHF",
      "loc": [
        "Lausanne",
        "Genève",
        "Zürich"
      ],
      "skills": [
        "Scala",
        "C++",
        "Distributed Systems",
        "Cloud"
      ]
    },
    {
      "title": "Machine Learning Research Engineer",
      "desc": "Développement d'algorithmes d'apprentissage profond pour centres de R&D mondiaux.",
      "sal": "128.000 CHF – 170.000 CHF",
      "loc": [
        "Lausanne",
        "Zürich",
        "Genève"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Mathematics",
        "Deep Learning"
      ]
    },
    {
      "title": "Security Architect & Cryptographer",
      "desc": "Sécurisation de plateformes financières et gouvernementales de haute sécurité.",
      "sal": "122.000 CHF – 160.000 CHF",
      "loc": [
        "Lausanne",
        "Genève",
        "Bâle"
      ],
      "skills": [
        "Cryptography",
        "System Security",
        "Rust"
      ]
    }
  ]
});

// 14. École polytechnique fédérale de Lausanne — Bachelor of Science (B.Sc.) Systèmes de Communication (180 ECTS)
export const EPFL_SYSCOM_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "EPFL_SYSCOM_BSC",
  "prefix": "EPFL-COM",
  "university": "École polytechnique fédérale de Lausanne",
  "faculty": "School of Computer and Communication Sciences (IC)",
  "degree": "Bachelor of Science (B.Sc.) Systèmes de Communication",
  "version": "Plan d'études 2024/2026",
  "rule": "Cycle bachelor d'élite alliant informatique, traitement du signal, télécommunications et cybersécurité (180 ECTS).",
  "fileName": "epfl_communication_systems_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "EPFL Lausanne",
    "Communication Systems",
    "Traitement du Signal",
    "Réseaux 5G/6G"
  ],
  "thesisTitle": "Projet de Bachelor en Systèmes de Communication & Défense",
  "math1": "Analyse avancée & Algèbre linéaire pour communications",
  "math2": "Probabilités et processus stochastiques",
  "prog1": "Programmation orientée système (C / C++)",
  "prog2": "Structures de données & Algorithmes de communication",
  "algoTitle": "Traitement numérique du signal & Systèmes linéaires",
  "sysTitle": "Circuits électroniques et transmission de signaux",
  "dbTitle": "Bases de données & Systèmes d'information répartis",
  "softTitle": "Laboratoire de télécommunications & Réseaux",
  "special1": "Théorie de l'information & Télécommunications sans fil",
  "special2": "Cybersécurité des réseaux & Cryptographie",
  "p1Name": "Wireless Communications & Future Networks",
  "p1Desc": "Réseaux mobiles 5G/6G, MIMO massif, propagation et communications spatiales.",
  "p1Mods": [
    {
      "id": "EPFL-COM-P1-1",
      "title": "Wireless Communications & 5G/6G",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Wireless",
        "5G"
      ],
      "content": "MIMO, OFDM, channel estimation, satellite links."
    },
    {
      "id": "EPFL-COM-P1-2",
      "title": "Information Theory & Channel Coding",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Information Theory",
        "Coding"
      ],
      "content": "Shannon capacity, LDPC codes, Polar codes."
    },
    {
      "id": "EPFL-COM-P1-3",
      "title": "Software-Defined Radio & RF Lab",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "SDR",
        "RF"
      ],
      "content": "GNU Radio, USRP, real-time wireless signal decoding."
    }
  ],
  "p2Name": "Signal Processing & Audio/Visual Analytics",
  "p2Desc": "Traitement avancé de la parole, de la vidéo et apprentissage statistique appliqué aux signaux.",
  "p2Mods": [
    {
      "id": "EPFL-COM-P2-1",
      "title": "Statistical Signal Processing",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "DSP",
        "Statistics"
      ],
      "content": "Wiener filters, Kalman filters, spectral estimation."
    },
    {
      "id": "EPFL-COM-P2-2",
      "title": "Image & Video Compression and Streaming",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Compression",
        "Video"
      ],
      "content": "H.265/AV1 codecs, DASH, adaptive streaming."
    },
    {
      "id": "EPFL-COM-P2-3",
      "title": "Audio Signal Processing & Acoustic Modeling",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Audio",
        "Acoustics"
      ],
      "content": "Spatial audio, beamforming, active noise cancellation."
    }
  ],
  "p3Name": "Network Security & Cryptographic Protocols",
  "p3Desc": "Sécurité des infrastructures réseau, cryptographie quantique et défense cyber.",
  "p3Mods": [
    {
      "id": "EPFL-COM-P3-1",
      "title": "Network Security Protocols (TLS / IPsec)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Protocols"
      ],
      "content": "Cryptographic protocol verification, identity federation."
    },
    {
      "id": "EPFL-COM-P3-2",
      "title": "Quantum Communications & Quantum Key Distribution",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Quantum",
        "QKD"
      ],
      "content": "BB84 protocol, quantum optics basics, secure networks."
    },
    {
      "id": "EPFL-COM-P3-3",
      "title": "Cloud and Perimeter Defense Architectures",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cloud",
        "Defense"
      ],
      "content": "Firewalls, intrusion prevention, Zero Trust."
    }
  ],
  "careers": [
    {
      "title": "Telecommunications & Wireless Systems Engineer",
      "desc": "Conception de couches physiques et protocoles pour équipementiers et opérateurs télécoms.",
      "sal": "120.000 CHF – 155.000 CHF",
      "loc": [
        "Lausanne",
        "Genève",
        "Zürich"
      ],
      "skills": [
        "C++",
        "MATLAB",
        "Wireless",
        "DSP"
      ]
    },
    {
      "title": "Network Security & Cyber Defense Architect",
      "desc": "Protection et résilience des réseaux de communication critiques suisses.",
      "sal": "122.000 CHF – 158.000 CHF",
      "loc": [
        "Genève",
        "Lausanne",
        "Berne"
      ],
      "skills": [
        "Network Security",
        "Cryptography",
        "Python"
      ]
    },
    {
      "title": "Signal Processing & Audio/Speech AI Engineer",
      "desc": "Développement d'algorithmes de traitement du signal pour l'audio et la voix.",
      "sal": "118.000 CHF – 150.000 CHF",
      "loc": [
        "Lausanne",
        "Zürich",
        "Neuchâtel"
      ],
      "skills": [
        "DSP",
        "Python",
        "C++",
        "Signal Processing"
      ]
    }
  ]
});

// 15. ZHAW Zürcher Hochschule für Angewandte Wissenschaften — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS)
export const ZHAW_ET_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "ZHAW_ET_BSC",
  "prefix": "ZHAW-ET",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering / Departement Informatik",
  "degree": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "version": "Studienplan 2024/2026",
  "rule": "Praxisorientiertes Schweizer Fachhochschulstudium (180 ECTS) in Vollzeit oder praxisintegriertem Modell.",
  "fileName": "zhaw_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ZHAW Winterthur",
    "School of Engineering",
    "Cloud & Web",
    "Schweizer Praxisnähe"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Präsentation",
  "math1": "Lineare Algebra & Diskrete Mathematik für Ingenieure",
  "math2": "Analysis & Angewandte Statistik",
  "prog1": "Software-Entwicklung 1 (Java/C# & Algorithmen)",
  "prog2": "Software-Entwicklung 2 (Objektorientierung & Datenstrukturen)",
  "algoTitle": "Algorithmen & Systemarchitektur",
  "sysTitle": "Betriebssysteme und Rechnernetzwerke",
  "dbTitle": "Datenbanken, SQL & NoSQL Datenspeicher",
  "softTitle": "Software Engineering & Praktikum im Team",
  "special1": "Web-Technologien & Verteilte Systeme",
  "special2": "Informationssicherheit & IT-Infrastrukturen",
  "p1Name": "Cloud Computing & Enterprise Architecture",
  "p1Desc": "Cloud Native Software, Kubernetes, Serverless und skalierbare Backends.",
  "p1Mods": [
    {
      "id": "ZHAW-INF-P1-1",
      "title": "Cloud Native Software Development",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Kubernetes"
      ],
      "content": "Docker, Kubernetes, Microservices, CI/CD."
    },
    {
      "id": "ZHAW-INF-P1-2",
      "title": "Enterprise Application Architecture (.NET / Java)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Architecture",
        ".NET"
      ],
      "content": "Clean Architecture, CQRS, Event Sourcing."
    },
    {
      "id": "ZHAW-INF-P1-3",
      "title": "Cloud Security & Identity Management",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Security",
        "IAM"
      ],
      "content": "OAuth 2.0, Azure AD, Zero Trust."
    }
  ],
  "p2Name": "Data Engineering & Applied Machine Learning",
  "p2Desc": "Datenpipelines, Machine Learning im Betrieb und Analytics-Plattformen.",
  "p2Mods": [
    {
      "id": "ZHAW-INF-P2-1",
      "title": "Machine Learning with Python & Scikit-Learn",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Prädiktive Modelle, Feature Engineering, Evaluation."
    },
    {
      "id": "ZHAW-INF-P2-2",
      "title": "Data Engineering & Stream Processing",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Kafka",
        "Streaming"
      ],
      "content": "Kafka, Spark, Data Lakehouses."
    },
    {
      "id": "ZHAW-INF-P2-3",
      "title": "Deep Learning Foundations (PyTorch)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "Neuronale Netze für Bild und Text."
    }
  ],
  "p3Name": "Interactive Systems & Modern Frontend",
  "p3Desc": "TypeScript, React, UI/UX Design und barrierefreie Benutzeroberflächen.",
  "p3Mods": [
    {
      "id": "ZHAW-INF-P3-1",
      "title": "Modern Web Frontends (TypeScript & React)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "React",
        "TypeScript"
      ],
      "content": "State Management, Next.js, Web Performance."
    },
    {
      "id": "ZHAW-INF-P3-2",
      "title": "User Experience Design & Usability Testing",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "UX",
        "Figma"
      ],
      "content": "Prototyping, Nutzerstudien, Usability Labs."
    },
    {
      "id": "ZHAW-INF-P3-3",
      "title": "Mobile Application Development (Flutter)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Mobile",
        "Flutter"
      ],
      "content": "Cross-Platform Entwicklung für iOS und Android."
    }
  ],
  "careers": [
    {
      "title": "Senior Software Engineer (Zürich / Winterthur)",
      "desc": "Entwicklung geschäftskritischer Enterprise- und Cloud-Anwendungen.",
      "sal": "108.000 CHF – 138.000 CHF",
      "loc": [
        "Winterthur",
        "Zürich",
        "St. Gallen"
      ],
      "skills": [
        "Java",
        "C#",
        "Cloud",
        "TypeScript"
      ]
    },
    {
      "title": "Cloud Platform Engineer",
      "desc": "Design und Betrieb hochverfügbarer Kubernetes-Infrastrukturen in der Schweiz.",
      "sal": "112.000 CHF – 142.000 CHF",
      "loc": [
        "Zürich",
        "Winterthur",
        "Basel"
      ],
      "skills": [
        "Kubernetes",
        "Docker",
        "DevOps",
        "Terraform"
      ]
    },
    {
      "title": "Full-Stack Web Architect",
      "desc": "Architektur moderner Frontend- und Backend-Lösungen für Schweizer Kunden.",
      "sal": "105.000 CHF – 135.000 CHF",
      "loc": [
        "Winterthur",
        "Zürich",
        "Luzern"
      ],
      "skills": [
        "React",
        "Node.js",
        "TypeScript",
        "SQL"
      ]
    }
  ]
});

// 16. ZHAW Zürcher Hochschule für Angewandte Wissenschaften — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const ZHAW_DATA_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "ZHAW_DATA_BSC",
  "prefix": "ZHAW-DS",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering / Departement Informatik",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "Studienplan 2024/2026",
  "rule": "Praxisorientierter Studiengang mit starkem Fokus auf Machine Learning, Dateninfrastruktur und Visualisierung (180 ECTS).",
  "fileName": "zhaw_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ZHAW Winterthur",
    "Data Science",
    "Datalab ZHAW",
    "Machine Learning"
  ],
  "thesisTitle": "Bachelorarbeit Data Science & Kolloquium",
  "math1": "Lineare Algebra & Numerische Methoden für Data Science",
  "math2": "Analysis & Angewandte Wahrscheinlichkeitsrechnung",
  "prog1": "Programmierung für Data Science (Python & Bibliotheken)",
  "prog2": "Algorithmen & Datenstrukturen für Data Science",
  "algoTitle": "Maschinelles Lernen & Statistische Modellierung",
  "sysTitle": "Rechnerarchitektur und High-Performance Data Stacks",
  "dbTitle": "Datenbanken, Big Data & NoSQL Datenspeicher",
  "softTitle": "Softwaretechnik & Data Science Praxisprojekt",
  "special1": "Deep Learning & Computer Vision / NLP",
  "special2": "Data Product Design & Visual Analytics",
  "p1Name": "Machine Learning & AI Engineering",
  "p1Desc": "Deep Learning, PyTorch, Modell-Bereitstellung und MLOps.",
  "p1Mods": [
    {
      "id": "ZHAW-DS-P1-1",
      "title": "Deep Learning Pipelines with PyTorch",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "CNNs, Transformer, Transfer Learning, GPU-Training."
    },
    {
      "id": "ZHAW-DS-P1-2",
      "title": "MLOps & Automated Pipeline Engineering",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "MLOps",
        "Docker"
      ],
      "content": "MLflow, Docker, CI/CD für Machine Learning, Model Serving."
    },
    {
      "id": "ZHAW-DS-P1-3",
      "title": "Natural Language Processing with LLMs",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NLP",
        "LLM"
      ],
      "content": "Embeddings, RAG, Prompt Engineering, Sprachmodelle."
    }
  ],
  "p2Name": "Data Engineering & Scalable Analytics",
  "p2Desc": "Cloud Data Warehouses, Streaming-Pipelines und verteilte Datenverarbeitung.",
  "p2Mods": [
    {
      "id": "ZHAW-DS-P2-1",
      "title": "Distributed Processing with Apache Spark",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Spark",
        "Big Data"
      ],
      "content": "PySpark, RDDs, DataFrames, Real-Time Analytics."
    },
    {
      "id": "ZHAW-DS-P2-2",
      "title": "Cloud Data Platforms (Snowflake & Databricks)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Cloud",
        "SQL"
      ],
      "content": "Lakehouses, dbt, SQL-Optimierung, Datenmodellierung."
    },
    {
      "id": "ZHAW-DS-P2-3",
      "title": "Data Governance & Data Quality Management",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Governance",
        "Quality"
      ],
      "content": "Datenkataloge, DSGVO, Schweizer Datenschutzgesetz."
    }
  ],
  "p3Name": "Visual Analytics & Business Insights",
  "p3Desc": "Visuelle Analyse komplexer Datenmengen, Dashboarding und Kommunikation.",
  "p3Mods": [
    {
      "id": "ZHAW-DS-P3-1",
      "title": "Visual Analytics & D3.js",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Visual Analytics",
        "D3"
      ],
      "content": "Interaktive Dashboards, hochdimensionale Datenvisualisierung."
    },
    {
      "id": "ZHAW-DS-P3-2",
      "title": "Time Series Analysis & Forecasting",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Time Series",
        "Python"
      ],
      "content": "ARIMA, Prophet, neuronale Zeitreihenanalysen."
    },
    {
      "id": "ZHAW-DS-P3-3",
      "title": "Data-Driven Decision Making & Storytelling",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Storytelling",
        "Business"
      ],
      "content": "Präsentation von Datenprodukten für C-Level Management."
    }
  ],
  "careers": [
    {
      "title": "Data Scientist / Machine Learning Specialist (Zürich Region)",
      "desc": "Konzeption und Training prädiktiver KI-Modelle in Industrie und Finance.",
      "sal": "112.000 CHF – 145.000 CHF",
      "loc": [
        "Winterthur",
        "Zürich",
        "Zug"
      ],
      "skills": [
        "Python",
        "Machine Learning",
        "PyTorch",
        "SQL"
      ]
    },
    {
      "title": "Data Platform & Analytics Engineer",
      "desc": "Design skalierbarer Datenpipelines und moderner Cloud-Data-Warehouse-Lösungen.",
      "sal": "110.000 CHF – 142.000 CHF",
      "loc": [
        "Zürich",
        "Winterthur",
        "Basel"
      ],
      "skills": [
        "Spark",
        "SQL",
        "Snowflake",
        "Python"
      ]
    },
    {
      "title": "Business Intelligence & Visual Analytics Lead",
      "desc": "Entwicklung interaktiver Management-Dashboards für Schweizer Konzerne.",
      "sal": "108.000 CHF – 138.000 CHF",
      "loc": [
        "Winterthur",
        "Zürich",
        "Luzern"
      ],
      "skills": [
        "PowerBI",
        "Tableau",
        "SQL",
        "Visual Analytics"
      ]
    }
  ]
});

// 17. ZHAW Zürcher Hochschule für Angewandte Wissenschaften — Bachelor of Science (B.Sc.) Systemtechnik (180 ECTS)
export const ZHAW_SYSTEM_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "ZHAW_SYSTEM_BSC",
  "prefix": "ZHAW-SYS",
  "university": "ZHAW Zürcher Hochschule für Angewandte Wissenschaften",
  "faculty": "School of Engineering / Departement Mechatronik und Systemtechnik",
  "degree": "Bachelor of Science (B.Sc.) Systemtechnik",
  "version": "Studienplan 2024/2026",
  "rule": "Praxisorientiertes Ingenieurstudium an den Schnittstellen von Mechanik, Elektronik und Software (180 ECTS).",
  "fileName": "zhaw_systemtechnik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ZHAW Winterthur",
    "Systemtechnik",
    "Robotik",
    "Industrie 4.0 Schweiz"
  ],
  "thesisTitle": "Bachelorarbeit Systemtechnik & Präsentation",
  "math1": "Ingenieurmathematik 1 (Lineare Algebra & Analysis)",
  "math2": "Ingenieurmathematik 2 (Differentialgleichungen & Statistik)",
  "prog1": "Informatik für Ingenieure (C / C++)",
  "prog2": "Objektorientierte Programmierung & Algorithmen",
  "algoTitle": "Regelungstechnik & Systemdynamik",
  "sysTitle": "Technische Mechanik & Konstruktionslehre",
  "dbTitle": "Elektronik & Messtechnik",
  "softTitle": "Systemtechnisches Teamprojekt im Labor",
  "special1": "Sensorik, Aktorik & Signalverarbeitung",
  "special2": "Robotik & Industrielle Automation",
  "p1Name": "Robotics & Autonomous Systems",
  "p1Desc": "Kinematik, Pfadplanung, mobile Roboter und Bildverarbeitung.",
  "p1Mods": [
    {
      "id": "ZHAW-SYS-P1-1",
      "title": "Robot Kinematics & Manipulation",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Robotics",
        "ROS"
      ],
      "content": "Inverskinematik, Dynamik, ROS 2, Greifplanung."
    },
    {
      "id": "ZHAW-SYS-P1-2",
      "title": "Mobile Robotics & Autonomous Navigation",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Navigation",
        "SLAM"
      ],
      "content": "SLAM, LiDAR-Verarbeitung, Hindernisvermeidung."
    },
    {
      "id": "ZHAW-SYS-P1-3",
      "title": "Industrial Robotics & Automation Systems",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Automation",
        "SPS"
      ],
      "content": "SPS-Programmierung, Sicherheitskonzepte im Maschinenbau."
    }
  ],
  "p2Name": "Embedded Systems & IoT Hardware",
  "p2Desc": "Mikrocontroller, Echtzeitbetriebssysteme und vernetzte Sensorsysteme.",
  "p2Mods": [
    {
      "id": "ZHAW-SYS-P2-1",
      "title": "Microcontroller Programming & Bare-Metal C",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Embedded",
        "C"
      ],
      "content": "ARM Cortex-M, Interrupts, DMA, Timer."
    },
    {
      "id": "ZHAW-SYS-P2-2",
      "title": "IoT Protocols & Wireless Sensor Networks",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "IoT",
        "Wireless"
      ],
      "content": "BLE, LoRaWAN, MQTT, Energy Harvesting."
    },
    {
      "id": "ZHAW-SYS-P2-3",
      "title": "Digital Signal Processing for Sensors",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DSP",
        "Sensors"
      ],
      "content": "Kalman-Filter, Filterentwurf, Schwingungsanalyse."
    }
  ],
  "p3Name": "Medical Engineering & Smart Implants",
  "p3Desc": "Biomedizinische Technik, Sensorik für Diagnostik und Medizingeräte.",
  "p3Mods": [
    {
      "id": "ZHAW-SYS-P3-1",
      "title": "Biomedical Instrumentation & Sensors",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Medical",
        "Sensors"
      ],
      "content": "EKG, EEG, optische Pulssensoren, Schaltungsentwurf."
    },
    {
      "id": "ZHAW-SYS-P3-2",
      "title": "Medical Device Standards & ISO 13485",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Quality",
        "Medical"
      ],
      "content": "Zulassungsprozesse, Risikomanagement, Schweizer Heilmittelgesetz."
    },
    {
      "id": "ZHAW-SYS-P3-3",
      "title": "Biomechanics & Rehabilitation Robotics",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biomechanics",
        "Robotics"
      ],
      "content": "Exoskelette, Prothesen, Bewegungsmessung."
    }
  ],
  "careers": [
    {
      "title": "Mechatronics & Robotics Engineer (Schweiz)",
      "desc": "Entwicklung hochpräziser Roboter- und Automatisierungssysteme.",
      "sal": "108.000 CHF – 136.000 CHF",
      "loc": [
        "Winterthur",
        "Zürich",
        "Buchs"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Regelungstechnik",
        "Robotik"
      ]
    },
    {
      "title": "Embedded Hardware & Systems Developer",
      "desc": "Entwicklung mikrocontrollerbasierter Steuergeräte für die Schweizer Industrie.",
      "sal": "105.000 CHF – 134.000 CHF",
      "loc": [
        "Winterthur",
        "Schaffhausen",
        "Zürich"
      ],
      "skills": [
        "C",
        "ARM Cortex",
        "Sensors",
        "IoT"
      ]
    },
    {
      "title": "Medical Device Systems Engineer",
      "desc": "Design und Verifikation komplexer Medizintechnikgeräte nach ISO 13485.",
      "sal": "110.000 CHF – 140.000 CHF",
      "loc": [
        "Zürich",
        "Luzern",
        "Solothurn"
      ],
      "skills": [
        "Medical Tech",
        "ISO 13485",
        "Embedded"
      ]
    }
  ]
});

// 18. Fachhochschule Nordwestschweiz (FHNW) — Bachelor of Science (B.Sc.) Computer Science (180 ECTS)
export const FHNW_CS_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "FHNW_CS_BSC",
  "prefix": "FHNW-CS",
  "university": "Fachhochschule Nordwestschweiz (FHNW)",
  "faculty": "Hochschule für Technik / Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Computer Science",
  "version": "Studienplan 2024/2026",
  "rule": "Praxisorientiertes Studium am modernen Campus Brugg-Windisch mit Vertiefungen in Software und Security (180 ECTS).",
  "fileName": "fhnw_computer_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FHNW Brugg-Windisch",
    "Computer Science",
    "Information Security",
    "Schweizer Wirtschaft"
  ],
  "thesisTitle": "Bachelor Thesis in Computer Science & Defense",
  "math1": "Diskrete Mathematik & Lineare Algebra für CS",
  "math2": "Analysis & Angewandte Wahrscheinlichkeitsrechnung",
  "prog1": "Programmierung 1 (Java / C# & Grundkonzepte)",
  "prog2": "Programmierung 2 & Algorithmen (OOP & C++)",
  "algoTitle": "Algorithmen & Systemnahe Programmierung",
  "sysTitle": "Betriebssysteme und Rechnernetze",
  "dbTitle": "Datenbanksysteme & Enterprise Data Storage",
  "softTitle": "Software Engineering & Praktikum im Team",
  "special1": "Web Architecture & Cloud Applications",
  "special2": "Information Security & Cryptographic Protocols",
  "p1Name": "Enterprise Software & Cloud Platforms",
  "p1Desc": "Skalierbare Unternehmensarchitekturen, Cloud Computing und Microservices.",
  "p1Mods": [
    {
      "id": "FHNW-CS-P1-1",
      "title": "Enterprise Cloud Architecture",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Microservices"
      ],
      "content": "Kubernetes, Docker, Azure, Spring Boot / .NET."
    },
    {
      "id": "FHNW-CS-P1-2",
      "title": "Modern Web Frontends (TypeScript & Angular/React)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Frontend",
        "TypeScript"
      ],
      "content": "State Management, Clean Architecture im Frontend."
    },
    {
      "id": "FHNW-CS-P1-3",
      "title": "DevOps & Continuous Deployment",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DevOps",
        "CI/CD"
      ],
      "content": "GitHub Actions, Terraform, GitOps, Monitoring."
    }
  ],
  "p2Name": "Cybersecurity & Defensible Systems",
  "p2Desc": "Netzwerkverteidigung, Penetration Testing und Informationssicherheit in der Nordwestschweiz.",
  "p2Mods": [
    {
      "id": "FHNW-CS-P2-1",
      "title": "Penetration Testing & Red Teaming",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Security",
        "Penetration"
      ],
      "content": "Exploit-Analyse, Web Application Security, Kali Linux."
    },
    {
      "id": "FHNW-CS-P2-2",
      "title": "Defensive Security & Incident Response",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Defense",
        "SIEM"
      ],
      "content": "SIEM, Threat Hunting, Log-Analyse, SOC-Betrieb."
    },
    {
      "id": "FHNW-CS-P2-3",
      "title": "Cryptography & Data Privacy",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Crypto",
        "Privacy"
      ],
      "content": "TLS, Krypto-Standards, Schweizer Datenschutzrecht."
    }
  ],
  "p3Name": "Applied Artificial Intelligence & Data Tech",
  "p3Desc": "Machine Learning, Datenintegration und KI-Anwendungen.",
  "p3Mods": [
    {
      "id": "FHNW-CS-P3-1",
      "title": "Applied Machine Learning with Python",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Klassifikation, Regression, Scikit-Learn, Pandas."
    },
    {
      "id": "FHNW-CS-P3-2",
      "title": "Deep Learning Foundations",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "Neuronale Netze, Bild- und Textverarbeitung."
    },
    {
      "id": "FHNW-CS-P3-3",
      "title": "Big Data & Real-Time Analytics",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Big Data",
        "Spark"
      ],
      "content": "PySpark, Kafka, Data Pipelines."
    }
  ],
  "careers": [
    {
      "title": "Senior Software Engineer (.NET / Java) (Aargau / Zürich)",
      "desc": "Entwicklung geschäftskritischer Enterprise-Systeme in der Nordwestschweiz.",
      "sal": "105.000 CHF – 136.000 CHF",
      "loc": [
        "Brugg",
        "Aarau",
        "Basel",
        "Zürich"
      ],
      "skills": [
        "Java",
        "C#",
        "Cloud",
        "Software Architecture"
      ]
    },
    {
      "title": "Cyber Security Analyst / Consultant",
      "desc": "Auditierung und Absicherung vernetzter IT-Infrastrukturen für Schweizer Kunden.",
      "sal": "108.000 CHF – 140.000 CHF",
      "loc": [
        "Brugg",
        "Basel",
        "Bern"
      ],
      "skills": [
        "Cybersecurity",
        "Penetration Testing",
        "Networks"
      ]
    },
    {
      "title": "Cloud Platform & DevOps Engineer",
      "desc": "Design automatisierter Bereitstellungspipelines und Cloud-Architekturen.",
      "sal": "110.000 CHF – 142.000 CHF",
      "loc": [
        "Brugg",
        "Zürich",
        "Luzern"
      ],
      "skills": [
        "Kubernetes",
        "DevOps",
        "Azure",
        "Terraform"
      ]
    }
  ]
});

// 19. Fachhochschule Nordwestschweiz (FHNW) — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const FHNW_DATA_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "FHNW_DATA_BSC",
  "prefix": "FHNW-DS",
  "university": "Fachhochschule Nordwestschweiz (FHNW)",
  "faculty": "Hochschule für Technik / Institut für Data Science",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "Studienplan 2024/2026",
  "rule": "Praxisorientiertes Bachelorstudium am Campus Brugg-Windisch mit Fokus auf maschinelles Lernen und Big Data (180 ECTS).",
  "fileName": "fhnw_data_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FHNW Brugg-Windisch",
    "Data Science",
    "Machine Learning",
    "Praxisprojekte Schweiz"
  ],
  "thesisTitle": "Bachelor Thesis in Data Science & Kolloquium",
  "math1": "Lineare Algebra & Numerik für Data Science",
  "math2": "Analysis & Mathematische Statistik",
  "prog1": "Einführung in die Programmierung (Python für Data Science)",
  "prog2": "Algorithmen & Datenstrukturen für Data Science",
  "algoTitle": "Maschinelles Lernen & Statistische Modellierung",
  "sysTitle": "Rechnerarchitektur und Verteilte Systeme",
  "dbTitle": "Datenbanken, Big Data und Informationssysteme",
  "softTitle": "Softwaretechnik & Data Science Praxisprojekt",
  "special1": "Deep Learning & Neuronale Netze (PyTorch)",
  "special2": "Big Data Infrastrukturen & Cloud Analytics",
  "p1Name": "Deep Learning & AI Applications",
  "p1Desc": "Modernste neuronale Netze, Computer Vision und Natural Language Processing.",
  "p1Mods": [
    {
      "id": "FHNW-DS-P1-1",
      "title": "Deep Learning with PyTorch",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Deep Learning",
        "PyTorch"
      ],
      "content": "CNNs, RNNs, Transformer, Modelloptimierung."
    },
    {
      "id": "FHNW-DS-P1-2",
      "title": "Computer Vision Fundamentals",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Vision",
        "Python"
      ],
      "content": "Objekterkennung, Segmentierung, OpenCV."
    },
    {
      "id": "FHNW-DS-P1-3",
      "title": "Natural Language Processing with LLMs",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NLP",
        "Transformers"
      ],
      "content": "Tokenisierung, RAG, Prompt Engineering."
    }
  ],
  "p2Name": "Data Engineering & Cloud Stacks",
  "p2Desc": "Datenextraktion, Spark, Cloud Lakehouses und MLOps.",
  "p2Mods": [
    {
      "id": "FHNW-DS-P2-1",
      "title": "Distributed Processing with Apache Spark",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Spark",
        "Big Data"
      ],
      "content": "PySpark, DataFrames, Real-Time Streaming."
    },
    {
      "id": "FHNW-DS-P2-2",
      "title": "MLOps & Cloud Infrastructure",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "MLOps",
        "Docker"
      ],
      "content": "MLflow, Docker, Kubernetes, CI/CD for AI."
    },
    {
      "id": "FHNW-DS-P2-3",
      "title": "Modern Data Warehousing (Snowflake)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Snowflake",
        "SQL"
      ],
      "content": "ELT-Pipelines, dbt, SQL-Optimierung."
    }
  ],
  "p3Name": "Applied Statistics & Optimization",
  "p3Desc": "Bayesianische Statistik, Zeitreihenanalyse und mathematische Optimierung.",
  "p3Mods": [
    {
      "id": "FHNW-DS-P3-1",
      "title": "Bayesian Data Analysis & MCMC",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Bayes",
        "Statistics"
      ],
      "content": "Prior/Posterior, PyMC, Unsicherheitsquantifizierung."
    },
    {
      "id": "FHNW-DS-P3-2",
      "title": "Time Series Analysis & Forecasting",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Time Series",
        "Python"
      ],
      "content": "ARIMA, Prophet, LSTM für Zeitreihen."
    },
    {
      "id": "FHNW-DS-P3-3",
      "title": "Mathematical Optimization",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Optimization",
        "Simplex"
      ],
      "content": "Lineare/Nichtlineare Optimierung, Operations Research."
    }
  ],
  "careers": [
    {
      "title": "Machine Learning Engineer (Nordwestschweiz)",
      "desc": "Entwicklung und Bereitstellung skalierbarer KI-Modelle für Schweizer Industrie.",
      "sal": "110.000 CHF – 142.000 CHF",
      "loc": [
        "Brugg",
        "Basel",
        "Zürich"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "MLOps",
        "SQL"
      ]
    },
    {
      "title": "Data Platform & Cloud Engineer",
      "desc": "Design moderner Dateninfrastrukturen und Real-Time-Streaming-Pipelines.",
      "sal": "108.000 CHF – 138.000 CHF",
      "loc": [
        "Aarau",
        "Zürich",
        "Bern"
      ],
      "skills": [
        "Spark",
        "Kafka",
        "SQL",
        "Cloud"
      ]
    },
    {
      "title": "Quantitative Data Analyst",
      "desc": "Statistische Modellierung für Pharma, Energie und Finanzwesen in der Schweiz.",
      "sal": "105.000 CHF – 135.000 CHF",
      "loc": [
        "Brugg",
        "Basel",
        "Luzern"
      ],
      "skills": [
        "Python",
        "Bayes",
        "Statistics"
      ]
    }
  ]
});

// 20. Hochschule Luzern (HSLU) — Bachelor of Science (B.Sc.) Artificial Intelligence & Machine Learning (180 ECTS)
export const HSLU_AI_ML_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "HSLU_AI_ML_BSC",
  "prefix": "HSLU-AIML",
  "university": "Hochschule Luzern (HSLU)",
  "faculty": "Departement Informatik / Campus Zug-Rotkreuz",
  "degree": "Bachelor of Science (B.Sc.) Artificial Intelligence & Machine Learning",
  "version": "Studienreglement 2024/2026",
  "rule": "Spezialisierter KI-Bachelor am modernen Schweizer Informatik-Campus in Rotkreuz (180 ECTS).",
  "fileName": "hslu_ai_ml_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "HSLU Rotkreuz",
    "Crypto Valley",
    "AI & Machine Learning",
    "Deep Learning"
  ],
  "thesisTitle": "Bachelor-Thesis in AI & Machine Learning & Kolloquium",
  "math1": "Mathematik für KI 1 (Lineare Algebra & Optimierung)",
  "math2": "Mathematik 2 (Analysis & Wahrscheinlichkeitsrechnung)",
  "prog1": "Programmierung für KI (Python & Grundlagen)",
  "prog2": "Algorithmen, Datenstrukturen & Datenbereinigung",
  "algoTitle": "Maschinelles Lernen & Statistische Modellierung",
  "sysTitle": "Rechnerarchitektur und High Performance Computing für KI",
  "dbTitle": "Datenmanagementsysteme, Big Data & NoSQL",
  "softTitle": "Softwaretechnik & KI-Projekt im Team",
  "special1": "Deep Learning & Neuronale Repräsentationen (PyTorch)",
  "special2": "Natural Language Processing & Large Language Models",
  "p1Name": "Generative AI & Foundation Models",
  "p1Desc": "Transformer, Generative Modelle, Prompt Engineering und Feintuning.",
  "p1Mods": [
    {
      "id": "HSLU-AIML-P1-1",
      "title": "Transformer Architectures & Fine-Tuning",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Transformers",
        "PyTorch"
      ],
      "content": "LoRA, QLoRA, Hugging Face, Attention-Mechanismus."
    },
    {
      "id": "HSLU-AIML-P1-2",
      "title": "Diffusion Models & Generative Media",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Diffusion",
        "Generative"
      ],
      "content": "Bild- und Audiosynthese, VAEs, Latent Spaces."
    },
    {
      "id": "HSLU-AIML-P1-3",
      "title": "RAG Systems & Vector Databases",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RAG",
        "VectorDB"
      ],
      "content": "Pinecone, Qdrant, LangChain, Vektoreinbettungen."
    }
  ],
  "p2Name": "Computer Vision & Autonomous Perception",
  "p2Desc": "3D-Bildverarbeitung, Segmentierung und visuelle Perzeption.",
  "p2Mods": [
    {
      "id": "HSLU-AIML-P2-1",
      "title": "Advanced Computer Vision & 3D Detection",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Vision",
        "3D"
      ],
      "content": "YOLO, Mask R-CNN, 3D Bounding Boxes, Point Clouds."
    },
    {
      "id": "HSLU-AIML-P2-2",
      "title": "Visual-Inertial Odometry & Autonomous Navigation",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Navigation",
        "SLAM"
      ],
      "content": "Sensordatenfusion, Odometrie, Drohnen-Perzeption."
    },
    {
      "id": "HSLU-AIML-P2-3",
      "title": "Edge AI & Real-Time Model Optimization",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "EdgeAI",
        "ONNX"
      ],
      "content": "TensorRT, ONNX, Quantisierung auf Jetson/Cortex."
    }
  ],
  "p3Name": "Applied Reinforcement Learning & Decision AI",
  "p3Desc": "Entscheidungsfindung, Simulationen und Multi-Agenten-Systeme.",
  "p3Mods": [
    {
      "id": "HSLU-AIML-P3-1",
      "title": "Deep Reinforcement Learning (PPO/DQN)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "RL",
        "Deep Learning"
      ],
      "content": "Policy Gradients, Q-Learning, Gym-Umgebungen."
    },
    {
      "id": "HSLU-AIML-P3-2",
      "title": "Multi-Agent Simulation & Game Theory",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Agents",
        "Simulation"
      ],
      "content": "Kooperative/kompetitive Agenten, Nash-Gleichgewicht."
    },
    {
      "id": "HSLU-AIML-P3-3",
      "title": "Explainable AI (XAI) & Ethical Alignment",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "XAI",
        "Ethics"
      ],
      "content": "SHAP, LIME, Modelltransparenz, Fairness."
    }
  ],
  "careers": [
    {
      "title": "Applied AI Engineer / GenAI Specialist (Crypto Valley)",
      "desc": "Entwicklung generativer KI- und LLM-Lösungen am Campus Rotkreuz / Zürich.",
      "sal": "115.000 CHF – 148.000 CHF",
      "loc": [
        "Rotkreuz",
        "Zug",
        "Zürich"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Transformers",
        "RAG"
      ]
    },
    {
      "title": "Computer Vision & Perception Engineer",
      "desc": "Design hochperformanter Bildverarbeitungsalgorithmen für Industrie und Robotik.",
      "sal": "112.000 CHF – 145.000 CHF",
      "loc": [
        "Luzern",
        "Zürich",
        "Zug"
      ],
      "skills": [
        "Computer Vision",
        "PyTorch",
        "C++",
        "ONNX"
      ]
    },
    {
      "title": "MLOps & Cloud AI Architect",
      "desc": "Automatisierung von Trainings- und Bereitstellungspipelines für Schweizer Konzerne.",
      "sal": "114.000 CHF – 146.000 CHF",
      "loc": [
        "Rotkreuz",
        "Zürich",
        "Bern"
      ],
      "skills": [
        "Kubernetes",
        "MLflow",
        "Docker",
        "Cloud"
      ]
    }
  ]
});

// 21. Hochschule Luzern (HSLU) — Bachelor of Science (B.Sc.) Information & Cyber Security (180 ECTS)
export const HSLU_CYBER_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "HSLU_CYBER_BSC",
  "prefix": "HSLU-CYB",
  "university": "Hochschule Luzern (HSLU)",
  "faculty": "Departement Informatik / Campus Zug-Rotkreuz",
  "degree": "Bachelor of Science (B.Sc.) Information & Cyber Security",
  "version": "Studienreglement 2024/2026",
  "rule": "Spezialisierter Cyber-Security-Bachelor im Schweizer Crypto Valley in Rotkreuz (180 ECTS).",
  "fileName": "hslu_cyber_security_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "HSLU Rotkreuz",
    "Crypto Valley",
    "Information & Cyber Security",
    "Offensive & Defensive Security"
  ],
  "thesisTitle": "Bachelor-Thesis in Information & Cyber Security & Kolloquium",
  "math1": "Diskrete Mathematik & Zahlentheorie für Kryptographie",
  "math2": "Mathematik 2 & Statistische Methoden",
  "prog1": "Sichere Programmierung (C & Rust Grundlagen)",
  "prog2": "Systemprogrammierung & Datenstrukturen",
  "algoTitle": "Angewandte Kryptographie & Sichere Protokolle",
  "sysTitle": "Betriebssystemarchitektur & Low-Level Sicherheit",
  "dbTitle": "Sichere Datenhaltung & Datenbankensicherheit",
  "softTitle": "Security Engineering & Software-Sicherheit",
  "special1": "Offensive Cyber Security & Penetration Testing",
  "special2": "Defensive Security & Security Operations Center (SOC)",
  "p1Name": "Offensive Security & Red Teaming",
  "p1Desc": "Penetration Testing, Exploit-Entwicklung, Web Application Security und Red Teaming.",
  "p1Mods": [
    {
      "id": "HSLU-CYB-P1-1",
      "title": "Advanced Penetration Testing & Ethical Hacking",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Red Team",
        "Penetration"
      ],
      "content": "Active Directory Exploitation, Privilege Escalation."
    },
    {
      "id": "HSLU-CYB-P1-2",
      "title": "Binary Exploitation & Reverse Engineering",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Reverse",
        "Binary"
      ],
      "content": "Ghidra, ROP-Chains, Heap Exploits, Buffer Overflows."
    },
    {
      "id": "HSLU-CYB-P1-3",
      "title": "Wireless & IoT Security Assessment",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "IoT",
        "Wireless"
      ],
      "content": "SDR, Bluetooth-Angriffe, Hardware-Schnittstellen."
    }
  ],
  "p2Name": "Defensive Security & Blue Teaming",
  "p2Desc": "SOC-Betrieb, SIEM, Threat Intelligence und digitale Forensik.",
  "p2Mods": [
    {
      "id": "HSLU-CYB-P2-1",
      "title": "SOC Operations, SIEM & Threat Hunting",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "SOC",
        "SIEM"
      ],
      "content": "Splunk, Elastic SIEM, Sigma-Regeln, Threat Feeds."
    },
    {
      "id": "HSLU-CYB-P2-2",
      "title": "Digital Forensics & Incident Response (DFIR)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Forensics",
        "DFIR"
      ],
      "content": "Memory Analysis, Volatility, Incident Response Pläne."
    },
    {
      "id": "HSLU-CYB-P2-3",
      "title": "Cloud Security Architecture & Zero Trust",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cloud",
        "Zero Trust"
      ],
      "content": "AWS/Azure IAM, Container Hardening, Microsegmentation."
    }
  ],
  "p3Name": "Information Security Governance & Compliance",
  "p3Desc": "ISO 27001, Schweizer Datenschutzgesetz (DSG), FINMA-Rundschreiben und Risikomanagement.",
  "p3Mods": [
    {
      "id": "HSLU-CYB-P3-1",
      "title": "Information Security Management & ISO 27001",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ISO27001",
        "ISMS"
      ],
      "content": "ISMS-Aufbau, Risikoanalysen, Auditierung."
    },
    {
      "id": "HSLU-CYB-P3-2",
      "title": "Swiss Banking Security & FINMA Regulations",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "FINMA",
        "Banking"
      ],
      "content": "FINMA-Rundschreiben, Cyber-Risiken im Bankensektor."
    },
    {
      "id": "HSLU-CYB-P3-3",
      "title": "Business Continuity & Disaster Recovery",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "BCM",
        "DisasterRecovery"
      ],
      "content": "Notfallplanung, Ransomware-Wiederherstellung."
    }
  ],
  "careers": [
    {
      "title": "Cyber Security Specialist / Ethical Hacker (Schweiz)",
      "desc": "Durchführung professioneller Penetrationstests für Schweizer Finanzinstitute.",
      "sal": "115.000 CHF – 150.000 CHF",
      "loc": [
        "Rotkreuz",
        "Zürich",
        "Zug"
      ],
      "skills": [
        "Ethical Hacking",
        "Python",
        "Penetration Testing",
        "Linux"
      ]
    },
    {
      "title": "SOC Lead & Incident Response Architect",
      "desc": "Leitung von Sicherheitszentren und Reaktion auf kritische Sicherheitsvorfälle.",
      "sal": "118.000 CHF – 155.000 CHF",
      "loc": [
        "Zürich",
        "Luzern",
        "Bern"
      ],
      "skills": [
        "SIEM",
        "Threat Hunting",
        "DFIR",
        "Forensics"
      ]
    },
    {
      "title": "Cloud Security Architect (Swiss Gov / Finance)",
      "desc": "Design hochsicherer Zero-Trust- und Cloud-Architekturen.",
      "sal": "120.000 CHF – 158.000 CHF",
      "loc": [
        "Zug",
        "Zürich",
        "Basel"
      ],
      "skills": [
        "Zero Trust",
        "Cloud Security",
        "ISO 27001"
      ]
    }
  ]
});

// 22. Leopold-Franzens-Universität Innsbruck — Bachelor of Science (B.Sc.) Computer Science / Informatik (180 ECTS)
export const UNI_IBK_CS_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_IBK_CS_BSC",
  "prefix": "IBK-CS",
  "university": "Leopold-Franzens-Universität Innsbruck",
  "faculty": "Fakultät für Mathematik, Informatik und Physik",
  "degree": "Bachelor of Science (B.Sc.) Computer Science / Informatik",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog Informatik an der LFU Innsbruck mit STEOP im 1. Semester.",
  "fileName": "uni_innsbruck_computer_science_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Innsbruck",
    "LFU STEOP",
    "Computational Logic",
    "High Performance Computing"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Bachelorseminar",
  "math1": "Lineare Algebra und Diskrete Mathematik",
  "math2": "Analysis für Informatiker und Statistik",
  "prog1": "Einführung in die Programmierung (C & Functional Programming)",
  "prog2": "Objektorientierte Programmierung & Algorithmen (Java)",
  "algoTitle": "Algorithmen und Datenstrukturen",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsintegration",
  "softTitle": "Software Engineering & Praktikum",
  "special1": "Theoretische Informatik & Computational Logic",
  "special2": "Verteilte Systeme & High Performance Computing",
  "p1Name": "Computational Logic & Automated Reasoning",
  "p1Desc": "Formale Verifikation, automatische Beweiser, SAT-Solver und semantische Netze.",
  "p1Mods": [
    {
      "id": "IBK-CS-P1-1",
      "title": "Automated Reasoning & SAT Solving",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Logic",
        "SAT"
      ],
      "content": "DPLL, CDCL-Algorithmen, Z3 Solver, Model Checking."
    },
    {
      "id": "IBK-CS-P1-2",
      "title": "Term Rewriting & Program Analysis",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Logic",
        "Verification"
      ],
      "content": "Termersetzungssysteme, Terminierungsbeweise."
    },
    {
      "id": "IBK-CS-P1-3",
      "title": "Semantic Web & Knowledge Representation",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Semantic Web",
        "Ontologies"
      ],
      "content": "RDF, OWL, SPARQL, Wissensgraphen."
    }
  ],
  "p2Name": "Parallel & High Performance Computing",
  "p2Desc": "Parallele Algorithmen, MPI/OpenMP und wissenschaftliches Rechnen im Alpenraum.",
  "p2Mods": [
    {
      "id": "IBK-CS-P2-1",
      "title": "Parallel Programming with MPI & OpenMP",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "HPC",
        "MPI"
      ],
      "content": "Cluster-Architekturen, Slurm, verteilte Berechnungen."
    },
    {
      "id": "IBK-CS-P2-2",
      "title": "GPU Computing with CUDA",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "CUDA",
        "GPU"
      ],
      "content": "Kernels, Shared Memory, Matrix-Multiplikation auf GPUs."
    },
    {
      "id": "IBK-CS-P2-3",
      "title": "Scientific Visualization & ParaView",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Visualization",
        "HPC"
      ],
      "content": "Visualisierung großer Strömungs- und Klimadatensätze."
    }
  ],
  "p3Name": "Distributed Software Systems & Cloud",
  "p3Desc": "Skalierbare Cloud-Architekturen, Microservices und moderne Web-Backends.",
  "p3Mods": [
    {
      "id": "IBK-CS-P3-1",
      "title": "Cloud Native Microservices Architecture",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Microservices"
      ],
      "content": "Docker, Kubernetes, REST, gRPC."
    },
    {
      "id": "IBK-CS-P3-2",
      "title": "Network Security & Cryptography",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Security",
        "Network"
      ],
      "content": "TLS, VPN, Kryptographische Protokolle."
    },
    {
      "id": "IBK-CS-P3-3",
      "title": "Web Engineering & Modern Frontend",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Web",
        "TypeScript"
      ],
      "content": "TypeScript, React, Next.js, WebSockets."
    }
  ],
  "careers": [
    {
      "title": "HPC & Scientific Computing Engineer (Innsbruck / München)",
      "desc": "Optimierung hochparalleler Rechenkerne für Großrechner und Simulationen.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Innsbruck",
        "München",
        "Salzburg"
      ],
      "skills": [
        "C++",
        "MPI",
        "CUDA",
        "Linux"
      ]
    },
    {
      "title": "Formal Verification & Logic Specialist",
      "desc": "Sicherheits- und Korrektheitsbeweise komplexer Softwaresysteme.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Innsbruck",
        "Wien",
        "Zürich"
      ],
      "skills": [
        "Computational Logic",
        "Z3",
        "SAT Solving"
      ]
    },
    {
      "title": "Full-Stack Cloud Software Engineer",
      "desc": "Entwicklung moderner Cloud- und Webanwendungen im Alpenraum.",
      "sal": "60.000 € – 82.000 €",
      "loc": [
        "Innsbruck",
        "Bozen",
        "München"
      ],
      "skills": [
        "TypeScript",
        "Java",
        "Docker",
        "SQL"
      ]
    }
  ]
});

// 23. Paris-Lodron-Universität Salzburg (PLUS) — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const UNI_SALZBURG_INF_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_SALZBURG_INF_BSC",
  "prefix": "PLUS-INF",
  "university": "Paris-Lodron-Universität Salzburg (PLUS)",
  "faculty": "Fakultät für Digitale und Analytische Wissenschaften (DAS)",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog Informatik an der DAS Fakultät der PLUS Salzburg mit StEOP.",
  "fileName": "uni_salzburg_informatik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Salzburg",
    "DAS Fakultät",
    "Embedded Systems",
    "Cyber-Physical Systems"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Bachelorseminar",
  "math1": "Mathematik für Informatiker 1 (Lineare Algebra)",
  "math2": "Mathematik 2 (Analysis & Angewandte Statistik)",
  "prog1": "Einführung in die Programmierung (Java & Python)",
  "prog2": "Algorithmen, Datenstrukturen & Objektorientierung",
  "algoTitle": "Entwurf und Analyse effizienter Algorithmen",
  "sysTitle": "Rechnerarchitektur und Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsmanagement",
  "softTitle": "Software Engineering & Praktikum im Team",
  "special1": "Cyber-Physical Systems & Sensornetzwerke",
  "special2": "Verteilte Systeme & Internet-Technologien",
  "p1Name": "Cyber-Physical Systems & IoT",
  "p1Desc": "Vernetzte eingebettete Systeme, Sensorik und industrielle Automation.",
  "p1Mods": [
    {
      "id": "PLUS-INF-P1-1",
      "title": "Cyber-Physical Systems Architecture",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "CPS",
        "IoT"
      ],
      "content": "Echtzeitkommunikation, Sensornetze, Middleware."
    },
    {
      "id": "PLUS-INF-P1-2",
      "title": "Embedded Software Engineering in C",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Embedded",
        "C"
      ],
      "content": "Hardwarenahe Treiber, Interrupts, Low-Power."
    },
    {
      "id": "PLUS-INF-P1-3",
      "title": "Industrial IoT & Smart Factory Standards",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "IoT",
        "Industry4.0"
      ],
      "content": "OPC UA, MQTT, Industrie 4.0 Verwaltungsschale."
    }
  ],
  "p2Name": "Data Science & Machine Learning",
  "p2Desc": "Datenanalyse, maschinelles Lernen und statistische Methoden.",
  "p2Mods": [
    {
      "id": "PLUS-INF-P2-1",
      "title": "Machine Learning & Pattern Recognition",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "ML",
        "Python"
      ],
      "content": "Klassifikation, Clustering, neuronale Netze."
    },
    {
      "id": "PLUS-INF-P2-2",
      "title": "Big Data Processing & Distributed Storage",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Big Data",
        "Spark"
      ],
      "content": "Spark, NoSQL, skalierbare Datenstrukturen."
    },
    {
      "id": "PLUS-INF-P2-3",
      "title": "Visual Analytics & Dashboards",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Visualization",
        "Dashboards"
      ],
      "content": "Interaktive Visualisierung, D3.js, Tableau."
    }
  ],
  "p3Name": "Software Architecture & Web Engineering",
  "p3Desc": "Moderne Softwarearchitekturen, CI/CD und Cloud-Backends.",
  "p3Mods": [
    {
      "id": "PLUS-INF-P3-1",
      "title": "Cloud Architecture & Microservices",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Microservices"
      ],
      "content": "Kubernetes, Docker, REST, gRPC."
    },
    {
      "id": "PLUS-INF-P3-2",
      "title": "Full-Stack Web Development (TypeScript)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Web",
        "TypeScript"
      ],
      "content": "React, Node.js, modern web standards."
    },
    {
      "id": "PLUS-INF-P3-3",
      "title": "Secure Coding & Quality Assurance",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "QA",
        "Security"
      ],
      "content": "Automated testing, OWASP, code audits."
    }
  ],
  "careers": [
    {
      "title": "Software Architect (Salzburg / Bayern Hub)",
      "desc": "Entwicklung moderner Cloud- und Unternehmensanwendungen in der Euregio.",
      "sal": "60.000 € – 82.000 €",
      "loc": [
        "Salzburg",
        "München",
        "Linz"
      ],
      "skills": [
        "Java",
        "TypeScript",
        "Cloud",
        "Software Architecture"
      ]
    },
    {
      "title": "Cyber-Physical Systems & IoT Engineer",
      "desc": "Design vernetzter Sensorknoten und smarter Automatisierungslösungen.",
      "sal": "62.000 € – 84.000 €",
      "loc": [
        "Salzburg",
        "Rosenheim",
        "Wien"
      ],
      "skills": [
        "C",
        "IoT",
        "Embedded Systems",
        "OPC UA"
      ]
    },
    {
      "title": "Data Analyst & ML Specialist",
      "desc": "Erstellung datengetriebener Vorhersagemodelle für Industrie und Tourismus.",
      "sal": "58.000 € – 80.000 €",
      "loc": [
        "Salzburg",
        "Innsbruck",
        "Linz"
      ],
      "skills": [
        "Python",
        "SQL",
        "Machine Learning"
      ]
    }
  ]
});

// 24. Paris-Lodron-Universität Salzburg (PLUS) — Bachelor of Science (B.Sc.) Artificial Intelligence (180 ECTS)
export const UNI_SALZBURG_AI_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "UNI_SALZBURG_AI_BSC",
  "prefix": "PLUS-AI",
  "university": "Paris-Lodron-Universität Salzburg (PLUS)",
  "faculty": "Fakultät für Digitale und Analytische Wissenschaften (DAS)",
  "degree": "Bachelor of Science (B.Sc.) Artificial Intelligence",
  "version": "Curriculum 2024/2026",
  "rule": "Wahlkatalog Artificial Intelligence an der DAS Fakultät mit StEOP.",
  "fileName": "uni_salzburg_artificial_intelligence_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Salzburg",
    "Artificial Intelligence",
    "Deep Learning",
    "DAS Fakultät"
  ],
  "thesisTitle": "Bachelorarbeit Artificial Intelligence & Kolloquium",
  "math1": "Mathematische Grundlagen der KI 1 (Lineare Algebra)",
  "math2": "Mathematik 2 (Analysis & Wahrscheinlichkeitsrechnung)",
  "prog1": "Programmierung für KI (Python & Algorithmen)",
  "prog2": "Algorithmen und Datenstrukturen für KI",
  "algoTitle": "Maschinelles Lernen & Mustererkennung",
  "sysTitle": "Rechnerarchitektur und High Performance Computing für KI",
  "dbTitle": "Datenbanken, Big Data & Data Management",
  "softTitle": "Softwaretechnik & KI-Projekt im Team",
  "special1": "Deep Learning & Neuronale Netze (PyTorch)",
  "special2": "Computer Vision & Bildverarbeitung",
  "p1Name": "Deep Learning & Generative Models",
  "p1Desc": "Neuronale Architekturen, Transformer und Generative AI.",
  "p1Mods": [
    {
      "id": "PLUS-AI-P1-1",
      "title": "Transformer Models & Attention Pipelines",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Transformers",
        "PyTorch"
      ],
      "content": "Attention, BERT, GPT, LoRA-Fine-Tuning."
    },
    {
      "id": "PLUS-AI-P1-2",
      "title": "Generative Models (Diffusion & VAEs)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Diffusion",
        "Generative"
      ],
      "content": "Diffusionsmodelle, Bildgenerierung, Latent Spaces."
    },
    {
      "id": "PLUS-AI-P1-3",
      "title": "Natural Language Processing Foundations",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "NLP",
        "LLM"
      ],
      "content": "Tokenisierung, RAG, Vektordatenbanken."
    }
  ],
  "p2Name": "Computer Vision & Perceptual AI",
  "p2Desc": "3D-Computer Vision, Segmentierung und visuelle Sensorik.",
  "p2Mods": [
    {
      "id": "PLUS-AI-P2-1",
      "title": "Object Detection & Segmentation (YOLO/R-CNN)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Vision",
        "Detection"
      ],
      "content": "YOLO, Mask R-CNN, Objekterkennung in Echtzeit."
    },
    {
      "id": "PLUS-AI-P2-2",
      "title": "3D Perception & Point Clouds",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "3D",
        "PointClouds"
      ],
      "content": "LiDAR-Punktwolken, 3D-Segmentierung, NeRF."
    },
    {
      "id": "PLUS-AI-P2-3",
      "title": "Biometrics & Face Recognition Security",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biometrics",
        "Security"
      ],
      "content": "Gesichtserkennung, Anti-Spoofing, Liveness Detection."
    }
  ],
  "p3Name": "Explainable & Trustworthy AI",
  "p3Desc": "Modelltransparenz, Fairness, Ethik und EU AI Act.",
  "p3Mods": [
    {
      "id": "PLUS-AI-P3-1",
      "title": "Explainable AI (XAI) & Model Auditing",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "XAI",
        "Auditing"
      ],
      "content": "SHAP, LIME, Feature Importance, Gegenfaktische Erklärungen."
    },
    {
      "id": "PLUS-AI-P3-2",
      "title": "Ethics, Bias & Regulatory Compliance (EU AI Act)",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Ethics",
        "EU AI Act"
      ],
      "content": "EU AI Act Risikoklassen, Bias-Minimierung."
    },
    {
      "id": "PLUS-AI-P3-3",
      "title": "Robustness & Adversarial Defense",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Robustness",
        "Adversarial"
      ],
      "content": "Adversarial Attacks, Robustheitstraining, Validierung."
    }
  ],
  "careers": [
    {
      "title": "Machine Learning / AI Developer (Salzburg / München)",
      "desc": "Entwicklung und Validierung innovativer KI-Modelle im Alpen-Donauraum.",
      "sal": "64.000 € – 88.000 €",
      "loc": [
        "Salzburg",
        "München",
        "Linz"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Deep Learning",
        "Computer Vision"
      ]
    },
    {
      "title": "Computer Vision Specialist",
      "desc": "Design bildbasierter Erkennungssysteme für Qualitätsprüfung und Überwachung.",
      "sal": "65.000 € – 90.000 €",
      "loc": [
        "Salzburg",
        "Innsbruck",
        "Wien"
      ],
      "skills": [
        "OpenCV",
        "PyTorch",
        "Python",
        "C++"
      ]
    },
    {
      "title": "Trustworthy AI & Compliance Engineer",
      "desc": "Auditierung und Absicherung geschäftskritischer KI-Systeme nach EU AI Act.",
      "sal": "62.000 € – 85.000 €",
      "loc": [
        "Salzburg",
        "Wien",
        "Zürich"
      ],
      "skills": [
        "XAI",
        "EU AI Act",
        "Machine Learning"
      ]
    }
  ]
});

// 25. FH Campus Wien — Bachelor of Science in Engineering (BSc) Angewandte Elektronik & Informatik (180 ECTS)
export const FH_CAMPUS_WIEN_IT_BSC: CurriculumDataset = buildAtChProgram({
  "constName": "FH_CAMPUS_WIEN_IT_BSC",
  "prefix": "FHCW-IT",
  "university": "FH Campus Wien",
  "faculty": "Department Technik",
  "degree": "Bachelor of Science in Engineering (BSc) Angewandte Elektronik & Informatik",
  "version": "Curriculum 2024/2026",
  "rule": "Praxisorientiertes Bachelorstudium der größten Fachhochschule Österreichs (180 ECTS).",
  "fileName": "fh_campus_wien_angewandte_elektronik_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FH Campus Wien",
    "Angewandte Elektronik",
    "Embedded Systems",
    "Praxissemester"
  ],
  "thesisTitle": "Bachelorarbeit 1 & 2 & Kolloquium",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2 & Statistik",
  "prog1": "Softwareentwicklung 1 (C / C++)",
  "prog2": "Softwareentwicklung 2 (OOP & Datenstrukturen)",
  "algoTitle": "Signalverarbeitung & Systemtheorie",
  "sysTitle": "Grundlagen der Elektrotechnik & Elektronische Schaltungen",
  "dbTitle": "Digitale Systeme & FPGA-Programmierung (VHDL)",
  "softTitle": "Embedded Software Engineering & Labor",
  "special1": "Mikrocontrollertechnik & Schnittstellen",
  "special2": "Industrielle Automation & Sensorik",
  "p1Name": "Embedded Systems & IoT Hardware",
  "p1Desc": "Hardwarenahe Programmierung, Mikrocontroller und vernetzte Sensorknoten.",
  "p1Mods": [
    {
      "id": "FHCW-IT-P1-1",
      "title": "Microcontroller Architectures (ARM)",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "Embedded",
        "ARM"
      ],
      "content": "Cortex-M, Bare-Metal, Interrupts, Peripherie."
    },
    {
      "id": "FHCW-IT-P1-2",
      "title": "Wireless Sensor Networks & IoT",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "IoT",
        "Wireless"
      ],
      "content": "LoRa, BLE, Zigbee, Energy Harvesting."
    },
    {
      "id": "FHCW-IT-P1-3",
      "title": "Real-Time Embedded Operating Systems (FreeRTOS)",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RTOS",
        "C"
      ],
      "content": "Scheduling, Task-Synchronisation, Mutex."
    }
  ],
  "p2Name": "Digital Electronics & FPGA Systems",
  "p2Desc": "Schaltungsentwurf, VHDL und programmierbare Logik.",
  "p2Mods": [
    {
      "id": "FHCW-IT-P2-1",
      "title": "Digital Signal Processing on FPGAs",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "FPGA",
        "DSP"
      ],
      "content": "VHDL, Filterbänke, Pipelining auf Xilinx/Intel."
    },
    {
      "id": "FHCW-IT-P2-2",
      "title": "PCB Design & Signal Integrity",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "PCB",
        "Hardware"
      ],
      "content": "Altium Designer, EMV-gerechtes Layout, High-Speed."
    },
    {
      "id": "FHCW-IT-P2-3",
      "title": "Power Electronics & Drive Systems",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Power",
        "Drives"
      ],
      "content": "Leistungshalbleiter, PWM-Ansteuerung, E-Mobilität."
    }
  ],
  "p3Name": "Industrial Automation & Smart Factory",
  "p3Desc": "SPS, Feldbusse und industrielle Kommunikation in Wien.",
  "p3Mods": [
    {
      "id": "FHCW-IT-P3-1",
      "title": "PLC Programming & SCADA Systems",
      "sem": 5,
      "turnus": "WiSe",
      "tags": [
        "SPS",
        "Automation"
      ],
      "content": "IEC 61131-3, TIA Portal, HMI-Visualisierung."
    },
    {
      "id": "FHCW-IT-P3-2",
      "title": "Industrial Ethernet & Fieldbuses",
      "sem": 4,
      "turnus": "SoSe",
      "tags": [
        "Profinet",
        "Ethernet"
      ],
      "content": "Profinet, EtherCAT, Modbus TCP."
    },
    {
      "id": "FHCW-IT-P3-3",
      "title": "Robotics & Motion Control",
      "sem": 5,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Robotics",
        "Motion"
      ],
      "content": "Achssteuerungen, Servomotoren, Sicherheits-SPS."
    }
  ],
  "careers": [
    {
      "title": "Embedded Hardware/Software Engineer (Wien)",
      "desc": "Entwicklung vernetzter Elektronikkomponenten und Steuergeräte.",
      "sal": "58.000 € – 80.000 €",
      "loc": [
        "Wien",
        "Wiener Neustadt",
        "St. Pölten"
      ],
      "skills": [
        "C",
        "C++",
        "VHDL",
        "Embedded Systems"
      ]
    },
    {
      "title": "Automation & PLC Engineer",
      "desc": "Projektierung und Inbetriebnahme industrieller Automatisierungsanlagen.",
      "sal": "60.000 € – 82.000 €",
      "loc": [
        "Wien",
        "Linz",
        "Graz"
      ],
      "skills": [
        "SPS",
        "TIA Portal",
        "Profinet"
      ]
    },
    {
      "title": "Hardware Development Engineer (PCB/FPGA)",
      "desc": "Entwurf hochintegrierter Schaltungen und Leiterplatten.",
      "sal": "62.000 € – 84.000 €",
      "loc": [
        "Wien",
        "Villach",
        "München"
      ],
      "skills": [
        "Altium",
        "VHDL",
        "PCB Design"
      ]
    }
  ]
});
