import { CareerTarget, Module, Profile, ProgramInfo } from "@/types/curriculum";

interface FieldCareerTemplate {
  id: string;
  title: string;
  description: string;
  target_skills: string[];
  keywords: string[];
  market_demand_level: "Very High" | "High" | "Moderate";
  salary_range_dach: string;
  hiring_locations: string[];
  top_certifications: string[];
}

// Industry templates for different academic disciplines
const FIELD_TEMPLATES: Record<string, FieldCareerTemplate[]> = {
  cs: [
    {
      id: "cloud_devops_architect",
      title: "Cloud & DevOps Infrastructure Architect",
      description: "Entwurf, Skalierung und Absicherung cloud-nativer Microservice-Architekturen, CI/CD-Pipelines und verteilter Systeme in europäischen Tech-Unternehmen.",
      target_skills: ["Cloud Computing", "DevOps", "Docker", "Kubernetes", "CI/CD", "Distributed Systems", "Python", "Linux", "Microservices"],
      keywords: ["cloud", "verteilte systeme", "netzwerk", "betriebssysteme", "devops", "softwaretechnik", "web", "architektur"],
      market_demand_level: "Very High",
      salary_range_dach: "€62.000 - €78.000 / Jahr",
      hiring_locations: ["München", "Berlin", "Frankfurt", "Zürich", "Wien"],
      top_certifications: ["AWS Certified Solutions Architect", "CKA (Kubernetes)", "Terraform Associate"],
    },
    {
      id: "ai_ml_engineer",
      title: "AI & Machine Learning Systems Engineer",
      description: "Entwicklung praxistauglicher KI-Modelle, Deep-Learning-Pipelines und Large-Scale-Datenverarbeitung für Industrie- und Unternehmensanwendungen.",
      target_skills: ["Machine Learning", "Deep Learning", "Python", "PyTorch", "Data Mining", "Algorithms", "MLOps", "Computer Vision"],
      keywords: ["künstliche intelligenz", "machine learning", "datenanalyse", "algorithmen", "deep learning", "mustererkennung", "statistik"],
      market_demand_level: "Very High",
      salary_range_dach: "€64.000 - €82.000 / Jahr",
      hiring_locations: ["München", "Berlin", "Zürich", "Stuttgart", "Hamburg"],
      top_certifications: ["TensorFlow Developer", "AWS Machine Learning Specialty", "Azure AI Engineer"],
    },
    {
      id: "cybersecurity_specialist",
      title: "Cybersecurity & Secure Systems Specialist",
      description: "Schutz kritischer IT-Infrastrukturen, Penetration Testing, Kryptographie und DevSecOps im regulierten europäischen Wirtschaftsumfeld.",
      target_skills: ["Cybersecurity", "Cryptography", "Network Security", "Penetration Testing", "Security Auditing", "DevSecOps", "Information Security"],
      keywords: ["sicherheit", "security", "kryptographie", "netzwerke", "datenschutz", "forensik", "auditing"],
      market_demand_level: "Very High",
      salary_range_dach: "€60.000 - €76.000 / Jahr",
      hiring_locations: ["Frankfurt", "Bonn", "München", "Berlin", "Wien"],
      top_certifications: ["CISSP", "CompTIA Security+", "Certified Ethical Hacker (CEH)"],
    },
    {
      id: "fullstack_software_engineer",
      title: "Senior Full-Stack & Systems Developer",
      description: "Konzeption robuster Unternehmensanwendungen, High-Performance-Backends und interaktiver Frontend-Lösungen mit agilen Softwareentwicklungsmethoden.",
      target_skills: ["Software Engineering", "Algorithms", "Data Structures", "Database Systems", "API Design", "TypeScript", "React", "Testing"],
      keywords: ["programmierung", "softwareentwicklung", "datenbanken", "algorithmen", "datenstrukturen", "objektorientiert", "web"],
      market_demand_level: "High",
      salary_range_dach: "€58.000 - €72.000 / Jahr",
      hiring_locations: ["Berlin", "München", "Köln", "Hamburg", "Zürich"],
      top_certifications: ["Oracle Certified Java Developer", "Meta Front-End/Back-End", "Scrum Master (PSM I)"],
    },
    {
      id: "data_platform_engineer",
      title: "Big Data & Data Platform Engineer",
      description: "Aufbau hochverfügbarer Dateninfrastrukturen, Echtzeit-Streaming-Pipelines und analytischer Plattformen (ETL / ELT) für datengesteuerte Entscheidungen.",
      target_skills: ["Data Engineering", "SQL", "NoSQL", "Big Data", "Apache Spark", "Kafka", "Data Modeling", "ETL Pipelines"],
      keywords: ["datenbanken", "information retrieval", "data science", "verteilte", "big data", "analytics"],
      market_demand_level: "High",
      salary_range_dach: "€60.000 - €75.000 / Jahr",
      hiring_locations: ["Frankfurt", "München", "Düsseldorf", "Berlin", "Zürich"],
      top_certifications: ["Databricks Certified Data Engineer", "Google Cloud Data Engineer", "Snowflake SnowPro"],
    },
  ],

  ee: [
    {
      id: "embedded_systems_engineer",
      title: "Embedded Systems & Firmware Engineer",
      description: "Entwicklung hardwarenaher Software, Mikrocontroller-Programmierung und Echtzeitbetriebssysteme für Automobil- und Industrieanwendungen.",
      target_skills: ["Embedded Systems", "C/C++", "RTOS", "Microcontrollers", "CAN / SPI / I2C", "Hardware Debugging", "Sensors"],
      keywords: ["eingebettete systeme", "mikrocontroller", "echtzeit", "firmware", "c/c++", "sensorik", "prozessoren"],
      market_demand_level: "Very High",
      salary_range_dach: "€58.000 - €74.000 / Jahr",
      hiring_locations: ["Stuttgart", "München", "Nürnberg", "Ingolstadt", "Braunschweig"],
      top_certifications: ["Arm Certified Engineer", "Embedded Linux Development", "AUTOSAR Basic"],
    },
    {
      id: "power_electronics_engineer",
      title: "Power Electronics & Renewable Energy Lead",
      description: "Entwurf hocheffizienter Wechselrichter, Batteriemanagementsysteme und Ladeinfrastrukturen für die Energie- und Mobilitätswende.",
      target_skills: ["Power Electronics", "Renewable Energy", "Inverters", "Smart Grid", "Circuit Simulation", "MATLAB / Simulink", "Thermal Management"],
      keywords: ["leistungselektronik", "energie", "regenerativ", "schaltungstechnik", "umrichter", "netztechnik", "antriebstechnik"],
      market_demand_level: "Very High",
      salary_range_dach: "€60.000 - €76.000 / Jahr",
      hiring_locations: ["Erlangen", "München", "Kassel", "Aachen", "Stuttgart"],
      top_certifications: ["Six Sigma Green Belt", "IEEE Power Electronics Specialist"],
    },
    {
      id: "automation_control_specialist",
      title: "Industrial Automation & Control Specialist",
      description: "Regelungstechnik, SPS-Steuerungen und industrielle Feldbusse für vollautomatisierte Produktionsanlagen im Rahmen von Industrie 4.0.",
      target_skills: ["Control Systems", "PLC / SPS", "SCADA", "Automation", "Sensor Fusion", "Fieldbus Protocols", "System Dynamics"],
      keywords: ["regelungstechnik", "automatisierung", "steuerung", "sps", "messtechnik", "aktoren", "signale"],
      market_demand_level: "High",
      salary_range_dach: "€56.000 - €72.000 / Jahr",
      hiring_locations: ["Stuttgart", "Dortmund", "Mannheim", "Hannover", "Linz"],
      top_certifications: ["Siemens TIA Portal Specialist", "TÜV Functional Safety Engineer"],
    },
    {
      id: "rf_communications_engineer",
      title: "RF & High-Frequency Communications Engineer",
      description: "Entwicklung von 5G/6G-Kommunikationssystemen, Radarsensoren für autonomes Fahren und Hochfrequenz-Schaltungen.",
      target_skills: ["RF Engineering", "High Frequency", "Signal Processing", "Antennas", "5G / 6G", "Electromagnetic Compatibility (EMC)"],
      keywords: ["hochfrequenz", "signalverarbeitung", "nachrichtentechnik", "antennen", "emv", "funk"],
      market_demand_level: "High",
      salary_range_dach: "€62.000 - €77.000 / Jahr",
      hiring_locations: ["München", "Dresden", "Ulm", "Stuttgart", "Darmstadt"],
      top_certifications: ["Keysight RF Certification", "EMC Design Specialist"],
    },
  ],

  me: [
    {
      id: "industrial_data_scientist",
      title: "Industrial Data Scientist / AI in Manufacturing",
      description: "Maschinelles Lernen, Predictive Maintenance, Datenarchitekturen und Data Mining in Produktions- und Logistiksystemen.",
      target_skills: ["Data Science", "Machine Learning", "Python", "Data Mining", "Predictive Maintenance", "Smart Factory", "Time Series"],
      keywords: ["data", "it", "künstliche intelligenz", "produktion", "logistik", "optimierung", "mining"],
      market_demand_level: "Very High",
      salary_range_dach: "€60.000 - €76.000 / Jahr",
      hiring_locations: ["Stuttgart", "München", "Dortmund", "Ingolstadt", "Wolfsburg"],
      top_certifications: ["Six Sigma Green Belt", "Python for Data Science (IBM)", "AWS Cloud"],
    },
    {
      id: "robotics_automation_engineer",
      title: "Robotics & Advanced Automation Specialist",
      description: "Entwurf, Offline-Programmierung, Steuerung und Vernetzung von Industrierobotern, Fahrerlosen Transportsystemen (FTS) und Zellen.",
      target_skills: ["Robotics", "Automation", "Offline Programming", "PLC / SPS", "Kinematics", "Sensors", "ROS"],
      keywords: ["roboter", "automatisierung", "kinematik", "steuerung", "fts", "fertigung"],
      market_demand_level: "Very High",
      salary_range_dach: "€58.000 - €74.000 / Jahr",
      hiring_locations: ["Augsburg", "Stuttgart", "München", "Hannover", "Linz"],
      top_certifications: ["KUKA / ABB Certified Programmer", "ROS2 Developer"],
    },
    {
      id: "cae_simulation_specialist",
      title: "Computational Mechanics & CAE Simulation Specialist",
      description: "Numerische Strukturanalyse (FEM), Strömungssimulation (CFD) und Multiphysik-Berechnungen für Hochleistungskomponenten.",
      target_skills: ["Finite Element Analysis (FEA)", "CFD", "Continuum Mechanics", "ANSYS / Abaqus", "Structural Dynamics", "Topology Optimization"],
      keywords: ["simulation", "fem", "mechanik", "strömungsmechanik", "berechnung", "werkstoff", "cae"],
      market_demand_level: "High",
      salary_range_dach: "€57.000 - €72.000 / Jahr",
      hiring_locations: ["München", "Stuttgart", "Köln", "Braunschweig", "Zürich"],
      top_certifications: ["ANSYS Certified Professional", "NAFEMS PSE Certification"],
    },
    {
      id: "smart_factory_lead",
      title: "Smart Factory & Production Operations Lead",
      description: "Ganzheitliche Steuerung vernetzter Produktionsstätten, Lean Production, Qualitätsmanagement und MES-Systeme.",
      target_skills: ["Smart Factory", "Lean Production", "Digital Twin", "Operations Management", "Supply Chain", "Quality Assurance"],
      keywords: ["produktion", "fertigungstechnik", "qualitätsmanagement", "lean", "fabrik", "logistik", "betrieb"],
      market_demand_level: "High",
      salary_range_dach: "€58.000 - €73.000 / Jahr",
      hiring_locations: ["Stuttgart", "Dortmund", "Mannheim", "Regensburg", "Graz"],
      top_certifications: ["Lean Six Sigma Black Belt", "APICS CPIM"],
    },
    {
      id: "sustainable_materials_engineer",
      title: "Sustainable Materials & Lightweight Design Engineer",
      description: "Entwicklung zirkulärer Werkstoffkonzepte, Faserverbundwerkstoffe, Leichtbau und Lebenszyklusanalysen (LCA).",
      target_skills: ["Materials Science", "Lightweight Design", "Composites", "Failure Analysis", "Additive Manufacturing", "Life Cycle Assessment"],
      keywords: ["werkstoff", "werkstofftechnik", "leichtbau", "metall", "kunststoff", "korrosion", "additive"],
      market_demand_level: "Moderate",
      salary_range_dach: "€56.000 - €70.000 / Jahr",
      hiring_locations: ["Bremen", "Stuttgart", "München", "Dresden", "Aachen"],
      top_certifications: ["DGZfP ZfP-Zertifikat", "Additive Manufacturing Specialist"],
    },
  ],

  civil: [
    {
      id: "bim_digital_construction_lead",
      title: "BIM Manager & Digital Construction Specialist",
      description: "Digitalisierung des Bauwesens, Building Information Modeling (BIM 5D), Kollisionsprüfung und digitale Baustellenlogistik.",
      target_skills: ["BIM Management", "Revit / ArchiCAD", "Clash Detection", "Digital Twin", "Construction Logistics", "IFC Standards"],
      keywords: ["bim", "baubetrieb", "digital", "modellierung", "bauinformatik", "management"],
      market_demand_level: "Very High",
      salary_range_dach: "€56.000 - €73.000 / Jahr",
      hiring_locations: ["Frankfurt", "München", "Berlin", "Wien", "Zürich"],
      top_certifications: ["buildingSMART BIM Professional", "Autodesk Certified Professional"],
    },
    {
      id: "structural_design_engineer",
      title: "Structural Design & Eurocode Engineer",
      description: "Tragwerksplanung für Hoch-, Brücken- und Ingenieurbauwerke nach Eurocode unter Berücksichtigung von Erdbeben und Dynamik.",
      target_skills: ["Structural Analysis", "Eurocodes", "FEM Bau", "Concrete Design", "Steel Design", "Geotechnics"],
      keywords: ["statik", "tragwerk", "massivbau", "stahlbau", "geotechnik", "fem", "konstruktion"],
      market_demand_level: "High",
      salary_range_dach: "€54.000 - €69.000 / Jahr",
      hiring_locations: ["Stuttgart", "München", "Köln", "Hamburg", "Düsseldorf"],
      top_certifications: ["Qualifizierter Tragwerksplaner", "Eurocode Specialist"],
    },
    {
      id: "sustainable_infrastructure_engineer",
      title: "Sustainable Water & Environmental Infrastructure Lead",
      description: "Planung resilienter Wasserwirtschaftsnetze, Hochwasserschutz, Klärsysteme und nachhaltiger Verkehrsinfrastruktur.",
      target_skills: ["Water Management", "Hydraulics", "Environmental Engineering", "GIS", "Flood Mitigation", "Urban Drainage"],
      keywords: ["wasser", "umwelt", "siedlungswasser", "verkehr", "hydraulik", "infrastruktur", "boden"],
      market_demand_level: "High",
      salary_range_dach: "€53.000 - €68.000 / Jahr",
      hiring_locations: ["Essen", "Hannover", "Wiesbaden", "München", "Bern"],
      top_certifications: ["DWA Fachkraft", "GIS Professional (GISP)"],
    },
  ],

  industrial_engineering: [
    {
      id: "supply_chain_optimization_lead",
      title: "Global Supply Chain & Operations Analytics Lead",
      description: "Mathematische Optimierung weltweiter Lieferketten, Bestandsmanagement, SAP S/4HANA-Integration und Resilienzanalysen.",
      target_skills: ["Supply Chain Analytics", "Operations Research", "SAP S/4HANA", "Logistics", "Network Optimization", "Python / R"],
      keywords: ["logistik", "supply chain", "operations research", "optimierung", "beschaffung", "planung"],
      market_demand_level: "Very High",
      salary_range_dach: "€60.000 - €77.000 / Jahr",
      hiring_locations: ["Frankfurt", "Hamburg", "München", "Düsseldorf", "Basel"],
      top_certifications: ["APICS CSCP (Supply Chain)", "SAP Certified Application Associate"],
    },
    {
      id: "tech_product_manager",
      title: "Technical Product Manager & Innovation Lead",
      description: "Brücke zwischen Engineering, Wirtschaftlichkeit und Markt: Steuerung komplexer Hightech-Produkte nach agilen Frameworks.",
      target_skills: ["Product Management", "Agile / Scrum", "Market Feasibility", "Value Engineering", "Roadmapping", "Design Thinking"],
      keywords: ["produktmanagement", "innovation", "wirtschaft", "projektmanagement", "agil", "controlling"],
      market_demand_level: "Very High",
      salary_range_dach: "€62.000 - €78.000 / Jahr",
      hiring_locations: ["München", "Berlin", "Zürich", "Stuttgart", "Hamburg"],
      top_certifications: ["Certified Scrum Product Owner (CSPO)", "Pragmatic Institute Certified"],
    },
    {
      id: "digital_transformation_consultant",
      title: "Operations & Digital Transformation Consultant",
      description: "Beratung von Industrieunternehmen bei Prozessautomatisierung, Process Mining, Kostensenkung und digitaler Fertigung.",
      target_skills: ["Management Consulting", "Process Mining", "Lean Management", "Data Analytics", "Financial Modeling", "Change Management"],
      keywords: ["unternehmensführung", "controlling", "prozesse", "beratung", "finanzen", "rechnungswesen"],
      market_demand_level: "High",
      salary_range_dach: "€64.000 - €82.000 / Jahr",
      hiring_locations: ["Frankfurt", "München", "Düsseldorf", "Köln", "Zürich"],
      top_certifications: ["Celonis Process Mining Expert", "Lean Six Sigma Black Belt"],
    },
  ],

  business_econ: [
    {
      id: "corporate_finance_ma_analyst",
      title: "Corporate Finance & M&A Strategy Analyst",
      description: "Unternehmensbewertung, Financial Modeling, Kapitalmarktanalysen und Begleitung strategischer Transaktionen im DACH-Finanzsektor.",
      target_skills: ["Financial Modeling", "Corporate Finance", "Valuation (DCF/LBO)", "IFRS / Accounting", "Risk Analysis", "Capital Markets"],
      keywords: ["finanz", "finance", "accounting", "bilanz", "investition", "kapitalmarkt", "controlling", "steuer", "banking"],
      market_demand_level: "Very High",
      salary_range_dach: "€65.000 - €88.000 / Jahr",
      hiring_locations: ["Frankfurt", "Zürich", "München", "Düsseldorf", "Wien"],
      top_certifications: ["CFA (Chartered Financial Analyst)", "CIMA", "Financial Risk Manager (FRM)"],
    },
    {
      id: "strategy_management_consultant",
      title: "Strategy & Digital Business Consultant",
      description: "Entwicklung datengetriebener Wachstumsstrategien, Reorganisation und digitale Geschäftsmodellinnovation für internationale Konzerne.",
      target_skills: ["Strategy Consulting", "Business Analytics", "Market Strategy", "Change Management", "KPI Systems", "Presentation"],
      keywords: ["strategie", "management", "organisation", "marketing", "unternehmensführung", "business", "volkswirtschaft", "mikroökonomie"],
      market_demand_level: "Very High",
      salary_range_dach: "€66.000 - €85.000 / Jahr",
      hiring_locations: ["München", "Frankfurt", "Düsseldorf", "Berlin", "Zürich"],
      top_certifications: ["Lean Six Sigma Green Belt", "Scrum Product Owner (PSPO)", "SAP S/4HANA Financial"],
    },
    {
      id: "business_intelligence_data_lead",
      title: "Business Intelligence & Quantitative Analytics Lead",
      description: "Ökonometrische Modellierung, Pricing-Strategien, Customer Analytics und BI-Architekturen an der Schnittstelle von Wirtschaft und Daten.",
      target_skills: ["Econometrics", "Business Intelligence", "SQL / Python", "Statistical Modeling", "PowerBI / Tableau", "Forecasting"],
      keywords: ["statistik", "ökonometrie", "wirtschaftsinformatik", "analytics", "daten", "empirisch", "marktforschung"],
      market_demand_level: "High",
      salary_range_dach: "€58.000 - €75.000 / Jahr",
      hiring_locations: ["Berlin", "München", "Hamburg", "Köln", "Zürich"],
      top_certifications: ["Microsoft Power BI Data Analyst", "Google Business Intelligence", "Tableau Certified"],
    },
  ],

  natural_sciences: [
    {
      id: "quantitative_research_scientist",
      title: "Quantitative Modeling & R&D Data Scientist",
      description: "Mathematische Modellierung, komplexe Simulationen, Quanten- & Algorithmenentwicklung für Hightech-Forschung, FinTech und Industrie.",
      target_skills: ["Mathematical Modeling", "Numerical Simulation", "Python / C++", "Stochastics", "Optimization", "Statistical Physics"],
      keywords: ["mathematik", "physik", "numerik", "stochastik", "quanten", "analysis", "modellierung", "simulation", "theoretisch"],
      market_demand_level: "Very High",
      salary_range_dach: "€62.000 - €80.000 / Jahr",
      hiring_locations: ["München", "Zürich", "Frankfurt", "Heidelberg", "Berlin"],
      top_certifications: ["Quant / Actuarial (DAV)", "AWS Machine Learning", "Python Scientific Computing"],
    },
    {
      id: "biotech_pharma_process_lead",
      title: "Biotech, Pharma & Chemical Process Specialist",
      description: "Forschung, Prozessentwicklung, Analytik und GMP-konforme Skalierung in der chemischen, pharmazeutischen und biotechnologischen Industrie.",
      target_skills: ["Process Development", "Analytical Chemistry", "GMP / GLP", "Spectroscopy", "Bioprocess Engineering", "Lab Automation"],
      keywords: ["chemie", "biologie", "biotechnologie", "organisch", "anorganisch", "analytik", "thermodynamik", "labor", "reaktion"],
      market_demand_level: "High",
      salary_range_dach: "€58.000 - €76.000 / Jahr",
      hiring_locations: ["Basel", "Ludwigshafen", "Leverkusen", "München", "Frankfurt"],
      top_certifications: ["GMP Compliance Specialist", "Six Sigma Green Belt", "Project Management Professional (PMP)"],
    },
  ],

  general_stem: [
    {
      id: "rd_systems_engineer",
      title: "R&D Systems & Technology Development Engineer",
      description: "Interdisziplinäre Entwicklung neuartiger technischer Systeme, Prototypenbau, Modellbildung und Validierung.",
      target_skills: ["Systems Engineering", "Modeling & Simulation", "Prototyping", "Data Analysis", "Project Management", "Technical Writing"],
      keywords: ["system", "forschung", "entwicklung", "versuch", "modellierung", "analyse", "projekt"],
      market_demand_level: "High",
      salary_range_dach: "€57.000 - €72.000 / Jahr",
      hiring_locations: ["München", "Stuttgart", "Aachen", "Dresden", "Karlsruhe"],
      top_certifications: ["INCOSE ASEP / CSEP (Systems Engineering)", "PMP"],
    },
    {
      id: "quality_regulatory_engineer",
      title: "Quality Engineering & Regulatory Affairs Lead",
      description: "Sicherstellung internationaler Qualitäts- und Sicherheitsstandards (ISO, CE), Risikomanagement und Zertifizierungsprozesse.",
      target_skills: ["Quality Engineering", "Risk Management (FMEA)", "ISO Standards", "Regulatory Compliance", "Auditing", "Statistical Quality Control"],
      keywords: ["qualität", "sicherheit", "normung", "prüfung", "zertifizierung", "zuverlässigkeit"],
      market_demand_level: "High",
      salary_range_dach: "€55.000 - €70.000 / Jahr",
      hiring_locations: ["Nürnberg", "Frankfurt", "Mannheim", "Stuttgart", "Hamburg"],
      top_certifications: ["DGQ Qualitätsmanager", "TÜV Auditor ISO 9001"],
    },
  ],
};

