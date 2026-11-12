// Auto-generated Group D: 21 Emerging Master Specialized Programs (120 ECTS)
import { CurriculumDataset } from "@/types/curriculum";
import { buildVerifiedDataset, CompactModuleSpec } from "./programFactory";

interface MasterProgramConfig {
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
  c1: string;
  c2: string;
  c3: string;
  c4: string;
  semTitle: string;
  projTitle: string;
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

function buildEmergingMasterProgram(cfg: MasterProgramConfig): CurriculumDataset {
  const prefix = cfg.prefix;
  const p1Name = cfg.p1Name;
  const p2Name = cfg.p2Name;
  const p3Name = cfg.p3Name;

  const mandatory: CompactModuleSpec[] = [
    {
      id: `${prefix}-C1`,
      title: cfg.c1,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Schriftliche Modulprüfung",
      content: "Fortgeschrittene theoretische und methodische Grundlagen des Master-Fachgebiets.",
      competencies: "Beherrschung vertiefter Analysemethoden und formaler Modellierung.",
      tags: ["Master", "Theorie", "Grundlagen"],
    },
    {
      id: `${prefix}-C2`,
      title: cfg.c2,
      credits: 9,
      turnus: "WiSe",
      sem: 1,
      examType: "Modulprüfung & Projektarbeit",
      content: "Spezialisierte Systemarchitektur und Entwurf komplexer technischer Systeme.",
      competencies: "Fähigkeit zum Entwurf hochperformanter und skalierbarer Systemstrukturen.",
      tags: ["Master", "Systeme", "Architektur"],
    },
    {
      id: `${prefix}-C3`,
      title: cfg.c3,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-C1`],
      examType: "Schriftliche Prüfung",
      content: "Methodische Vertiefung und algorithmische Kerntechnologien des Spezialgebiets.",
      competencies: "Algorithmische Problemlösungskompetenz auf Forschungsniveau.",
      tags: ["Master", "Algorithmen", "Vertiefung"],
    },
    {
      id: `${prefix}-C4`,
      title: cfg.c4,
      credits: 9,
      turnus: "SoSe",
      sem: 2,
      rec: [`${prefix}-C2`],
      examType: "Prüfung & Seminarleistung",
      content: "Sicherheit, Zuverlässigkeit und regulatorische Standards des Fachbereichs.",
      competencies: "Ganzheitliche Absicherung und Einhaltung moderner Sicherheitsstandards.",
      tags: ["Master", "Sicherheit", "Standards"],
    },
    {
      id: `${prefix}-SEM`,
      title: cfg.semTitle,
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 3,
      rec: [`${prefix}-C1`, `${prefix}-C2`],
      examType: "Seminararbeit & Fachvortrag",
      content: "Kritische Analyse aktueller wissenschaftlicher Publikationen und Diskussion.",
      competencies: "Wissenschaftlicher Diskurs auf internationalem Niveau.",
      tags: ["Master", "Forschung", "Seminar"],
    },
    {
      id: `${prefix}-PROJ`,
      title: cfg.projTitle,
      credits: 12,
      turnus: "WiSe+SoSe",
      sem: 3,
      rec: [`${prefix}-C3`, `${prefix}-C4`],
      examType: "Projektbericht & Prototyp",
      content: "Selbstständige Durchführung eines forschungsnahen Lab- oder Industrieprojekts im Team.",
      competencies: "Eigenständiges Lösen komplexer technologischer Herausforderungen.",
      tags: ["Master", "Lab", "Projekt"],
    },
    {
      id: `${prefix}-THESIS`,
      title: cfg.thesisTitle,
      credits: 30,
      turnus: "WiSe+SoSe",
      sem: 4,
      rec: [`${prefix}-SEM`, `${prefix}-PROJ`],
      examType: "Masterarbeit & Disputation",
      content: "Eigenständige wissenschaftliche Bearbeitung einer Forschungshypothese.",
      competencies: "Nachweis der Befähigung zu eigenständiger Spitzenforschung.",
      tags: ["Masterarbeit", "Abschluss", "Disputation"],
    },
  ];

  function makeProfileElectives(mods: typeof cfg.p1Mods, profileName: string): CompactModuleSpec[] {
    return mods.map((m) => ({
      id: m.id,
      title: m.title,
      credits: 6,
      turnus: m.turnus,
      sem: m.sem,
      rec: [`${prefix}-C1`],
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
      title: "Advanced Research Topics & Patent Law",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 3,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Patentrecht, Technologietransfer, IP-Schutz und Ausgründungsstrategien.",
      competencies: "Strategische Verwertung von Forschungsergebnissen.",
      tags: ["Patente", "Transfer", "Innovation"],
    },
    {
      id: `${prefix}-CROSS2`,
      title: "Responsible Innovation & Tech Ethics in DACH",
      credits: 6,
      turnus: "WiSe+SoSe",
      sem: 3,
      verwendbarkeit: { "Freie Vertiefung": "Wahlpflicht" },
      content: "Ethische Urteilsfähigkeit bei bahnbrechenden Technologien (KI, Quanten, Biomedizin).",
      competencies: "Ethische und gesellschaftliche Verantwortung in Leitungsfunktionen.",
      tags: ["Ethik", "Innovation", "Verantwortung"],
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
      standard_semesters: 4,
      total_credits: 120,
      general_rule_wahlkat_b: cfg.rule,
    },
    mandatory,
    electives,
    profiles: {
      [p1Name]: {
        description: cfg.p1Desc,
        requirements: { Pflicht: 84, "Wahlkatalog A": 18, "Wahlkatalog B": 18 },
        available_lp: { "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        mandatory_module_ids: cfg.p1Mods.slice(0, 2).map((m) => m.id),
      },
      [p2Name]: {
        description: cfg.p2Desc,
        requirements: { Pflicht: 84, "Wahlkatalog A": 18, "Wahlkatalog B": 18 },
        available_lp: { "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
        mandatory_module_ids: cfg.p2Mods.slice(0, 2).map((m) => m.id),
      },
      [p3Name]: {
        description: cfg.p3Desc,
        requirements: { Pflicht: 84, "Wahlkatalog A": 18, "Wahlkatalog B": 18 },
        available_lp: { "Wahlkatalog A": 24, "Wahlkatalog B": 24 },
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
      top_certifications: ["Bologna M.Sc.", "Principal Specialist", "Senior Architect"],
      priority_modules: idx === 0 ? [`${prefix}-C1`, cfg.p1Mods[0].id] : idx === 1 ? [`${prefix}-C3`, cfg.p2Mods[0].id] : [`${prefix}-C2`, cfg.p3Mods[0].id],
      recommended_profiles: [idx === 0 ? p1Name : idx === 1 ? p2Name : p3Name],
    })),
    fileName: cfg.fileName,
    modelUsed: cfg.modelUsed,
    highlights: cfg.highlights,
  });
}

// Technische Universität München (TUM) — Master of Science (M.Sc.) Quantum Science & Technology
export const TUM_QUANTUM_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUM_QUANTUM_MSC",
  "prefix": "TUM-QST",
  "university": "Technische Universität München (TUM)",
  "faculty": "TUM School of Computation, Information and Technology (CIT) & Physics",
  "degree": "Master of Science (M.Sc.) Quantum Science & Technology",
  "version": "FPSO 2024/2026",
  "rule": "Gemeinsames Elitestudienprogramm mit der LMU München im Rahmen des Munich Quantum Valley (MQV).",
  "fileName": "tum_quantum_science_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TUM & LMU",
    "Munich Quantum Valley",
    "Quantum Computing",
    "Qiskit & Cirq"
  ],
  "thesisTitle": "Master's Thesis in Quantum Science & Technology & Defense",
  "c1": "Quantum Information Theory & Quantum Algorithms",
  "c2": "Quantum Hardware & Superconducting Qubits",
  "c3": "Quantum Many-Body Systems & Simulation",
  "c4": "Quantum Error Correction & Fault Tolerance",
  "semTitle": "Research Seminar: Frontiers of Quantum Computing (MQV)",
  "projTitle": "Master Practical Lab: Quantum Circuit Programming on Real QPUs",
  "p1Name": "Quantum Computing & Quantum Algorithms",
  "p1Desc": "Entwicklung von Quantenalgorithmen, Shor/Grover, VQE, QAOA und Qiskit-Programmierung.",
  "p1Mods": [
    {
      "id": "TUM-QST-P1-1",
      "title": "Variational Quantum Algorithms & Quantum ML",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Quantum ML",
        "VQE",
        "Qiskit"
      ],
      "content": "VQE, QAOA, Quantum Neural Networks, parametrisierte Quantenschaltungen."
    },
    {
      "id": "TUM-QST-P1-2",
      "title": "Quantum Complexity Theory & Post-BQP",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Complexity",
        "Quantum Theory"
      ],
      "content": "BQP, QMA, Quanten-Orakel und asymptotische Geschwindigkeitsvorteile."
    },
    {
      "id": "TUM-QST-P1-3",
      "title": "Quantum Compiler & Pulse-Level Control (OpenPulse)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Compiler",
        "Pulse",
        "Hardware"
      ],
      "content": "Transpiler, Qubit-Routing, Mikrowellenpulse auf supraleitenden Chips."
    }
  ],
  "p2Name": "Quantum Hardware & Experimental Implementations",
  "p2Desc": "Supraleitende Qubits, gefangene Ionen, Rydberg-Atome und kryogene Steuerelektronik.",
  "p2Mods": [
    {
      "id": "TUM-QST-P2-1",
      "title": "Superconducting Circuit QED & Cryogenic Control",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Superconducting",
        "Cryo"
      ],
      "content": "Transmon-Qubits, Resonatoren, Millikelvin-Verdünnungskühler."
    },
    {
      "id": "TUM-QST-P2-2",
      "title": "Trapped Ion & Neutral Atom Quantum Processors",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "IonTrap",
        "NeutralAtoms"
      ],
      "content": "Laserkühlung, optische Pinzetten, Rydberg-Gatter."
    },
    {
      "id": "TUM-QST-P2-3",
      "title": "Quantum Sensors & Precision Metrology",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Sensors",
        "Metrology"
      ],
      "content": "NV-Zentren in Diamant, Magnetometrie unterhalb des Standard-Quantenlimits."
    }
  ],
  "p3Name": "Quantum Communications & Cryptography",
  "p3Desc": "Quantenschlüsselaustausch (QKD), Quanten-Repeater und Quanteninternet.",
  "p3Mods": [
    {
      "id": "TUM-QST-P3-1",
      "title": "Quantum Key Distribution (QKD) Protocols",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "QKD",
        "Crypto"
      ],
      "content": "BB84, E91, Decoy-State-Verfahren, photonische Kanäle."
    },
    {
      "id": "TUM-QST-P3-2",
      "title": "Quantum Repeaters & Quantum Networks",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Repeaters",
        "Networks"
      ],
      "content": "Verschränkungsaustausch (Entanglement Swapping), Quantenspeicher."
    },
    {
      "id": "TUM-QST-P3-3",
      "title": "Post-Quantum Cryptography & Quantum Attacks",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "PostQuantum",
        "Lattices"
      ],
      "content": "Gitterbasierte Verfahren gegen Quantenangriffe, NIST PQC Standards."
    }
  ],
  "careers": [
    {
      "title": "Quantum Algorithm & Software Developer",
      "desc": "Design von Quantenalgorithmen für Chemie, Finanzen und Optimierung im Munich Quantum Valley.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "München",
        "Garching",
        "Zürich"
      ],
      "skills": [
        "Qiskit",
        "Python",
        "Quantum Algorithms",
        "C++"
      ]
    },
    {
      "title": "Quantum Hardware & Cryogenics Engineer",
      "desc": "Entwicklung und Kalibrierung supraleitender Qubits und Quantenprozessoren.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "München",
        "Stuttgart",
        "Basel"
      ],
      "skills": [
        "Cryogenics",
        "Microwave Electronics",
        "Python"
      ]
    },
    {
      "title": "Quantum Security & Cryptography Architect",
      "desc": "Absicherung kritischer Kommunikationskanäle durch QKD und Post-Quantum-Kryptographie.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "München",
        "Berlin",
        "Frankfurt"
      ],
      "skills": [
        "QKD",
        "Cryptography",
        "Network Security"
      ]
    }
  ]
});

// Technische Universität München (TUM) — Master of Science (M.Sc.) Aerospace Engineering
export const TUM_AERO_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUM_AERO_MSC",
  "prefix": "TUM-AERO",
  "university": "Technische Universität München (TUM)",
  "faculty": "TUM School of Engineering and Design (ED) / Aerospace",
  "degree": "Master of Science (M.Sc.) Aerospace Engineering",
  "version": "FPSO 2024/2026",
  "rule": "Interdisziplinäres Spitzenstudium am MIRMI unter Leitung weltweit führender Robotiker.",
  "fileName": "tum_robotics_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TUM MIRMI",
    "Sami Haddadin",
    "Autonome Systeme",
    "Embodied AI"
  ],
  "thesisTitle": "Master's Thesis in Robotics, Cognition, Intelligence & Defense",
  "c1": "Advanced Robot Dynamics, Kinematics & Control",
  "c2": "Computer Vision & 3D Spatial Perception",
  "c3": "Machine Learning & Reinforcement Learning in Robotics",
  "c4": "Cognitive Systems, Planning & Human-Robot Collaboration",
  "semTitle": "MIRMI Research Seminar: Advances in Autonomous Robotics",
  "projTitle": "Master Practical Lab: Autonomous Mobile Manipulation (ROS 2 / C++)",
  "p1Name": "Autonomous Navigation & Mobile Robots",
  "p1Desc": "SLAM, LiDAR-Verarbeitung, Pfadplanung und autonome Navigation mobiler Plattformen.",
  "p1Mods": [
    {
      "id": "TUM-ROB-P1-1",
      "title": "Visual-Inertial SLAM & 3D Mapping",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "SLAM",
        "VIO",
        "Mapping"
      ],
      "content": "Graph-basierte Optimierung, Lie-Gruppen, Mehrkamera-Systeme."
    },
    {
      "id": "TUM-ROB-P1-2",
      "title": "Motion Planning & Dynamic Obstacle Avoidance",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Planning",
        "Obstacles"
      ],
      "content": "RRT*, Trajektorienoptimierung, Time-Elastic Bands."
    },
    {
      "id": "TUM-ROB-P1-3",
      "title": "Autonomous Driving Software Architecture",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Autonomous Driving",
        "ROS2"
      ],
      "content": "Autonome Fahrzeugstacks, Sensordatenfusion, Safety Standards."
    }
  ],
  "p2Name": "Robotic Manipulation & Tactile Intelligence",
  "p2Desc": "Kraftgeregelte Manipulation, weiche Robotik, taktile Sensoren und Grasp-Planning.",
  "p2Mods": [
    {
      "id": "TUM-ROB-P2-1",
      "title": "Impedance & Force Control in Robotics",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Control",
        "Force",
        "Impedance"
      ],
      "content": "Nachgiebige Regelung, physikalische Mensch-Roboter-Interaktion."
    },
    {
      "id": "TUM-ROB-P2-2",
      "title": "Tactile Sensing & Soft Robotics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Tactile",
        "SoftRobotics"
      ],
      "content": "Taktile Hautsensoren, Silikon-Aktoren, Druckverteilung."
    },
    {
      "id": "TUM-ROB-P2-3",
      "title": "Deep Grasping & Visuomotor Policies",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Grasping",
        "DeepLearning"
      ],
      "content": "CNNs für Greifpunktvorhersage, 6-DoF Pose Estimation."
    }
  ],
  "p3Name": "Embodied AI & Human-Robot Interaction",
  "p3Desc": "Große Robotik-Modelle (VLA), Imitationslernen und sichere Zusammenarbeit.",
  "p3Mods": [
    {
      "id": "TUM-ROB-P3-1",
      "title": "Vision-Language-Action (VLA) Models in Robotics",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "VLA",
        "FoundationModels"
      ],
      "content": "RT-2, PaLM-E, multimodale Robotik-Modelle, Sprachsteuerung."
    },
    {
      "id": "TUM-ROB-P3-2",
      "title": "Sim-to-Real Transfer & Domain Randomization",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Sim2Real",
        "IsaacSim"
      ],
      "content": "NVIDIA Isaac Sim, MuJoCo, Physiksimulationen für Robotik."
    },
    {
      "id": "TUM-ROB-P3-3",
      "title": "Safe Human-Robot Collaboration & ISO 15066",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Safety",
        "Cobots"
      ],
      "content": "Leistungs- und Kraftbegrenzung, Kollisionsvermeidung."
    }
  ],
  "careers": [
    {
      "title": "Lead Robotics Software Engineer (Autonomous Systems)",
      "desc": "Entwicklung komplexer Steuerungssoftware für Cobots und mobile Roboter.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "München",
        "Stuttgart",
        "Zürich"
      ],
      "skills": [
        "C++",
        "ROS 2",
        "Python",
        "SLAM"
      ]
    },
    {
      "title": "Embodied AI & Reinforcement Learning Scientist",
      "desc": "Training autonomer Agenten und physikalischer Handhabungsmodelle.",
      "sal": "90.000 € – 130.000 €",
      "loc": [
        "München",
        "Berlin",
        "San Francisco"
      ],
      "skills": [
        "PyTorch",
        "Sim2Real",
        "Reinforcement Learning"
      ]
    },
    {
      "title": "Autonomous Driving Perception Specialist",
      "desc": "Sensorfusion und 3D-Umfelderkennung für führende deutsche Automobilhersteller.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "München",
        "Ingolstadt",
        "Stuttgart"
      ],
      "skills": [
        "Computer Vision",
        "LiDAR",
        "C++"
      ]
    }
  ]
});

// RWTH Aachen University — Master of Science (M.Sc.) Robotic Systems Engineering
export const RWTH_ROBOTIC_SYS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "RWTH_ROBOTIC_SYS_MSC",
  "prefix": "RWTH-ROB",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Maschinenwesen & Fakultät für Elektrotechnik und Informationstechnik",
  "degree": "Master of Science (M.Sc.) Robotic Systems Engineering",
  "version": "PO 2024/2026",
  "rule": "International ausgerichtetes Spitzenstudium an der Exzellenzuniversität RWTH Aachen.",
  "fileName": "rwth_robotic_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "RWTH Aachen",
    "Robotic Systems",
    "Industrierobotik",
    "Automatisierung"
  ],
  "thesisTitle": "Master's Thesis in Robotic Systems Engineering & Defense",
  "c1": "Advanced Robotics & Multibody Dynamics",
  "c2": "Automation Technology & Real-Time Control Systems",
  "c3": "Machine Learning & Perception in Industrial Environments",
  "c4": "System Integration, Safety & Industrial Communication",
  "semTitle": "RWTH Research Seminar: Industrial Robotics and Automation",
  "projTitle": "Master Lab Project: Industrial Robot Cell Automation (ROS 2 / PLC)",
  "p1Name": "Industrial Robotics & Smart Automation",
  "p1Desc": "Fertigungsrobotik, digitale Zwillinge, Roboterzellen und Montageautomatisierung.",
  "p1Mods": [
    {
      "id": "RWTH-ROB-P1-1",
      "title": "Industrial Robotics & Digital Twin Simulation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Robotics",
        "DigitalTwin"
      ],
      "content": "Simulation von Fertigungszellen, Kollisionsprüfung, Siemens Process Simulate."
    },
    {
      "id": "RWTH-ROB-P1-2",
      "title": "Advanced PLC Programming & Motion Control",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "SPS",
        "MotionControl"
      ],
      "content": "IEC 61131-3, TwinCAT, Servo-Antriebsregelung."
    },
    {
      "id": "RWTH-ROB-P1-3",
      "title": "Modular Production Systems & Plug-and-Produce",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Production",
        "OPCUA"
      ],
      "content": "OPC UA PubSub, Asset Administration Shell (AAS)."
    }
  ],
  "p2Name": "Autonomous Mobile Robots & Intralogistics",
  "p2Desc": "Fahrerlose Transportsysteme (FTS/AGV), Schwarmrobotik und Lagerautomatisierung.",
  "p2Mods": [
    {
      "id": "RWTH-ROB-P2-1",
      "title": "AGV Fleet Management & Traffic Control",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "AGV",
        "Fleet"
      ],
      "content": "VDA 5050 Schnittstelle, Multi-Agenten-Routenplanung."
    },
    {
      "id": "RWTH-ROB-P2-2",
      "title": "Indoor Navigation & Sensor Fusion for Logistics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Navigation",
        "Sensors"
      ],
      "content": "Ultrabreitband (UWB), Reflektormarken, AMCL."
    },
    {
      "id": "RWTH-ROB-P2-3",
      "title": "Warehouse Automation & Sorting Systems",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Logistics",
        "Sorting"
      ],
      "content": "Shuttle-Systeme, automatische Kleinteilelager, Pick-and-Place."
    }
  ],
  "p3Name": "Medical & Surgical Robotics",
  "p3Desc": "Robotergestützte Chirurgie, haptische Teleoperation und Reha-Systeme.",
  "p3Mods": [
    {
      "id": "RWTH-ROB-P3-1",
      "title": "Surgical Robotics & Haptic Telemanipulation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Surgery",
        "Haptics"
      ],
      "content": "Minimalinvasive Telemanipulation, Kraftrückkopplung, da Vinci Konzepte."
    },
    {
      "id": "RWTH-ROB-P3-2",
      "title": "Medical Device Standards for Robotics (IEC 80601)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Standards",
        "Medical"
      ],
      "content": "Sicherheit medizinischer Roboter, Risikomanagement ISO 14971."
    },
    {
      "id": "RWTH-ROB-P3-3",
      "title": "Rehabilitation Robotics & Exoskeletons",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Exoskeleton",
        "Rehab"
      ],
      "content": "Gangtrainer, biomechanische Messung, EMG-Ansteuerung."
    }
  ],
  "careers": [
    {
      "title": "Lead Robotics Systems Architect (RWTH Campus)",
      "desc": "Entwicklung hochgradig automatisierter Roboteranlagen für DAX-Konzerne.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Aachen",
        "Köln",
        "Stuttgart"
      ],
      "skills": [
        "ROS 2",
        "C++",
        "PLC",
        "System Architecture"
      ]
    },
    {
      "title": "Automation & Intralogistics Solutions Engineer",
      "desc": "Design fahrerloser Transportsysteme und intelligenter Distributionszentren.",
      "sal": "82.000 € – 115.000 €",
      "loc": [
        "Aachen",
        "Dortmund",
        "Frankfurt"
      ],
      "skills": [
        "VDA 5050",
        "Python",
        "Fleet Management"
      ]
    },
    {
      "title": "Surgical Robotics Development Lead",
      "desc": "Konzeption hochpräziser Medizintechnik-Roboter für den OP-Saal.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Aachen",
        "München",
        "Tuttlingen"
      ],
      "skills": [
        "Medical Tech",
        "C++",
        "Control Systems"
      ]
    }
  ]
});

// RWTH Aachen University — Master of Science (M.Sc.) Biomedical Engineering
export const RWTH_BIOMED_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "RWTH_BIOMED_MSC",
  "prefix": "RWTH-BME",
  "university": "RWTH Aachen University",
  "faculty": "Fakultät für Maschinenwesen & Medizinische Fakultät",
  "degree": "Master of Science (M.Sc.) Biomedical Engineering",
  "version": "PO 2024/2026",
  "rule": "Interdisziplinäres Spitzenstudium am Helmholtz-Institut für Biomedizinische Technik der RWTH Aachen.",
  "fileName": "rwth_biomedical_engineering_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "RWTH Aachen",
    "Helmholtz-Institut",
    "Künstliche Organe",
    "Biomaterialien"
  ],
  "thesisTitle": "Master's Thesis in Biomedical Engineering & Defense",
  "c1": "Biomaterials & Tissue Engineering",
  "c2": "Cardiovascular Engineering & Artificial Organs",
  "c3": "Medical Imaging & Biosignal Processing",
  "c4": "Medical Device Regulation (MDR) & Clinical Trials",
  "semTitle": "Helmholtz Research Seminar: Advanced Biomedical Technologies",
  "projTitle": "Master Lab Project: Artificial Heart & Flow Chamber Testing",
  "p1Name": "Artificial Organs & Cardiovascular Engineering",
  "p1Desc": "Herzunterstützungssysteme (VAD), künstliche Lungen (ECMO) und Hämokompatibilität.",
  "p1Mods": [
    {
      "id": "RWTH-BME-P1-1",
      "title": "Ventricular Assist Devices (VAD) & Blood Pumps",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "VAD",
        "BloodPumps"
      ],
      "content": "Strömungssimulation in Blutpumpen, Scherspannungen, Hämolyse."
    },
    {
      "id": "RWTH-BME-P1-2",
      "title": "Artificial Lungs & Oxygenator Design",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "ECMO",
        "Membranes"
      ],
      "content": "Gasaustausch-Membranen, Gerinnungsprävention, ECMO-Schläuche."
    },
    {
      "id": "RWTH-BME-P1-3",
      "title": "Fluid Dynamics of the Cardiovascular System",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "CFD",
        "Cardio"
      ],
      "content": "Pulsatile Strömungen, Gefäßverzweigungen, CFD-Modellierung."
    }
  ],
  "p2Name": "Biomaterials & Regenerative Medicine",
  "p2Desc": "Hydrogele, 3D-Bioprinting, biodegradierbare Polymere und Zellbesiedelung.",
  "p2Mods": [
    {
      "id": "RWTH-BME-P2-1",
      "title": "3D Bioprinting & Scaffold Fabrication",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Bioprinting",
        "Scaffolds"
      ],
      "content": "Extrusionsbasiertes Drucken von Bioinks, Vaskularisierung."
    },
    {
      "id": "RWTH-BME-P2-2",
      "title": "Degradable Biomaterials & Drug Delivery",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "DrugDelivery",
        "Polymers"
      ],
      "content": "Nanopartikel, verzögerte Wirkstofffreisetzung."
    },
    {
      "id": "RWTH-BME-P2-3",
      "title": "Host-Implant Response & Biocompatibility Testing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biocompatibility",
        "ISO10993"
      ],
      "content": "Zytotoxizitätstests, Entzündungsreaktionen, ISO 10993."
    }
  ],
  "p3Name": "Medical Imaging & Deep Learning Diagnostics",
  "p3Desc": "MRT, CT, Ultraschall und KI-Algorithmen für die klinische Diagnostik.",
  "p3Mods": [
    {
      "id": "RWTH-BME-P3-1",
      "title": "Advanced MRI Techniques & Reconstruction",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MRI",
        "Imaging"
      ],
      "content": "Pulssequenzen, k-Raum-Abtastung, Compressed Sensing."
    },
    {
      "id": "RWTH-BME-P3-2",
      "title": "Deep Learning for Volumetric Medical Data",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "DeepLearning",
        "Vision"
      ],
      "content": "3D U-Net, Organ-Segmentierung, Läsionserkennung."
    },
    {
      "id": "RWTH-BME-P3-3",
      "title": "Ultrasound Elastography & Acoustic Imaging",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Ultrasound",
        "Acoustics"
      ],
      "content": "Scherwellenelastographie, Gewebesteifigkeitsmessung."
    }
  ],
  "careers": [
    {
      "title": "R&D Engineer for Medical Devices / Implants",
      "desc": "Entwicklung kardiovaskulärer Implantate und extrakorporaler Systeme.",
      "sal": "82.000 € – 115.000 €",
      "loc": [
        "Aachen",
        "Köln",
        "Tübingen"
      ],
      "skills": [
        "Biomaterials",
        "CFD",
        "Medical Device Regulation"
      ]
    },
    {
      "title": "Regulatory Affairs & Clinical Quality Manager",
      "desc": "Zulassung innovativer Medizintechnik nach EU MDR und FDA.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Aachen",
        "Frankfurt",
        "Basel"
      ],
      "skills": [
        "MDR",
        "ISO 13485",
        "Risk Management"
      ]
    },
    {
      "title": "Medical Imaging & Algorithm Specialist",
      "desc": "Entwicklung moderner Bildrekonstruktions- und Analysealgorithmen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Aachen",
        "Erlangen",
        "München"
      ],
      "skills": [
        "Python",
        "Medical Imaging",
        "Deep Learning",
        "C++"
      ]
    }
  ]
});

// Karlsruher Institut für Technologie (KIT) — Master of Science (M.Sc.) Optics and Photonics
export const KIT_OPTICS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "KIT_OPTICS_MSC",
  "prefix": "KIT-OPT",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Karlsruhe School of Optics & Photonics (KSOP)",
  "degree": "Master of Science (M.Sc.) Optics and Photonics",
  "version": "SPO 2024/2026",
  "rule": "Internationales Graduiertenprogramm der KSOP am KIT mit weltweitem Renommee.",
  "fileName": "kit_optics_photonics_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "KIT KSOP",
    "Optics & Photonics",
    "Lasertechnik & Halbleiter",
    "Karlsruhe"
  ],
  "thesisTitle": "Master's Thesis in Optics and Photonics & Defense",
  "c1": "Advanced Optical Waveguides & Laser Physics",
  "c2": "Semiconductor Optics & Photonic Integrated Circuits (PIC)",
  "c3": "Optical Metrology & Interferometry",
  "c4": "Nonlinear Optics & Ultrafast Spectroscopy",
  "semTitle": "KSOP Research Seminar: Frontiers of Photonics",
  "projTitle": "Master Lab Project: Photonic Chip Characterization & Laser Alignment",
  "p1Name": "Photonic Integrated Circuits & Silicon Photonics",
  "p1Desc": "Integrierte photonische Chips (PICs), Silizium-Photonik und optische Transceiver.",
  "p1Mods": [
    {
      "id": "KIT-OPT-P1-1",
      "title": "Silicon Photonics & PIC Design",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "SiliconPhotonics",
        "PIC"
      ],
      "content": "Wellenleitergitter, Mach-Zehnder-Modulatoren, Foundry-PDKs."
    },
    {
      "id": "KIT-OPT-P1-2",
      "title": "Optoelectronic Devices & Modulators",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Optoelectronics",
        "Modulators"
      ],
      "content": "Elektroabsorptionsmodulatoren, Photodioden, Laser-Integration."
    },
    {
      "id": "KIT-OPT-P1-3",
      "title": "Optical Interconnects & Data Center Photonics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Interconnects",
        "Telecom"
      ],
      "content": "Co-Packaged Optics (CPO), Wellenlängenmultiplex (WDM)."
    }
  ],
  "p2Name": "Laser Technologies & Extreme Light",
  "p2Desc": "Hochleistungslaser, Femtosekunden-Laser, EUV-Lithographie und Materialbearbeitung.",
  "p2Mods": [
    {
      "id": "KIT-OPT-P2-1",
      "title": "Femtosecond Lasers & Ultrafast Pulses",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Femtosecond",
        "Lasers"
      ],
      "content": "Chirped Pulse Amplification (CPA), Modenkopplung."
    },
    {
      "id": "KIT-OPT-P2-2",
      "title": "Industrial Laser Material Processing",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "LaserProcessing",
        "Industry"
      ],
      "content": "Laserschweißen, Laserschneiden, Mikrostrukturierung."
    },
    {
      "id": "KIT-OPT-P2-3",
      "title": "Extreme Ultraviolet (EUV) Optics & Lithography",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "EUV",
        "ZeissPartner"
      ],
      "content": "ASML/Zeiss EUV-Spiegelsysteme, 13.5 nm Plasmalichtquellen."
    }
  ],
  "p3Name": "Optical Sensing & Quantum Photonics",
  "p3Desc": "Einzelphotonenquellen, optische Quantensensoren und Lidar-Systeme.",
  "p3Mods": [
    {
      "id": "KIT-OPT-P3-1",
      "title": "Single-Photon Emitters & Detectors (SPAD)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "SinglePhoton",
        "SPAD"
      ],
      "content": "Quantenpunkte, Supraleitende Nanodraht-Detektoren (SNSPD)."
    },
    {
      "id": "KIT-OPT-P3-2",
      "title": "Automotive LiDAR & Time-of-Flight Sensors",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "LiDAR",
        "Automotive"
      ],
      "content": "FMCW-LiDAR, Phased Arrays, optische Kohärenzmessung."
    },
    {
      "id": "KIT-OPT-P3-3",
      "title": "Biophotonics & Optical Coherence Tomography (OCT)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biophotonics",
        "OCT"
      ],
      "content": "Netzhautdiagnostik, Fluoreszenzmikroskopie jenseits des Abbe-Limits."
    }
  ],
  "careers": [
    {
      "title": "Optical Design & Photonics Engineer (Zeiss / ASML Network)",
      "desc": "Entwicklung von Lithographie- und Lasersystemen der nächsten Halbleitergeneration.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Karlsruhe",
        "Oberkochen",
        "Stuttgart"
      ],
      "skills": [
        "Optics",
        "Laser Physics",
        "Zemax",
        "Python"
      ]
    },
    {
      "title": "Silicon Photonics & PIC Design Lead",
      "desc": "Design integrierter photonischer Chips für Hochgeschwindigkeits-Rechenzentren.",
      "sal": "90.000 € – 128.000 €",
      "loc": [
        "Karlsruhe",
        "München",
        "Zürich"
      ],
      "skills": [
        "Silicon Photonics",
        "Lumerical",
        "KLayout",
        "C++"
      ]
    },
    {
      "title": "LiDAR & Optical Sensor Architect",
      "desc": "Konzeption optischer Wahrnehmungssysteme für autonomes Fahren.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Karlsruhe",
        "Stuttgart",
        "Ulm"
      ],
      "skills": [
        "LiDAR",
        "Optics",
        "Signal Processing"
      ]
    }
  ]
});

// Karlsruher Institut für Technologie (KIT) — Master of Science (M.Sc.) Mobility Systems Engineering & Management
export const KIT_MOBILITY_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "KIT_MOBILITY_MSC",
  "prefix": "KIT-MOB",
  "university": "Karlsruher Institut für Technologie (KIT)",
  "faculty": "Fakultät für Maschinenbau & HECTOR School of Engineering and Management",
  "degree": "Master of Science (M.Sc.) Mobility Systems Engineering & Management",
  "version": "SPO 2024/2026",
  "rule": "Executive Masterstudiengang an der Schnittstelle von Automotive Systems und Management am KIT.",
  "fileName": "kit_mobility_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "KIT HECTOR School",
    "Mobility Systems",
    "E-Mobilität",
    "Vernetztes Fahren"
  ],
  "thesisTitle": "Master's Thesis in Mobility Systems Engineering & Defense",
  "c1": "Electric Powertrain & Battery Systems",
  "c2": "Automotive Software Engineering & E/E Architectures",
  "c3": "Vehicle Dynamics & Autonomous Driving Functions",
  "c4": "Strategic Innovation & Mobility Business Models",
  "semTitle": "HECTOR Research Seminar: Future Mobility Solutions",
  "projTitle": "Master Lab Project: Hardware-in-the-Loop Electric Vehicle Powertrain Simulation",
  "p1Name": "E-Mobility & Battery Energy Storage",
  "p1Desc": "Batteriemanagementsysteme (BMS), Festkörperbatterien, thermisches Management und Ladeinfrastruktur.",
  "p1Mods": [
    {
      "id": "KIT-MOB-P1-1",
      "title": "Battery Management Systems (BMS) & State Estimation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "BMS",
        "Battery"
      ],
      "content": "SoC/SoH-Schätzung, Kalman-Filter, Zell-Balancing."
    },
    {
      "id": "KIT-MOB-P1-2",
      "title": "Thermal Management of Electric Vehicles",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Thermal",
        "CFD"
      ],
      "content": "Kühlkreisläufe, Wärmepumpen, Schnelllade-Kühlung."
    },
    {
      "id": "KIT-MOB-P1-3",
      "title": "Next-Gen Solid-State & Lithium-Sulfur Batteries",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "BatteryTech",
        "Materials"
      ],
      "content": "Festkörperelektrolyte, Alterungsmechanismen, Recycling."
    }
  ],
  "p2Name": "Automotive E/E Architecture & Software-Defined Vehicle",
  "p2Desc": "Zonale Architekturen, High-Performance Compute im Auto und Over-the-Air Updates.",
  "p2Mods": [
    {
      "id": "KIT-MOB-P2-1",
      "title": "Zonal E/E Architecture & Central Vehicle Computer",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "EEArchitecture",
        "Zonal"
      ],
      "content": "Zonen-Gateways, Automotive Ethernet, TSN."
    },
    {
      "id": "KIT-MOB-P2-2",
      "title": "AUTOSAR Adaptive Platform & Linux in Automotive",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "AUTOSAR",
        "Adaptive"
      ],
      "content": "Serviceorientierte Kommunikation (SOME/IP), POSIX."
    },
    {
      "id": "KIT-MOB-P2-3",
      "title": "Over-the-Air (OTA) Updates & Vehicle Cybersecurity",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "OTA",
        "Cybersecurity"
      ],
      "content": "ISO 21434, UDS-Flashen, kryptographische Absicherung."
    }
  ],
  "p3Name": "Connected Autonomous Vehicles & Fleet Systems",
  "p3Desc": "V2X-Kommunikation, kooperatives Fahren und Flottenmanagement.",
  "p3Mods": [
    {
      "id": "KIT-MOB-P3-1",
      "title": "Vehicle-to-Everything (V2X) Communication",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "V2X",
        "5G"
      ],
      "content": "C-V2X, DSRC, kooperative Warnmeldungen."
    },
    {
      "id": "KIT-MOB-P3-2",
      "title": "Autonomous Fleet Orchestration & Routing",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Fleet",
        "Routing"
      ],
      "content": "Dynamisches Routing, Ride-Pooling-Algorithmen."
    },
    {
      "id": "KIT-MOB-P3-3",
      "title": "Homologation & Safety Assurance for Level 4 Driving",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Safety",
        "L4"
      ],
      "content": "SOTIF (ISO 21448), szenariobasiertes Testen."
    }
  ],
  "careers": [
    {
      "title": "Lead Automotive Systems Architect (Baden-Württemberg Automotive)",
      "desc": "Architektur vernetzter elektrischer Antriebs- und Softwareplattformen.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Karlsruhe",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "AUTOSAR",
        "Systems Engineering",
        "E-Mobility"
      ]
    },
    {
      "title": "Battery Systems & BMS Technical Lead",
      "desc": "Design und Optimierung industrieller Batteriespeicher und BMS-Software.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Karlsruhe",
        "Mannheim",
        "Wolfsburg"
      ],
      "skills": [
        "BMS",
        "MATLAB",
        "State Estimation"
      ]
    },
    {
      "title": "Software-Defined Vehicle Platform Engineer",
      "desc": "Realisierung zonaler Compute-Architekturen und sicherer OTA-Lieferketten.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Karlsruhe",
        "Ingolstadt",
        "Frankfurt"
      ],
      "skills": [
        "Automotive Ethernet",
        "Linux",
        "Cybersecurity"
      ]
    }
  ]
});

// Technische Universität Berlin — Master of Science (M.Sc.) Computational Neuroscience
export const TUB_NEURO_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUB_NEURO_MSC",
  "prefix": "TUB-NEU",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät IV - Elektrotechnik und Informatik & Bernstein Center for Computational Neuroscience (BCCN)",
  "degree": "Master of Science (M.Sc.) Computational Neuroscience",
  "version": "StuPO 2024/2026",
  "rule": "Internationales Elitestudienprogramm am Bernstein Center Berlin (BCCN) gemeinsam mit Charité und HU Berlin.",
  "fileName": "tu_berlin_computational_neuroscience_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Berlin",
    "BCCN Berlin",
    "Charité Kooperation",
    "Biologische KI"
  ],
  "thesisTitle": "Master's Thesis in Computational Neuroscience & Defense",
  "c1": "Mathematical Foundations of Computational Neuroscience",
  "c2": "Models of Neural Systems & Synaptic Plasticity",
  "c3": "Machine Learning & Neural Data Analysis",
  "c4": "Cognitive Neuroscience & Brain-Computer Interfaces (BCI)",
  "semTitle": "BCCN Research Colloquium: Frontiers in Computational Neuroscience",
  "projTitle": "Master Lab Project: Neural Decoding & Spiking Neural Network Simulation (NEURON / Brian)",
  "p1Name": "Biophysical Neural Modeling & Spiking Networks",
  "p1Desc": "Hodgkin-Huxley-Gleichungen, Spiking Neural Networks und neuromorphe Rechensysteme.",
  "p1Mods": [
    {
      "id": "TUB-NEU-P1-1",
      "title": "Biophysical Modeling with NEURON & Brian 2",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Modeling",
        "NEURON"
      ],
      "content": "Dendritische Integration, Ionenkanal-Kinetik, Kabelgleichung."
    },
    {
      "id": "TUB-NEU-P1-2",
      "title": "Neuromorphic Computing Architecture",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Neuromorphic",
        "Hardware"
      ],
      "content": "SpiNNaker, BrainScaleS, Event-basierte synaptische Plastizität."
    },
    {
      "id": "TUB-NEU-P1-3",
      "title": "Synaptic Plasticity & STDP Learning Rules",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "STDP",
        "Plasticity"
      ],
      "content": "Spike-Timing-Dependent Plasticity, Hebb'sches Lernen."
    }
  ],
  "p2Name": "Brain-Computer Interfaces & Neural Decoding",
  "p2Desc": "EEG, intrakortikale Elektroden, motorische Neuroprothesen und Signalfilterung.",
  "p2Mods": [
    {
      "id": "TUB-NEU-P2-1",
      "title": "Real-Time Brain-Computer Interfaces (BCI)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "BCI",
        "RealTime"
      ],
      "content": "Common Spatial Patterns, Kalman-Filter für Trajektoriendekodierung."
    },
    {
      "id": "TUB-NEU-P2-2",
      "title": "Neural Signal Processing & Wavelet Analysis",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Signals",
        "Wavelets"
      ],
      "content": "LFP, Spikesorting, Phasen-Amplituden-Kopplung."
    },
    {
      "id": "TUB-NEU-P2-3",
      "title": "Invasive Neural Implants & Neuroprosthetics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Implants",
        "Neuroprosthetics"
      ],
      "content": "Utah-Array, Biokompatibilität im Kortex, Ableitungsverfahren."
    }
  ],
  "p3Name": "Bio-Inspired AI & Brain-Derived Vision",
  "p3Desc": "Netzwerke inspiriert vom Seh- und Hörkortex, Aufmerksamkeitsmodelle und biologische Effizienz.",
  "p3Mods": [
    {
      "id": "TUB-NEU-P3-1",
      "title": "Cortical Circuit Models & Visual Processing",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Cortex",
        "Vision"
      ],
      "content": "V1/V2 rezeptive Felder, Orientierungsselektivität, Gabor-Filter."
    },
    {
      "id": "TUB-NEU-P3-2",
      "title": "Biologically Plausible Deep Learning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "BioAI",
        "DeepLearning"
      ],
      "content": "Feedback Alignment, lokale Lernregeln, Backprop-Alternativen."
    },
    {
      "id": "TUB-NEU-P3-3",
      "title": "Auditory Neuroscience & Speech Decoding",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Auditory",
        "Speech"
      ],
      "content": "Cochlea-Modelle, Rekonstruktion gehörter Sprache aus ECoG."
    }
  ],
  "careers": [
    {
      "title": "Neuro-Data Scientist / BCI Engineer (Berlin Health Hub)",
      "desc": "Entwicklung neuraler Dekodieralgorithmen für medizinische Schnittstellen.",
      "sal": "82.000 € – 115.000 €",
      "loc": [
        "Berlin",
        "Freiburg",
        "Zürich"
      ],
      "skills": [
        "Python",
        "MATLAB",
        "BCI",
        "Signal Processing"
      ]
    },
    {
      "title": "Neuromorphic AI Algorithm Researcher",
      "desc": "Design energieeffizienter Spiking Neural Networks für Edge-KI.",
      "sal": "85.000 € – 122.000 €",
      "loc": [
        "Berlin",
        "Dresden",
        "Heidelberg"
      ],
      "skills": [
        "SNN",
        "PyTorch",
        "Neuromorphic Hardware"
      ]
    },
    {
      "title": "Neurotechnology Systems Specialist",
      "desc": "Realisierung sicherer und implantierbarer Neurostimulationsgeräte.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Berlin",
        "München",
        "Tübingen"
      ],
      "skills": [
        "Bio-Signals",
        "C++",
        "Medical Device Regulation"
      ]
    }
  ]
});

// Technische Universität Berlin — Master of Science (M.Sc.) Cognitive Systems
export const TUB_COG_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUB_COG_MSC",
  "prefix": "TUB-COG",
  "university": "Technische Universität Berlin",
  "faculty": "Fakultät IV - Elektrotechnik und Informatik",
  "degree": "Master of Science (M.Sc.) Cognitive Systems",
  "version": "StuPO 2024/2026",
  "rule": "Interdisziplinäres Masterstudium an der Schnittstelle von Kognitionswissenschaft, Maschinellem Lernen und Robotik.",
  "fileName": "tu_berlin_cognitive_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Berlin",
    "Cognitive Systems",
    "Human-AI Interaction",
    "Kognitive Modellierung"
  ],
  "thesisTitle": "Master's Thesis in Cognitive Systems & Defense",
  "c1": "Cognitive Modeling & Behavioral Decision Making",
  "c2": "Machine Learning for Cognitive Architectures",
  "c3": "Computer Vision & Perceptual Systems",
  "c4": "Natural Language Interaction & Conversational Systems",
  "semTitle": "Research Seminar: Advanced Cognitive Architectures",
  "projTitle": "Master Lab Project: Cognitive Assistant with Multimodal Perception",
  "p1Name": "Cognitive Architectures & Agent Modeling",
  "p1Desc": "ACT-R, SOAR, kognitive Prozessmodellierung und symbolische/subsymbolische Integration.",
  "p1Mods": [
    {
      "id": "TUB-COG-P1-1",
      "title": "Cognitive Architectures (ACT-R & SOAR)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ACT-R",
        "Cognitive"
      ],
      "content": "Produktionsregeln, deklaratives Gedächtnis, Latenzvorhersage."
    },
    {
      "id": "TUB-COG-P1-2",
      "title": "Probabilistic Cognitive Models & Bayesian Brain",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Bayes",
        "Brain"
      ],
      "content": "Predictive Coding, Free Energy Principle, Wahrnehmungsmodelle."
    },
    {
      "id": "TUB-COG-P1-3",
      "title": "Cognitive Decision Making & Game Theory",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Decision",
        "Economics"
      ],
      "content": "Bounded Rationality, Heuristiken, Prospect Theory."
    }
  ],
  "p2Name": "Natural Language Interaction & Multimodal AI",
  "p2Desc": "Multimodale Dialogsysteme, Sprachverstehen und Intent Recognition.",
  "p2Mods": [
    {
      "id": "TUB-COG-P2-1",
      "title": "Multimodal Foundation Models & Vision-Language",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Multimodal",
        "LLM"
      ],
      "content": "CLIP, Flamingo, visuelle Frage-Antwort-Systeme (VQA)."
    },
    {
      "id": "TUB-COG-P2-2",
      "title": "Conversational AI & Dialogue State Tracking",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Dialogue",
        "NLP"
      ],
      "content": "Goal-Oriented Dialogues, Slot Filling, Persona-basierte Agenten."
    },
    {
      "id": "TUB-COG-P2-3",
      "title": "Pragmatics & Socially Aware Language Models",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Pragmatics",
        "Linguistics"
      ],
      "content": "Sprechakte, Höflichkeit, Sarkasmuserkennung in KI."
    }
  ],
  "p3Name": "Human-AI Interaction & Cognitive Ergonomics",
  "p3Desc": "Vertrauen in KI, mentale Modelle, Arbeitsbelastung und ergonomische Schnittstellengestaltung.",
  "p3Mods": [
    {
      "id": "TUB-COG-P3-1",
      "title": "Trust and Reliance in Autonomous Systems",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Trust",
        "HCI"
      ],
      "content": "Kalibriertes Vertrauen, Overreliance, Fehlertoleranz."
    },
    {
      "id": "TUB-COG-P3-2",
      "title": "Explainable AI (XAI) for Non-Expert Users",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "XAI",
        "Usability"
      ],
      "content": "Gegenfaktische Erklärungen, interaktive Inspektion."
    },
    {
      "id": "TUB-COG-P3-3",
      "title": "Cognitive Load Measurement & Adaptive UI",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "CognitiveLoad",
        "Adaptive"
      ],
      "content": "Pupillometrie, EEG im Feld, dynamische Schnittstellenanpassung."
    }
  ],
  "careers": [
    {
      "title": "Cognitive AI Solutions Architect (Berlin Tech Hub)",
      "desc": "Entwicklung kognitiver Assistenzsysteme und intelligenter Agenten.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Berlin",
        "Potsdam",
        "München"
      ],
      "skills": [
        "Python",
        "Cognitive Modeling",
        "LLMs",
        "HCI"
      ]
    },
    {
      "title": "Human-AI Interaction Specialist",
      "desc": "Design und empirische Erforschung zukunftsweisender Mensch-KI-Interaktionen.",
      "sal": "82.000 € – 115.000 €",
      "loc": [
        "Berlin",
        "Hamburg",
        "Frankfurt"
      ],
      "skills": [
        "XAI",
        "Usability",
        "User Research"
      ]
    },
    {
      "title": "Multimodal NLP & Dialogue Engineer",
      "desc": "Konzeption multimodaler Dialogarchitekturen für Großunternehmen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Berlin",
        "Köln",
        "Remote"
      ],
      "skills": [
        "Transformers",
        "Python",
        "Conversational AI"
      ]
    }
  ]
});

// Technische Universität Darmstadt — Master of Science (M.Sc.) Autonomous Systems & Robotics
export const TUD_AUTONOMOUS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUD_AUTONOMOUS_MSC",
  "prefix": "TUD-AUT",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Informatik / Intelligent Autonomous Systems (IAS - Jan Peters)",
  "degree": "Master of Science (M.Sc.) Autonomous Systems & Robotics",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Autonomous Systems am renommierten IAS Lab und hessian.AI.",
  "fileName": "tu_darmstadt_autonomous_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Darmstadt",
    "Jan Peters IAS",
    "hessian.AI",
    "Robot Learning"
  ],
  "thesisTitle": "Master's Thesis in Autonomous Systems & Defense",
  "c1": "Robot Learning & Policy Search (Jan Peters Lab)",
  "c2": "Deep Reinforcement Learning & Motor Control",
  "c3": "Computer Vision & Visual SLAM for Mobile Systems",
  "c4": "Probabilistic Machine Learning & Dynamic Systems",
  "semTitle": "IAS Research Seminar: Frontiers of Robot Learning",
  "projTitle": "Master Lab Project: Trajectory Learning & Bimanual Robot Manipulation",
  "p1Name": "Robot Learning & Motor Primitives",
  "p1Desc": "Dynamical Movement Primitives (DMPs), Bewegungslernen und Trajektorienoptimierung.",
  "p1Mods": [
    {
      "id": "TUD-AUT-P1-1",
      "title": "Dynamical Movement Primitives & Trajectory Generation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "DMP",
        "MotorPrimitives"
      ],
      "content": "Nichtlineare DGL-basierte Primitiven, Imitationslernen."
    },
    {
      "id": "TUD-AUT-P1-2",
      "title": "Policy Gradients & Model-Based Reinforcement Learning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "RL",
        "PolicySearch"
      ],
      "content": "PILCO, GPS, kontinuierliche Aktionsräume in Robotik."
    },
    {
      "id": "TUD-AUT-P1-3",
      "title": "Whole-Body Control & Dynamic Balancing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Control",
        "Humanoids"
      ],
      "content": "Hierarchische quadratische Programmierung, Laufrobotik."
    }
  ],
  "p2Name": "Deep Reinforcement Learning & Sim2Real",
  "p2Desc": "MuJoCo, PyBullet, Domain Randomization und sim-to-real Lerneinsatz.",
  "p2Mods": [
    {
      "id": "TUD-AUT-P2-1",
      "title": "Sim-to-Real Transfer & Domain Adaptation",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Sim2Real",
        "Physics"
      ],
      "content": "Physiksimulationen, Unsicherheitsmodellierung, Zero-Shot Transfer."
    },
    {
      "id": "TUD-AUT-P2-2",
      "title": "Inverse Reinforcement Learning & Reward Learning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "IRL",
        "Rewards"
      ],
      "content": "Lernen aus Experten-Demonstrationen, Maximum Entropy IRL."
    },
    {
      "id": "TUD-AUT-P2-3",
      "title": "Curriculum Learning & Multi-Task Robotics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Curriculum",
        "MultiTask"
      ],
      "content": "Schrittweise Aufgabenschwierigkeit, Generalisierung in Manipulation."
    }
  ],
  "p3Name": "Perception & Spatial AI",
  "p3Desc": "Visuelle Tiefenwahrnehmung, NeRFs in Robotik und Objektlokalisierung.",
  "p3Mods": [
    {
      "id": "TUD-AUT-P3-1",
      "title": "Neural Radiance Fields (NeRF) in Robotics",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "NeRF",
        "3D"
      ],
      "content": "3D-Szenenrepräsentationen für Greif- und Navigationsplanung."
    },
    {
      "id": "TUD-AUT-P3-2",
      "title": "Dense Visual SLAM & Semantic Segmentation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "SLAM",
        "Semantic"
      ],
      "content": "Semantische 3D-Karten, Echtzeit-Tiefenschätzung."
    },
    {
      "id": "TUD-AUT-P3-3",
      "title": "Contact Dynamics & Tactile Perception",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Tactile",
        "Contact"
      ],
      "content": "Taktile Sensoren (GelSight), Kontaktkräfte, Reibungsmodelle."
    }
  ],
  "careers": [
    {
      "title": "Lead Robot Learning Engineer (Darmstadt / Frankfurt)",
      "desc": "Entwicklung lernender Steuerungsalgorithmen für Serviceroboter und Cobots.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Darmstadt",
        "Frankfurt",
        "München"
      ],
      "skills": [
        "PyTorch",
        "C++",
        "ROS 2",
        "Reinforcement Learning"
      ]
    },
    {
      "title": "Autonomous Systems Researcher (hessian.AI)",
      "desc": "Spitzenforschung in dynamischen und generalisierbaren Robotersystemen.",
      "sal": "90.000 € – 130.000 €",
      "loc": [
        "Darmstadt",
        "Zürich",
        "London"
      ],
      "skills": [
        "Machine Learning",
        "Control Theory",
        "Python"
      ]
    },
    {
      "title": "Autonomous Mobile Manipulation Specialist",
      "desc": "Integration von mobiler Navigation und geschickter Greifmanipulation.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Darmstadt",
        "Stuttgart",
        "Ulm"
      ],
      "skills": [
        "SLAM",
        "C++",
        "Trajectory Optimization"
      ]
    }
  ]
});

// Technische Universität Darmstadt — Master of Science (M.Sc.) Distributed Software Systems
export const TUD_DISTRIBUTED_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUD_DISTRIBUTED_MSC",
  "prefix": "TUD-DIS",
  "university": "Technische Universität Darmstadt",
  "faculty": "Fachbereich Informatik / Department of Computer Science",
  "degree": "Master of Science (M.Sc.) Distributed Software Systems",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog Distributed Software Systems mit Spitzenforschung in Peer-to-Peer und Cloud.",
  "fileName": "tu_darmstadt_distributed_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Darmstadt",
    "KOM Lab",
    "Verteilte Systeme",
    "Cloud & Edge"
  ],
  "thesisTitle": "Master's Thesis in Distributed Software Systems & Defense",
  "c1": "Advanced Distributed Systems & Consensus Algorithms",
  "c2": "Peer-to-Peer Networks & Decentralized Systems",
  "c3": "Cloud Native Software Architecture & Microservices",
  "c4": "Network Security & Fault-Tolerant Computing",
  "semTitle": "KOM Research Seminar: Advanced Distributed Systems",
  "projTitle": "Master Lab Project: Fault-Tolerant Distributed Key-Value Store with Raft",
  "p1Name": "Decentralized Systems & Blockchain",
  "p1Desc": "Dezentrale Konsensprotokolle, Smart Contracts, Byzantine Fault Tolerance.",
  "p1Mods": [
    {
      "id": "TUD-DIS-P1-1",
      "title": "Byzantine Fault Tolerance & Proof-of-Stake",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "BFT",
        "Blockchain"
      ],
      "content": "PBFT, Tendermint, Gas-Modelle, State Machine Replication."
    },
    {
      "id": "TUD-DIS-P1-2",
      "title": "Peer-to-Peer Storage & Content Delivery",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "P2P",
        "IPFS"
      ],
      "content": "Distributed Hash Tables (Kademlia), IPFS, BitTorrent-Konzepte."
    },
    {
      "id": "TUD-DIS-P1-3",
      "title": "Smart Contract Verification & Security",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Verification",
        "SmartContracts"
      ],
      "content": "Formale Verifikation von Solidity-Verträgen, Reentrancy-Schutz."
    }
  ],
  "p2Name": "Cloud Native & Edge Computing",
  "p2Desc": "Service Meshes, Kubernetes-Erweiterungen, Edge-Cloud-Kontinuum.",
  "p2Mods": [
    {
      "id": "TUD-DIS-P2-1",
      "title": "Service Mesh Architecture & Traffic Routing",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ServiceMesh",
        "Istio"
      ],
      "content": "Envoy, Istio, mTLS-Verschlüsselung, Canary Deployments."
    },
    {
      "id": "TUD-DIS-P2-2",
      "title": "Edge Computing & Low-Latency Streaming",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Edge",
        "Streaming"
      ],
      "content": "K3s, Fog Computing, 5G Network Slicing."
    },
    {
      "id": "TUD-DIS-P2-3",
      "title": "Serverless Platforms & Event Sourcing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Serverless",
        "Kafka"
      ],
      "content": "Knative, Event-Driven Architecture, CQRS."
    }
  ],
  "p3Name": "Distributed Storage & High Availability",
  "p3Desc": "Verteilte Datenbanken, CRDTs, CAP-Theorem und Transaktionsverwaltung.",
  "p3Mods": [
    {
      "id": "TUD-DIS-P3-1",
      "title": "Conflict-Free Replicated Data Types (CRDTs)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "CRDT",
        "Replication"
      ],
      "content": "Eventual Consistency, Operation-based/State-based CRDTs."
    },
    {
      "id": "TUD-DIS-P3-2",
      "title": "Distributed SQL & Global Spanner Architectures",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Spanner",
        "SQL"
      ],
      "content": "CockroachDB, Two-Phase Commit, TrueTime, Raft-Replikation."
    },
    {
      "id": "TUD-DIS-P3-3",
      "title": "Chaos Engineering & System Resilience",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Chaos",
        "Resilience"
      ],
      "content": "Chaos Monkey, Ausfallsimulationen, Zuverlässigkeitsmetriken."
    }
  ],
  "careers": [
    {
      "title": "Principal Distributed Systems Engineer (Frankfurt / Rhein-Main)",
      "desc": "Entwurf hochverfügbarer und weltweiter Transaktionssysteme.",
      "sal": "92.000 € – 130.000 €",
      "loc": [
        "Darmstadt",
        "Frankfurt",
        "Berlin"
      ],
      "skills": [
        "Go",
        "Kubernetes",
        "Distributed Systems",
        "Raft"
      ]
    },
    {
      "title": "Cloud Platform & Site Reliability Architect",
      "desc": "Leitung von Cloud-Infrastrukturen mit 99.999 % Verfügbarkeitsanspruch.",
      "sal": "90.000 € – 128.000 €",
      "loc": [
        "Frankfurt",
        "Darmstadt",
        "Remote"
      ],
      "skills": [
        "Kubernetes",
        "SRE",
        "Terraform",
        "Istio"
      ]
    },
    {
      "title": "Decentralized & Blockchain Solutions Lead",
      "desc": "Architektur dezentraler Finanz- und Datenprotokolle im Finanzplatz Frankfurt.",
      "sal": "95.000 € – 135.000 €",
      "loc": [
        "Frankfurt",
        "Darmstadt",
        "Zürich"
      ],
      "skills": [
        "Solidity",
        "Go",
        "Consensus Protocols"
      ]
    }
  ]
});

// Technische Universität Dresden — Master of Science (M.Sc.) Nanoelectronic Systems
export const TUDD_NANO_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUDD_NANO_MSC",
  "prefix": "TUDD-NAN",
  "university": "Technische Universität Dresden",
  "faculty": "Fakultät Elektrotechnik und Informationstechnik / Silicon Saxony Hub",
  "degree": "Master of Science (M.Sc.) Nanoelectronic Systems",
  "version": "PO 2024/2026",
  "rule": "Englischsprachiges Spitzenstudium im Herzen von Silicon Saxony (TSMC, Infineon, GlobalFoundries).",
  "fileName": "tu_dresden_nanoelectronic_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Dresden",
    "Silicon Saxony",
    "TSMC & Infineon Partner",
    "Nanotechnologie"
  ],
  "thesisTitle": "Master's Thesis in Nanoelectronic Systems & Defense",
  "c1": "Semiconductor Physics & Nanoelectronic Devices",
  "c2": "VLSI Circuit Design & Hardware Description Languages",
  "c3": "Advanced Memory Technologies & Neuromorphic Hardware",
  "c4": "Radio Frequency (RF) Integrated Circuit Design",
  "semTitle": "Silicon Saxony Research Seminar: Advanced Nanoelectronics",
  "projTitle": "Master Lab Project: Tapeout-Ready ASIC Layout & Cleanroom Fabrication",
  "p1Name": "VLSI Design & Chip Architecture",
  "p1Desc": "ASIC-Entwurf, Synthese, Timing Closure und Cleanroom-Fertigung im Silicon Saxony.",
  "p1Mods": [
    {
      "id": "TUDD-NAN-P1-1",
      "title": "Digital VLSI Design & ASIC Synthesis",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "VLSI",
        "ASIC"
      ],
      "content": "Synopsys Design Compiler, Place and Route, STA."
    },
    {
      "id": "TUDD-NAN-P1-2",
      "title": "Advanced Cleanroom Fabrication Processes",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Cleanroom",
        "Fabrication"
      ],
      "content": "Lithographie, chemisches Ätzen, CMP, Dotierung."
    },
    {
      "id": "TUDD-NAN-P1-3",
      "title": "Design for Testability (DFT) & Silicon Bring-up",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "DFT",
        "Testing"
      ],
      "content": "Boundary Scan, BIST, JTAG, Chiptest im Labor."
    }
  ],
  "p2Name": "Neuromorphic & Emerging Memories",
  "p2Desc": "Memristoren, RRAM, MRAM, ferroelektrische FETs (FeFET) und In-Memory Computing.",
  "p2Mods": [
    {
      "id": "TUDD-NAN-P2-1",
      "title": "Memristive Devices & RRAM Technology",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Memristor",
        "RRAM"
      ],
      "content": "Resistives Schalten, Filament-Bildung, synaptische Gewichte."
    },
    {
      "id": "TUDD-NAN-P2-2",
      "title": "Ferroelectric Field-Effect Transistors (FeFET)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "FeFET",
        "Ferroelectric"
      ],
      "content": "Hafniumoxid-Ferroelektrizität, nichtflüchtige Logik."
    },
    {
      "id": "TUDD-NAN-P2-3",
      "title": "Compute-in-Memory Architectures for Edge AI",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "ComputeInMemory",
        "EdgeAI"
      ],
      "content": "Analoges Matrix-Vektor-Multiplizieren in Speicher-Arrays."
    }
  ],
  "p3Name": "RF & Millimeter-Wave Electronics",
  "p3Desc": "Hochfrequenzschaltungen für 5G/6G, Radar und analoge HF-Frontend-Systeme.",
  "p3Mods": [
    {
      "id": "TUDD-NAN-P3-1",
      "title": "RF Circuit Design with Cadence Virtuoso",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "RF",
        "Cadence"
      ],
      "content": "LNA, Mischer, Oszillatoren, Smith-Diagramm."
    },
    {
      "id": "TUDD-NAN-P3-2",
      "title": "Millimeter-Wave Antenna-on-Chip Systems",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "mmWave",
        "Antennas"
      ],
      "content": "60 GHz / 140 GHz Schaltungen, Phased-Array-Frontend."
    },
    {
      "id": "TUDD-NAN-P3-3",
      "title": "Power Amplifier Design & Efficiency",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "PowerAmp",
        "GaAs"
      ],
      "content": "GaN/GaAs-Leistungsverstärker, Doherty-Konfigurationen."
    }
  ],
  "careers": [
    {
      "title": "Senior ASIC & Chip Design Engineer (Silicon Saxony)",
      "desc": "Entwicklung hochintegrierter Halbleiterchips für TSMC, GlobalFoundries oder Bosch.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Dresden",
        "München",
        "Villach"
      ],
      "skills": [
        "VHDL",
        "Verilog",
        "Cadence",
        "Synopsys",
        "VLSI"
      ]
    },
    {
      "title": "Semiconductor Process & Yield Engineer",
      "desc": "Optimierung hochmoderner Waferfertigungsprozesse in Reinräumen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Dresden",
        "Erfurt",
        "Regensburg"
      ],
      "skills": [
        "Cleanroom",
        "Semiconductors",
        "Yield Optimization"
      ]
    },
    {
      "title": "Neuromorphic Chip Architect",
      "desc": "Design neuartiger In-Memory-Computing-Hardware für energiesparende KI.",
      "sal": "90.000 € – 130.000 €",
      "loc": [
        "Dresden",
        "Zürich",
        "Leuven"
      ],
      "skills": [
        "FeFET",
        "In-Memory Computing",
        "Cadence"
      ]
    }
  ]
});

// Technische Universität Dresden — Master of Science (M.Sc.) Computational Modeling and Simulation
export const TUDD_CMS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "TUDD_CMS_MSC",
  "prefix": "TUDD-CMS",
  "university": "Technische Universität Dresden",
  "faculty": "Fakultät Informatik & Center for Information Services and High Performance Computing (ZIH)",
  "degree": "Master of Science (M.Sc.) Computational Modeling and Simulation",
  "version": "PO 2024/2026",
  "rule": "Interdisziplinäres internationales Spitzenstudium am ZIH der TU Dresden.",
  "fileName": "tu_dresden_computational_modeling_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "TU Dresden",
    "ZIH HPC-Cluster",
    "Computational Modeling",
    "Simulation Science"
  ],
  "thesisTitle": "Master's Thesis in Computational Modeling and Simulation & Defense",
  "c1": "Mathematical Foundations of Continuous & Discrete Modeling",
  "c2": "High Performance Computing on Supercomputers (ZIH)",
  "c3": "Numerical Methods for Partial Differential Equations",
  "c4": "Scientific Machine Learning & Physics-Informed Neural Networks",
  "semTitle": "ZIH Research Colloquium: Frontiers of Supercomputing",
  "projTitle": "Master Lab Project: Parallel Multiphysics Simulation on BullSequana Cluster",
  "p1Name": "High Performance Computing & Supercomputing",
  "p1Desc": "Massiv-parallele Programmierung, MPI, OpenMP, GPU-Offloading und Slurm-Optimierung.",
  "p1Mods": [
    {
      "id": "TUDD-CMS-P1-1",
      "title": "Extreme-Scale Parallel Programming (MPI/OpenMP)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MPI",
        "OpenMP",
        "HPC"
      ],
      "content": "Hybrid-Parallelisierung, non-blocking Collective Operations."
    },
    {
      "id": "TUDD-CMS-P1-2",
      "title": "GPU Computing with CUDA & ROCm",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CUDA",
        "GPU"
      ],
      "content": "Warp-Level Primitives, Unified Memory, Multi-GPU Scaling."
    },
    {
      "id": "TUDD-CMS-P1-3",
      "title": "Performance Profiling & Bottleneck Analysis",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Profiling",
        "Vampir"
      ],
      "content": "Vampir, Scalasca, Score-P, Hardware-Zähler-Analyse."
    }
  ],
  "p2Name": "Scientific Machine Learning & Data-Driven Modeling",
  "p2Desc": "Physics-Informed Neural Networks (PINNs), Operator Learning und neuronale DGLs.",
  "p2Mods": [
    {
      "id": "TUDD-CMS-P2-1",
      "title": "Physics-Informed Neural Networks (PINNs)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "PINN",
        "SciML"
      ],
      "content": "Automatische Differentiation, Verlustfunktionen mit Erhaltungssätzen."
    },
    {
      "id": "TUDD-CMS-P2-2",
      "title": "Fourier Neural Operators & DeepONet",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "NeuralOperators",
        "SciML"
      ],
      "content": "Lernen von Operatoren in unendlichen Dimensionen."
    },
    {
      "id": "TUDD-CMS-P2-3",
      "title": "Uncertainty Quantification in Scientific ML",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "UQ",
        "Bayes"
      ],
      "content": "Sensitivitätsanalyse, Monte-Carlo-Simulationen."
    }
  ],
  "p3Name": "Multiscale & Multiphysics Simulation",
  "p3Desc": "Kopplung von Strömungs-, Festkörper- und Molekulardynamik-Simulationen.",
  "p3Mods": [
    {
      "id": "TUDD-CMS-P3-1",
      "title": "Fluid-Structure Interaction (FSI) Modeling",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "FSI",
        "CFD",
        "FEM"
      ],
      "content": "Arbitrary Lagrangian-Eulerian (ALE) Methode, Gitterkopplung."
    },
    {
      "id": "TUDD-CMS-P3-2",
      "title": "Molecular Dynamics & Coarse-Graining",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "MD",
        "Molecular"
      ],
      "content": "LAMMPS, Lennard-Jones-Potentiale, statistische Mechanik."
    },
    {
      "id": "TUDD-CMS-P3-3",
      "title": "Cellular Automata & Agent-Based Modeling",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "AgentBased",
        "Simulation"
      ],
      "content": "Verkehrsflüsse, biologische Morphogenese, diskrete Modelle."
    }
  ],
  "careers": [
    {
      "title": "HPC & Scientific Computing Engineer (ZIH / Supercomputer Hub)",
      "desc": "Optimierung hochparalleler Rechenkerne für Großrechner und Institute.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Dresden",
        "Garching",
        "Jülich"
      ],
      "skills": [
        "C++",
        "MPI",
        "CUDA",
        "Linux"
      ]
    },
    {
      "title": "Scientific Machine Learning Specialist",
      "desc": "Verbindung von physikbasierten Simulationen und KI-Modellen für die Industrie.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Dresden",
        "Stuttgart",
        "München"
      ],
      "skills": [
        "Python",
        "JAX",
        "PINNs",
        "PyTorch"
      ]
    },
    {
      "title": "Simulation & Modeling Consultant",
      "desc": "Entwicklung digitaler Zwillinge und Multiphysik-Simulationen für Großkonzerne.",
      "sal": "82.000 € – 116.000 €",
      "loc": [
        "Dresden",
        "Leipzig",
        "Berlin"
      ],
      "skills": [
        "CFD",
        "FEM",
        "C++",
        "OpenFOAM"
      ]
    }
  ]
});

// Universität Stuttgart — Master of Science (M.Sc.) Computational Mechanics of Materials and Structures (COMMAS)
export const STGT_COMMAS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "STGT_COMMAS_MSC",
  "prefix": "STGT-COM",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät für Bau- und Umweltingenieurwissenschaften & Maschinenbau",
  "degree": "Master of Science (M.Sc.) Computational Mechanics of Materials and Structures (COMMAS)",
  "version": "PO 2024/2026",
  "rule": "Renommiertes internationales Masterstudium im Exzellenzcluster SimTech der Universität Stuttgart.",
  "fileName": "uni_stuttgart_commas_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Stuttgart",
    "SimTech Exzellenzcluster",
    "COMMAS",
    "Finite Elemente & Kontinuumsmechanik"
  ],
  "thesisTitle": "Master's Thesis in COMMAS & Defense",
  "c1": "Advanced Continuum Mechanics & Tensor Calculus",
  "c2": "Nonlinear Finite Element Methods (FEM)",
  "c3": "Material Theory, Plasticity & Damage Mechanics",
  "c4": "High Performance Scientific Computing in Mechanics",
  "semTitle": "SimTech Research Colloquium: Frontiers in Computational Mechanics",
  "projTitle": "Master Lab Project: Implementation of Nonlinear FE Material Routine (C++ / Fortran)",
  "p1Name": "Nonlinear Structural Mechanics & Crash Simulation",
  "p1Desc": "Nichtlineare FEM, Kontaktmechanik, große Deformationen und Crash-Simulation.",
  "p1Mods": [
    {
      "id": "STGT-COM-P1-1",
      "title": "Nonlinear Contact Mechanics & Penalty Formulations",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Contact",
        "FEM"
      ],
      "content": "Knoten-zu-Segment, Mortar-Methoden, Reibung."
    },
    {
      "id": "STGT-COM-P1-2",
      "title": "Explicit Dynamics & Crash Analysis",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Crash",
        "LS-DYNA"
      ],
      "content": "Zentrale Differenzen, Zeitschrittkriterien, LS-DYNA."
    },
    {
      "id": "STGT-COM-P1-3",
      "title": "Structural Optimization & Topology Design",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Optimization",
        "Topology"
      ],
      "content": "SIMP-Methode, Sensitivitätsanalyse, Leichtbau."
    }
  ],
  "p2Name": "Multiscale Material Modeling & Microstructures",
  "p2Desc": "Homogenisierung, Kristallplastizität, Phasenfeld-Methoden und Schädigungsmodelle.",
  "p2Mods": [
    {
      "id": "STGT-COM-P2-1",
      "title": "Computational Homogenization (FE2 Method)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "FE2",
        "Homogenization"
      ],
      "content": "Repräsentative Volumenelemente (RVE), Mehrskalenansätze."
    },
    {
      "id": "STGT-COM-P2-2",
      "title": "Phase-Field Modeling of Fracture & Crack Propagation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "PhaseField",
        "Fracture"
      ],
      "content": "Sprödbruch, diffuse Rissmodellierung, Schädigungsenergie."
    },
    {
      "id": "STGT-COM-P2-3",
      "title": "Crystal Plasticity & Anisotropic Materials",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "CrystalPlasticity",
        "Materials"
      ],
      "content": "Versetzungsdichten, Gleitsysteme, Texturentwicklung."
    }
  ],
  "p3Name": "Coupled Problems & Biomechanics",
  "p3Desc": "Thermo-mechanische Kopplung, poröse Medien und biomechanische Simulationen.",
  "p3Mods": [
    {
      "id": "STGT-COM-P3-1",
      "title": "Thermo-Mechanical Coupled Formulations",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Thermal",
        "Mechanics"
      ],
      "content": "Wärmeleitung, thermische Dehnungen, viskoplastische Effekte."
    },
    {
      "id": "STGT-COM-P3-2",
      "title": "Mechanics of Porous Media & Soil Mechanics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "PorousMedia",
        "Geotechnics"
      ],
      "content": "Biot-Theorie, Fluiddruck, Porenraum-Kopplung."
    },
    {
      "id": "STGT-COM-P3-3",
      "title": "Biomechanics of Soft Tissues & Cardiovascular Vessels",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biomechanics",
        "SoftTissue"
      ],
      "content": "Hyperelastizität, Arterienwände, Muskelmodellierung."
    }
  ],
  "careers": [
    {
      "title": "Senior CAE Simulation & FEM Calculation Engineer (Stuttgart Automotive)",
      "desc": "Nichtlineare Struktur- und Crash-Berechnung bei Automobil- und Aerospace-Konzernen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Stuttgart",
        "München",
        "Sindelfingen"
      ],
      "skills": [
        "FEM",
        "Abaqus",
        "LS-DYNA",
        "C++",
        "Continuum Mechanics"
      ]
    },
    {
      "title": "Material Modeling & Simulation Specialist",
      "desc": "Entwicklung maßgeschneiderter Werkstoffroutinen und Schadensanalysen.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Stuttgart",
        "Aalen",
        "Ingolstadt"
      ],
      "skills": [
        "Plasticity",
        "Fortran",
        "Python",
        "Micromechanics"
      ]
    },
    {
      "title": "SimTech Computational Research Engineer",
      "desc": "Spitzenforschung in gekoppelten Multiphysik- und Homogenisierungsmethoden.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Stuttgart",
        "Zürich",
        "Karlsruhe"
      ],
      "skills": [
        "C++",
        "Parallel Computing",
        "SimTech"
      ]
    }
  ]
});

// Universität Stuttgart — Master of Science (M.Sc.) Computer Science
export const STGT_CS_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "STGT_CS_MSC",
  "prefix": "STGT-MCS",
  "university": "Universität Stuttgart",
  "faculty": "Fakultät Informatik, Elektrotechnik und Informationstechnik",
  "degree": "Master of Science (M.Sc.) Computer Science",
  "version": "PO 2024/2026",
  "rule": "Wahlkatalog mit internationaler Spitzenforschung in Visual Computing, Cloud & AI.",
  "fileName": "uni_stuttgart_computer_science_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Stuttgart",
    "VISUS Institut",
    "Visual Computing",
    "Cyber Valley Partner"
  ],
  "thesisTitle": "Master's Thesis in Computer Science & Defense",
  "c1": "Advanced Algorithms & Computational Complexity",
  "c2": "Visual Computing & Realtime Graphics (VISUS)",
  "c3": "Machine Learning & Statistical Pattern Recognition",
  "c4": "Distributed Systems & Cloud Computing Architectures",
  "semTitle": "VISUS Research Colloquium: Frontiers in Visualization & Graphics",
  "projTitle": "Master Lab Project: High-Performance GPU Raytracing Pipeline",
  "p1Name": "Visual Computing & Visualization (VISUS)",
  "p1Desc": "Wissenschaftliche Visualisierung, GPU-Raytracing, Visual Analytics am weltführenden VISUS Institut.",
  "p1Mods": [
    {
      "id": "STGT-MCS-P1-1",
      "title": "Scientific Visualization & Volume Rendering",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "VISUS",
        "VolumeRendering"
      ],
      "content": "Raycasting, Isoflächen-Extraktion, Direkte Volumen-Visualisierung."
    },
    {
      "id": "STGT-MCS-P1-2",
      "title": "Hardware-Accelerated Real-Time Raytracing (Vulkan/OptiX)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "OptiX",
        "Vulkan"
      ],
      "content": "BVH-Erstellung, Denoising, Schattierungs-Pipelines."
    },
    {
      "id": "STGT-MCS-P1-3",
      "title": "Visual Analytics for High-Dimensional Data",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "VisualAnalytics",
        "D3"
      ],
      "content": "Parallele Koordinaten, t-SNE Projektionen, interaktive Exploration."
    }
  ],
  "p2Name": "Deep Learning & Intelligent Autonomous Systems",
  "p2Desc": "Forschung im Cyber Valley, Robotik, Computer Vision und generative Modelle.",
  "p2Mods": [
    {
      "id": "STGT-MCS-P2-1",
      "title": "Deep Generative Models (Diffusion & VAEs)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Generative",
        "Diffusion"
      ],
      "content": "Diffusionsmodelle, latente Repräsentationen, Bildsynthese."
    },
    {
      "id": "STGT-MCS-P2-2",
      "title": "Computer Vision for Autonomous Driving",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Vision",
        "AutonomousDriving"
      ],
      "content": "Tiefenschätzung, 3D Bounding Boxes, Multiple Object Tracking."
    },
    {
      "id": "STGT-MCS-P2-3",
      "title": "Reinforcement Learning & Continuous Control",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "RL",
        "Control"
      ],
      "content": "PPO, SAC, Actor-Critic, Robotergreifplanung."
    }
  ],
  "p3Name": "Distributed Systems & Cloud Architecture",
  "p3Desc": "Skalierbare Cloud-Architekturen, Microservices und Hochverfügbarkeit.",
  "p3Mods": [
    {
      "id": "STGT-MCS-P3-1",
      "title": "Cloud Platforms & Container Orchestration",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Cloud",
        "Kubernetes"
      ],
      "content": "Kubernetes Operator, Service Meshes, Infrastructure as Code."
    },
    {
      "id": "STGT-MCS-P3-2",
      "title": "Distributed Consensus & Scalable Storage",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Consensus",
        "Storage"
      ],
      "content": "Raft, Paxos, verteilte Dateisysteme."
    },
    {
      "id": "STGT-MCS-P3-3",
      "title": "Cloud Security & Zero Trust Architecture",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "ZeroTrust",
        "Security"
      ],
      "content": "mTLS, SPIFFE/SPIRE, Identity Governance."
    }
  ],
  "careers": [
    {
      "title": "Visual Computing & 3D Graphics Architect (VISUS Hub)",
      "desc": "Entwicklung hochperformanter Grafik-Engines und Visualisierungssoftware.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Stuttgart",
        "München",
        "Zürich"
      ],
      "skills": [
        "C++",
        "Vulkan",
        "OptiX",
        "OpenGL"
      ]
    },
    {
      "title": "Machine Learning Solutions Architect (Cyber Valley)",
      "desc": "Design und Produktivbetrieb hochmoderner KI- und Vision-Modelle.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Stuttgart",
        "Tübingen",
        "Frankfurt"
      ],
      "skills": [
        "Python",
        "PyTorch",
        "Computer Vision"
      ]
    },
    {
      "title": "Enterprise Cloud Software Engineer",
      "desc": "Architektur elastischer und ausfallsicherer Cloud-Plattformen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Stuttgart",
        "Karlsruhe",
        "Remote"
      ],
      "skills": [
        "Go",
        "Kubernetes",
        "Cloud Native"
      ]
    }
  ]
});

// Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) — Master of Science (M.Sc.) Computational Engineering
export const FAU_CE_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "FAU_CE_MSC",
  "prefix": "FAU-MCE",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)",
  "faculty": "Technische Fakultät",
  "degree": "Master of Science (M.Sc.) Computational Engineering",
  "version": "FPO 2024/2026",
  "rule": "Internationales Spitzenstudium an der Schnittstelle von Informatik, Mathematik und Ingenieurwissenschaften.",
  "fileName": "fau_computational_engineering_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FAU Erlangen",
    "Computational Engineering",
    "HPC & Numerik",
    "Simulation Science"
  ],
  "thesisTitle": "Master's Thesis in Computational Engineering & Defense",
  "c1": "High Performance Computing on Massively Parallel Systems",
  "c2": "Advanced Numerical Methods for Differential Equations",
  "c3": "Scientific Machine Learning & Data-Driven Discovery",
  "c4": "Optimization for Engineering Applications",
  "semTitle": "Research Seminar: Frontiers in Computational Engineering",
  "projTitle": "Master Lab Project: Parallel Multigrid Solver Implementation (C++ / OpenMP)",
  "p1Name": "High Performance Computing & GPU Acceleration",
  "p1Desc": "Parallele Algorithmen, GPU-Kernel-Optimierung, Multigrid-Löser.",
  "p1Mods": [
    {
      "id": "FAU-MCE-P1-1",
      "title": "Geometric & Algebraic Multigrid Methods",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Multigrid",
        "Numerics"
      ],
      "content": "V-Zyklus, W-Zyklus, Glätter, lineare Skalierbarkeit."
    },
    {
      "id": "FAU-MCE-P1-2",
      "title": "GPU Programming with CUDA for Engineering",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CUDA",
        "GPU"
      ],
      "content": "Shared Memory, Coalesced Access, CuBLAS, CuSPARSE."
    },
    {
      "id": "FAU-MCE-P1-3",
      "title": "Lattice Boltzmann Methods (LBM) on Supercomputers",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "LBM",
        "CFD"
      ],
      "content": "Strömungssimulationen auf massiv parallelen Architekturen."
    }
  ],
  "p2Name": "Computational Fluid Dynamics & Thermal Systems",
  "p2Desc": "Turbulenzmodellierung, compressible flows, Verbrennung und Aerodynamik.",
  "p2Mods": [
    {
      "id": "FAU-MCE-P2-1",
      "title": "Turbulence Modeling (LES & RANS)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Turbulence",
        "LES"
      ],
      "content": "Large Eddy Simulation, Reynolds-Averaged Navier-Stokes."
    },
    {
      "id": "FAU-MCE-P2-2",
      "title": "Compressible Flows & Shock Capturing",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Compressible",
        "CFD"
      ],
      "content": "Riemann-Löser, TVD-Schemata, Überschallströmungen."
    },
    {
      "id": "FAU-MCE-P2-3",
      "title": "Aeroacoustics & Sound Generation in Fluids",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Acoustics",
        "Noise"
      ],
      "content": "Lighthill-Analogie, Schallausbreitung in Strömungen."
    }
  ],
  "p3Name": "Computational Mechanics & Material Dynamics",
  "p3Desc": "Nichtlineare Festkörpermechanik, Versagensmodelle und Mehrskalenmechanik.",
  "p3Mods": [
    {
      "id": "FAU-MCE-P3-1",
      "title": "Nonlinear Continuum Mechanics & Large Strains",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Mechanics",
        "Nonlinear"
      ],
      "content": "Deformationsgradient, Piola-Kirchhoff-Spannungen."
    },
    {
      "id": "FAU-MCE-P3-2",
      "title": "Dynamic Fracture & Impact Modeling",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Fracture",
        "Impact"
      ],
      "content": "Schlagbeanspruchung, Rissausbreitung, Peridynamik."
    },
    {
      "id": "FAU-MCE-P3-3",
      "title": "Biomechanics of the Musculoskeletal System",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Biomechanics",
        "Musculoskeletal"
      ],
      "content": "Gelenkkräfte, Knochen-Remodellierung, Muskelmodelle."
    }
  ],
  "careers": [
    {
      "title": "HPC Simulation Engineer (Metropolregion Nürnberg)",
      "desc": "Entwicklung hochskalierbarer numerischer Löser für High-End-Berechnungen.",
      "sal": "84.000 € – 118.000 €",
      "loc": [
        "Erlangen",
        "Nürnberg",
        "München"
      ],
      "skills": [
        "C++",
        "CUDA",
        "MPI",
        "Numerics"
      ]
    },
    {
      "title": "Senior CFD / Aerodynamics Calculation Engineer",
      "desc": "Aerodynamische und thermische Simulationen für Automotive und Luftfahrt.",
      "sal": "82.000 € – 116.000 €",
      "loc": [
        "Erlangen",
        "Ingolstadt",
        "Stuttgart"
      ],
      "skills": [
        "CFD",
        "OpenFOAM",
        "Python"
      ]
    },
    {
      "title": "Scientific Machine Learning Consultant",
      "desc": "Beschleunigung von Ingenieursimulationen durch Surrogate Models und PINNs.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Erlangen",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "PINNs",
        "Python",
        "Machine Learning"
      ]
    }
  ]
});

// Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) — Master of Science (M.Sc.) Medical Engineering
export const FAU_MEDENG_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "FAU_MEDENG_MSC",
  "prefix": "FAU-MMED",
  "university": "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)",
  "faculty": "Technische Fakultät & Medizinische Fakultät / Medical Valley",
  "degree": "Master of Science (M.Sc.) Medical Engineering",
  "version": "FPO 2024/2026",
  "rule": "Spitzenforschung im Medical Valley Erlangen in Kooperation mit Siemens Healthineers.",
  "fileName": "fau_medical_engineering_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "FAU Medical Valley",
    "Siemens Healthineers",
    "Medizinische Bildgebung",
    "Health Tech"
  ],
  "thesisTitle": "Master's Thesis in Medical Engineering & Defense",
  "c1": "Advanced Medical Imaging Modalities (CT, MRT, PET)",
  "c2": "Deep Learning for Medical Image & Signal Processing",
  "c3": "Medical Device Regulation (MDR) & Clinical Evidence",
  "c4": "Biomedical Sensor Networks & Physiological Systems",
  "semTitle": "Medical Valley Research Colloquium: Frontiers in MedTech",
  "projTitle": "Master Lab Project: AI-Based CT Image Denoising & Reconstruction Pipeline",
  "p1Name": "Medical Image Processing & AI Diagnostics",
  "p1Desc": "CT/MRT-Rekonstruktion, Krebs-Früherkennung, radiologische KI-Systeme.",
  "p1Mods": [
    {
      "id": "FAU-MMED-P1-1",
      "title": "Computed Tomography Reconstruction & Artifact Reduction",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "CT",
        "Reconstruction"
      ],
      "content": "Iterative Rekonstruktion, Metallartefakt-Korrektur."
    },
    {
      "id": "FAU-MMED-P1-2",
      "title": "Deep Learning in Radiology & Pathology",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Radiology",
        "AI"
      ],
      "content": "Vision Transformers, DICOM-Integration, Läsions-Tracking."
    },
    {
      "id": "FAU-MMED-P1-3",
      "title": "Interventional Imaging & Image-Guided Surgery",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Intervention",
        "Surgery"
      ],
      "content": "C-Bogen, Fluoroskopie-Navigation im OP-Saal."
    }
  ],
  "p2Name": "Active Implants & Neural Engineering",
  "p2Desc": "Herzschrittmacher, Neurostimulatoren, Cochlea-Implantate und Biokompatibilität.",
  "p2Mods": [
    {
      "id": "FAU-MMED-P2-1",
      "title": "Active Implantable Medical Devices (AIMD)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Implants",
        "Hardware"
      ],
      "content": "Hermetische Gehäuse, induktive Energieübertragung."
    },
    {
      "id": "FAU-MMED-P2-2",
      "title": "Deep Brain Stimulation & Neural Interfaces",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "DBS",
        "Neural"
      ],
      "content": "Parkinson-Therapie, Closed-Loop Stimulation."
    },
    {
      "id": "FAU-MMED-P2-3",
      "title": "Wearable Health Sensors & Biosignal Analytics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Wearables",
        "Sensors"
      ],
      "content": "PPG, EKG-Pflaster, kontinuierliches Vitalmonitoring."
    }
  ],
  "p3Name": "Medical Device Compliance & Regulatory Affairs",
  "p3Desc": "MDR, Software as a Medical Device (SaMD), FDA 510(k), Risikomanagement.",
  "p3Mods": [
    {
      "id": "FAU-MMED-P3-1",
      "title": "EU MDR & Clinical Evaluation Pathways",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "MDR",
        "Clinical"
      ],
      "content": "Klinische Prüfungen, Post-Market Clinical Follow-up."
    },
    {
      "id": "FAU-MMED-P3-2",
      "title": "Software as a Medical Device (IEC 62304 / ISO 14971)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "SaMD",
        "IEC62304"
      ],
      "content": "Software-Sicherheitsklassen, V-Modell, Risikoführung."
    },
    {
      "id": "FAU-MMED-P3-3",
      "title": "Cybersecurity in Connected Medical Devices",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Cybersecurity",
        "Medical"
      ],
      "content": "FDA Cybersecurity Guidance, Schutz vor Manipulation im Spital."
    }
  ],
  "careers": [
    {
      "title": "Medical Imaging & AI Algorithm Architect (Medical Valley)",
      "desc": "Entwicklung modernster Bildrekonstruktionsalgorithmen bei Siemens Healthineers.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Erlangen",
        "Forchheim",
        "München"
      ],
      "skills": [
        "C++",
        "Python",
        "Deep Learning",
        "CT/MRT"
      ]
    },
    {
      "title": "Active Implants R&D Project Lead",
      "desc": "Konzeption sicherer Neurostimulatoren und implantierbarer Elektronik.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Erlangen",
        "Nürnberg",
        "Berlin"
      ],
      "skills": [
        "Embedded C",
        "Biomedical Hardware",
        "ISO 14708"
      ]
    },
    {
      "title": "Medical Device Regulatory & Quality Manager",
      "desc": "Zulassung digitaler Medizinprodukte und KI nach EU MDR und US FDA.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Erlangen",
        "Frankfurt",
        "Basel"
      ],
      "skills": [
        "MDR",
        "IEC 62304",
        "Risk Management"
      ]
    }
  ]
});

// Universität des Saarlandes — Master of Science (M.Sc.) Visual Computing
export const USAAR_VC_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "USAAR_VC_MSC",
  "prefix": "USAAR-VC",
  "university": "Universität des Saarlandes",
  "faculty": "Fakultät für Mathematik und Informatik / Max-Planck-Institute (MPI-INF & MPI-SWS)",
  "degree": "Master of Science (M.Sc.) Visual Computing",
  "version": "PO 2024/2026",
  "rule": "Weltweit führendes Spitzenprogramm in Computergrafik und Computer Vision am Saarbrücken Informatics Campus.",
  "fileName": "uni_saarland_visual_computing_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Saarland",
    "MPI für Informatik",
    "Hans-Peter Seidel Lab",
    "3D Vision"
  ],
  "thesisTitle": "Master's Thesis in Visual Computing & Defense",
  "c1": "Advanced Computer Graphics & Photorealistic Rendering",
  "c2": "Computer Vision & 3D Scene Reconstruction",
  "c3": "Neural Rendering & Generative Visual Models (NeRF / 3DGS)",
  "c4": "Geometric Modeling & Digital Geometry Processing",
  "semTitle": "MPI Research Seminar: Frontiers in Visual Computing",
  "projTitle": "Master Lab Project: Real-Time 3D Gaussian Splatting Engine (C++ / CUDA)",
  "p1Name": "Neural Rendering & 3D Gaussian Splatting",
  "p1Desc": "3D Gaussian Splatting (3DGS), NeRFs, differenzierbares Rendering und Avatar-Synthese.",
  "p1Mods": [
    {
      "id": "USAAR-VC-P1-1",
      "title": "3D Gaussian Splatting & Real-Time Radiance Fields",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "3DGS",
        "RadianceFields"
      ],
      "content": "Rasterisierung von 3D-Gaußianern, differenzierbares Rendern."
    },
    {
      "id": "USAAR-VC-P1-2",
      "title": "Neural Volumetric Avatars & Performance Capture",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Avatars",
        "Mocap"
      ],
      "content": "Mimik- und Körpertracking, dynamische NeRFs."
    },
    {
      "id": "USAAR-VC-P1-3",
      "title": "Generative 3D Modeling with Diffusion Models",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Diffusion",
        "3D"
      ],
      "content": "Text-to-3D, Score Distillation Sampling (SDS)."
    }
  ],
  "p2Name": "Digital Geometry Processing & Animation",
  "p2Desc": "Mesh-Verarbeitung, Kurven- und Flächentheorie, physikbasierte Charakteranimation.",
  "p2Mods": [
    {
      "id": "USAAR-VC-P2-1",
      "title": "Discrete Differential Geometry & Mesh Processing",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Geometry",
        "Meshes"
      ],
      "content": "Laplace-Beltrami-Operator, Krümmungsberechnung, Parametrisierung."
    },
    {
      "id": "USAAR-VC-P2-2",
      "title": "Physics-Based Character Animation & Skinning",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Animation",
        "Skinning"
      ],
      "content": "Dual Quaternion Skinning, Inverse Kinematik."
    },
    {
      "id": "USAAR-VC-P2-3",
      "title": "Fluid & Cloth Simulation in Computer Graphics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Simulation",
        "VFX"
      ],
      "content": "Smoothed Particle Hydrodynamics (SPH), Position-Based Dynamics."
    }
  ],
  "p3Name": "Visual Perception & Extended Reality (XR)",
  "p3Desc": "Foveated Rendering, Eye-Tracking und immersive Mensch-Computer-Schnittstellen.",
  "p3Mods": [
    {
      "id": "USAAR-VC-P3-1",
      "title": "Foveated Rendering & Gaze-Contingent Displays",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Foveated",
        "XR"
      ],
      "content": "Blickgesteuertes Rendern, menschliches Sehfeld, VR-Displays."
    },
    {
      "id": "USAAR-VC-P3-2",
      "title": "Spatial Audio & Acoustic Rendering",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Audio",
        "Spatial"
      ],
      "content": "Head-Related Transfer Functions (HRTF), Wave Field Synthesis."
    },
    {
      "id": "USAAR-VC-P3-3",
      "title": "Optical See-Through Calibration for AR",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "AR",
        "Calibration"
      ],
      "content": "Display-Kalibrierung, räumliche Registrierung in AR-Brillen."
    }
  ],
  "careers": [
    {
      "title": "Lead 3D Graphics & Neural Rendering Engineer (MPI Hub)",
      "desc": "Entwicklung zukunftsweisender Echtzeit-Rendering-Engines für VFX und Gaming.",
      "sal": "90.000 € – 130.000 €",
      "loc": [
        "Saarbrücken",
        "München",
        "Zürich"
      ],
      "skills": [
        "C++",
        "CUDA",
        "3D Gaussian Splatting",
        "Vulkan"
      ]
    },
    {
      "title": "Computer Vision & 3D Reconstruction Scientist",
      "desc": "Forschung an photorealistischen Avataren und digitaler Geometrieverarbeitung.",
      "sal": "92.000 € – 135.000 €",
      "loc": [
        "Saarbrücken",
        "Berlin",
        "London"
      ],
      "skills": [
        "PyTorch",
        "Geometry Processing",
        "NeRF"
      ]
    },
    {
      "title": "Extended Reality (XR) Engine Developer",
      "desc": "Design optimierter immersiver Erlebnisse für Apple Vision Pro und Meta Quest.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Saarbrücken",
        "Frankfurt",
        "Remote"
      ],
      "skills": [
        "C#",
        "Unity",
        "Shader Programming"
      ]
    }
  ]
});

// Universität des Saarlandes — Master of Science (M.Sc.) Embedded Systems
export const USAAR_EMBEDDED_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "USAAR_EMBEDDED_MSC",
  "prefix": "USAAR-EMB",
  "university": "Universität des Saarlandes",
  "faculty": "Fakultät für Mathematik und Informatik / CISPA Helmholtz-Zentrum für Informationssicherheit",
  "degree": "Master of Science (M.Sc.) Embedded Systems",
  "version": "PO 2024/2026",
  "rule": "Spitzenforschung in Cyber-Physical Systems und Verifikation in Kooperation mit CISPA.",
  "fileName": "uni_saarland_embedded_systems_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "Uni Saarland",
    "CISPA Partner",
    "Formale Verifikation",
    "Echtzeitsysteme"
  ],
  "thesisTitle": "Master's Thesis in Embedded Systems & Defense",
  "c1": "Real-Time Systems & Worst-Case Execution Time (WCET)",
  "c2": "Hardware-Software Co-Design & System-on-Chip",
  "c3": "Formal Verification & Model Checking for Embedded Software",
  "c4": "Embedded Security, Side-Channel Resistance & Trusted Execution",
  "semTitle": "CISPA Research Seminar: Advanced Embedded Systems and Security",
  "projTitle": "Master Lab Project: Formally Verified Microkernel Driver for ARM Cortex",
  "p1Name": "Formal Verification & Provably Correct Systems",
  "p1Desc": "Modellprüfung, interaktive Theorembeweiser (Isabelle/Coq) und korrekte Microkernel (seL4).",
  "p1Mods": [
    {
      "id": "USAAR-EMB-P1-1",
      "title": "Model Checking of Real-Time Systems (UPPAAL)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ModelChecking",
        "UPPAAL"
      ],
      "content": "Timed Automata, Temporallogik, Deadlock-Freiheit."
    },
    {
      "id": "USAAR-EMB-P1-2",
      "title": "Formal Verification of Microkernels (seL4)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "seL4",
        "Verification"
      ],
      "content": "Mathematische Korrektheitsbeweise, Isabelle/HOL."
    },
    {
      "id": "USAAR-EMB-P1-3",
      "title": "Static Analysis & Abstract Interpretation",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "StaticAnalysis",
        "AbsInt"
      ],
      "content": "Fixpunktiteration, Intervallanalyse, WCET-Garantien (AbsInt)."
    }
  ],
  "p2Name": "Embedded Hardware Security & Side Channels",
  "p2Desc": "Seitenkanalangriffe (DPA/CPA), Fault Injection, Hardware-Trojaner und PUFs.",
  "p2Mods": [
    {
      "id": "USAAR-EMB-P2-1",
      "title": "Power Analysis & Side-Channel Attacks",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "SideChannel",
        "DPA"
      ],
      "content": "Differentieller Stromverbrauch, Korrelationsanalyse, Maskierung."
    },
    {
      "id": "USAAR-EMB-P2-2",
      "title": "Fault Injection & Glitching Attacks",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "FaultInjection",
        "Glitching"
      ],
      "content": "Spannungs-Glitching, Laser-Fault-Injection, Gegenmaßnahmen."
    },
    {
      "id": "USAAR-EMB-P2-3",
      "title": "Physically Unclonable Functions (PUF) & Hardware Roots",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "PUF",
        "HardwareRoot"
      ],
      "content": "SRAM-PUFs, sichere Schlüsselgenerierung ohne Flash-Speicher."
    }
  ],
  "p3Name": "Cyber-Physical Systems & Automotive Safety",
  "p3Desc": "AUTOSAR, Time-Triggered Architecture (TTA), funktionale Sicherheit nach ISO 26262.",
  "p3Mods": [
    {
      "id": "USAAR-EMB-P3-1",
      "title": "Time-Triggered Architectures (TTA)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "TTA",
        "RealTime"
      ],
      "content": "Deterministische Kommunikation, TTP, FlexRay."
    },
    {
      "id": "USAAR-EMB-P3-2",
      "title": "Automotive Safety Integrity Level (ASIL D)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "ASIL",
        "ISO26262"
      ],
      "content": "FMEA, FMEDA, Hardware-Fehlerraten nach IEC 61508."
    },
    {
      "id": "USAAR-EMB-P3-3",
      "title": "Secure Boot & Trusted Execution Environments (ARM TrustZone)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "TrustZone",
        "SecureBoot"
      ],
      "content": "Sichere Enklaven, TPM 2.0, kryptographische Signaturen."
    }
  ],
  "careers": [
    {
      "title": "Embedded Security & Hardware Architect (CISPA Ecosystem)",
      "desc": "Entwicklung seitenkanalresistenter und hochsicherer Steuergeräte.",
      "sal": "90.000 € – 128.000 €",
      "loc": [
        "Saarbrücken",
        "München",
        "Frankfurt"
      ],
      "skills": [
        "C",
        "Side-Channel Resistance",
        "ARM TrustZone",
        "Cryptography"
      ]
    },
    {
      "title": "Formal Verification & Safety Engineer",
      "desc": "Mathematische Sicherheitsbeweise für sicherheitskritische Luftfahrt- und Bahnsysteme.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Saarbrücken",
        "Stuttgart",
        "Zürich"
      ],
      "skills": [
        "Formal Methods",
        "Model Checking",
        "Static Analysis"
      ]
    },
    {
      "title": "Real-Time Operating Systems (RTOS) Specialist",
      "desc": "Design hardwarenaher Echtzeit-Betriebssysteme für Automotive und MedTech.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Saarbrücken",
        "Erlangen",
        "Köln"
      ],
      "skills": [
        "RTOS",
        "C++",
        "WCET",
        "AUTOSAR"
      ]
    }
  ]
});

// Eidgenössische Technische Hochschule Zürich (ETH Zürich) — Master of Science (M.Sc.) Cyber Security
export const ETH_CYBER_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "ETH_CYBER_MSC",
  "prefix": "ETH-CYB",
  "university": "Eidgenössische Technische Hochschule Zürich (ETH Zürich)",
  "faculty": "Departement Informatik (D-INFK) & EPFL Joint Master",
  "degree": "Master of Science (M.Sc.) Cyber Security",
  "version": "Studienreglement 2024/2026",
  "rule": "Gemeinsames Elitestudienprogramm von ETH Zürich und EPFL Lausanne (120 ECTS).",
  "fileName": "eth_zuerich_cyber_security_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ETH Zürich & EPFL",
    "Cyber Security",
    "Information Security (ZISC)",
    "Schweizer Exzellenz"
  ],
  "thesisTitle": "Master's Thesis in Cyber Security & Defense",
  "c1": "Applied Cryptography & Provable Security",
  "c2": "System Security & Software Hardening (ZISC)",
  "c3": "Network Security & Future Internet (SCION Protocol)",
  "c4": "Formal Methods for Security & Cryptographic Protocols",
  "semTitle": "ZISC Research Seminar: Frontiers of Information Security",
  "projTitle": "Master Lab Project: Secure Hardware-Isolated Enclave on RISC-V",
  "p1Name": "Cryptographic Engineering & Post-Quantum",
  "p1Desc": "Gitterbasierte Kryptographie, Zero-Knowledge-Proofs, homomorphe Verschlüsselung.",
  "p1Mods": [
    {
      "id": "ETH-CYB-P1-1",
      "title": "Zero-Knowledge Proofs & zk-SNARKs",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ZKP",
        "zkSNARK"
      ],
      "content": "Arithmetisierung, R1CS, Plonk, skalierbare kryptographische Beweise."
    },
    {
      "id": "ETH-CYB-P1-2",
      "title": "Fully Homomorphic Encryption (FHE)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "FHE",
        "Privacy"
      ],
      "content": "Rechnen auf verschlüsselten Daten, BGV/CKKS-Schemata."
    },
    {
      "id": "ETH-CYB-P1-3",
      "title": "Lattice-Based Post-Quantum Cryptography",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Lattice",
        "PostQuantum"
      ],
      "content": "LWE, Ring-LWE, CRYSTALS-Kyber, NIST Standards."
    }
  ],
  "p2Name": "System & Hardware Security (ZISC)",
  "p2Desc": "Mikroarchitektur-Angriffe, Hardware-Sicherheits-Enklaven und Speichersicherheit.",
  "p2Mods": [
    {
      "id": "ETH-CYB-P2-1",
      "title": "Microarchitectural Attacks & Speculative Execution",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Meltdown",
        "Spectre"
      ],
      "content": "Transiente Ausführung, Cache-Angriffe, Hardware-Gegenmaßnahmen."
    },
    {
      "id": "ETH-CYB-P2-2",
      "title": "Hardware-Enforced Memory Safety (CHERI)",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "CHERI",
        "Capabilities"
      ],
      "content": "Capability-Hardware, räumliche und zeitliche Speichersicherheit."
    },
    {
      "id": "ETH-CYB-P2-3",
      "title": "Automated Exploit Generation & Fuzzing",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Fuzzing",
        "Exploits"
      ],
      "content": "Coverage-guided Fuzzing, AFL++, symbolische Ausführung."
    }
  ],
  "p3Name": "Network Security & SCION Architecture",
  "p3Desc": "SCION-Netzwerkarchitektur (ETH Zürich Entwicklung), BGP-Resilienz und globale Netze.",
  "p3Mods": [
    {
      "id": "ETH-CYB-P3-1",
      "title": "The SCION Secure Internet Architecture",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "SCION",
        "Internet"
      ],
      "content": "Pfadkontrolle, Isolationsdomänen, DDoS-Immunität."
    },
    {
      "id": "ETH-CYB-P3-2",
      "title": "Secure Routing Protocols & BGP Defense",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "BGP",
        "RPKI"
      ],
      "content": "RPKI, BGPsec, Hijacking-Abwehr, globale Netzwerksicherheit."
    },
    {
      "id": "ETH-CYB-P3-3",
      "title": "Anonymity Networks & Traffic Analysis",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Tor",
        "Anonymity"
      ],
      "content": "Onion Routing, Mixnets, Metadaten-Schutz."
    }
  ],
  "careers": [
    {
      "title": "Principal Security Architect (Swiss Banking / Global Tech)",
      "desc": "Strategische Sicherheitsarchitektur für Schweizer Großbanken und globale Tech-Konzerne.",
      "sal": "135.000 CHF – 175.000 CHF",
      "loc": [
        "Zürich",
        "Genf",
        "Zug"
      ],
      "skills": [
        "System Security",
        "Cryptography",
        "Network Security",
        "C++"
      ]
    },
    {
      "title": "Cryptographic Protocol Researcher & ZKP Specialist",
      "desc": "Konzeption moderner Zero-Knowledge- und Post-Quantum-Verfahren.",
      "sal": "138.000 CHF – 180.000 CHF",
      "loc": [
        "Zürich",
        "Lausanne",
        "Zug"
      ],
      "skills": [
        "ZKP",
        "Lattice Cryptography",
        "Rust",
        "Math"
      ]
    },
    {
      "title": "Cyber Defense & SCION Network Architect",
      "desc": "Aufbau hochgradig ausfallsicherer und abhörsicherer Internetinfrastrukturen.",
      "sal": "130.000 CHF – 170.000 CHF",
      "loc": [
        "Zürich",
        "Bern",
        "Basel"
      ],
      "skills": [
        "SCION",
        "Network Security",
        "Go"
      ]
    }
  ]
});

// Eidgenössische Technische Hochschule Zürich (ETH Zürich) — Master of Science (M.Sc.) Quantum Engineering
export const ETH_QUANTUM_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "ETH_QUANTUM_MSC",
  "prefix": "ETH-QENG",
  "university": "Eidgenössische Technische Hochschule Zürich (ETH Zürich)",
  "faculty": "Departement Informationstechnologie und Elektrotechnik (D-ITET) & D-PHYS",
  "degree": "Master of Science (M.Sc.) Quantum Engineering",
  "version": "Studienreglement 2024/2026",
  "rule": "Weltweit renommiertes interdisziplinäres Spitzenstudium an der ETH Zürich.",
  "fileName": "eth_zuerich_robotics_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "ETH Zürich",
    "Robotic Systems Lab (RSL)",
    "Marco Hutter",
    "Quadruped Robots (ANYmal)"
  ],
  "thesisTitle": "Master's Thesis in Robotics, Systems and Control & Defense",
  "c1": "Advanced Dynamics, Kinematics and Control",
  "c2": "Model Predictive Control (MPC) & Numerical Optimization",
  "c3": "Machine Learning & Reinforcement Learning for Dynamic Systems",
  "c4": "Autonomous Mobile Robots & State Estimation",
  "semTitle": "Robotics Research Colloquium: Frontiers in Legged & Flying Robotics",
  "projTitle": "Master Lab Project: ANYmal Quadruped Locomotion in Rough Terrain",
  "p1Name": "Legged Locomotion & Dynamic Robots",
  "p1Desc": "Vierbeinige Roboter (ANYmal), bipedales Gehen, Reinforcement Learning für Lokomotion.",
  "p1Mods": [
    {
      "id": "ETH-ROB-P1-1",
      "title": "Legged Robot Dynamics & Control (ANYmal)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ANYmal",
        "Legged"
      ],
      "content": "Kontaktkräfte, Schwungphasen, Drehmomentregelung."
    },
    {
      "id": "ETH-ROB-P1-2",
      "title": "Reinforcement Learning for Complex Locomotion",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "RL",
        "Locomotion"
      ],
      "content": "End-to-End Steuerung, Röhren- und Treppensteigen."
    },
    {
      "id": "ETH-ROB-P1-3",
      "title": "Whole-Body Model Predictive Control",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MPC",
        "Optimization"
      ],
      "content": "Nichtlineares MPC, Echtzeit-Optimierung auf On-Board Rechnern."
    }
  ],
  "p2Name": "Aerial Robotics & Drone Systems",
  "p2Desc": "Autonome Drohnen, agile Flugmanöver, visuelle Odometrie und Windstörungsunterdrückung.",
  "p2Mods": [
    {
      "id": "ETH-ROB-P2-1",
      "title": "Autonomous Drone Navigation & Agile Flight",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Drones",
        "AgileFlight"
      ],
      "content": "Flugdynamik, Minimum-Snap-Trajektorien, Hindernisvermeidung."
    },
    {
      "id": "ETH-ROB-P2-2",
      "title": "Visual-Inertial Odometry in Degraded Environments",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "VIO",
        "StateEstimation"
      ],
      "content": "Sensordatenfusion bei Staub, Dunkelheit und Vibration."
    },
    {
      "id": "ETH-ROB-P2-3",
      "title": "Multi-UAV Collaborative Mapping",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "MultiUAV",
        "Mapping"
      ],
      "content": "Verteilte SLAM-Karten, Schwarmkoordination."
    }
  ],
  "p3Name": "Surgical Robotics & Haptic Systems",
  "p3Desc": "Mikroroboter, kathetergeführte Systeme und hochpräzise haptische Teleoperation.",
  "p3Mods": [
    {
      "id": "ETH-ROB-P3-1",
      "title": "Micro- and Nanorobotics for Medicine (Nelson Lab)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "Microrobotics",
        "Medical"
      ],
      "content": "Magnetisch angetriebene Mikroroboter im Blutkreislauf."
    },
    {
      "id": "ETH-ROB-P3-2",
      "title": "Haptic Interfaces & Telemanipulation",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Haptics",
        "Surgery"
      ],
      "content": "Transparenz, Stabilität bei variabler Latenz, chirurgisches Feedback."
    },
    {
      "id": "ETH-ROB-P3-3",
      "title": "Soft Actuators & Smart Materials in Robotics",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "SoftRobotics",
        "Actuators"
      ],
      "content": "Dielektrische Elastomere, künstliche Muskeln."
    }
  ],
  "careers": [
    {
      "title": "Lead Robotics & Control Systems Engineer (ETH Spin-off Hub)",
      "desc": "Entwicklung dynamischer vierbeiniger Roboter und autonomer Flugplattformen.",
      "sal": "128.000 CHF – 165.000 CHF",
      "loc": [
        "Zürich",
        "Winterthur",
        "Luzern"
      ],
      "skills": [
        "C++",
        "MPC",
        "ROS 2",
        "Reinforcement Learning"
      ]
    },
    {
      "title": "Autonomous Navigation & Perception Scientist",
      "desc": "Zustandsschätzung und SLAM für anspruchsvolle Industrieinspektionen.",
      "sal": "130.000 CHF – 168.000 CHF",
      "loc": [
        "Zürich",
        "Zug",
        "Basel"
      ],
      "skills": [
        "VIO",
        "Computer Vision",
        "C++",
        "State Estimation"
      ]
    },
    {
      "title": "Surgical & Medical Robotics Systems Lead",
      "desc": "Design mikrorobotischer und katheterbasierter Präzisionssysteme.",
      "sal": "125.000 CHF – 160.000 CHF",
      "loc": [
        "Zürich",
        "Bern",
        "Lausanne"
      ],
      "skills": [
        "Control Systems",
        "Medical Tech",
        "Haptics"
      ]
    }
  ]
});

// Hasso-Plattner-Institut / Universität Potsdam — Master of Science (M.Sc.) Digital Health
export const HPI_DIGITAL_HEALTH_MSC: CurriculumDataset = buildEmergingMasterProgram({
  "constName": "HPI_DIGITAL_HEALTH_MSC",
  "prefix": "HPI-DH",
  "university": "Hasso-Plattner-Institut / Universität Potsdam",
  "faculty": "Digital-Engineering-Fakultät",
  "degree": "Master of Science (M.Sc.) Digital Health",
  "version": "StuPO 2024/2026",
  "rule": "Interdisziplinäres Spitzenstudium am HPI in Kooperation mit Charité und internationalen Gesundheitszentren.",
  "fileName": "hpi_potsdam_digital_health_msc_2026.json",
  "modelUsed": "gemini-2.5-pro (Curriculum Verification Engine)",
  "highlights": [
    "HPI Potsdam",
    "Digital Health",
    "Charité Kooperation",
    "Clinical AI"
  ],
  "thesisTitle": "Master's Thesis in Digital Health & Disputation",
  "c1": "Digital Health Ecosystems & Clinical Data Interoperability (FHIR)",
  "c2": "Machine Learning & AI in Medicine and Healthcare",
  "c3": "Medical Data Privacy, Security & Regulatory Compliance",
  "c4": "Precision Medicine, Genomics & Biomarker Analytics",
  "semTitle": "HPI Research Colloquium: Frontiers in Digital Health",
  "projTitle": "Master Lab Project: Clinical Decision Support Platform with SMART on FHIR",
  "p1Name": "Clinical AI & Predictive Health Analytics",
  "p1Desc": "Patientenüberwachung auf der Intensivstation, Sepsis-Früherkennung und klinische KI.",
  "p1Mods": [
    {
      "id": "HPI-DH-P1-1",
      "title": "Predictive Analytics on ICU Data (MIMIC-IV)",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "ICU",
        "MIMIC",
        "ClinicalAI"
      ],
      "content": "Zeitreihen klinischer Vitalparameter, Mortalitätsprädiktion."
    },
    {
      "id": "HPI-DH-P1-2",
      "title": "Deep Learning for Multimodal Medical Diagnostics",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Multimodal",
        "HealthAI"
      ],
      "content": "Fusion von Laborwerten, Textberichten und Bilddaten."
    },
    {
      "id": "HPI-DH-P1-3",
      "title": "Clinical Trial Emulation & Causal Health Analysis",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Causal",
        "ClinicalTrials"
      ],
      "content": "Target Trial Emulation, Real-World Data (RWD) Analysen."
    }
  ],
  "p2Name": "Health Interoperability & Connected Ecosystems",
  "p2Desc": "HL7 FHIR, SMART on FHIR, Telematikinfrastruktur (gematik) und Patientenakten.",
  "p2Mods": [
    {
      "id": "HPI-DH-P2-1",
      "title": "SMART on FHIR Application Development",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "FHIR",
        "SMART"
      ],
      "content": "OAuth 2.0 im Gesundheitswesen, KIS-Integration, Apps für Ärzte."
    },
    {
      "id": "HPI-DH-P2-2",
      "title": "German Telematics Infrastructure & ePA Architecture",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "Telematik",
        "ePA"
      ],
      "content": "Konnektoren, TI 2.0, ePA für alle, Sicherheitsarchitektur."
    },
    {
      "id": "HPI-DH-P2-3",
      "title": "Terminology Services & Medical Ontologies (SNOMED / LOINC)",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "SNOMED",
        "LOINC"
      ],
      "content": "Semantische Harmonisierung medizinischer Datenbestände."
    }
  ],
  "p3Name": "Digital Therapeutics & Regulatory Compliance (DiGA)",
  "p3Desc": "Digitale Gesundheitsanwendungen (DiGA), BfArM Fast-Track und MDR-Zulassung.",
  "p3Mods": [
    {
      "id": "HPI-DH-P3-1",
      "title": "DiGA Fast-Track & BfArM Reimbursement Models",
      "sem": 1,
      "turnus": "WiSe",
      "tags": [
        "DiGA",
        "BfArM"
      ],
      "content": "Positiver Versorgungseffekt, Studiendesign für Apps auf Rezept."
    },
    {
      "id": "HPI-DH-P3-2",
      "title": "Software as a Medical Device (SaMD) Lifecycle",
      "sem": 2,
      "turnus": "SoSe",
      "tags": [
        "SaMD",
        "MDR"
      ],
      "content": "IEC 62304, Risikomanagement ISO 14971, CE-Zertifizierung."
    },
    {
      "id": "HPI-DH-P3-3",
      "title": "Behavioral Change Tech & Patient Engagement",
      "sem": 3,
      "turnus": "WiSe+SoSe",
      "tags": [
        "Behavioral",
        "Engagement"
      ],
      "content": "Nudging, Adhärenz-Steigerung, User Experience bei chronisch Kranken."
    }
  ],
  "careers": [
    {
      "title": "Lead Clinical Data Scientist / Health AI Architect (HPI / Berlin)",
      "desc": "Entwicklung validierter prädiktiver KI-Systeme für Spitzenkliniken.",
      "sal": "88.000 € – 125.000 €",
      "loc": [
        "Potsdam",
        "Berlin",
        "Heidelberg"
      ],
      "skills": [
        "Python",
        "FHIR",
        "Machine Learning",
        "Clinical Data"
      ]
    },
    {
      "title": "Digital Health Product Lead / DiGA Specialist",
      "desc": "Konzeption und regulatorische Zulassung digitaler Gesundheitsanwendungen.",
      "sal": "85.000 € – 120.000 €",
      "loc": [
        "Berlin",
        "Potsdam",
        "München"
      ],
      "skills": [
        "DiGA",
        "MDR",
        "Product Management",
        "FHIR"
      ]
    },
    {
      "title": "Healthcare Interoperability Architect",
      "desc": "Design vernetzter Klinik- und Telemedizinnetzwerke auf Basis von HL7 FHIR.",
      "sal": "86.000 € – 122.000 €",
      "loc": [
        "Potsdam",
        "Berlin",
        "Frankfurt"
      ],
      "skills": [
        "HL7 FHIR",
        "Software Architecture",
        "SMART on FHIR"
      ]
    }
  ]
});
