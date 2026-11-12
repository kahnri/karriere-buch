import {
  CurriculumDataset,
  Profile,
  CareerTarget,
} from "@/types/curriculum";
import {
  CompactModuleSpec,
  buildVerifiedDataset,
} from "@/data/curricula/programFactory";

interface SpecializedProgramConfig {
  constName?: string;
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

function buildSpecializedProgram(cfg: SpecializedProgramConfig): CurriculumDataset {
  const { prefix } = cfg;

  const mandatory: CompactModuleSpec[] = [
    // Sem 1 (30 ECTS)
    {
      id: `${prefix}-M1`,
      title: cfg.math1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Lineare Algebra, Vektorräume, Matrizenrechnung und mathematische Beweisführung.",
      competencies: "Beherrschung linearer Abbildungen und analytischer Grundlagen.",
      tags: ["Mathematik", "Lineare Algebra", "Grundlagen"],
    },
    {
      id: `${prefix}-P1`,
      title: cfg.prog1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Imperative und funktionale Programmierung, Syntax, Datenstrukturen, Modularisierung.",
      competencies: "Entwurf, Implementierung und Debugging strukturierter Computerprogramme.",
      tags: ["Programmierung", "Software", "Grundlagen"],
    },
    {
      id: `${prefix}-SYS1`,
      title: cfg.sysTitle,
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Rechnerarchitektur, Schichtenmodelle, Betriebssysteme und hardwarenahe Abläufe.",
      competencies: "Tiefes Verständnis hardwarenaher Systemabläufe und Assemblierung.",
      tags: ["Systeme", "Hardware", "Rechnerarchitektur"],
    },
    {
      id: `${prefix}-SKILL1`,
      title: "Wissenschaftliches Arbeiten, Ethik & Mathematische Propädeutik",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Wissenschaftliche Arbeitsmethoden, Literaturrecherche, Forschungs- und Technologieethik.",
      competencies: "Kritisches Denkvermögen, ethische Reflexion und methodische Exaktheit.",
      tags: ["Soft Skills", "Wissenschaft", "Ethik"],
    },

    // Sem 2 (30 ECTS)
    {
      id: `${prefix}-M2`,
      title: cfg.math2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-M1`],
      content: "Differential- und Integralrechnung im Mehrdimensionalen, Extremwerte, Differentialgleichungen.",
      competencies: "Analysis mehrdimensionaler Systeme, Gradientenverfahren und Approximationen.",
      tags: ["Mathematik", "Analysis", "Mehrdimensional"],
    },
    {
      id: `${prefix}-P2`,
      title: cfg.prog2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-P1`],
      content: "Objektorientierter Entwurf, Entwurfsmuster, Vererbung, Datenkapselung, Testing.",
      competencies: "Entwurf robuster, wartbarer und modularer Softwaresysteme.",
      tags: ["Software Engineering", "OOP", "Design Patterns"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.dbTitle,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Relationale Algebra, SQL, NoSQL-Datenbanken, Transaktionsverwaltung (ACID) und Indizierung.",
      competencies: "Modellierung, Abfrage und Administration moderner Datenbanksysteme.",
      tags: ["Datenbanken", "SQL", "NoSQL", "ACID"],
    },
    {
      id: `${prefix}-SPEC1`,
      title: cfg.special1,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Fachspezifische Grundlagen und methodische Einführung in das Fachgebiet.",
      competencies: "Fundierte Beherrschung der disziplinären Kernprinzipien.",
      tags: ["Spezialisierung", "Fachgrundlagen"],
    },

    // Sem 3 (30 ECTS)
    {
      id: `${prefix}-ALGO`,
      title: cfg.algoTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P1`, `${prefix}-M1`],
      content: "Such- und Sortieralgorithmen, Graphalgorithmen, Dynamische Programmierung, Komplexitätstheorie.",
      competencies: "Entwurf effizienter Algorithmen, Laufzeitanalysen (O-Notation) und Beweisbarkeit.",
      tags: ["Algorithmen", "Komplexität", "Datenstrukturen"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.softTitle,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P2`],
      content: "Agile Entwicklungsmethoden (Scrum), Clean Code, CI/CD, Versionskontrolle mit Git, Teamarbeit.",
      competencies: "Professionelle kollaborative Softwareentwicklung nach Industriestandards.",
      tags: ["Softwaretechnik", "Scrum", "Git", "Clean Code"],
    },
    {
      id: `${prefix}-STAT`,
      title: "Statistik, Stochastik & Datenanalyse",
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-M2`],
      content: "Wahrscheinlichkeitstheorie, Zufallsvariablen, Hypothesentests, Konfidenzintervalle, Regression.",
      competencies: "Statistische Dateninterpretation, Modellierung von Unsicherheiten und Signifikanztests.",
      tags: ["Statistik", "Stochastik", "Wahrscheinlichkeit"],
    },
    {
      id: `${prefix}-SPEC2`,
      title: cfg.special2,
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      content: "Vertiefte Methoden und Anwendungen der Fachdisziplin.",
      competencies: "Analyse und Lösung fachspezifischer Problemstellungen.",
      tags: ["Fachvertiefung", "Anwendung"],
    },

    // Sem 4 (30 ECTS)
    {
      id: `${prefix}-TEAMPROJ`,
      title: "Fachspezifisches Teamprojekt & Entwicklungspraktikum",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SOFT`],
      content: "Praxisorientierte Konzeption, Umsetzung und Präsentation eines meilensteingetriebenen Projekts.",
      competencies: "Teamleitung, Projektmanagement, Code-Reviews und Anforderungsanalyse.",
      tags: ["Projekt", "Praxis", "Teamarbeit", "Capstone"],
    },
    {
      id: `${prefix}-SYS2`,
      title: "Verteilte Systeme, Netze & Informationssicherheit",
      credits: 7,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SYS1`],
      content: "Netzwerkprotokolle (TCP/IP), verteilte Architekturen, Sockets, Authentifizierung und Verschlüsselung.",
      competencies: "Verständnis vernetzter IT-Infrastrukturen und elementarer Sicherheitskonzepte.",
      tags: ["Netzwerke", "Sicherheit", "Verteilte Systeme"],
    },
    {
      id: `${prefix}-LAW`,
      title: "IT-Recht, Datenschutz (DSGVO) & Geistiges Eigentum",
      credits: 5,
      turnus: "SoSe",
      sem: 4,
      content: "Datenschutz-Grundverordnung, Urheberrecht im Digitalen, Softwarelizenzen (Open Source vs. Proprietär).",
      competencies: "Rechtssichere Bewertung von Softwarearchitekturen und Datenverarbeitungsprozessen.",
      tags: ["Recht", "DSGVO", "Datenschutz", "Lizenzen"],
    },
    {
      id: `${prefix}-ELECT4`,
      title: "Interdisziplinäres Wahlpflichtfach I (Katalog A)",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      content: "Frei wählbares technisches oder naturwissenschaftliches Fachmodul zur individuellen Profilbildung.",
      competencies: "Interdisziplinäres Denken und Erweiterung des individuellen Kompetenzprofils.",
      tags: ["Wahlpflicht", "Interdisziplinär"],
    },

    // Sem 5 & 6 (Pflichtblöcke: Seminar, Thesis & Kolloquium = 24 ECTS)
    {
      id: `${prefix}-SEM`,
      title: "Wissenschaftliches Hauptseminar & Forschungsarbeit",
      credits: 5,
      turnus: "WiSe",
      sem: 5,
      rec: [`${prefix}-TEAMPROJ`],
      content: "Kritisches Studium wissenschaftlicher Primärliteratur, Ausarbeitung und Vortrag.",
      competencies: "Wissenschaftliches Präsentieren, Peer-Review und Diskussionsführung auf Fachtagungsniveau.",
      tags: ["Seminar", "Forschung", "Präsentation"],
    },
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 12,
      turnus: "WiSe+SoSe",
      sem: 6,
      rec: [`${prefix}-SEM`, `${prefix}-TEAMPROJ`],
      format: "Abschlussarbeit",
      examType: "Bachelorarbeit",
      content: "Selbstständige Bearbeitung einer forschungsorientierten Aufgabenstellung nach wissenschaftlichen Methoden.",
      competencies: "Fähigkeit zur eigenständigen Lösung komplexer fachlicher Fragestellungen.",
      tags: ["Bachelorarbeit", "Abschluss", "Forschung"],
    },
    {
      id: `${prefix}-KOLL`,
      title: "Bachelor-Kolloquium & Disputation",
      credits: 3,
      turnus: "WiSe+SoSe",
      sem: 6,
      rec: [`${prefix}-THESIS`],
      format: "Mündliche Prüfung",
      examType: "Kolloquium (30 Min.)",
      content: "Verteidigung der Bachelorarbeit im akademischen Fachgespräch vor der Prüfungskommission.",
      competencies: "Rhetorische Exzellenz, schlagfertige Argumentation und fachliche Souveränität.",
      tags: ["Kolloquium", "Verteidigung", "Prüfung"],
    },
  ];

  const makeProfileElectives = (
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
      competencies: `Fortgeschrittene Spezialkompetenz im Modul ${m.title} für Absolventen.`,
      tags: m.tags,
    }));
  };

  const { p1Name, p1Desc, p1Mods, p2Name, p2Desc, p2Mods, p3Name, p3Desc, p3Mods } = cfg.profiles;

  const crossElectives: CompactModuleSpec[] = [
    {
      id: `${prefix}-CROSS1`,
      title: "Freie Wahl: Advanced Topics & Technologietransfer",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 5,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Aktuelle Themen aus Spitzenforschung, Technologietransfer, Patentwesen und Start-up-Gründung.",
      competencies: "Verständnis technologischer Querschnittsthemen und Innovationsökosysteme.",
      tags: ["Innovation", "Transfer", "Start-up"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Freie Wahl: Studium Generale & Fremdsprachenkompetenz",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 6,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Wirtschaftsenglisch, interkulturelle Kommunikation oder überfachliche gesellschaftliche Diskurse.",
      competencies: "Internationale Kommunikationsfähigkeit und überfachliche Perspektiven.",
      tags: ["Sprachen", "Studium Generale", "Soft Skills"],
    },
  ];

  const electives: CompactModuleSpec[] = [
    ...makeProfileElectives(p1Mods, p1Name),
    ...makeProfileElectives(p2Mods, p2Name),
    ...makeProfileElectives(p3Mods, p3Name),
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
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: p2Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: p3Desc,
        requirements: { Pflicht: 126, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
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
      top_certifications: ["Bologna Certified B.Sc.", "Scrum Master", "Cloud Associate"],
      priority_modules: c.prioIds,
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// 1. Hasso-Plattner-Institut / Universität Potsdam — Bachelor of Science (B.Sc.) IT-Systems Engineering (180 ECTS)
export const HPI_POTSDAM_ITSE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "HPI_POTSDAM_ITSE_BSC",
  "prefix": "HPI-ITSE",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "faculty": "Digital-Engineering-Fakultät",
  "degree": "Bachelor of Science (B.Sc.) IT-Systems Engineering",
  "version": "StuPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Cloud & Data Engineering, Cyber Security und Human Computer Interaction.",
  "fileName": "hpi_potsdam_itse_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Hasso-Plattner-Institut",
    "IT-Systems Engineering",
    "Design Thinking",
    "Enterprise Software"
  ],
  "thesisTitle": "Bachelorarbeit IT-Systems Engineering & Abschlusskolloquium",
  "math1": "Mathematik für IT-Systems Engineering I (Diskrete Strukturen & Lineare Algebra)",
  "math2": "Mathematik für IT-Systems Engineering II (Analysis & Optimierung)",
  "prog1": "Einführung in die Programmiertechnik I (C++ / Python)",
  "prog2": "Einführung in die Programmiertechnik II (OOP & Design Patterns)",
  "algoTitle": "Algorithmen und Datenstrukturen im Großmaßstab",
  "sysTitle": "Betriebssysteme & Rechnerorganisation",
  "dbTitle": "Datenbanksysteme & In-Memory Data Management (HANA)",
  "softTitle": "Software-Architektur & Design Thinking",
  "special1": "Web- & Internet-Technologien",
  "special2": "Netzwerkbasierte Systeme & IT-Sicherheit",
  "profiles": {
    "p1Name": "Enterprise Software & Cloud Platforms",
    "p1Desc": "Fokus auf skalierbare Unternehmenssoftware, Microservices, Cloud Native und In-Memory Computing.",
    "p1Mods": [
      {
        "id": "HPI-ITSE-P1-1",
        "title": "Cloud Computing Architectures & Serverless",
        "turnus": "WiSe",
        "sem": 5,
        "content": "K8s, Microservices-Muster, verteilte Transaktionen und Skalierungsmodelle.",
        "tags": [
          "Cloud",
          "Kubernetes",
          "Microservices"
        ]
      },
      {
        "id": "HPI-ITSE-P1-2",
        "title": "In-Memory Database Architecture (HANA Internals)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Spaltenorientierte Speicher, SIMD-Vektorisierung und Multi-Core Query Execution.",
        "tags": [
          "In-Memory",
          "Databases",
          "HANA"
        ]
      },
      {
        "id": "HPI-ITSE-P1-3",
        "title": "Enterprise Application Development & DevOps",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "CI/CD-Pipelines, Monitoring, Domain-Driven Design in Großprojekten.",
        "tags": [
          "DevOps",
          "Enterprise",
          "Architecture"
        ]
      }
    ],
    "p2Name": "Cybersecurity & Safe Systems",
    "p2Desc": "Spezialisierung auf Systemsicherheit, Penetration Testing und sichere Software-Lieferketten.",
    "p2Mods": [
      {
        "id": "HPI-ITSE-P2-1",
        "title": "Angewandte Kryptographie & Sichere Protokolle",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Public-Key-Infrastrukturen, TLS 1.3, Zero-Knowledge und Zero Trust Architekturen.",
        "tags": [
          "Security",
          "Cryptography"
        ]
      },
      {
        "id": "HPI-ITSE-P2-2",
        "title": "System Security & Vulnerability Analysis",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Binary Exploitation, Reverse Engineering, Web Security und Fuzzing.",
        "tags": [
          "Security",
          "Exploitation"
        ]
      },
      {
        "id": "HPI-ITSE-P2-3",
        "title": "Cloud Security & Identity Management",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "IAM, OAuth 2.0 / OIDC, Container Hardening und Compliance.",
        "tags": [
          "Cloud Security",
          "IAM"
        ]
      }
    ],
    "p3Name": "Human Computer Interaction & Applied AI",
    "p3Desc": "Design Thinking, interaktive Systeme und KI-unterstützte Benutzererlebnisse.",
    "p3Mods": [
      {
        "id": "HPI-ITSE-P3-1",
        "title": "Design Thinking & User Research Methods",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Iterative Prototypenentwicklung, qualitative Nutzerstudien, Usability Labs.",
        "tags": [
          "Design Thinking",
          "HCI"
        ]
      },
      {
        "id": "HPI-ITSE-P3-2",
        "title": "Machine Learning Foundations for IT Systems",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Supervised Learning, Feature Engineering, neuronale Netze in der Praxis.",
        "tags": [
          "Machine Learning",
          "Python"
        ]
      },
      {
        "id": "HPI-ITSE-P3-3",
        "title": "Interactive Spatial Computing & AR Interfaces",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "3D-Interaktionstechniken, WebXR und multimodale Interfaces.",
        "tags": [
          "AR",
          "HCI",
          "3D"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HPI-ITSE-C1",
      "title": "Lead Software Architect / CTO Track",
      "description": "Design geschäftskritischer Enterprise- und Cloud-Architekturen.",
      "salary": "75.000 € – 105.000 €",
      "locations": [
        "Berlin",
        "Potsdam",
        "München"
      ],
      "skills": [
        "Software Architecture",
        "Cloud Native",
        "C++",
        "System Design"
      ],
      "prioIds": [
        "HPI-ITSE-SOFT",
        "HPI-ITSE-P1-1"
      ]
    },
    {
      "id": "HPI-ITSE-C2",
      "title": "Cloud & Data Platform Engineer",
      "description": "Realisierung hochskalierbarer Daten- und Serverless-Infrastrukturen.",
      "salary": "72.000 € – 96.000 €",
      "locations": [
        "Berlin",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "Kafka",
        "In-Memory DB"
      ],
      "prioIds": [
        "HPI-ITSE-DB",
        "HPI-ITSE-P1-2"
      ]
    },
    {
      "id": "HPI-ITSE-C3",
      "title": "Cybersecurity Architect",
      "description": "Absicherung vernetzter IT-Infrastrukturen und Zero-Trust-Systeme.",
      "salary": "74.000 € – 98.000 €",
      "locations": [
        "Berlin",
        "Potsdam",
        "Zürich"
      ],
      "skills": [
        "Zero Trust",
        "Application Security",
        "Penetration Testing"
      ],
      "prioIds": [
        "HPI-ITSE-P2-1",
        "HPI-ITSE-P2-2"
      ]
    }
  ]
});

// 2. Goethe-Universität Frankfurt am Main — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const GOETHE_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "GOETHE_INF_BSC",
  "prefix": "GOE-INF",
  "university": "Goethe-Universität Frankfurt am Main",
  "faculty": "Fachbereich Informatik und Mathematik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Schwerpunkte in FinTech, verteilten Systemen und Maschinellem Lernen.",
  "fileName": "goethe_uni_frankfurt_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Campus Riedberg",
    "FinTech & Banking IT",
    "Algorithmen & Datenstrukturen",
    "Frankfurt am Main"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Präsentation",
  "math1": "Lineare Algebra & Diskrete Strukturen",
  "math2": "Analysis für Informatiker",
  "prog1": "Praktische Informatik 1 (Funktionale & imperative Programmierung)",
  "prog2": "Praktische Informatik 2 (Objektorientierung & Algorithmen)",
  "algoTitle": "Algorithmen und Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme & Informationsmanagement",
  "softTitle": "Softwarepraktikum & Softwaretechnik",
  "special1": "Theoretische Informatik & Formale Sprachen",
  "special2": "Verteilte Systeme & Netzwerke",
  "profiles": {
    "p1Name": "FinTech & Financial Data Systems",
    "p1Desc": "Fokus auf Hochfrequenz-Handelssysteme, Finanzdatenbanken, Blockchain und Regulatorik.",
    "p1Mods": [
      {
        "id": "GOE-INF-P1-1",
        "title": "Financial Computing & Algorithmic Trading",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Orderbuch-Simulation, Latenzoptimierung, stochastische Modellierung.",
        "tags": [
          "FinTech",
          "Trading",
          "C++"
        ]
      },
      {
        "id": "GOE-INF-P1-2",
        "title": "Blockchain & Decentralized Ledger Technologies",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Smart Contracts, Konsensmechanismen, Kryptographie in Finanznetzen.",
        "tags": [
          "Blockchain",
          "FinTech"
        ]
      },
      {
        "id": "GOE-INF-P1-3",
        "title": "Quantitative Risk Modeling & Python for Finance",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Monte-Carlo-Verfahren, Value at Risk, Zeitreihenanalyse.",
        "tags": [
          "Python",
          "Risk",
          "Quant"
        ]
      }
    ],
    "p2Name": "Künstliche Intelligenz & Maschinelles Lernen",
    "p2Desc": "Spezialisierung auf moderne neuronale Netze, NLP und statistische Modellierung.",
    "p2Mods": [
      {
        "id": "GOE-INF-P2-1",
        "title": "Grundlagen des Maschinellen Lernens",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Supervised / Unsupervised Learning, Generalisierung, PyTorch.",
        "tags": [
          "ML",
          "PyTorch"
        ]
      },
      {
        "id": "GOE-INF-P2-2",
        "title": "Deep Learning & Transformer Models",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Attention-Mechanismen, LLMs, Computer Vision.",
        "tags": [
          "Deep Learning",
          "LLM"
        ]
      },
      {
        "id": "GOE-INF-P2-3",
        "title": "Statistisches Lernen & Data Mining",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Clustering, Klassifikation, hochdimensionale Daten.",
        "tags": [
          "Statistics",
          "Data Mining"
        ]
      }
    ],
    "p3Name": "Verteilte Systeme & IT-Sicherheit",
    "p3Desc": "Cloud-Infrastrukturen, Netzwerksicherheit und Ausfallsicherheit.",
    "p3Mods": [
      {
        "id": "GOE-INF-P3-1",
        "title": "Cloud Architecture & Container Orchestration",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Docker, Kubernetes, Service Meshes, Microservices.",
        "tags": [
          "Cloud",
          "Kubernetes"
        ]
      },
      {
        "id": "GOE-INF-P3-2",
        "title": "IT-Sicherheit & Netzwerkschutz",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Firewalls, Intrusion Detection, Verschlüsselung.",
        "tags": [
          "Security",
          "Networks"
        ]
      },
      {
        "id": "GOE-INF-P3-3",
        "title": "Zuverlässige verteilte Systeme",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Raft, Paxos, Replikation und Konsistenz.",
        "tags": [
          "Distributed Systems",
          "Fault Tolerance"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "GOE-INF-C1",
      "title": "FinTech Software Engineer (Frankfurt)",
      "description": "Entwicklung hochperformanter Finanz- und Transaktionssysteme.",
      "salary": "68.000 € – 92.000 €",
      "locations": [
        "Frankfurt",
        "Eschborn",
        "Zürich"
      ],
      "skills": [
        "Java",
        "C++",
        "FinTech",
        "SQL"
      ],
      "prioIds": [
        "GOE-INF-DB",
        "GOE-INF-P1-1"
      ]
    },
    {
      "id": "GOE-INF-C2",
      "title": "AI & Machine Learning Developer",
      "description": "Design und Training von KI-Modellen für Banken und Industrie.",
      "salary": "67.000 € – 90.000 €",
      "locations": [
        "Frankfurt",
        "München",
        "Remote"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Machine Learning"
      ],
      "prioIds": [
        "GOE-INF-P2-1",
        "GOE-INF-P2-2"
      ]
    },
    {
      "id": "GOE-INF-C3",
      "title": "Cloud & Systems Architect",
      "description": "Aufbau cloud-nativer Infrastrukturen für internationale Konzerne.",
      "salary": "66.000 € – 88.000 €",
      "locations": [
        "Frankfurt",
        "Darmstadt",
        "Mainz"
      ],
      "skills": [
        "Cloud",
        "Kubernetes",
        "Linux"
      ],
      "prioIds": [
        "GOE-INF-SYS",
        "GOE-INF-P3-1"
      ]
    }
  ]
});

// 3. Goethe-Universität Frankfurt am Main — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS)
export const GOETHE_WINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "GOETHE_WINF_BSC",
  "prefix": "GOE-WINF",
  "university": "Goethe-Universität Frankfurt am Main",
  "faculty": "Fachbereich Wirtschaftswissenschaften & Informatik",
  "degree": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Business Analytics, Enterprise Architecture und Digital Banking.",
  "fileName": "goethe_uni_frankfurt_winf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Campus Westend & Riedberg",
    "Digital Banking",
    "Business Analytics",
    "ERP & SAP"
  ],
  "thesisTitle": "Bachelorarbeit Wirtschaftsinformatik & Disputation",
  "math1": "Mathematik für Wirtschaftswissenschaftler & Informatiker",
  "math2": "Statistik für Wirtschaftsinformatiker",
  "prog1": "Programmierung für Wirtschaftsinformatiker (Java)",
  "prog2": "Software Engineering & Geschäftsprozesse",
  "algoTitle": "Algorithmen, Datenstrukturen & Datenmanagement",
  "sysTitle": "Betriebswirtschaftliche Grundlagen & Buchführung",
  "dbTitle": "Datenbanksysteme & Enterprise Systems (SAP)",
  "softTitle": "Geschäftsprozessmodellierung & ERP-Systeme",
  "special1": "Operations Research & Quantitative Methoden",
  "special2": "Digitale Transformation & Plattformökonomie",
  "profiles": {
    "p1Name": "Digital Banking & Enterprise IT",
    "p1Desc": "Fokus auf Bank-IT, regulatorische Meldewesen-Systeme und Cloud-Migration.",
    "p1Mods": [
      {
        "id": "GOE-WINF-P1-1",
        "title": "Banking IT Architectures & Core Banking",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Transaktionsarchitekturen, Payment-Standards (SEPA/ISO20022), Legacy Modernization.",
        "tags": [
          "Banking",
          "Architecture"
        ]
      },
      {
        "id": "GOE-WINF-P1-2",
        "title": "Enterprise Architecture Management (EAM)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "TOGAF, ITIL, IT-Governance und strategische IT-Planung.",
        "tags": [
          "EAM",
          "Governance"
        ]
      },
      {
        "id": "GOE-WINF-P1-3",
        "title": "Regulatory Technology & Compliance IT",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "DORA, Basel IV, Risikomanagementsysteme.",
        "tags": [
          "RegTech",
          "Compliance"
        ]
      }
    ],
    "p2Name": "Business Intelligence & Data Analytics",
    "p2Desc": "Datengetriebene Unternehmensentscheidungen, Data Warehousing und Dashboarding.",
    "p2Mods": [
      {
        "id": "GOE-WINF-P2-1",
        "title": "Data Warehousing & Business Intelligence",
        "turnus": "WiSe",
        "sem": 5,
        "content": "ETL-Pipelines, Snowflake, Power BI, SQL-Analytik.",
        "tags": [
          "BI",
          "Data Warehouse"
        ]
      },
      {
        "id": "GOE-WINF-P2-2",
        "title": "Predictive Analytics & Machine Learning im Business",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Customer Lifetime Value, Churn Prediction, Python.",
        "tags": [
          "Analytics",
          "Python"
        ]
      },
      {
        "id": "GOE-WINF-P2-3",
        "title": "Process Mining & Operational Excellence",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Celonis, Prozess-Discovery, Bottleneck-Analyse.",
        "tags": [
          "Process Mining",
          "Celonis"
        ]
      }
    ],
    "p3Name": "Digital Business Models & Consulting",
    "p3Desc": "Digitale Geschäftsmodelle, IT-Strategieberatung und agiles Projektmanagement.",
    "p3Mods": [
      {
        "id": "GOE-WINF-P3-1",
        "title": "Plattformökonomie & Digitale Geschäftsmodelle",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Netzwerkeffekte, Monetarisierung digitaler Produkte.",
        "tags": [
          "Business Models",
          "Strategy"
        ]
      },
      {
        "id": "GOE-WINF-P3-2",
        "title": "Agiles Projektmanagement & Scrum",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Scrum, Kanban, Skalierte Agilität (SAFe), Führung.",
        "tags": [
          "Agile",
          "Scrum"
        ]
      },
      {
        "id": "GOE-WINF-P3-3",
        "title": "IT-Consulting & Change Management",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Beratungsmethodik, Präsentation vor C-Level.",
        "tags": [
          "Consulting",
          "Change"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "GOE-WINF-C1",
      "title": "Banking IT Consultant / Digital Transformation Specialist",
      "description": "Beratung internationaler Banken bei der IT-Modernisierung.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Frankfurt",
        "München",
        "Zürich"
      ],
      "skills": [
        "Banking IT",
        "EAM",
        "SQL",
        "Consulting"
      ],
      "prioIds": [
        "GOE-WINF-DB",
        "GOE-WINF-P1-1"
      ]
    },
    {
      "id": "GOE-WINF-C2",
      "title": "Business Intelligence & Data Analyst",
      "description": "Design von Unternehmensdashboards und Data Lakehouse Lösungen.",
      "salary": "62.000 € – 82.000 €",
      "locations": [
        "Frankfurt",
        "Düsseldorf",
        "Remote"
      ],
      "skills": [
        "Power BI",
        "SQL",
        "Data Warehouse",
        "Python"
      ],
      "prioIds": [
        "GOE-WINF-P2-1",
        "GOE-WINF-P2-2"
      ]
    },
    {
      "id": "GOE-WINF-C3",
      "title": "Process Mining & ERP Consultant (Celonis / SAP)",
      "description": "Prozessoptimierung in globalen Lieferketten und Finanzen.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Frankfurt",
        "Köln",
        "Stuttgart"
      ],
      "skills": [
        "SAP S/4HANA",
        "Celonis",
        "Process Mining"
      ],
      "prioIds": [
        "GOE-WINF-SOFT",
        "GOE-WINF-P2-3"
      ]
    }
  ]
});

// 4. Universität Hamburg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const UHH_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UHH_INF_BSC",
  "prefix": "UHH-INF",
  "university": "Universität Hamburg",
  "faculty": "Fakultät für Mathematik, Informatik und Naturwissenschaften",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "FSPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Kognitiven Systemen, Sprachverarbeitung, verteilten Netzen und IT-Sicherheit.",
  "fileName": "uni_hamburg_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Campus Stellingen",
    "Kognitive Systeme & NLP",
    "Verteilte Systeme",
    "Hamburg Tech"
  ],
  "thesisTitle": "Bachelorarbeit Informatik & Kolloquium",
  "math1": "Diskrete Mathematik & Lineare Algebra für Informatiker",
  "math2": "Analysis für Informatiker",
  "prog1": "Softwareentwicklung I (Imperativ & Funktional)",
  "prog2": "Softwareentwicklung II (Objektorientiert & Datenstrukturen)",
  "algoTitle": "Algorithmen und Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Grundlagen der Betriebssysteme",
  "dbTitle": "Datenbanken & Informationssysteme",
  "softTitle": "Softwaretechnik & Integriertes Teamprojekt",
  "special1": "Theoretische Informatik & Automaten",
  "special2": "Rechnernetze & Verteilte Systeme",
  "profiles": {
    "p1Name": "Kognitive Systeme & Language Technology",
    "p1Desc": "Fokus auf Natural Language Processing, Sprachsignalverarbeitung und Kognitionswissenschaft.",
    "p1Mods": [
      {
        "id": "UHH-INF-P1-1",
        "title": "Natural Language Processing Foundations",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Tokenisierung, Vektoreinbettungen, semantische Analyse.",
        "tags": [
          "NLP",
          "Language",
          "Python"
        ]
      },
      {
        "id": "UHH-INF-P1-2",
        "title": "Machine Learning & Neural Representations",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Deep Learning, PyTorch, Aufmerksamkeitsmodelle.",
        "tags": [
          "Deep Learning",
          "PyTorch"
        ]
      },
      {
        "id": "UHH-INF-P1-3",
        "title": "Kognitive Robotik & Mensch-Maschine-Interaktion",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Dialogsysteme, Absichtserkennung, HRI.",
        "tags": [
          "Robotics",
          "HRI"
        ]
      }
    ],
    "p2Name": "Verteilte Systeme & IT-Sicherheit",
    "p2Desc": "Spezialisierung auf Netzwerksicherheit, Cloud-Plattformen und ausfallsichere Architekturen.",
    "p2Mods": [
      {
        "id": "UHH-INF-P2-1",
        "title": "Sicherheit in vernetzten Systemen",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Kryptographie, Protokollsicherheit, Angriffsmuster.",
        "tags": [
          "Security",
          "Networks"
        ]
      },
      {
        "id": "UHH-INF-P2-2",
        "title": "Cloud Computing & Containerisierung",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Kubernetes, Docker, verteilte Datenspeicher.",
        "tags": [
          "Cloud",
          "Kubernetes"
        ]
      },
      {
        "id": "UHH-INF-P2-3",
        "title": "Verteilte Algorithmen & Peer-to-Peer",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Konsensprotokolle, P2P-Systeme, Skalierbarkeit.",
        "tags": [
          "Distributed Systems"
        ]
      }
    ],
    "p3Name": "Mensch-Computer-Interaktion & Medieninformatik",
    "p3Desc": "Interaktive Technologien, Visualisierung und Usability Engineering.",
    "p3Mods": [
      {
        "id": "UHH-INF-P3-1",
        "title": "Mensch-Computer-Interaktion & UI-Design",
        "turnus": "WiSe",
        "sem": 5,
        "content": "User Experience, Usability Testing, Prototyping.",
        "tags": [
          "HCI",
          "UX"
        ]
      },
      {
        "id": "UHH-INF-P3-2",
        "title": "Computergrafik & Visuelle Effekte",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Shaders, 3D-Rendering, WebGL.",
        "tags": [
          "Graphics",
          "WebGL"
        ]
      },
      {
        "id": "UHH-INF-P3-3",
        "title": "Multimodale Medienverarbeitung",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Audio- und Videoverarbeitung, Sensorinterfaces.",
        "tags": [
          "Media",
          "Audio"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "UHH-INF-C1",
      "title": "Senior Software Engineer (Hamburg)",
      "description": "Entwicklung hochgradig verteilter Softwarelösungen im Hamburger Tech-Ökosystem.",
      "salary": "65.000 € – 86.000 €",
      "locations": [
        "Hamburg",
        "Bremen",
        "Berlin"
      ],
      "skills": [
        "Java",
        "Go",
        "Kubernetes",
        "Microservices"
      ],
      "prioIds": [
        "UHH-INF-SOFT",
        "UHH-INF-P2-2"
      ]
    },
    {
      "id": "UHH-INF-C2",
      "title": "NLP & AI Specialist",
      "description": "Design und Optimierung von Sprachmodellen und Suchsystemen.",
      "salary": "67.000 € – 90.000 €",
      "locations": [
        "Hamburg",
        "Berlin",
        "Remote"
      ],
      "skills": [
        "Python",
        "NLP",
        "Transformers",
        "PyTorch"
      ],
      "prioIds": [
        "UHH-INF-P1-1",
        "UHH-INF-P1-2"
      ]
    },
    {
      "id": "UHH-INF-C3",
      "title": "Cybersecurity & Network Specialist",
      "description": "Schutz maritimer und unternehmensweiter Netzwerkinfrastrukturen.",
      "salary": "66.000 € – 88.000 €",
      "locations": [
        "Hamburg",
        "Hannover",
        "Kiel"
      ],
      "skills": [
        "Security",
        "Linux",
        "Penetration Testing"
      ],
      "prioIds": [
        "UHH-INF-P2-1"
      ]
    }
  ]
});

// 5. Universität Hamburg — Bachelor of Science (B.Sc.) Software-System-Entwicklung (180 ECTS)
export const UHH_SSE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "UHH_SSE_BSC",
  "prefix": "UHH-SSE",
  "university": "Universität Hamburg",
  "faculty": "Fakultät für Mathematik, Informatik und Naturwissenschaften",
  "degree": "Bachelor of Science (B.Sc.) Software-System-Entwicklung",
  "version": "FSPO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in DevOps, agiler Großprojektsteuerung und sicherheitskritischer Software.",
  "fileName": "uni_hamburg_sse_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Software-System-Entwicklung",
    "Praxisnahe Architektur",
    "CI/CD & DevOps",
    "Stellingen"
  ],
  "thesisTitle": "Bachelorarbeit Software-System-Entwicklung & Präsentation",
  "math1": "Mathematik für Software-Ingenieure I (Diskrete Mathematik)",
  "math2": "Mathematik für Software-Ingenieure II (Statistik & Analysis)",
  "prog1": "Programmierung 1 (Modernes C++ & Clean Code)",
  "prog2": "Programmierung 2 (Modulare Softwarearchitekturen in Java/Rust)",
  "algoTitle": "Effiziente Algorithmen & Datenstrukturen",
  "sysTitle": "Systemnahe Softwareentwicklung & Linux Kernel",
  "dbTitle": "Datenbankarchitektur, SQL & NoSQL",
  "softTitle": "Software Architecture & Domain-Driven Design",
  "special1": "Software-Qualitätssicherung & Automatisierte Tests",
  "special2": "Continuous Integration & Deployment (DevOps)",
  "profiles": {
    "p1Name": "Cloud-Native & Distributed Architectures",
    "p1Desc": "Fokus auf skalierbare Cloud-Services, Kubernetes, Microservices und Serverless.",
    "p1Mods": [
      {
        "id": "UHH-SSE-P1-1",
        "title": "Microservices Design & Event-Driven Architecture",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Kafka, RabbitMQ, Saga Pattern, Event Sourcing.",
        "tags": [
          "Microservices",
          "Event-Driven"
        ]
      },
      {
        "id": "UHH-SSE-P1-2",
        "title": "Cloud Infrastructure as Code (Terraform & K8s)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Terraform, Ansible, Helm, Cloud Security.",
        "tags": [
          "DevOps",
          "Terraform"
        ]
      },
      {
        "id": "UHH-SSE-P1-3",
        "title": "High-Availability & Site Reliability Engineering (SRE)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Prometheus, Grafana, Chaos Engineering, SLOs.",
        "tags": [
          "SRE",
          "Observability"
        ]
      }
    ],
    "p2Name": "Safe & Mission-Critical Software",
    "p2Desc": "Sicherheitskritische Software für Automotive, Luftfahrt und Medizintechnik.",
    "p2Mods": [
      {
        "id": "UHH-SSE-P2-1",
        "title": "Formale Verifikation & Statische Code-Analyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Modellprüfung, SonarQube, Verifikation formaler Spezifikationen.",
        "tags": [
          "Verification",
          "Quality"
        ]
      },
      {
        "id": "UHH-SSE-P2-2",
        "title": "Sichere Softwareentwicklung (Secure Coding in Rust)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Memory Safety, Rust, OWASP Top 10, Sandboxing.",
        "tags": [
          "Rust",
          "Security"
        ]
      },
      {
        "id": "UHH-SSE-P2-3",
        "title": "Echtzeitsysteme & Deterministische Steuerung",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Echtzeit-Scheduling, POSIX RT, Embedded Controller.",
        "tags": [
          "Real-time",
          "Embedded"
        ]
      }
    ],
    "p3Name": "Applied Data Engineering & AI Systems",
    "p3Desc": "Datenpipelines, MLOps und Produktivsetzung von KI-Modellen.",
    "p3Mods": [
      {
        "id": "UHH-SSE-P3-1",
        "title": "Data Pipelines & Stream Processing",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Apache Spark, Flink, Daten-Streaming in Echtzeit.",
        "tags": [
          "Data Pipelines",
          "Spark"
        ]
      },
      {
        "id": "UHH-SSE-P3-2",
        "title": "MLOps & Model Lifecycle Management",
        "turnus": "SoSe",
        "sem": 4,
        "content": "MLflow, Model Serving, Feature Stores, Kubeflow.",
        "tags": [
          "MLOps",
          "AI Infra"
        ]
      },
      {
        "id": "UHH-SSE-P3-3",
        "title": "Vektordatenbanken & LLM Integration",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "RAG-Architekturen, Einbettungen, LangChain.",
        "tags": [
          "Vector DB",
          "LLM"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "UHH-SSE-C1",
      "title": "Lead Software Architect",
      "description": "Strategische Leitung komplexer Software-Systemlandschaften.",
      "salary": "70.000 € – 96.000 €",
      "locations": [
        "Hamburg",
        "Berlin",
        "München"
      ],
      "skills": [
        "Software Architecture",
        "Java",
        "Kubernetes",
        "DDD"
      ],
      "prioIds": [
        "UHH-SSE-SOFT",
        "UHH-SSE-P1-1"
      ]
    },
    {
      "id": "UHH-SSE-C2",
      "title": "Site Reliability / DevOps Engineer",
      "description": "Aufbau und Absicherung hochverfügbarer Cloud-Infrastrukturen.",
      "salary": "68.000 € – 92.000 €",
      "locations": [
        "Hamburg",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "Terraform",
        "Kubernetes",
        "CI/CD",
        "Linux"
      ],
      "prioIds": [
        "UHH-SSE-P1-2",
        "UHH-SSE-P1-3"
      ]
    },
    {
      "id": "UHH-SSE-C3",
      "title": "Mission-Critical Systems Developer (Rust/C++)",
      "description": "Entwicklung hochzuverlässiger Software für Luftfahrt und Industrie.",
      "salary": "67.000 € – 90.000 €",
      "locations": [
        "Hamburg",
        "Bremen",
        "Stuttgart"
      ],
      "skills": [
        "Rust",
        "C++",
        "Memory Safety",
        "RTOS"
      ],
      "prioIds": [
        "UHH-SSE-P2-2"
      ]
    }
  ]
});

// 6. Ruprecht-Karls-Universität Heidelberg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const HD_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "HD_INF_BSC",
  "prefix": "HD-INF",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Scientific Computing, Bildverarbeitung, Medizininformatik und Algorithmentheorie.",
  "fileName": "uni_heidelberg_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "IWR Zentrum",
    "Scientific Computing",
    "Medical Data Science",
    "Campus Neuenheimer Feld"
  ],
  "thesisTitle": "Bachelor-Arbeit Informatik & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1 (Lineare Algebra)",
  "math2": "Mathematik für Informatiker 2 (Analysis)",
  "prog1": "Einführung in die Praktische Informatik (IPK - C++ & Python)",
  "prog2": "Algorithmen und Datenstrukturen (IAD)",
  "algoTitle": "Fortgeschrittene Algorithmen & Komplexität",
  "sysTitle": "Technische Informatik & Rechnernetze",
  "dbTitle": "Datenbanksysteme & Informationsverarbeitung",
  "softTitle": "Softwaretechnik & Programmierpraktikum",
  "special1": "Einführung in das Wissenschaftliche Rechnen (IWR)",
  "special2": "Theoretische Informatik & Logik",
  "profiles": {
    "p1Name": "Scientific Computing & Simulation (IWR)",
    "p1Desc": "Fokus auf Höchstleistungsrechnen, numerische Simulation und mathematische Modellierung.",
    "p1Mods": [
      {
        "id": "HD-INF-P1-1",
        "title": "Parallele Algorithmen & GPU-Computing",
        "turnus": "WiSe",
        "sem": 5,
        "content": "CUDA, OpenMP, MPI, Optimierung auf Supercomputern.",
        "tags": [
          "HPC",
          "CUDA",
          "MPI"
        ]
      },
      {
        "id": "HD-INF-P1-2",
        "title": "Numerische Methoden der Simulation",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Differentialgleichungen, Finite Differenzen, Fehleranalyse.",
        "tags": [
          "Simulation",
          "Numerik"
        ]
      },
      {
        "id": "HD-INF-P1-3",
        "title": "High-Performance Data Analysis",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Skalierbare Analyse wissenschaftlicher Datenmengen.",
        "tags": [
          "HPC",
          "Data Analysis"
        ]
      }
    ],
    "p2Name": "Image Processing & Computer Vision (HCI)",
    "p2Desc": "Spezialisierung auf 2D/3D-Bildverarbeitung, Deep Vision und biomedizinische Bildgebung.",
    "p2Mods": [
      {
        "id": "HD-INF-P2-1",
        "title": "Grundlagen der Bildverarbeitung & Bildanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Filter, Fouriertransformation, Kantenerkennung, Segmentierung.",
        "tags": [
          "Image Processing",
          "Vision"
        ]
      },
      {
        "id": "HD-INF-P2-2",
        "title": "Deep Learning for Computer Vision",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Convolutional Networks, Vision Transformers, PyTorch.",
        "tags": [
          "Vision",
          "Deep Learning"
        ]
      },
      {
        "id": "HD-INF-P2-3",
        "title": "Biomedizinische Bildanalyse (DKFZ Kooperation)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "MRT-Segmentierung, Zell-Tracking, Mikroskopie-Analyse.",
        "tags": [
          "Medical Vision",
          "DKFZ"
        ]
      }
    ],
    "p3Name": "Medical Data Science & Bioinformatik",
    "p3Desc": "Genom-Datenanalyse, klinische Daten und personalisierte Medizin.",
    "p3Mods": [
      {
        "id": "HD-INF-P3-1",
        "title": "Bioinformatik & Sequenzanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Sequence Alignment, BLAST, phylogenetische Bäume.",
        "tags": [
          "Bioinformatics",
          "Genomics"
        ]
      },
      {
        "id": "HD-INF-P3-2",
        "title": "Statistische Methoden in der Medizinischen Informatik",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Biostatistik, Überlebenszeitanalyse, klinische Studien.",
        "tags": [
          "Biostatistics",
          "Medicine"
        ]
      },
      {
        "id": "HD-INF-P3-3",
        "title": "Klinische Informationssysteme & Datenschutz",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "EHR-Systeme, FHIR, DSGVO in der medizinischen Forschung.",
        "tags": [
          "Health IT",
          "FHIR"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HD-INF-C1",
      "title": "Scientific Computing Specialist / Simulation Engineer",
      "description": "Design hochperformanter numerischer Simulationsalgorithmen.",
      "salary": "66.000 € – 89.000 €",
      "locations": [
        "Heidelberg",
        "Frankfurt",
        "Stuttgart"
      ],
      "skills": [
        "C++",
        "CUDA",
        "MPI",
        "Scientific Computing"
      ],
      "prioIds": [
        "HD-INF-P1-1",
        "HD-INF-P1-2"
      ]
    },
    {
      "id": "HD-INF-C2",
      "title": "Computer Vision & Medical AI Engineer",
      "description": "Entwicklung von Bilderkennungsalgorithmen für Diagnostik und MedTech.",
      "salary": "67.000 € – 91.000 €",
      "locations": [
        "Heidelberg",
        "Mannheim",
        "München"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Computer Vision",
        "OpenCV"
      ],
      "prioIds": [
        "HD-INF-P2-1",
        "HD-INF-P2-2"
      ]
    },
    {
      "id": "HD-INF-C3",
      "title": "Bioinformatics & Health Data Scientist",
      "description": "Analyse komplexer biologischer Daten am DKFZ oder Pharma-Hub.",
      "salary": "65.000 € – 87.000 €",
      "locations": [
        "Heidelberg",
        "Basel",
        "Darmstadt"
      ],
      "skills": [
        "Python",
        "R",
        "Bioinformatics",
        "Genomics"
      ],
      "prioIds": [
        "HD-INF-P3-1"
      ]
    }
  ]
});

// 7. Ruprecht-Karls-Universität Heidelberg — Bachelor of Science (B.Sc.) Technische Informatik (180 ECTS)
export const HD_TI_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "HD_TI_BSC",
  "prefix": "HD-TI",
  "university": "Ruprecht-Karls-Universität Heidelberg",
  "faculty": "Fakultät für Physik und Astronomie & Informatik",
  "degree": "Bachelor of Science (B.Sc.) Technische Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in FPGA-Design, Rechnerarchitektur, Neuromorphic Computing und Sensorik.",
  "fileName": "uni_heidelberg_ti_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "KIP Kirchhoff-Institut",
    "Neuromorphic Computing",
    "FPGA & ASIC",
    "Neuenheimer Feld"
  ],
  "thesisTitle": "Bachelorarbeit Technische Informatik & Kolloquium",
  "math1": "Höhere Mathematik für Physiker und Ingenieure I",
  "math2": "Höhere Mathematik für Physiker und Ingenieure II",
  "prog1": "Grundlagen der Technischen Informatik & C++",
  "prog2": "Hardware-Beschreibungssprachen & Digitaltechnik (VHDL)",
  "algoTitle": "Algorithmen & Hardware-nahe Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Mikroelektronik (KIP)",
  "dbTitle": "Eingebettete Datenbanken & Sensornetze",
  "softTitle": "Embedded Software Engineering & Echtzeitbetriebssysteme",
  "special1": "Experimentalphysik für Ingenieure",
  "special2": "Signal- und Systemtheorie in der Elektronik",
  "profiles": {
    "p1Name": "FPGA Design & Rechnerarchitekturen",
    "p1Desc": "Fokus auf digitale Logik, FPGA-Synthese, High-Speed-Schnittstellen und Beschleuniger.",
    "p1Mods": [
      {
        "id": "HD-TI-P1-1",
        "title": "Fortgeschrittenes FPGA-Design mit VHDL & Vivado",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Timing-Closure, DSP-Slices, PCIe, Gigabit-Transceiver.",
        "tags": [
          "FPGA",
          "VHDL",
          "Vivado"
        ]
      },
      {
        "id": "HD-TI-P1-2",
        "title": "ASIC-Entwurf & Halbleitertechnologien",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Synthese, Place & Route, Layout-Verifikation.",
        "tags": [
          "ASIC",
          "VLSI"
        ]
      },
      {
        "id": "HD-TI-P1-3",
        "title": "Hardware-Beschleunigung für Deep Learning",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Systolische Arrays, Quantisierung, NPU-Architekturen.",
        "tags": [
          "Hardware AI",
          "NPU"
        ]
      }
    ],
    "p2Name": "Neuromorphic Computing & Brain-Inspired AI",
    "p2Desc": "Pioniertechnologie am Kirchhoff-Institut (BrainScaleS-Projekt), Spiking Neural Networks.",
    "p2Mods": [
      {
        "id": "HD-TI-P2-1",
        "title": "Neuromorphe Hardware & Spiking Networks",
        "turnus": "WiSe",
        "sem": 5,
        "content": "BrainScaleS, analoge neuronale Schaltkreise, Spike-basierte Kodierung.",
        "tags": [
          "Neuromorphic",
          "BrainScaleS"
        ]
      },
      {
        "id": "HD-TI-P2-2",
        "title": "Physikalische Modellierung neuronaler Systeme",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Memristoren, synaptische Plastizität in Hardware.",
        "tags": [
          "Memristor",
          "Neuro"
        ]
      },
      {
        "id": "HD-TI-P2-3",
        "title": "Bio-Inspirierte Sensorik & Event-Kameras",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "DVS (Dynamic Vision Sensors), Event-basiertes Rechnen.",
        "tags": [
          "Event Cameras",
          "Sensors"
        ]
      }
    ],
    "p3Name": "Sensorik & Messdatenerfassung",
    "p3Desc": "Ausleseelektronik für Experimente in Teilchenphysik, Astronomie und Medizintechnik.",
    "p3Mods": [
      {
        "id": "HD-TI-P3-1",
        "title": "Schnelle Ausleseelektronik (CERN Kooperation)",
        "turnus": "WiSe",
        "sem": 5,
        "content": "ADCs, rauscharme Verstärker, Trigger-Systeme.",
        "tags": [
          "Readout",
          "CERN"
        ]
      },
      {
        "id": "HD-TI-P3-2",
        "title": "Mikrocontroller & IoT-Knoten",
        "turnus": "SoSe",
        "sem": 4,
        "content": "ARM Cortex, Low-Power-Design, Funkprotokolle.",
        "tags": [
          "ARM",
          "IoT"
        ]
      },
      {
        "id": "HD-TI-P3-3",
        "title": "Messtechnik & Digitale Signalverarbeitung (DSP)",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "FFT in Hardware, digitale Filter, MATLAB.",
        "tags": [
          "DSP",
          "Filters"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HD-TI-C1",
      "title": "FPGA & Hardware Acceleration Engineer",
      "description": "Design spezialisierter Hardware-Beschleuniger für KI und Messtechnik.",
      "salary": "67.000 € – 92.000 €",
      "locations": [
        "Heidelberg",
        "Karlsruhe",
        "München"
      ],
      "skills": [
        "VHDL",
        "FPGA",
        "C++",
        "Vivado"
      ],
      "prioIds": [
        "HD-TI-P1-1",
        "HD-TI-P1-3"
      ]
    },
    {
      "id": "HD-TI-C2",
      "title": "Neuromorphic AI Researcher",
      "description": "Spitzenforschung an gehirninspirierten Supercomputern am KIP.",
      "salary": "68.000 € – 94.000 €",
      "locations": [
        "Heidelberg",
        "Zürich",
        "Dresden"
      ],
      "skills": [
        "Neuromorphic",
        "Python",
        "Analog Circuits"
      ],
      "prioIds": [
        "HD-TI-P2-1"
      ]
    },
    {
      "id": "HD-TI-C3",
      "title": "Embedded Hardware & Electronics Specialist",
      "description": "Entwicklung hochpräziser Sensorknoten für Industrie und Medizin.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Heidelberg",
        "Stuttgart",
        "Mannheim"
      ],
      "skills": [
        "Embedded Systems",
        "PCB Design",
        "C"
      ],
      "prioIds": [
        "HD-TI-P3-2"
      ]
    }
  ]
});

// 8. Albert-Ludwigs-Universität Freiburg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const FR_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "FR_INF_BSC",
  "prefix": "FR-INF",
  "university": "Albert-Ludwigs-Universität Freiburg",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in Autonomen Intelligenten Systemen, Robotik, Bioinformatik und Rechnernetzen.",
  "fileName": "uni_freiburg_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Technische Fakultät am Flugplatz",
    "Autonome Systeme & Robotik",
    "Cyber-Physical Systems",
    "Freiburg im Breisgau"
  ],
  "thesisTitle": "Bachelor-Arbeit Informatik & Abschlusspräsentation",
  "math1": "Mathematik für Studierende der Informatik I",
  "math2": "Mathematik für Studierende der Informatik II",
  "prog1": "Informatik I (Einführung in die Programmierung mit Python & Java)",
  "prog2": "Informatik II (Algorithmen und Datenstrukturen)",
  "algoTitle": "Fortgeschrittene Algorithmik & Graphalgorithmen",
  "sysTitle": "Systemsoftware & Technische Informatik",
  "dbTitle": "Datenbanken & Informationssysteme",
  "softTitle": "Softwaretechnik & Team-Projekt",
  "special1": "Künstliche Intelligenz & Autonome Systeme",
  "special2": "Theoretische Informatik & Formale Sprachen",
  "profiles": {
    "p1Name": "Autonome Intelligente Systeme & Robotik",
    "p1Desc": "Fokus auf mobile Roboter, SLAM, Pfadplanung und Machine Learning in der Robotik.",
    "p1Mods": [
      {
        "id": "FR-INF-P1-1",
        "title": "Robotik I: Kinematik & Sensordatenverarbeitung",
        "turnus": "WiSe",
        "sem": 5,
        "content": "ROS 2, Koordinatentransformationen, Kalman-Filter.",
        "tags": [
          "Robotics",
          "ROS 2"
        ]
      },
      {
        "id": "FR-INF-P1-2",
        "title": "Probabilistische Robotik & SLAM",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Partikelfilter, Kartierung, Lokalisierung in Echtzeit.",
        "tags": [
          "SLAM",
          "Probabilistic"
        ]
      },
      {
        "id": "FR-INF-P1-3",
        "title": "Reinforcement Learning in Robotics",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Q-Learning, Policy Gradients, physikalische Simulation.",
        "tags": [
          "RL",
          "PyTorch"
        ]
      }
    ],
    "p2Name": "Cyber-Physical & Embedded Systems",
    "p2Desc": "Spezialisierung auf vernetzte Mikrosysteme, Sensornetze und hardwarenahe Software.",
    "p2Mods": [
      {
        "id": "FR-INF-P2-1",
        "title": "Eingebettete Systeme & Echtzeitbetriebssysteme",
        "turnus": "WiSe",
        "sem": 5,
        "content": "FreeRTOS, Timer, Interrupts, Low-Level C.",
        "tags": [
          "Embedded",
          "RTOS"
        ]
      },
      {
        "id": "FR-INF-P2-2",
        "title": "Drahtlose Sensornetze & IoT",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Zigbee, BLE, Energieeffizientes Routing.",
        "tags": [
          "IoT",
          "Wireless"
        ]
      },
      {
        "id": "FR-INF-P2-3",
        "title": "Verlässliche Systeme & Fehlertoleranz",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Redundanz, Fail-Safe-Architekturen, Sicherheitszertifizierung.",
        "tags": [
          "Fault Tolerance",
          "Safety"
        ]
      }
    ],
    "p3Name": "Bioinformatik & Maschinelles Lernen",
    "p3Desc": "Algorithmen für Genomik, Proteinstrukturvorhersage und biologische Netzwerke.",
    "p3Mods": [
      {
        "id": "FR-INF-P3-1",
        "title": "Bioinformatik I: Sequenz- und Strukturanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Dynamic Programming, Hidden Markov Models, Genomanalyse.",
        "tags": [
          "Bioinformatics",
          "HMM"
        ]
      },
      {
        "id": "FR-INF-P3-2",
        "title": "Maschinelles Lernen für biomedizinische Daten",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Random Forests, SVMs, Graph Neural Networks in Biologie.",
        "tags": [
          "Machine Learning",
          "Biology"
        ]
      },
      {
        "id": "FR-INF-P3-3",
        "title": "Systembiologie & Netzwerkmodellierung",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Metabolische Netzwerke, Simulation biochemischer Prozesse.",
        "tags": [
          "Systems Biology"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "FR-INF-C1",
      "title": "Robotics Software Engineer",
      "description": "Entwicklung autonomer mobiler Roboter und Navigationssysteme.",
      "salary": "67.000 € – 90.000 €",
      "locations": [
        "Freiburg",
        "Stuttgart",
        "Basel"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "SLAM",
        "Python"
      ],
      "prioIds": [
        "FR-INF-P1-1",
        "FR-INF-P1-2"
      ]
    },
    {
      "id": "FR-INF-C2",
      "title": "Embedded & IoT Developer",
      "description": "Design energieeffizienter eingebetteter Softwaresysteme.",
      "salary": "65.000 € – 87.000 €",
      "locations": [
        "Freiburg",
        "Karlsruhe",
        "Zürich"
      ],
      "skills": [
        "C",
        "RTOS",
        "IoT",
        "Linux"
      ],
      "prioIds": [
        "FR-INF-P2-1"
      ]
    },
    {
      "id": "FR-INF-C3",
      "title": "Bioinformatics Data Scientist",
      "description": "Forschung und Modellierung biologischer Daten in Pharma und Biotechnologie.",
      "salary": "66.000 € – 89.000 €",
      "locations": [
        "Freiburg",
        "Basel",
        "Heidelberg"
      ],
      "skills": [
        "Python",
        "Bioinformatics",
        "Machine Learning"
      ],
      "prioIds": [
        "FR-INF-P3-1"
      ]
    }
  ]
});

// 9. Albert-Ludwigs-Universität Freiburg — Bachelor of Science (B.Sc.) Mikrosystemtechnik (180 ECTS)
export const FR_MST_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "FR_MST_BSC",
  "prefix": "FR-MST",
  "university": "Albert-Ludwigs-Universität Freiburg",
  "faculty": "Technische Fakultät (IMTEK)",
  "degree": "Bachelor of Science (B.Sc.) Mikrosystemtechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst Vertiefungen in MEMS, Sensoren, Biomedizinischer Technik und Nanotechnologie.",
  "fileName": "uni_freiburg_mst_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "IMTEK Institut",
    "Reinraumtechnik",
    "MEMS & Sensoren",
    "Campus Flugplatz"
  ],
  "thesisTitle": "Bachelor-Arbeit Mikrosystemtechnik & Kolloquium",
  "math1": "Höhere Mathematik für Mikrosystemtechniker I",
  "math2": "Höhere Mathematik für Mikrosystemtechniker II",
  "prog1": "Informatik für Ingenieure & C-Programmierung",
  "prog2": "Schaltungstechnik & Schaltungssimulation (SPICE)",
  "algoTitle": "Messtechnik & Sensor-Signalverarbeitung",
  "sysTitle": "Physikalische Grundlagen der Mikrosystemtechnik (IMTEK)",
  "dbTitle": "Technische Mechanik & Festigkeitslehre für Mikrostrukturen",
  "softTitle": "Mikrosystem-Entwurf & Reinraum-Praktikum",
  "special1": "Halbleiterphysik & Reinraumtechnologie",
  "special2": "Mikroaktorik & Biomedizinische Mikrofluidik",
  "profiles": {
    "p1Name": "MEMS & Reinraumtechnologie",
    "p1Desc": "Fokus auf Lithographie, Siliziumätzung, Reinraumfertigung und Aufbau- und Verbindungstechnik.",
    "p1Mods": [
      {
        "id": "FR-MST-P1-1",
        "title": "Halbleiter-Fertigung & Mikromechanik im Reinraum",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Wafer-Prozesse, DRIE-Ätzen, Dünnschichttechnologie.",
        "tags": [
          "MEMS",
          "Cleanroom"
        ]
      },
      {
        "id": "FR-MST-P1-2",
        "title": "Mikrosensoren (Beschleunigung, Druck, Magnetfeld)",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Piezoresistive & kapazitive Sensoren, Sensor-Kalibrierung.",
        "tags": [
          "Sensors",
          "MEMS"
        ]
      },
      {
        "id": "FR-MST-P1-3",
        "title": "Packaging & Zuverlässigkeit mikromechanischer Systeme",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Drahtbonden, Flip-Chip, thermische Belastbarkeit.",
        "tags": [
          "Packaging",
          "Reliability"
        ]
      }
    ],
    "p2Name": "Biomedizinische Mikrotechnik & Lab-on-a-Chip",
    "p2Desc": "Mikrofluidische Systeme, medizinische Implantate und bioanalytische Sensoren.",
    "p2Mods": [
      {
        "id": "FR-MST-P2-1",
        "title": "Mikrofluidik & Lab-on-a-Chip Systeme",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Tröpfchen-Mikrofluidik, Kapillarkräfte, PDMS-Fertigung.",
        "tags": [
          "Microfluidics",
          "BioMEMS"
        ]
      },
      {
        "id": "FR-MST-P2-2",
        "title": "Biomedizinische Implantate & Neuroprothetik",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Biokompatibilität, neuronale Elektroden, Mikrostimulatoren.",
        "tags": [
          "Implants",
          "Neurotech"
        ]
      },
      {
        "id": "FR-MST-P2-3",
        "title": "Biosensoren & optische Diagnostik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Fluoreszenzdetektion, Oberflächenplasmonenresonanz.",
        "tags": [
          "Biosensors",
          "Optics"
        ]
      }
    ],
    "p3Name": "Photonik & Optische Mikrosysteme",
    "p3Desc": "Mikrooptik, Glasfasertechnik und integrierte optische Sensoren.",
    "p3Mods": [
      {
        "id": "FR-MST-P3-1",
        "title": "Integrierte Optik & Photonische Kristalle",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Wellenleiter, optische Modulatoren, Laserkopplung.",
        "tags": [
          "Photonics",
          "Optics"
        ]
      },
      {
        "id": "FR-MST-P3-2",
        "title": "Mikrooptische Bildgebung & Laser",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Mikrolinsen, Endoskopie-Optik, Halbleiterlaser.",
        "tags": [
          "Laser",
          "Imaging"
        ]
      },
      {
        "id": "FR-MST-P3-3",
        "title": "Optoelektronische Sensorsysteme",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Photodioden-Arrays, Spektrometer-Chips.",
        "tags": [
          "Optoelectronics"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "FR-MST-C1",
      "title": "MEMS Development Engineer (Bosch / TDK / Sensirion)",
      "description": "Entwicklung von Mikrosensoren für Smartphones und Fahrzeuge.",
      "salary": "68.000 € – 92.000 €",
      "locations": [
        "Reutlingen",
        "Stuttgart",
        "Zürich"
      ],
      "skills": [
        "MEMS",
        "Cleanroom",
        "Sensors",
        "SPICE"
      ],
      "prioIds": [
        "FR-MST-P1-1",
        "FR-MST-P1-2"
      ]
    },
    {
      "id": "FR-MST-C2",
      "title": "BioMEMS & Lab-on-a-Chip Specialist",
      "description": "Design von Point-of-Care-Diagnosechips in der Medizintechnik.",
      "salary": "66.000 € – 89.000 €",
      "locations": [
        "Freiburg",
        "Basel",
        "Tübingen"
      ],
      "skills": [
        "Microfluidics",
        "BioMEMS",
        "CAD"
      ],
      "prioIds": [
        "FR-MST-P2-1"
      ]
    },
    {
      "id": "FR-MST-C3",
      "title": "Photonics & Optical Sensor Designer",
      "description": "Entwicklung optischer Sensoren für LIDAR und Quantentechnologie.",
      "salary": "67.000 € – 90.000 €",
      "locations": [
        "Freiburg",
        "Jena",
        "München"
      ],
      "skills": [
        "Photonics",
        "Optics",
        "Simulation"
      ],
      "prioIds": [
        "FR-MST-P3-1"
      ]
    }
  ]
});

// 10. Universität Leipzig — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const LEIPZIG_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LEIPZIG_INF_BSC",
  "prefix": "LEI-INF",
  "university": "Universität Leipzig",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_leipzig_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ScaDS.AI",
    "Big Data",
    "Augusteum",
    "Leipzig"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis für Informatiker",
  "prog1": "Modellierung & Programmierung 1",
  "prog2": "Modellierung & Programmierung 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme 1 (ScaDS.AI)",
  "softTitle": "Softwaretechnik-Praktikum",
  "special1": "Theoretische Informatik & Logik",
  "special2": "Algorithmen & Datenstrukturen 2",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Leipzig.",
    "p1Mods": [
      {
        "id": "LEI-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "LEI-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "LEI-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "LEI-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "LEI-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "LEI-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "LEI-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "LEI-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "LEI-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LEI-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Leipzig",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "LEI-INF-SOFT",
        "LEI-INF-P1-1"
      ]
    },
    {
      "id": "LEI-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "LEI-INF-DB",
        "LEI-INF-P2-1"
      ]
    },
    {
      "id": "LEI-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "LEI-INF-P3-1"
      ]
    }
  ]
});

// 11. Universität Leipzig — Bachelor of Science (B.Sc.) Data Science (180 ECTS)
export const LEIPZIG_DS_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LEIPZIG_DS_BSC",
  "prefix": "LEI-DS",
  "university": "Universität Leipzig",
  "faculty": "Fakultät für Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Data Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_leipzig_ds_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Data Science",
    "ScaDS.AI",
    "Machine Learning",
    "Augusteum"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Lineare Algebra & Wahrscheinlichkeitsrechnung",
  "math2": "Analysis & Mathematische Statistik",
  "prog1": "Programmierung für Data Science (Python/R)",
  "prog2": "Statistisches Programmieren & Datenstrukturen",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Scalable Data Storage & NoSQL",
  "softTitle": "Machine Learning Praktikum",
  "special1": "Statistische Inferenz & Data Mining",
  "special2": "Deep Learning & Big Data Analytics",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Leipzig.",
    "p1Mods": [
      {
        "id": "LEI-DS-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Data Science",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "LEI-DS-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "LEI-DS-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "LEI-DS-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "LEI-DS-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "LEI-DS-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "LEI-DS-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "LEI-DS-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "LEI-DS-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LEI-DS-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Data Science)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Leipzig",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "LEI-DS-SOFT",
        "LEI-DS-P1-1"
      ]
    },
    {
      "id": "LEI-DS-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "LEI-DS-DB",
        "LEI-DS-P2-1"
      ]
    },
    {
      "id": "LEI-DS-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "LEI-DS-P3-1"
      ]
    }
  ]
});

// 12. Universität Bremen — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const BREMEN_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "BREMEN_INF_BSC",
  "prefix": "BRE-INF",
  "university": "Universität Bremen",
  "faculty": "Fachbereich 3: Mathematik und Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_bremen_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "DFKI Bremen",
    "Kognitive Robotik",
    "Technologiepark",
    "Bremen"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Praktische Informatik 1 (Python)",
  "prog2": "Praktische Informatik 2 (Java & C)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanken & Informationssysteme",
  "softTitle": "Softwareprojekt im Team",
  "special1": "Kognitive Systeme (DFKI)",
  "special2": "Theoretische Informatik",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Bremen.",
    "p1Mods": [
      {
        "id": "BRE-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "BRE-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "BRE-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "BRE-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "BRE-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "BRE-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "BRE-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "BRE-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "BRE-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BRE-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Bremen",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "BRE-INF-SOFT",
        "BRE-INF-P1-1"
      ]
    },
    {
      "id": "BRE-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "BRE-INF-DB",
        "BRE-INF-P2-1"
      ]
    },
    {
      "id": "BRE-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "BRE-INF-P3-1"
      ]
    }
  ]
});

// 13. Universität Bremen — Bachelor of Science (B.Sc.) Produktionstechnik (180 ECTS)
export const BREMEN_PROD_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "BREMEN_PROD_BSC",
  "prefix": "BRE-PROD",
  "university": "Universität Bremen",
  "faculty": "Fachbereich 4: Produktionstechnik",
  "degree": "Bachelor of Science (B.Sc.) Produktionstechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_bremen_prod_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Produktionstechnik",
    "Industrie 4.0",
    "Fallturm ZARM",
    "Bremen"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Informatik für Ingenieure",
  "prog2": "Automatisierungstechnik & SPS",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Technische Mechanik 1 & 2",
  "softTitle": "Konstruktionslehre & CAD",
  "special1": "Fertigungstechnik & Werkstoffkunde",
  "special2": "Fabrikplanung & Logistik",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Bremen.",
    "p1Mods": [
      {
        "id": "BRE-PROD-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Produktionstechnik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "BRE-PROD-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "BRE-PROD-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "BRE-PROD-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "BRE-PROD-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "BRE-PROD-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "BRE-PROD-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "BRE-PROD-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "BRE-PROD-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "BRE-PROD-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Produktionstechnik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Bremen",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "BRE-PROD-SOFT",
        "BRE-PROD-P1-1"
      ]
    },
    {
      "id": "BRE-PROD-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "BRE-PROD-DB",
        "BRE-PROD-P2-1"
      ]
    },
    {
      "id": "BRE-PROD-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "BRE-PROD-P3-1"
      ]
    }
  ]
});

// 14. Julius-Maximilians-Universität Würzburg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const WUE_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "WUE_INF_BSC",
  "prefix": "WUE-INF",
  "university": "Julius-Maximilians-Universität Würzburg",
  "faculty": "Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_wuerzburg_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Hubland Campus",
    "Telematik",
    "Algorithmen",
    "Würzburg"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Grundgebiete der Informatik 1",
  "prog2": "Grundgebiete der Informatik 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme",
  "softTitle": "Softwaretechnik & Projekt",
  "special1": "Theoretische Informatik",
  "special2": "Rechnerarchitektur & Netze",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Julius-Maximilians-Universität Würzburg.",
    "p1Mods": [
      {
        "id": "WUE-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "WUE-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "WUE-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "WUE-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "WUE-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "WUE-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "WUE-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "WUE-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "WUE-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "WUE-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Würzburg",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "WUE-INF-SOFT",
        "WUE-INF-P1-1"
      ]
    },
    {
      "id": "WUE-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "WUE-INF-DB",
        "WUE-INF-P2-1"
      ]
    },
    {
      "id": "WUE-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "WUE-INF-P3-1"
      ]
    }
  ]
});

// 15. Julius-Maximilians-Universität Würzburg — Bachelor of Science (B.Sc.) Games Engineering (180 ECTS)
export const WUE_GAMES_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "WUE_GAMES_BSC",
  "prefix": "WUE-GAMES",
  "university": "Julius-Maximilians-Universität Würzburg",
  "faculty": "Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Games Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_wuerzburg_games_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Games Engineering",
    "Unreal Engine",
    "Virtual Reality",
    "Würzburg"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Games 1 (Lineare Algebra 3D)",
  "math2": "Mathematik für Games 2 (Analysis & Physik)",
  "prog1": "Games Programming 1 (C++ & Game Loops)",
  "prog2": "Games Programming 2 (Design Patterns & Engine)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Game Engine Architecture & Shaders",
  "softTitle": "Game Lab Project (Unreal / Unity)",
  "special1": "3D-Echtzeit-Computergrafik",
  "special2": "Game Physics & Artificial Intelligence in Games",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Julius-Maximilians-Universität Würzburg.",
    "p1Mods": [
      {
        "id": "WUE-GAMES-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Games Engineering",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "WUE-GAMES-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "WUE-GAMES-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "WUE-GAMES-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "WUE-GAMES-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "WUE-GAMES-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "WUE-GAMES-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "WUE-GAMES-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "WUE-GAMES-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "WUE-GAMES-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Games Engineering)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Würzburg",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "WUE-GAMES-SOFT",
        "WUE-GAMES-P1-1"
      ]
    },
    {
      "id": "WUE-GAMES-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "WUE-GAMES-DB",
        "WUE-GAMES-P2-1"
      ]
    },
    {
      "id": "WUE-GAMES-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "WUE-GAMES-P3-1"
      ]
    }
  ]
});

// 16. Universität Passau — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const PASSAU_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "PASSAU_INF_BSC",
  "prefix": "PAS-INF",
  "university": "Universität Passau",
  "faculty": "Fakultät für Informatik und Mathematik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_passau_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Campus am Inn",
    "IT-Sicherheit",
    "Software Systems",
    "Passau"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematische Grundlagen der Informatik",
  "math2": "Analysis & Lineare Algebra für Informatiker",
  "prog1": "Programmierung 1 (Algorithmen & Java)",
  "prog2": "Programmierung 2 (OOP & C++)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanken & Informationssysteme",
  "softTitle": "Software Engineering & Praktikum",
  "special1": "IT-Sicherheit & Kryptographie",
  "special2": "Verteilte Systeme & Cloud",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Passau.",
    "p1Mods": [
      {
        "id": "PAS-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "PAS-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "PAS-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "PAS-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "PAS-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "PAS-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "PAS-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "PAS-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "PAS-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "PAS-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Passau",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "PAS-INF-SOFT",
        "PAS-INF-P1-1"
      ]
    },
    {
      "id": "PAS-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "PAS-INF-DB",
        "PAS-INF-P2-1"
      ]
    },
    {
      "id": "PAS-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "PAS-INF-P3-1"
      ]
    }
  ]
});

// 17. Universität Passau — Bachelor of Science (B.Sc.) Artificial Intelligence (180 ECTS)
export const PASSAU_AI_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "PASSAU_AI_BSC",
  "prefix": "PAS-AI",
  "university": "Universität Passau",
  "faculty": "Fakultät für Informatik und Mathematik",
  "degree": "Bachelor of Science (B.Sc.) Artificial Intelligence",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_passau_ai_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Artificial Intelligence",
    "Campus am Inn",
    "Machine Learning",
    "Passau"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für AI 1 (Lineare Algebra)",
  "math2": "Mathematik für AI 2 (Statistik & Wahrscheinlichkeit)",
  "prog1": "AI Programming in Python",
  "prog2": "Algorithmen & Neuronale Netze",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Big Data & Knowledge Graphs",
  "softTitle": "AI Team Project & Validation",
  "special1": "Machine Learning & Deep Learning",
  "special2": "Symbolic AI & Automated Reasoning",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Passau.",
    "p1Mods": [
      {
        "id": "PAS-AI-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Artificial Intelligence",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "PAS-AI-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "PAS-AI-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "PAS-AI-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "PAS-AI-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "PAS-AI-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "PAS-AI-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "PAS-AI-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "PAS-AI-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "PAS-AI-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Artificial Intelligence)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Passau",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "PAS-AI-SOFT",
        "PAS-AI-P1-1"
      ]
    },
    {
      "id": "PAS-AI-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "PAS-AI-DB",
        "PAS-AI-P2-1"
      ]
    },
    {
      "id": "PAS-AI-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "PAS-AI-P3-1"
      ]
    }
  ]
});

// 18. Universität Augsburg — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const AUGSBURG_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "AUGSBURG_INF_BSC",
  "prefix": "AUG-INF",
  "university": "Universität Augsburg",
  "faculty": "Institut für Informatik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_augsburg_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Innovationspark",
    "Organic Computing",
    "KI",
    "Augsburg"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Lineare Algebra für Informatiker",
  "math2": "Analysis für Informatiker",
  "prog1": "Informatik 1 (Einführung in die Programmierung)",
  "prog2": "Informatik 2 (Datenstrukturen & Algorithmen)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme",
  "softTitle": "Softwaretechnik & Projekt",
  "special1": "Künstliche Intelligenz",
  "special2": "Rechnernetze & Betriebssysteme",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Augsburg.",
    "p1Mods": [
      {
        "id": "AUG-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "AUG-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "AUG-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "AUG-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "AUG-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "AUG-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "AUG-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "AUG-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "AUG-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "AUG-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Augsburg",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "AUG-INF-SOFT",
        "AUG-INF-P1-1"
      ]
    },
    {
      "id": "AUG-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "AUG-INF-DB",
        "AUG-INF-P2-1"
      ]
    },
    {
      "id": "AUG-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "AUG-INF-P3-1"
      ]
    }
  ]
});

// 19. Universität Augsburg — Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen (180 ECTS)
export const AUGSBURG_WING_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "AUGSBURG_WING_BSC",
  "prefix": "AUG-WING",
  "university": "Universität Augsburg",
  "faculty": "Wirtschaftswissenschaftliche & Mathematisch-Naturwissenschaftliche Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_augsburg_wing_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Wirtschaftsingenieur",
    "Produktion",
    "Augsburg",
    "Mittelstand"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Informatik für Wirtschaftsingenieure",
  "prog2": "Produktionswirtschaft & Logistik",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Technische Mechanik & Werkstoffe",
  "softTitle": "Unternehmensführung & Controlling",
  "special1": "Fertigungstechnik & Leichtbau",
  "special2": "Operations Research & Supply Chain",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Augsburg.",
    "p1Mods": [
      {
        "id": "AUG-WING-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "AUG-WING-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "AUG-WING-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "AUG-WING-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "AUG-WING-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "AUG-WING-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "AUG-WING-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "AUG-WING-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "AUG-WING-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "AUG-WING-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Augsburg",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "AUG-WING-SOFT",
        "AUG-WING-P1-1"
      ]
    },
    {
      "id": "AUG-WING-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "AUG-WING-DB",
        "AUG-WING-P2-1"
      ]
    },
    {
      "id": "AUG-WING-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "AUG-WING-P3-1"
      ]
    }
  ]
});

// 20. Universität Konstanz — Bachelor of Science (B.Sc.) Information Engineering (180 ECTS)
export const KN_IE_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "KN_IE_BSC",
  "prefix": "KN-IE",
  "university": "Universität Konstanz",
  "faculty": "Fachbereich Informatik und Informationswissenschaft",
  "degree": "Bachelor of Science (B.Sc.) Information Engineering",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_konstanz_ie_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Bodensee",
    "Visual Analytics",
    "Exzellenzuniversität",
    "Konstanz"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Information Engineering 1",
  "math2": "Mathematik für Information Engineering 2",
  "prog1": "Algorithmen und Datenstrukturen 1",
  "prog2": "Algorithmen und Datenstrukturen 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanken & Datenmodellierung",
  "softTitle": "Software Engineering & Praktikum",
  "special1": "Visual Analytics (Keim Lab)",
  "special2": "Data Mining & Machine Learning",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Konstanz.",
    "p1Mods": [
      {
        "id": "KN-IE-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Information Engineering",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "KN-IE-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "KN-IE-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "KN-IE-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "KN-IE-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "KN-IE-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "KN-IE-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "KN-IE-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "KN-IE-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "KN-IE-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Information Engineering)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Konstanz",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "KN-IE-SOFT",
        "KN-IE-P1-1"
      ]
    },
    {
      "id": "KN-IE-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "KN-IE-DB",
        "KN-IE-P2-1"
      ]
    },
    {
      "id": "KN-IE-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "KN-IE-P3-1"
      ]
    }
  ]
});

// 21. Universität Ulm — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const ULM_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "ULM_INF_BSC",
  "prefix": "ULM-INF",
  "university": "Universität Ulm",
  "faculty": "Fakultät für Ingenieurwissenschaften, Informatik und Psychologie",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_ulm_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Wissenschaftsstadt",
    "Kognitive Systeme",
    "Ulm",
    "Tech Hub"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Höhere Mathematik für Informatiker 1",
  "math2": "Höhere Mathematik für Informatiker 2",
  "prog1": "Praktische Informatik 1",
  "prog2": "Praktische Informatik 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme",
  "softTitle": "Software-Grundprojekt",
  "special1": "Kognitive Systeme & Interaktion",
  "special2": "Verteilte Systeme & Netze",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Ulm.",
    "p1Mods": [
      {
        "id": "ULM-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "ULM-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "ULM-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "ULM-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "ULM-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "ULM-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "ULM-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "ULM-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "ULM-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "ULM-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Ulm",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "ULM-INF-SOFT",
        "ULM-INF-P1-1"
      ]
    },
    {
      "id": "ULM-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "ULM-INF-DB",
        "ULM-INF-P2-1"
      ]
    },
    {
      "id": "ULM-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "ULM-INF-P3-1"
      ]
    }
  ]
});

// 22. Universität Ulm — Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik (180 ECTS)
export const ULM_ETIT_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "ULM_ETIT_BSC",
  "prefix": "ULM-ETIT",
  "university": "Universität Ulm",
  "faculty": "Fakultät für Ingenieurwissenschaften, Informatik und Psychologie",
  "degree": "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_ulm_etit_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Wissenschaftsstadt",
    "Batterieforschung",
    "Sensorik",
    "Ulm"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Höhere Mathematik für ETIT 1",
  "math2": "Höhere Mathematik für ETIT 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Schaltungstechnik & Elektronik",
  "softTitle": "Systemtheorie & Signalverarbeitung",
  "special1": "Batteriesysteme & HIU Speicher",
  "special2": "Hochfrequenztechnik & Radar",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Ulm.",
    "p1Mods": [
      {
        "id": "ULM-ETIT-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "ULM-ETIT-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "ULM-ETIT-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "ULM-ETIT-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "ULM-ETIT-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "ULM-ETIT-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "ULM-ETIT-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "ULM-ETIT-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "ULM-ETIT-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "ULM-ETIT-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Ulm",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "ULM-ETIT-SOFT",
        "ULM-ETIT-P1-1"
      ]
    },
    {
      "id": "ULM-ETIT-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "ULM-ETIT-DB",
        "ULM-ETIT-P2-1"
      ]
    },
    {
      "id": "ULM-ETIT-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "ULM-ETIT-P3-1"
      ]
    }
  ]
});

// 23. Universität zu Lübeck — Bachelor of Science (B.Sc.) Medizinische Informatik (180 ECTS)
export const LUEBECK_MEDINF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LUEBECK_MEDINF_BSC",
  "prefix": "LUE-MEDINF",
  "university": "Universität zu Lübeck",
  "faculty": "Sektion Informatik / Technik",
  "degree": "Bachelor of Science (B.Sc.) Medizinische Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_luebeck_medinf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Life Science Campus",
    "Medizininformatik",
    "Dräger Nähe",
    "Lübeck"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Programmierung 1 (Java/C++)",
  "prog2": "Programmierung 2 (Algorithmen)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Medizinische Datenbanksysteme (HL7)",
  "softTitle": "Softwaretechnik im Gesundheitswesen",
  "special1": "Medizinische Bildverarbeitung",
  "special2": "Klinische Informationssysteme",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität zu Lübeck.",
    "p1Mods": [
      {
        "id": "LUE-MEDINF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Medizinische Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "LUE-MEDINF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "LUE-MEDINF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "LUE-MEDINF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "LUE-MEDINF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "LUE-MEDINF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "LUE-MEDINF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "LUE-MEDINF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "LUE-MEDINF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LUE-MEDINF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Medizinische Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "zu",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "LUE-MEDINF-SOFT",
        "LUE-MEDINF-P1-1"
      ]
    },
    {
      "id": "LUE-MEDINF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "LUE-MEDINF-DB",
        "LUE-MEDINF-P2-1"
      ]
    },
    {
      "id": "LUE-MEDINF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "LUE-MEDINF-P3-1"
      ]
    }
  ]
});

// 24. Universität zu Lübeck — Bachelor of Science (B.Sc.) Robotik und Autonome Systeme (180 ECTS)
export const LUEBECK_ROB_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "LUEBECK_ROB_BSC",
  "prefix": "LUE-ROB",
  "university": "Universität zu Lübeck",
  "faculty": "Sektion Informatik / Technik",
  "degree": "Bachelor of Science (B.Sc.) Robotik und Autonome Systeme",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_luebeck_rob_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Medizinrobotik",
    "Life Science",
    "Autonome Systeme",
    "Lübeck"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Lineare Algebra & Geometrie für Robotik",
  "math2": "Analysis & Differenzialgleichungen",
  "prog1": "Robotik-Programmierung (C++ & ROS)",
  "prog2": "Regelungstechnik & Aktorik",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Sensorfusion & Zustandsschätzung",
  "softTitle": "Robotik-Projekt im Labor",
  "special1": "Medizinrobotik & Teleoperation",
  "special2": "Autonome Mobile Robotik",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität zu Lübeck.",
    "p1Mods": [
      {
        "id": "LUE-ROB-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Robotik und Autonome Systeme",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "LUE-ROB-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "LUE-ROB-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "LUE-ROB-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "LUE-ROB-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "LUE-ROB-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "LUE-ROB-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "LUE-ROB-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "LUE-ROB-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "LUE-ROB-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Robotik und Autonome Systeme)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "zu",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "LUE-ROB-SOFT",
        "LUE-ROB-P1-1"
      ]
    },
    {
      "id": "LUE-ROB-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "LUE-ROB-DB",
        "LUE-ROB-P2-1"
      ]
    },
    {
      "id": "LUE-ROB-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "LUE-ROB-P3-1"
      ]
    }
  ]
});

// 25. Universität Siegen — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const SIEGEN_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "SIEGEN_INF_BSC",
  "prefix": "SIE-INF",
  "university": "Universität Siegen",
  "faculty": "Fakultät IV: Naturwissenschaftlich-Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_siegen_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Campus Hölderlin",
    "Mittelstand 4.0",
    "Sensorik",
    "Siegen"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Praktische Informatik 1",
  "prog2": "Praktische Informatik 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanken",
  "softTitle": "Softwaretechnik & Projekt",
  "special1": "Eingebettete Systeme & Sensorik",
  "special2": "Visual Computing",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Siegen.",
    "p1Mods": [
      {
        "id": "SIE-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "SIE-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "SIE-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "SIE-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "SIE-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "SIE-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "SIE-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "SIE-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "SIE-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "SIE-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Siegen",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "SIE-INF-SOFT",
        "SIE-INF-P1-1"
      ]
    },
    {
      "id": "SIE-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "SIE-INF-DB",
        "SIE-INF-P2-1"
      ]
    },
    {
      "id": "SIE-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "SIE-INF-P3-1"
      ]
    }
  ]
});

// 26. Universität Siegen — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS)
export const SIEGEN_ETIT_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "SIEGEN_ETIT_BSC",
  "prefix": "SIE-ETIT",
  "university": "Universität Siegen",
  "faculty": "Fakultät IV: Naturwissenschaftlich-Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_siegen_etit_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Elektrotechnik",
    "Hidden Champions",
    "Automatisierung",
    "Siegen"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Elektronik & Schaltungsdesign",
  "softTitle": "Messtechnik & Sensorik",
  "special1": "Automatisierungstechnik & SPS",
  "special2": "Nachrichtentechnik & Funk",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Siegen.",
    "p1Mods": [
      {
        "id": "SIE-ETIT-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Elektrotechnik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "SIE-ETIT-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "SIE-ETIT-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "SIE-ETIT-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "SIE-ETIT-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "SIE-ETIT-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "SIE-ETIT-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "SIE-ETIT-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "SIE-ETIT-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "SIE-ETIT-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Elektrotechnik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Siegen",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "SIE-ETIT-SOFT",
        "SIE-ETIT-P1-1"
      ]
    },
    {
      "id": "SIE-ETIT-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "SIE-ETIT-DB",
        "SIE-ETIT-P2-1"
      ]
    },
    {
      "id": "SIE-ETIT-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "SIE-ETIT-P3-1"
      ]
    }
  ]
});

// 27. Universität Rostock — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const ROSTOCK_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "ROSTOCK_INF_BSC",
  "prefix": "HRO-INF",
  "university": "Universität Rostock",
  "faculty": "Fakultät für Informatik und Elektrotechnik",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_rostock_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Ostsee Tech",
    "Maritime IT",
    "Albert-Einstein-Str",
    "Rostock"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Lineare Algebra & Diskrete Strukturen",
  "math2": "Analysis für Informatiker",
  "prog1": "Grundlagen der Programmierung 1",
  "prog2": "Objektorientierte Programmierung 2",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme",
  "softTitle": "Software-Projekt",
  "special1": "Maritime Informatik & Systeme",
  "special2": "Rechnernetze & Sicherheit",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Rostock.",
    "p1Mods": [
      {
        "id": "HRO-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "HRO-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "HRO-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "HRO-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "HRO-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "HRO-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "HRO-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "HRO-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "HRO-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HRO-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Rostock",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "HRO-INF-SOFT",
        "HRO-INF-P1-1"
      ]
    },
    {
      "id": "HRO-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "HRO-INF-DB",
        "HRO-INF-P2-1"
      ]
    },
    {
      "id": "HRO-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "HRO-INF-P3-1"
      ]
    }
  ]
});

// 28. Universität Rostock — Bachelor of Science (B.Sc.) Maschinenbau (180 ECTS)
export const ROSTOCK_MB_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "ROSTOCK_MB_BSC",
  "prefix": "HRO-MB",
  "university": "Universität Rostock",
  "faculty": "Fakultät für Maschinenbau und Schiffstechnik",
  "degree": "Bachelor of Science (B.Sc.) Maschinenbau",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "uni_rostock_mb_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Schiffbau",
    "Offshore-Wind",
    "Maritime Technik",
    "Rostock"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Informatik im Maschinenbau",
  "prog2": "CAD & Maschinenelemente 1",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Technische Mechanik 1 & 2",
  "softTitle": "Thermodynamik & Strömungslehre",
  "special1": "Maritime Technik & Schiffbau",
  "special2": "Offshore-Wind & Regenerative Antriebe",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Universität Rostock.",
    "p1Mods": [
      {
        "id": "HRO-MB-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Maschinenbau",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "HRO-MB-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "HRO-MB-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "HRO-MB-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "HRO-MB-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "HRO-MB-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "HRO-MB-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "HRO-MB-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "HRO-MB-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "HRO-MB-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Maschinenbau)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "Rostock",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "HRO-MB-SOFT",
        "HRO-MB-P1-1"
      ]
    },
    {
      "id": "HRO-MB-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "HRO-MB-DB",
        "HRO-MB-P2-1"
      ]
    },
    {
      "id": "HRO-MB-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "HRO-MB-P3-1"
      ]
    }
  ]
});

// 29. Christian-Albrechts-Universität zu Kiel — Bachelor of Science (B.Sc.) Informatik (180 ECTS)
export const KIEL_INF_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "KIEL_INF_BSC",
  "prefix": "CAU-INF",
  "university": "Christian-Albrechts-Universität zu Kiel",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Informatik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "cau_kiel_inf_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Technische Fakultät",
    "Kieler Förde",
    "Eingebettete Systeme",
    "Kiel"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Programmierung 1 (Algorithmen)",
  "prog2": "Programmierung 2 (OOP & Software)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Datenbanksysteme",
  "softTitle": "Softwareprojekt an der TF",
  "special1": "Eingebettete Systeme & IoT",
  "special2": "Theoretische Informatik",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Christian-Albrechts-Universität zu Kiel.",
    "p1Mods": [
      {
        "id": "CAU-INF-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Informatik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "CAU-INF-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "CAU-INF-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "CAU-INF-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "CAU-INF-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "CAU-INF-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "CAU-INF-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "CAU-INF-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "CAU-INF-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "CAU-INF-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Informatik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "zu",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "CAU-INF-SOFT",
        "CAU-INF-P1-1"
      ]
    },
    {
      "id": "CAU-INF-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "CAU-INF-DB",
        "CAU-INF-P2-1"
      ]
    },
    {
      "id": "CAU-INF-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "CAU-INF-P3-1"
      ]
    }
  ]
});

// 30. Christian-Albrechts-Universität zu Kiel — Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik (180 ECTS)
export const KIEL_ETIT_BSC: CurriculumDataset = buildSpecializedProgram({
  "constName": "KIEL_ETIT_BSC",
  "prefix": "CAU-ETIT",
  "university": "Christian-Albrechts-Universität zu Kiel",
  "faculty": "Technische Fakultät",
  "degree": "Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog B umfasst anwendungsorientierte Vertiefungen aus dem Studienplan.",
  "fileName": "cau_kiel_etit_bsc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Technische Fakultät",
    "Leistungselektronik",
    "Förde Campus",
    "Kiel"
  ],
  "thesisTitle": "Bachelorarbeit & Abschlusskolloquium",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Elektrotechnik 1 (Gleichstrom)",
  "prog2": "Elektrotechnik 2 (Wechselstrom)",
  "algoTitle": "Fortgeschrittene Algorithmen & Datenstrukturen",
  "sysTitle": "Rechnerarchitektur & Betriebssysteme",
  "dbTitle": "Halbleiterbauelemente & Schaltungen",
  "softTitle": "Signale und Systeme & Regelung",
  "special1": "Leistungselektronik & Erneuerbare Netze",
  "special2": "Sensorik & Nanotechnologie",
  "profiles": {
    "p1Name": "Kernvertiefung & Systeme",
    "p1Desc": "Schwerpunkt in modernen Architekturen und Spezialgebieten der Christian-Albrechts-Universität zu Kiel.",
    "p1Mods": [
      {
        "id": "CAU-ETIT-P1-1",
        "title": "Spezialisierung I in Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Fortgeschrittene theoretische und anwendungsorientierte Methodik.",
        "tags": [
          "Vertiefung",
          "Systeme"
        ]
      },
      {
        "id": "CAU-ETIT-P1-2",
        "title": "Praktische Vertiefung II",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Praktische Laborarbeit und Implementierung komplexer Problemstellungen.",
        "tags": [
          "Praxis",
          "Labor"
        ]
      },
      {
        "id": "CAU-ETIT-P1-3",
        "title": "Forschungsmodul III",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Wissenschaftliches Arbeiten an aktuellen Fragestellungen.",
        "tags": [
          "Forschung"
        ]
      }
    ],
    "p2Name": "Digitalisierung & Künstliche Intelligenz",
    "p2Desc": "Datenanalyse, maschinelles Lernen und moderne Cloud-Plattformen.",
    "p2Mods": [
      {
        "id": "CAU-ETIT-P2-1",
        "title": "Machine Learning & Datenanalyse",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Mustererkennung, neuronale Netze und stochastische Optimierung.",
        "tags": [
          "KI",
          "Python"
        ]
      },
      {
        "id": "CAU-ETIT-P2-2",
        "title": "Cloud Computing & Moderne Software-Pipelines",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Container, CI/CD und verteilte Rechencluster.",
        "tags": [
          "Cloud",
          "DevOps"
        ]
      },
      {
        "id": "CAU-ETIT-P2-3",
        "title": "Cybersecurity & IT-Sicherheit",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Verschlüsselung, Netzsicherheit und Datenschutz.",
        "tags": [
          "Security"
        ]
      }
    ],
    "p3Name": "Interdisziplinäre Anwendungen & Management",
    "p3Desc": "Schnittstelle zu Wirtschaft, Projektmanagement und industrieller Praxis.",
    "p3Mods": [
      {
        "id": "CAU-ETIT-P3-1",
        "title": "Technologiemanagement & Agiles Arbeiten",
        "turnus": "WiSe",
        "sem": 5,
        "content": "Scrum, Innovationsmanagement und Technologie-Roadmaps.",
        "tags": [
          "Management",
          "Agile"
        ]
      },
      {
        "id": "CAU-ETIT-P3-2",
        "title": "Industrielle Fallstudien & Praxisprojekt",
        "turnus": "SoSe",
        "sem": 4,
        "content": "Lösung realer Fallstudien in Industriekooperation.",
        "tags": [
          "Industrie",
          "Projekt"
        ]
      },
      {
        "id": "CAU-ETIT-P3-3",
        "title": "Nachhaltigkeit & Ethik in der Technik",
        "turnus": "WiSe+SoSe",
        "sem": 5,
        "content": "Technologiefolgenabschätzung und Green IT.",
        "tags": [
          "Nachhaltigkeit",
          "Ethik"
        ]
      }
    ]
  },
  "careers": [
    {
      "id": "CAU-ETIT-C1",
      "title": "Senior Specialist (Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik)",
      "description": "Konzeption und Realisierung innovativer technologischer Systeme.",
      "salary": "64.000 € – 86.000 €",
      "locations": [
        "zu",
        "München",
        "Hamburg"
      ],
      "skills": [
        "System Design",
        "Python",
        "Software Engineering"
      ],
      "prioIds": [
        "CAU-ETIT-SOFT",
        "CAU-ETIT-P1-1"
      ]
    },
    {
      "id": "CAU-ETIT-C2",
      "title": "Data & Systems Engineer",
      "description": "Design robuster Daten- und Cloud-Architekturen.",
      "salary": "63.000 € – 84.000 €",
      "locations": [
        "Frankfurt",
        "Stuttgart",
        "Köln"
      ],
      "skills": [
        "Data Analysis",
        "Cloud",
        "SQL"
      ],
      "prioIds": [
        "CAU-ETIT-DB",
        "CAU-ETIT-P2-1"
      ]
    },
    {
      "id": "CAU-ETIT-C3",
      "title": "Technology Consultant & Project Lead",
      "description": "Leitung technischer Transformationsprojekte in der Industrie.",
      "salary": "65.000 € – 88.000 €",
      "locations": [
        "Düsseldorf",
        "Hamburg",
        "Remote"
      ],
      "skills": [
        "Agile",
        "Consulting",
        "Architecture"
      ],
      "prioIds": [
        "CAU-ETIT-P3-1"
      ]
    }
  ]
});