/**
 * Detects the academic discipline category from degree, faculty, and course catalog
 */
function detectDiscipline(program: ProgramInfo, modules: Module[]): string {
  const text = `${program.degree} ${program.faculty} ${modules.slice(0, 15).map((m) => m.title).join(" ")}`.toLowerCase();

  if (
    text.includes("informatik") ||
    text.includes("computer science") ||
    text.includes("software") ||
    text.includes("data science") ||
    text.includes("künstliche intelligenz") ||
    text.includes("cyber")
  ) {
    return "cs";
  }

  if (
    text.includes("wirtschaftsingenieur") ||
    text.includes("industrial engineering") ||
    text.includes("technologiemanagement")
  ) {
    return "industrial_engineering";
  }

  if (
    text.includes("betriebswirtschaft") ||
    text.includes("volkswirtschaft") ||
    text.includes("business administration") ||
    text.includes("economics") ||
    text.includes("finance") ||
    text.includes("bwl") ||
    text.includes("vwl") ||
    text.includes("management &")
  ) {
    return "business_econ";
  }

  if (
    text.includes("elektro") ||
    text.includes("electrical") ||
    text.includes("elektronik") ||
    text.includes("mikroelektronik") ||
    text.includes("mechatronik")
  ) {
    return "ee";
  }

  if (
    text.includes("bauingenieur") ||
    text.includes("civil engineering") ||
    text.includes("architektur") ||
    text.includes("umweltingenieur")
  ) {
    return "civil";
  }

  if (
    text.includes("maschinenbau") ||
    text.includes("mechanical") ||
    text.includes("produktion") ||
    text.includes("werkstoff") ||
    text.includes("fahrzeug") ||
    text.includes("luft-") ||
    text.includes("aerospace")
  ) {
    return "me";
  }

  if (
    text.includes("physik") ||
    text.includes("physics") ||
    text.includes("chemie") ||
    text.includes("chemistry") ||
    text.includes("biologie") ||
    text.includes("biotechnologie") ||
    text.includes("mathematik") ||
    text.includes("mathematics")
  ) {
    return "natural_sciences";
  }

  if (text.includes("management") || text.includes("logistik")) {
    return "industrial_engineering";
  }

  return "general_stem";
}

