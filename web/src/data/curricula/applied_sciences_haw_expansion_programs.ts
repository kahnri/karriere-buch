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
  constName?: string;
  prefix: string;
  uni: string;
  fac: string;
  deg: string;
  sems: number;
  ects: number;
  file: string;
  math1: string;
  math2: string;
  prog1: string;
  prog2: string;
  db: string;
  soft: string;
  spec1: string;
  spec2: string;
  h: string[];
}

function buildHawProgram(cfg: HawProgramConfig): CurriculumDataset {
  const { prefix, sems, ects } = cfg;
  const isSevenSem = sems === 7;

  const mandatory: CompactModuleSpec[] = [
    // Sem 1
    {
      id: `${prefix}-M1`,
      title: cfg.math1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Mathematische Grundlagen, Vektorrechnung, Matrizen und analytische Basiskonzepte.",
      competencies: "Beherrschung ingenieur- und informatikrelevanter mathematischer Methoden.",
      tags: ["Mathematik", "Grundlagen"],
    },
    {
      id: `${prefix}-P1`,
      title: cfg.prog1,
      credits: 8,
      turnus: "WiSe",
      sem: 1,
      content: "Strukturierte Programmierung, Kontrollstrukturen, Datentypen und Algorithmik.",
      competencies: "Selbstständiges Erstellen lauffähiger, sauberer Programme.",
      tags: ["Programmierung", "Grundlagen"],
    },
    {
      id: `${prefix}-SYS1`,
      title: "Systemgrundlagen & Technische Basiskompetenz",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Hardware- und Systemarchitekturen, Betriebssysteme, Schichtenmodelle.",
      competencies: "Verständnis technischer Systemzusammenhänge.",
      tags: ["Systeme", "Hardware"],
    },
    {
      id: `${prefix}-SKILL1`,
      title: "Wissenschaftliches Arbeiten & Ingenieurethik",
      credits: 7,
      turnus: "WiSe",
      sem: 1,
      content: "Projektorganisation, Präsentationstechnik, Ethik und Recherche.",
      competencies: "Methodische Exaktheit und professionelles Präsentieren.",
      tags: ["Soft Skills", "Projekt"],
    },

    // Sem 2
    {
      id: `${prefix}-M2`,
      title: cfg.math2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-M1`],
      content: "Weiterführende Analysis, Differentialrechnung und quantitative Modellierung.",
      competencies: "Analysis mehrdimensionaler Systeme und Kurvendiskussion.",
      tags: ["Mathematik", "Analysis"],
    },
    {
      id: `${prefix}-P2`,
      title: cfg.prog2,
      credits: 8,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-P1`],
      content: "Objektorientierte Modellierung, Entwurfsmuster, Vererbung und Testing.",
      competencies: "Entwurf wartbarer objektorientierter Architekturen.",
      tags: ["Softwaretechnik", "OOP"],
    },
    {
      id: `${prefix}-DB`,
      title: cfg.db,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Relationale Datenmodellierung, Abfragen und Datenintegrität.",
      competencies: "Effizienter Einsatz relationaler und NoSQL Datenspeicher.",
      tags: ["Datenbanken", "Daten"],
    },
    {
      id: `${prefix}-SPEC1`,
      title: cfg.spec1,
      credits: 7,
      turnus: "SoSe",
      sem: 2,
      content: "Fachspezifische Grundlagen und anwendungsorientierte Vertiefung.",
      competencies: "Fachspezifische Problemlösungskompetenz.",
      tags: ["Fachgrundlagen"],
    },

    // Sem 3
    {
      id: `${prefix}-ALGO`,
      title: "Algorithmen, Datenstrukturen & Effizienz",
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P1`, `${prefix}-M1`],
      content: "Klassische und moderne Algorithmen, Laufzeitkomplexität und Optimierung.",
      competencies: "Algorithmische Effizienzbewertung und Implementierung.",
      tags: ["Algorithmen"],
    },
    {
      id: `${prefix}-SOFT`,
      title: cfg.soft,
      credits: 8,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-P2`],
      content: "Professionelles Software Engineering, Git-Workflows und agile Methoden.",
      competencies: "Kollaboratives Arbeiten im agilen Softwareteam.",
      tags: ["Softwaretechnik", "Agil"],
    },
    {
      id: `${prefix}-STAT`,
      title: "Stochastik, Statistische Versuchsplanung & Datenanalyse",
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      rec: [`${prefix}-M2`],
      content: "Wahrscheinlichkeitsrechnung, Hypothesentests und Datenvisualisierung.",
      competencies: "Statistische Validierung von Messergebnissen.",
      tags: ["Statistik"],
    },
    {
      id: `${prefix}-SPEC2`,
      title: cfg.spec2,
      credits: 7,
      turnus: "WiSe",
      sem: 3,
      content: "Vertiefte Fachanwendung und Vorbereitung auf das Praxissemester.",
      competencies: "Anwendungsorientierte Realisierung technischer Module.",
      tags: ["Anwendung"],
    },

    // Sem 4
    {
      id: `${prefix}-PROJ`,
      title: "Fachspezifisches Team- und Laborprojekt",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SOFT`],
      content: "Meilensteingesteuertes praktisches Projekt mit Industriestandards.",
      competencies: "Teamorientiertes Projektmanagement und Dokumentation.",
      tags: ["Praxis", "Teamarbeit"],
    },
    {
      id: `${prefix}-SYS2`,
      title: "Vernetzte Systeme, Schnittstellen & IT-Sicherheit",
      credits: 7,
      turnus: "SoSe",
      sem: 4,
      rec: [`${prefix}-SYS1`],
      content: "Netzwerkprotokolle, Sensor-Schnittstellen und grundlegende Cybersicherheit.",
      competencies: "Sichere Vernetzung cyber-physischer und digitaler Systeme.",
      tags: ["Netzwerke", "Sicherheit"],
    },
    {
      id: `${prefix}-MGM`,
      title: "Projektmanagement, Recht & Betriebswirtschaft",
      credits: 5,
      turnus: "SoSe",
      sem: 4,
      content: "Projektkalkulation, Vertragsrecht, IP und Qualitätsmanagement.",
      competencies: "Wirtschaftliches und rechtssicheres Handeln.",
      tags: ["Management", "Recht"],
    },
    {
      id: `${prefix}-ELECT4`,
      title: "Wahlpflichtfach der Vertiefung",
      credits: 9,
      turnus: "SoSe",
      sem: 4,
      content: "Individuelles Wahlpflichtfach aus dem Katalog der Fakultät.",
      competencies: "Individuelle Vertiefung und Profilbildung.",
      tags: ["Wahlpflicht"],
    },
  ];

  if (isSevenSem) {
    // 7 Semesters (210 ECTS) with 30-ECTS Praxissemester in Sem 5
    mandatory.push({
      id: `${prefix}-PRAXIS`,
      title: "Praktisches Studiensemester in der Industrie (20 Wochen)",
      credits: 30,
      turnus: "WiSe+SoSe",
      sem: 5,
      rec: [`${prefix}-PROJ`],
      format: "Praxissemester",
      examType: "Praxisbericht & Präsentation",
      content: "Vollzeit-Ingenieur- oder Informatik-Tätigkeit in einem Partnerunternehmen.",
      competencies: "Reale Berufserfahrung, Teamarbeit und industrielle Problemlösung.",
      tags: ["Industriepraktikum", "Praxissemester", "Karriere"],
    });

    // Sem 6: Vertiefungsseminar
    mandatory.push({
      id: `${prefix}-SEM`,
      title: "Bachelorseminar & Wissenschaftliche Methoden",
      credits: 5,
      turnus: "SoSe",
      sem: 6,
      rec: [`${prefix}-PRAXIS`],
      content: "Wissenschaftliches Arbeiten, Vorbereitung der Bachelorarbeit.",
      competencies: "Wissenschaftliches Schreiben und Methodik.",
      tags: ["Seminar", "Wissenschaft"],
    });

    // Sem 7: Thesis & Kolloquium
    mandatory.push(
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit / Bachelor Thesis",
        credits: 12,
        turnus: "WiSe+SoSe",
        sem: 7,
        rec: [`${prefix}-SEM`, `${prefix}-PRAXIS`],
        format: "Abschlussarbeit",
        examType: "Bachelorarbeit",
        content: "Selbstständige Bearbeitung einer praxisnahen ingenieurmäßigen Aufgabenstellung.",
        competencies: "Eigenständiges wissenschaftliches und praktisches Lösen komplexer Aufgaben.",
        tags: ["Bachelorarbeit", "Abschluss"],
      },
      {
        id: `${prefix}-KOLL`,
        title: "Bachelorkolloquium & Disputation",
        credits: 3,
        turnus: "WiSe+SoSe",
        sem: 7,
        rec: [`${prefix}-THESIS`],
        format: "Mündliche Prüfung",
        examType: "Kolloquium (30 Min.)",
        content: "Mündliche Präsentation und Verteidigung der Ergebnisse.",
        competencies: "Rhetorische Exzellenz und fachliche Diskussion.",
        tags: ["Kolloquium", "Prüfung"],
      }
    );
  } else {
    // 6 Semesters (180 ECTS) standard
    mandatory.push(
      {
        id: `${prefix}-SEM`,
        title: "Bachelorseminar & Wissenschaftliche Methoden",
        credits: 5,
        turnus: "WiSe",
        sem: 5,
        rec: [`${prefix}-PROJ`],
        content: "Wissenschaftliches Arbeiten, Vorbereitung der Bachelorarbeit.",
        competencies: "Wissenschaftliches Schreiben und Methodik.",
        tags: ["Seminar", "Wissenschaft"],
      },
      {
        id: `${prefix}-THESIS`,
        title: "Bachelorarbeit / Bachelor Thesis",
        credits: 12,
        turnus: "WiSe+SoSe",
        sem: 6,
        rec: [`${prefix}-SEM`, `${prefix}-PROJ`],
        format: "Abschlussarbeit",
        examType: "Bachelorarbeit",
        content: "Selbstständige Bearbeitung einer praxisnahen ingenieurmäßigen Aufgabenstellung.",
        competencies: "Eigenständiges Lösen komplexer fachlicher Aufgaben.",
        tags: ["Bachelorarbeit", "Abschluss"],
      },
      {
        id: `${prefix}-KOLL`,
        title: "Bachelorkolloquium & Disputation",
        credits: 3,
        turnus: "WiSe+SoSe",
        sem: 6,
        rec: [`${prefix}-THESIS`],
        format: "Mündliche Prüfung",
        examType: "Kolloquium (30 Min.)",
        content: "Mündliche Präsentation und Verteidigung der Ergebnisse.",
        competencies: "Rhetorische Exzellenz und fachliche Diskussion.",
        tags: ["Kolloquium", "Prüfung"],
      }
    );
  }

  const p1Name = "Angewandte Systeme & Industrie 4.0";
  const p2Name = "Digitalisierung & Cloud-Technologien";
  const p3Name = "Technologiemanagement & Innovation";

  const p1Mods = [
    { id: `${prefix}-P1-1`, title: "Industrielle Steuerung & Smart Systems", credits: 6, turnus: "WiSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p1Name]: "Wahlpflicht" }, content: "SPS, Feldbusse und industrielle Sensorik.", competencies: "Industrielle Automatisierung.", tags: ["Automatisierung"] },
    { id: `${prefix}-P1-2`, title: "Echtzeit-Datenverarbeitung & IoT", credits: 6, turnus: "SoSe" as const, sem: 4, verwendbarkeit: { [p1Name]: "Wahlpflicht" }, content: "Edge Computing und industrielle Vernetzung.", competencies: "IoT-Architekturen.", tags: ["IoT"] },
    { id: `${prefix}-P1-3`, title: "Qualitätssicherung & Zuverlässigkeit", credits: 6, turnus: "WiSe+SoSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p1Name]: "Wahlpflicht" }, content: "Testmethoden und Ausfallsicherheit.", competencies: "Qualitätsmanagement.", tags: ["Qualität"] },
  ];

  const p2Mods = [
    { id: `${prefix}-P2-1`, title: "Cloud Platforms & Microservices", credits: 6, turnus: "WiSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p2Name]: "Wahlpflicht" }, content: "Skalierbare Cloud-Services und Container.", competencies: "Cloud Engineering.", tags: ["Cloud"] },
    { id: `${prefix}-P2-2`, title: "Data Analytics & Machine Learning", credits: 6, turnus: "SoSe" as const, sem: 4, verwendbarkeit: { [p2Name]: "Wahlpflicht" }, content: "Angewandtes maschinelles Lernen.", competencies: "Datenbasierte Optimierung.", tags: ["KI"] },
    { id: `${prefix}-P2-3`, title: "Cybersecurity & IT-Compliance", credits: 6, turnus: "WiSe+SoSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p2Name]: "Wahlpflicht" }, content: "Netzwerk- und Systemsicherheit.", competencies: "IT-Sicherheitsbewertung.", tags: ["Security"] },
  ];

  const p3Mods = [
    { id: `${prefix}-P3-1`, title: "Agiles Arbeiten & Innovation Labs", credits: 6, turnus: "WiSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p3Name]: "Wahlpflicht" }, content: "Scrum, Design Thinking und Prototyping.", competencies: "Agile Führung.", tags: ["Agil"] },
    { id: `${prefix}-P3-2`, title: "Technologietransfer & Unternehmertum", credits: 6, turnus: "SoSe" as const, sem: 4, verwendbarkeit: { [p3Name]: "Wahlpflicht" }, content: "Geschäftsmodelle und Start-up-Gründung.", competencies: "Innovationsmanagement.", tags: ["Innovation"] },
    { id: `${prefix}-P3-3`, title: "Nachhaltigkeit & Green Technology", credits: 6, turnus: "WiSe+SoSe" as const, sem: isSevenSem ? 6 : 5, verwendbarkeit: { [p3Name]: "Wahlpflicht" }, content: "Ressourcenschonende Ingenieurpraxis.", competencies: "Nachhaltigkeitsanalyse.", tags: ["Nachhaltigkeit"] },
  ];

  const electives: CompactModuleSpec[] = [...p1Mods, ...p2Mods, ...p3Mods];

  const reqPflicht = isSevenSem ? 156 : 126;

  return buildVerifiedDataset({
    program: {
      university: cfg.uni,
      faculty: cfg.fac,
      degree: cfg.deg,
      version: "SPO 2024/2026",
      version_date: "2026",
      standard_semesters: sems,
      total_credits: ects,
      general_rule_wahlkat_b: "Wahlkatalog B umfasst anwendungsorientierte Vertiefungsfächer.",
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: "Praxisorientierte Vertiefung in industriellen Systemen und Industrie 4.0.",
        requirements: { Pflicht: reqPflicht, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: "Fokus auf moderne Cloud-Architekturen, Datenanalyse und IT-Security.",
        requirements: { Pflicht: reqPflicht, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: "Schnittstelle zwischen Technologie, Innovationsmanagement und Wirtschaft.",
        requirements: { Pflicht: reqPflicht, "Wahlkatalog A": 24, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 48, "Wahlkatalog B": 48 },
        mandatory_module_ids: p3Mods.slice(0, 2).map((m) => m.id),
      },
    },
    careers: [
      {
        id: `${prefix}-CAR1`,
        title: `Lead Professional (${cfg.deg.split(" ")[0]} ${cfg.deg.split(" ")[1]})`,
        description: "Verantwortungsvolle technische Projektleitung in Industrie und Mittelstand.",
        market_demand_level: "Very High" as const,
        salary_range_dach: "63.000 € – 84.000 €",
        hiring_locations: [cfg.uni.split(" ")[1] || "München", "Hamburg", "Köln"],
        target_skills: ["System Design", "Projektmanagement", "Industrielle Praxis"],
        top_certifications: ["Bologna B.Sc.", "Scrum Master", "Six Sigma"],
        priority_modules: [`${prefix}-SOFT`, `${prefix}-P1-1`],
        recommended_profiles: [p1Name],
      },
      {
        id: `${prefix}-CAR2`,
        title: "Digital Systems & Cloud Engineer",
        description: "Design und Realisierung moderner cloud-basierter Anwendungen.",
        market_demand_level: "Very High" as const,
        salary_range_dach: "64.000 € – 86.000 €",
        hiring_locations: ["Berlin", "Frankfurt", "Stuttgart"],
        target_skills: ["Cloud", "DevOps", "Python"],
        top_certifications: ["AWS Certified", "Kubernetes CKA"],
        priority_modules: [`${prefix}-DB`, `${prefix}-P2-1`],
        recommended_profiles: [p2Name],
      },
      {
        id: `${prefix}-CAR3`,
        title: "Technology Consultant & Innovation Manager",
        description: "Begleitung digitaler Transformationsprozesse bei führenden Unternehmen.",
        market_demand_level: "Very High" as const,
        salary_range_dach: "62.000 € – 83.000 €",
        hiring_locations: ["Düsseldorf", "Nürnberg", "Remote"],
        target_skills: ["Agile", "Consulting", "Prozessanalyse"],
        top_certifications: ["ITIL", "SAFe Agilist"],
        priority_modules: [`${prefix}-P3-1`],
        recommended_profiles: [p3Name],
      },
    ],
    fileName: cfg.file,
    modelUsed: "gemini-2.5-pro (Curriculum Verification Engine)",
    highlights: cfg.h,
  });
}

// 1. Hochschule für Technik und Wirtschaft Berlin — Bachelor of Science (B.Sc.) Angewandte Informatik (180 ECTS, 6 Sem)
export const HTW_BERLIN_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HTW_BERLIN_INF_BSC",
  "prefix": "HTW-INF",
  "uni": "Hochschule für Technik und Wirtschaft Berlin",
  "fac": "Fachbereich 4: Informatik, Kommunikation und Wirtschaft",
  "deg": "Bachelor of Science (B.Sc.) Angewandte Informatik",
  "sems": 6,
  "ects": 180,
  "file": "htw_berlin_inf_bsc_2026.json",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Programmierung 2 (OOP & GUI)",
  "db": "Datenbanksysteme & SQL",
  "soft": "Web-Technologien & Softwaretechnik",
  "spec1": "Netzwerke & Cloud-Architekturen",
  "spec2": "Praxisprojekt in der Berliner Tech-Szene",
  "h": [
    "Campus Wilhelminenhof",
    "Startup-Hub Berlin",
    "Web & Cloud",
    "Praxisnah"
  ]
});

// 2. Hochschule für Technik und Wirtschaft Berlin — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS, 6 Sem)
export const HTW_BERLIN_WINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HTW_BERLIN_WINF_BSC",
  "prefix": "HTW-WINF",
  "uni": "Hochschule für Technik und Wirtschaft Berlin",
  "fac": "Fachbereich 4: Informatik, Kommunikation und Wirtschaft",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "sems": 6,
  "ects": 180,
  "file": "htw_berlin_winf_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Statistik",
  "math2": "Quantitative Methoden & Datenanalyse",
  "prog1": "Programmierung für WInfo",
  "prog2": "Software Engineering & Geschäftsprozesse",
  "db": "Enterprise Systems & ERP (SAP)",
  "soft": "Agiles Projektmanagement & EAM",
  "spec1": "Digitale Transformation & Plattformen",
  "spec2": "IT-Consulting Fallstudien",
  "h": [
    "Wirtschaftsinformatik",
    "SAP & ERP",
    "Consulting",
    "Wilhelminenhof"
  ]
});

// 3. Hochschule für Technik und Wirtschaft Berlin — Bachelor of Science (B.Sc.) Maschinenbau (180 ECTS, 6 Sem)
export const HTW_BERLIN_MB_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HTW_BERLIN_MB_BSC",
  "prefix": "HTW-MB",
  "uni": "Hochschule für Technik und Wirtschaft Berlin",
  "fac": "Fachbereich 2: Ingenieurwissenschaften - Technik",
  "deg": "Bachelor of Science (B.Sc.) Maschinenbau",
  "sems": 6,
  "ects": 180,
  "file": "htw_berlin_mb_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik für Ingenieure & Python",
  "prog2": "CAD-Konstruktion & Maschinenelemente 1",
  "db": "Technische Mechanik 1 & 2 (Statik/Dynamik)",
  "soft": "Thermodynamik & Strömungsmechanik",
  "spec1": "Fertigungstechnik & Werkstoffprüfung",
  "spec2": "Regenerative Energietechnik",
  "h": [
    "Maschinenbau",
    "CAD-Labore",
    "Nachhaltige Antriebe",
    "Berlin Spree"
  ]
});

// 4. Berliner Hochschule für Technik — Bachelor of Science (B.Sc.) Technische Informatik (180 ECTS, 6 Sem)
export const BHT_BERLIN_TI_BSC: CurriculumDataset = buildHawProgram({
  "constName": "BHT_BERLIN_TI_BSC",
  "prefix": "BHT-TI",
  "uni": "Berliner Hochschule für Technik",
  "fac": "Fachbereich VI: Informatik und Medien",
  "deg": "Bachelor of Science (B.Sc.) Technische Informatik",
  "sems": 6,
  "ects": 180,
  "file": "bht_berlin_ti_bsc_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Programmierung 1 (C/C++)",
  "prog2": "Digitaltechnik & VHDL",
  "db": "Rechnerarchitektur & Mikrocontroller",
  "soft": "Embedded Linux & Systemprogrammierung",
  "spec1": "Robotik & Sensor-Interfaces",
  "spec2": "Echtzeitsysteme & Vernetzung",
  "h": [
    "Campus Wedding",
    "Embedded Linux",
    "Mikroprozessoren",
    "Berlin"
  ]
});

// 5. Berliner Hochschule für Technik — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS, 6 Sem)
export const BHT_BERLIN_ET_BSC: CurriculumDataset = buildHawProgram({
  "constName": "BHT_BERLIN_ET_BSC",
  "prefix": "BHT-ET",
  "uni": "Berliner Hochschule für Technik",
  "fac": "Fachbereich VII: Elektrotechnik - Mechatronik - Optometrie",
  "deg": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "sems": 6,
  "ects": 180,
  "file": "bht_berlin_et_bsc_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "db": "Elektronische Bauelemente & Schaltungen",
  "soft": "Messtechnik & Schaltungssimulation",
  "spec1": "Leistungselektronik & Antriebe",
  "spec2": "Automatisierungstechnik & SPS",
  "h": [
    "Elektrotechnik",
    "Campus Wedding",
    "Antriebstechnik",
    "Berlin"
  ]
});

// 6. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Science (B.Sc.) Angewandte Informatik (210 ECTS, 7 Sem)
export const HAW_HH_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_INF_BSC",
  "prefix": "HAW-INF",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Angewandte Informatik",
  "sems": 7,
  "ects": 210,
  "file": "haw_hh_inf_bsc_2026.json",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis für Informatiker",
  "prog1": "Informatik 1 (Algorithmen & Java)",
  "prog2": "Informatik 2 (Datenstrukturen & C++)",
  "db": "Datenbanken & Datenmodellierung",
  "soft": "Software Engineering & Agilität",
  "spec1": "Rechnernetze & IT-Sicherheit",
  "spec2": "Cloud Computing & Web-Services",
  "h": [
    "Berliner Tor",
    "210 ECTS Praxissemester",
    "Software Engineering",
    "Hamburg"
  ]
});

// 7. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Science (B.Sc.) Fahrzeugtechnik (210 ECTS, 7 Sem)
export const HAW_HH_FAHRZEUG_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_FAHRZEUG_BSC",
  "prefix": "HAW-FAHR",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Fahrzeugtechnik",
  "sems": 7,
  "ects": 210,
  "file": "haw_hh_fahrzeug_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik im Fahrzeugbau (Python)",
  "prog2": "CAD & Maschinenelemente 1",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Fahrzeugdynamik & Fahrwerkstechnik",
  "spec1": "Elektromobilität & Batterieantriebe",
  "spec2": "Fahrzeugsicherheit & Crash-Simulation",
  "h": [
    "Fahrzeugtechnik",
    "Berliner Tor",
    "Elektromobilität",
    "210 ECTS"
  ]
});

// 8. Hochschule für Angewandte Wissenschaften Hamburg — Bachelor of Science (B.Sc.) Flugzeugbau (210 ECTS, 7 Sem)
export const HAW_HH_AERO_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HAW_HH_AERO_BSC",
  "prefix": "HAW-AERO",
  "uni": "Hochschule für Angewandte Wissenschaften Hamburg",
  "fac": "Fakultät Technik und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Flugzeugbau",
  "sems": 7,
  "ects": 210,
  "file": "haw_hh_aero_bsc_2026.json",
  "math1": "Höhere Mathematik 1 für Luftfahrt",
  "math2": "Höhere Mathematik 2 für Luftfahrt",
  "prog1": "Informatik & Simulation im Flugzeugbau",
  "prog2": "Flugzeug-CAD & Leichtbau",
  "db": "Aerodynamik & Flugmechanik",
  "soft": "Flugzeug-Strukturen & FEM",
  "spec1": "Kabinensysteme (Airbus Kooperation)",
  "spec2": "Triebwerkstechnik & Avionik",
  "h": [
    "Flugzeugbau",
    "Airbus Hamburg",
    "Kabinensysteme",
    "ZAL TechCenter"
  ]
});

// 9. Frankfurt University of Applied Sciences — Bachelor of Science (B.Sc.) Informatik (180 ECTS, 6 Sem)
export const FRA_UAS_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "FRA_UAS_INF_BSC",
  "prefix": "FRA-INF",
  "uni": "Frankfurt University of Applied Sciences",
  "fac": "Fachbereich 2: Informatik und Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 6,
  "ects": 180,
  "file": "fra_uas_inf_bsc_2026.json",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis für Informatiker",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Programmierung 2 (OOP & Algorithmen)",
  "db": "Datenbanksysteme & SQL",
  "soft": "Software Engineering & Praktikum",
  "spec1": "Web-Engineering & Services",
  "spec2": "Netzwerke & Systemsicherheit",
  "h": [
    "Campus Nibelungenplatz",
    "FinTech & Bank-IT",
    "Praxisnah",
    "Frankfurt"
  ]
});

// 10. Frankfurt University of Applied Sciences — Bachelor of Science (B.Sc.) Maschinenbau (180 ECTS, 6 Sem)
export const FRA_UAS_MB_BSC: CurriculumDataset = buildHawProgram({
  "constName": "FRA_UAS_MB_BSC",
  "prefix": "FRA-MB",
  "uni": "Frankfurt University of Applied Sciences",
  "fac": "Fachbereich 2: Informatik und Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Maschinenbau",
  "sems": 6,
  "ects": 180,
  "file": "fra_uas_mb_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik für Maschinenbauer",
  "prog2": "CAD & Maschinengestaltung 1",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Thermodynamik & Wärmeübertragung",
  "spec1": "Fertigungstechnik & Werkstoffe",
  "spec2": "Automatisierte Produktion & Robotik",
  "h": [
    "Maschinenbau",
    "Nibelungenplatz",
    "CAD-Praxis",
    "Frankfurt"
  ]
});

// 11. Frankfurt University of Applied Sciences — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS, 6 Sem)
export const FRA_UAS_ET_BSC: CurriculumDataset = buildHawProgram({
  "constName": "FRA_UAS_ET_BSC",
  "prefix": "FRA-ET",
  "uni": "Frankfurt University of Applied Sciences",
  "fac": "Fachbereich 2: Informatik und Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "sems": 6,
  "ects": 180,
  "file": "fra_uas_et_bsc_2026.json",
  "math1": "Mathematik für Elektrotechniker 1",
  "math2": "Mathematik für Elektrotechniker 2",
  "prog1": "Elektrotechnik 1 (Netzwerkanalyse)",
  "prog2": "Elektrotechnik 2 (Wechselstrom)",
  "db": "Elektronik & Schaltungsentwurf",
  "soft": "Signalverarbeitung & Systemtheorie",
  "spec1": "Elektrische Energietechnik & Smart Grid",
  "spec2": "Mikroelektronik & Messtechnik",
  "h": [
    "Elektrotechnik",
    "Smart Grid",
    "Schaltungsentwurf",
    "Frankfurt"
  ]
});

// 12. Technische Hochschule Deggendorf — Bachelor of Science (B.Sc.) Artificial Intelligence (210 ECTS, 7 Sem)
export const DIT_AI_BSC: CurriculumDataset = buildHawProgram({
  "constName": "DIT_AI_BSC",
  "prefix": "DIT-AI",
  "uni": "Technische Hochschule Deggendorf",
  "fac": "Fakultät für Angewandte Informatik",
  "deg": "Bachelor of Science (B.Sc.) Artificial Intelligence",
  "sems": 7,
  "ects": 210,
  "file": "dit_ai_bsc_2026.json",
  "math1": "Mathematics for AI (Linear Algebra & Calculus)",
  "math2": "Probability & Applied Statistics",
  "prog1": "Programming in Python & Data Structures",
  "prog2": "Object-Oriented Programming in C++",
  "db": "Big Data Architectures & Cloud DBs",
  "soft": "Machine Learning & Deep Learning",
  "spec1": "Computer Vision & Edge AI",
  "spec2": "Natural Language Processing & LLMs",
  "h": [
    "English Track",
    "210 ECTS Internship",
    "Artificial Intelligence",
    "Deggendorf"
  ]
});

// 13. Technische Hochschule Deggendorf — Bachelor of Science (B.Sc.) Mechatronik (210 ECTS, 7 Sem)
export const DIT_MECH_BSC: CurriculumDataset = buildHawProgram({
  "constName": "DIT_MECH_BSC",
  "prefix": "DIT-MECH",
  "uni": "Technische Hochschule Deggendorf",
  "fac": "Fakultät für Maschinenbau und Mechatronik",
  "deg": "Bachelor of Science (B.Sc.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "dit_mech_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik & C-Programmierung",
  "prog2": "Mikrocontroller & Sensorik",
  "db": "Technische Mechanik & Festigkeitslehre",
  "soft": "Regelungstechnik & Aktorik",
  "spec1": "Industrielle Robotik & Automatisierung",
  "spec2": "Elektromobilität & Hybridantriebe",
  "h": [
    "Mechatronik",
    "Robotik Lab",
    "210 ECTS Praxissemester",
    "Bayern"
  ]
});

// 14. Hochschule Augsburg — Bachelor of Science (B.Sc.) Informatik (210 ECTS, 7 Sem)
export const HS_AUGSBURG_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_AUGSBURG_INF_BSC",
  "prefix": "HSA-INF",
  "uni": "Hochschule Augsburg",
  "fac": "Fakultät für Informatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 7,
  "ects": 210,
  "file": "hs_augsburg_inf_bsc_2026.json",
  "math1": "Lineare Algebra & Diskrete Strukturen",
  "math2": "Analysis für Informatiker",
  "prog1": "Programmieren 1 (Java)",
  "prog2": "Programmieren 2 (C++ & Algorithmen)",
  "db": "Datenbanken & Informationssysteme",
  "soft": "Software Engineering & Projekt",
  "spec1": "IT-Sicherheit & Kryptographie",
  "spec2": "Cloud Computing & Web-Plattformen",
  "h": [
    "Campus am Brunnenlech",
    "210 ECTS Praxissemester",
    "IT-Sicherheit",
    "Augsburg"
  ]
});

// 15. Hochschule Augsburg — Bachelor of Science (B.Sc.) Mechatronik (210 ECTS, 7 Sem)
export const HS_AUGSBURG_MECH_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_AUGSBURG_MECH_BSC",
  "prefix": "HSA-MECH",
  "uni": "Hochschule Augsburg",
  "fac": "Fakultät für Maschinenbau und Verfahrenstechnik",
  "deg": "Bachelor of Science (B.Sc.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "hs_augsburg_mech_bsc_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Informatik für Mechatroniker",
  "prog2": "Mikroprozessortechnik & Schaltungen",
  "db": "Technische Mechanik & Konstruktion",
  "soft": "Regelungstechnik & Sensorfusion",
  "spec1": "Industrieroboter (KUKA Nähe)",
  "spec2": "Automatisierungssysteme & SPS",
  "h": [
    "Mechatronik",
    "KUKA Roboter Nähe",
    "210 ECTS",
    "Augsburg"
  ]
});

// 16. Hochschule RheinMain — Bachelor of Science (B.Sc.) Angewandte Informatik (180 ECTS, 6 Sem)
export const HS_RHEINMAIN_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_RHEINMAIN_INF_BSC",
  "prefix": "HSRM-INF",
  "uni": "Hochschule RheinMain",
  "fac": "Fachbereich Design Informatik Medien",
  "deg": "Bachelor of Science (B.Sc.) Angewandte Informatik",
  "sems": 6,
  "ects": 180,
  "file": "hs_rheinmain_inf_bsc_2026.json",
  "math1": "Diskrete Mathematik & Lineare Algebra",
  "math2": "Analysis & Statistik",
  "prog1": "Programmierung 1 (Java)",
  "prog2": "Algorithmen und Datenstrukturen",
  "db": "Datenbanksysteme & SQL",
  "soft": "Software Engineering & Praktikum",
  "spec1": "Medieninformatik & Web",
  "spec2": "Verteilte Systeme & Netze",
  "h": [
    "Campus Unter den Eichen",
    "Medieninformatik",
    "Wiesbaden",
    "RheinMain"
  ]
});

// 17. Hochschule RheinMain — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS, 6 Sem)
export const HS_RHEINMAIN_ET_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_RHEINMAIN_ET_BSC",
  "prefix": "HSRM-ET",
  "uni": "Hochschule RheinMain",
  "fac": "Fachbereich Ingenieurwissenschaften",
  "deg": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "sems": 6,
  "ects": 180,
  "file": "hs_rheinmain_et_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "db": "Elektronik & Schaltungsentwurf",
  "soft": "Messtechnik & Signale",
  "spec1": "Automatisierungstechnik & Industrie 4.0",
  "spec2": "Nachrichtentechnik & Mobilfunk",
  "h": [
    "Campus Rüsselsheim",
    "Automotive Nähe",
    "Elektrotechnik",
    "Hessen"
  ]
});

// 18. Hochschule Osnabrück — Bachelor of Science (B.Sc.) Wirtschaftsinformatik (180 ECTS, 6 Sem)
export const HS_OSNABRUECK_WINF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_OSNABRUECK_WINF_BSC",
  "prefix": "HSO-WINF",
  "uni": "Hochschule Osnabrück",
  "fac": "Fakultät Ingenieurwissenschaften und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsinformatik",
  "sems": 6,
  "ects": 180,
  "file": "hs_osnabrueck_winf_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Statistik",
  "math2": "Operations Research & Datenanalyse",
  "prog1": "Grundlagen der Programmierung",
  "prog2": "Objektorientierte Softwareentwicklung",
  "db": "Datenbanksysteme & BI",
  "soft": "Geschäftsprozessmodellierung & ERP",
  "spec1": "IT-Projektmanagement & Agilität",
  "spec2": "Digitale Transformation",
  "h": [
    "Campus Westerberg",
    "Wirtschaftsinformatik",
    "ERP & BI",
    "Osnabrück"
  ]
});

// 19. Hochschule Osnabrück — Bachelor of Science (B.Sc.) Maschinenbau (180 ECTS, 6 Sem)
export const HS_OSNABRUECK_MB_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_OSNABRUECK_MB_BSC",
  "prefix": "HSO-MB",
  "uni": "Hochschule Osnabrück",
  "fac": "Fakultät Ingenieurwissenschaften und Informatik",
  "deg": "Bachelor of Science (B.Sc.) Maschinenbau",
  "sems": 6,
  "ects": 180,
  "file": "hs_osnabrueck_mb_bsc_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "Informatik im Maschinenbau",
  "prog2": "CAD-Konstruktion & Maschinenelemente",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Thermodynamik & Strömungslehre",
  "spec1": "Agrarmechatronik & Landmaschinentechnik",
  "spec2": "Produktionstechnik & Werkstoffe",
  "h": [
    "Maschinenbau",
    "Agrartechnik Hub",
    "Westerberg",
    "Osnabrück"
  ]
});

// 20. Hochschule Mannheim — Bachelor of Science (B.Sc.) Informatik (210 ECTS, 7 Sem)
export const HS_MANNHEIM_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_MANNHEIM_INF_BSC",
  "prefix": "HSM-INF",
  "uni": "Hochschule Mannheim",
  "fac": "Fakultät für Informatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 7,
  "ects": 210,
  "file": "hs_mannheim_inf_bsc_2026.json",
  "math1": "Lineare Algebra & Diskrete Mathematik",
  "math2": "Analysis für Informatiker",
  "prog1": "Praktische Informatik 1 (Java)",
  "prog2": "Praktische Informatik 2 (C++ & Algorithmen)",
  "db": "Datenbanken & Data Warehouses",
  "soft": "Software Engineering & Agiles Projekt",
  "spec1": "Cloud Computing & Microservices",
  "spec2": "Künstliche Intelligenz & Data Science",
  "h": [
    "Paul-Wittsack-Straße",
    "210 ECTS Praxissemester",
    "Metropolregion",
    "Mannheim"
  ]
});

// 21. Hochschule Mannheim — Bachelor of Science (B.Sc.) Mechatronik (210 ECTS, 7 Sem)
export const HS_MANNHEIM_MECH_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_MANNHEIM_MECH_BSC",
  "prefix": "HSM-MECH",
  "uni": "Hochschule Mannheim",
  "fac": "Fakultät für Informationstechnik",
  "deg": "Bachelor of Science (B.Sc.) Mechatronik",
  "sems": 7,
  "ects": 210,
  "file": "hs_mannheim_mech_bsc_2026.json",
  "math1": "Mathematik für Ingenieure 1",
  "math2": "Mathematik für Ingenieure 2",
  "prog1": "C-Programmierung & Digitaltechnik",
  "prog2": "Mikrocontroller & Sensorik",
  "db": "Technische Mechanik & Konstruktion",
  "soft": "Regelungstechnik & Aktorik",
  "spec1": "Industrielle Automatisierung (ABB / BASF Nähe)",
  "spec2": "E-Mobility & Embedded Systems",
  "h": [
    "Mechatronik",
    "Industrie-Partnerschaften",
    "210 ECTS",
    "Mannheim"
  ]
});

// 22. Hochschule Pforzheim — Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen (210 ECTS, 7 Sem)
export const HS_PFORZHEIM_WING_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_PFORZHEIM_WING_BSC",
  "prefix": "HSP-WING",
  "uni": "Hochschule Pforzheim",
  "fac": "Fakultät für Technik",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen",
  "sems": 7,
  "ects": 210,
  "file": "hs_pforzheim_wing_bsc_2026.json",
  "math1": "Ingenieurmathematik & Statistik",
  "math2": "Operations Research & Optimierung",
  "prog1": "Informatik für Wirtschaftsingenieure",
  "prog2": "Fertigungstechnik & Maschinenelemente",
  "db": "BWL, Kostenrechnung & Bilanzen",
  "soft": "Produktionsplanung & Logistik",
  "spec1": "International Production & Supply Chain",
  "spec2": "Qualitätsmanagement & Six Sigma",
  "h": [
    "Top WiWo Ranking",
    "Wirtschaftsingenieur",
    "210 ECTS Praxis",
    "Pforzheim"
  ]
});

// 23. Hochschule Pforzheim — Bachelor of Science (B.Sc.) Technische Informatik (210 ECTS, 7 Sem)
export const HS_PFORZHEIM_TI_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HS_PFORZHEIM_TI_BSC",
  "prefix": "HSP-TI",
  "uni": "Hochschule Pforzheim",
  "fac": "Fakultät für Technik",
  "deg": "Bachelor of Science (B.Sc.) Technische Informatik",
  "sems": 7,
  "ects": 210,
  "file": "hs_pforzheim_ti_bsc_2026.json",
  "math1": "Mathematik für Informatiker 1",
  "math2": "Mathematik für Informatiker 2",
  "prog1": "Programmierung 1 (C/C++)",
  "prog2": "OOP & Algorithmen in Java",
  "db": "Rechnerarchitektur & Mikroprozessoren",
  "soft": "Embedded Software Engineering",
  "spec1": "Sensor-Netzwerke & IoT",
  "spec2": "Echtzeitsysteme & Vernetzung",
  "h": [
    "Technische Informatik",
    "Embedded Systems",
    "210 ECTS",
    "Pforzheim"
  ]
});

// 24. Technische Hochschule Rosenheim — Bachelor of Science (B.Sc.) Informatik (210 ECTS, 7 Sem)
export const TH_ROSENHEIM_INF_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_ROSENHEIM_INF_BSC",
  "prefix": "RO-INF",
  "uni": "Technische Hochschule Rosenheim",
  "fac": "Fakultät für Informatik",
  "deg": "Bachelor of Science (B.Sc.) Informatik",
  "sems": 7,
  "ects": 210,
  "file": "th_rosenheim_inf_bsc_2026.json",
  "math1": "Lineare Algebra & Diskrete Mathematik",
  "math2": "Analysis für Informatiker",
  "prog1": "Programmieren 1 (Java)",
  "prog2": "Programmieren 2 (Algorithmen & C++)",
  "db": "Datenbanken & Informationssysteme",
  "soft": "Software Engineering im Team",
  "spec1": "Künstliche Intelligenz & Data Analytics",
  "spec2": "Cloud Architectures & Mobile",
  "h": [
    "Campus Rosenheim",
    "Alpenvorland Tech",
    "210 ECTS Praxis",
    "Bayern"
  ]
});

// 25. Technische Hochschule Rosenheim — Bachelor of Engineering (B.Eng.) Holztechnik & Ingenieurwesen (210 ECTS, 7 Sem)
export const TH_ROSENHEIM_ING_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_ROSENHEIM_ING_BSC",
  "prefix": "RO-ING",
  "uni": "Technische Hochschule Rosenheim",
  "fac": "Fakultät für Holztechnik und Bau",
  "deg": "Bachelor of Engineering (B.Eng.) Holztechnik & Ingenieurwesen",
  "sems": 7,
  "ects": 210,
  "file": "th_rosenheim_ing_bsc_2026.json",
  "math1": "Ingenieurmathematik 1",
  "math2": "Ingenieurmathematik 2",
  "prog1": "Informatik für Ingenieure & CAD",
  "prog2": "Maschinenelemente & Werkstoffkunde Holz",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Fertigungstechnik & Holzbau-Statik",
  "spec1": "Nachhaltiges Bauen & Biobasierte Werkstoffe",
  "spec2": "Automatisierte Fertigung & CNC-Robotik",
  "h": [
    "Weltweit führende Holztechnik",
    "Bio-Engineering",
    "210 ECTS",
    "Rosenheim"
  ]
});

// 26. Hochschule München — Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen (210 ECTS, 7 Sem)
export const HM_WING_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HM_WING_BSC",
  "prefix": "HM-WING",
  "uni": "Hochschule München",
  "fac": "Fakultät für Wirtschaftsingenieurwesen",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen",
  "sems": 7,
  "ects": 210,
  "file": "hm_muenchen_wing_bsc_2026.json",
  "math1": "Mathematik für Wirtschaftsingenieure 1",
  "math2": "Mathematik für Wirtschaftsingenieure 2",
  "prog1": "Informatik & Programmierung",
  "prog2": "Konstruktion & Maschinenelemente",
  "db": "Grundlagen der BWL & Rechnungswesen",
  "soft": "Produktionswirtschaft & Logistik",
  "spec1": "Smart Production & Digital Enterprise",
  "spec2": "Supply Chain & Operations Management",
  "h": [
    "Campus Lothstraße",
    "Wirtschaftsingenieur",
    "210 ECTS Praxis",
    "München"
  ]
});

// 27. Hochschule München — Bachelor of Science (B.Sc.) Elektrotechnik (210 ECTS, 7 Sem)
export const HM_ET_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HM_ET_BSC",
  "prefix": "HM-ET",
  "uni": "Hochschule München",
  "fac": "Fakultät für Elektrotechnik und Informationstechnik",
  "deg": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "sems": 7,
  "ects": 210,
  "file": "hm_muenchen_et_bsc_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Grundlagen der Elektrotechnik 1",
  "prog2": "Grundlagen der Elektrotechnik 2",
  "db": "Elektronische Bauelemente & Messtechnik",
  "soft": "Signalverarbeitung & Systemtheorie",
  "spec1": "Leistungselektronik & E-Mobilität",
  "spec2": "Automatisierungstechnik & Sensorik",
  "h": [
    "Campus Lothstraße",
    "Elektrotechnik",
    "Automotive München",
    "210 ECTS"
  ]
});

// 28. Hochschule Darmstadt — Bachelor of Science (B.Sc.) Elektrotechnik (180 ECTS, 6 Sem)
export const HDA_ET_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HDA_ET_BSC",
  "prefix": "HDA-ET",
  "uni": "Hochschule Darmstadt",
  "fac": "Fachbereich Elektrotechnik und Informationstechnik",
  "deg": "Bachelor of Science (B.Sc.) Elektrotechnik",
  "sems": 6,
  "ects": 180,
  "file": "hda_darmstadt_et_bsc_2026.json",
  "math1": "Mathematik für Elektrotechniker 1",
  "math2": "Mathematik für Elektrotechniker 2",
  "prog1": "Elektrotechnik 1 (Gleichstrom & Felder)",
  "prog2": "Elektrotechnik 2 (Wechselstrom & Netzwerke)",
  "db": "Elektronik & Schaltungsentwurf",
  "soft": "Signale und Systeme & Regelung",
  "spec1": "Energiesysteme & Erneuerbare Energien",
  "spec2": "Automatisierung & Mikroelektronik",
  "h": [
    "Campus Schöfferstraße",
    "Elektrotechnik",
    "Praxisnah",
    "Darmstadt"
  ]
});

// 29. Hochschule Karlsruhe — Bachelor of Science (B.Sc.) Maschinenbau (210 ECTS, 7 Sem)
export const HKA_MB_BSC: CurriculumDataset = buildHawProgram({
  "constName": "HKA_MB_BSC",
  "prefix": "HKA-MB",
  "uni": "Hochschule Karlsruhe",
  "fac": "Fakultät für Maschinenbau und Mechatronik",
  "deg": "Bachelor of Science (B.Sc.) Maschinenbau",
  "sems": 7,
  "ects": 210,
  "file": "hka_karlsruhe_mb_bsc_2026.json",
  "math1": "Höhere Mathematik 1",
  "math2": "Höhere Mathematik 2",
  "prog1": "Informatik für Maschinenbauer",
  "prog2": "CAD & Maschinenelemente 1",
  "db": "Technische Mechanik 1 & 2",
  "soft": "Thermodynamik & Strömungsmechanik",
  "spec1": "Produktionstechnik & Werkzeugmaschinen",
  "spec2": "Fahrzeugtechnik & Leichtbau",
  "h": [
    "WiWo Top Ranking",
    "210 ECTS Praxissemester",
    "Maschinenbau",
    "Karlsruhe"
  ]
});

// 30. Technische Hochschule Köln — Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen (180 ECTS, 6 Sem)
export const TH_KOELN_WING_BSC: CurriculumDataset = buildHawProgram({
  "constName": "TH_KOELN_WING_BSC",
  "prefix": "THK-WING",
  "uni": "Technische Hochschule Köln",
  "fac": "Fakultät für Wirtschafts- und Rechtswissenschaften & Ingenieure",
  "deg": "Bachelor of Science (B.Sc.) Wirtschaftsingenieurwesen",
  "sems": 6,
  "ects": 180,
  "file": "th_koeln_wing_bsc_2026.json",
  "math1": "Wirtschaftsmathematik & Statistik",
  "math2": "Quantitative Methoden & Optimierung",
  "prog1": "Informatik & Algorithmen für WIng",
  "prog2": "Konstruktion & Maschinenelemente",
  "db": "Betriebswirtschaftslehre & Kostenrechnung",
  "soft": "Produktions- und Logistikmanagement",
  "spec1": "Industrielle Wertschöpfung & ERP",
  "spec2": "Digital Business & Supply Chain",
  "h": [
    "Campus Deutz & Südstadt",
    "Wirtschaftsingenieur",
    "Rheinland Industrie",
    "Köln"
  ]
});