/**
 * Automatically discovers which modules from the handbook match a career template
 */
function matchModulesForCareer(template: FieldCareerTemplate, modules: Module[]): string[] {
  const scoredModules: { id: string; score: number }[] = [];

  const lowerSkills = template.target_skills.map((s) => s.toLowerCase());
  const lowerKeywords = template.keywords.map((k) => k.toLowerCase());

  for (const m of modules) {
    let score = 0;
    const titleLower = m.title.toLowerCase();
    const contentLower = (m.content || "").toLowerCase();
    const compLower = (m.competencies || "").toLowerCase();
    const tagsLower = (m.career_tags || []).map((t) => t.toLowerCase());

    // Title match has highest weight
    for (const kw of lowerKeywords) {
      if (titleLower.includes(kw)) score += 35;
      else if (contentLower.includes(kw) || compLower.includes(kw)) score += 15;
    }

    for (const sk of lowerSkills) {
      if (titleLower.includes(sk)) score += 40;
      else if (tagsLower.includes(sk)) score += 25;
      else if (contentLower.includes(sk) || compLower.includes(sk)) score += 10;
    }

    if (score > 0) {
      scoredModules.push({ id: m.id, score });
    }
  }

  // Sort descending by relevance score
  scoredModules.sort((a, b) => b.score - a.score);

  // Take top 4 to 8 modules
  const topIds = scoredModules.slice(0, 8).map((m) => m.id);

  // If fewer than 3 matched, add some standard elective modules
  if (topIds.length < 3) {
    for (const m of modules) {
      if (!topIds.includes(m.id)) {
        topIds.push(m.id);
        if (topIds.length >= 4) break;
      }
    }
  }

  return topIds;
}

/**
 * Finds recommended profiles from the curriculum that contain the priority modules
 */
function findRecommendedProfiles(
  priorityModuleIds: string[],
  profiles: Record<string, Profile>,
  modules: Module[]
): string[] {
  const profileScores: Record<string, number> = {};
  const profileList = Object.keys(profiles);

  if (profileList.length <= 1) {
    return profileList;
  }

  for (const pName of profileList) {
    profileScores[pName] = 0;
  }

  for (const modId of priorityModuleIds) {
    const mod = modules.find((m) => m.id === modId);
    if (!mod) continue;

    for (const [pName, catalog] of Object.entries(mod.verwendbarkeit || {})) {
      if (profileScores[pName] !== undefined) {
        profileScores[pName] += catalog.includes("Wahlkatalog A") || catalog.includes("Pflicht") ? 3 : 1;
      }
    }
  }

  // Sort profiles by match count
  const sortedProfiles = profileList
    .map((p) => ({ name: p, score: profileScores[p] || 0 }))
    .sort((a, b) => b.score - a.score);

  const best = sortedProfiles.filter((p) => p.score > 0).map((p) => p.name);
  return best.length > 0 ? best.slice(0, 2) : profileList.slice(0, 2);
}

/**
 * Main export: Generates dynamic, department-tailored CareerTarget items
 * for ANY uploaded Modulhandbuch.
 */
export function generateDepartmentCareers(
  program: ProgramInfo,
  profiles: Record<string, Profile>,
  modules: Module[]
): CareerTarget[] {
  const discipline = detectDiscipline(program, modules);
  const templates = FIELD_TEMPLATES[discipline] || FIELD_TEMPLATES.general_stem;

  const results: CareerTarget[] = [];

  for (const tmpl of templates) {
    const priorityModules = matchModulesForCareer(tmpl, modules);
    const recommendedProfiles = findRecommendedProfiles(priorityModules, profiles, modules);

    results.push({
      id: tmpl.id,
      title: tmpl.title,
      description: tmpl.description,
      recommended_profiles: recommendedProfiles,
      target_skills: tmpl.target_skills,
      priority_modules: priorityModules,
      market_demand_level: tmpl.market_demand_level,
      salary_range_dach: tmpl.salary_range_dach,
      hiring_locations: tmpl.hiring_locations,
      top_certifications: tmpl.top_certifications,
    });
  }

  return results;
}
