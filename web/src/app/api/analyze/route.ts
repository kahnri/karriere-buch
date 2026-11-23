import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import os from "os";
import {
  CurriculumDataset,
  Module,
  ProgramInfo,
  Profile,
  CareerTarget,
  ExtractionQualityReport,
} from "@/types/curriculum";
import { generateDepartmentCareers } from "@/utils/careerGenerator";

export const maxDuration = 120; // 2 minutes max execution time for large PDFs

// Primary and fallback models (fast Flash models prioritized)
const configuredModel = process.env.GEMINI_MODEL;
const PREFERRED_MODELS = Array.from(
  new Set(
    [
      configuredModel,
      "gemini-flash-latest",
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-3.8-flash",
      "gemini-3.7-flash",
    ].filter(Boolean) as string[]
  )
);

// In-memory + /tmp persistent cache for instant repeat Modulhandbuch scans
const memoryCache = new Map<string, { dataset: CurriculumDataset; modelUsed: string }>();
const CACHE_DIR = path.join(os.tmpdir(), "karrierebuch_analysis_cache_v2");

function getCachedAnalysis(hash: string): { dataset: CurriculumDataset; modelUsed: string } | null {
  if (memoryCache.has(hash)) {
    return memoryCache.get(hash)!;
  }
  try {
    const filePath = path.join(CACHE_DIR, `${hash}.json`);
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed?.dataset?.modules?.length > 0) {
        memoryCache.set(hash, parsed);
        return parsed;
      }
    }
  } catch {
    // Ignore cache read errors
  }
  return null;
}

function setCachedAnalysis(hash: string, dataset: CurriculumDataset, modelUsed: string): void {
  const entry = { dataset, modelUsed };
  memoryCache.set(hash, entry);
  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
    const filePath = path.join(CACHE_DIR, `${hash}.json`);
    fs.writeFileSync(filePath, JSON.stringify(entry), "utf-8");
  } catch {
    // Ignore disk cache write errors in read-only environments
  }
}

const CURRICULUM_EXTRACTION_PROMPT = `
You are an elite academic curriculum parsing engine for European Bologna/ECTS university Modulhandbuch and Prüfungsordnung documents.
Extract the complete, high-precision curriculum dataset from the provided document.

Return a strictly valid JSON object conforming to this schema:
{
  "program": {
    "university": "Official University Name from cover/header (e.g. Technische Universität München, RWTH Aachen, KIT, TU Dortmund, TU Berlin, Universität Stuttgart, ETH Zürich)",
    "faculty": "Official Faculty / Department / School Name",
    "degree": "Full Degree Title (e.g. Bachelor of Science (B.Sc.) Informatik, Master of Science (M.Sc.) Maschinenbau)",
    "version": "Prüfungsordnung / Modulhandbuch Version (e.g. PO 2024, v1.21)",
    "version_date": "Document Date or Academic Year (e.g. WiSe 2024/25, 11.03.2026)",
    "standard_semesters": number, // 6 or 7 for Bachelor; 3 or 4 for Master
    "total_credits": number, // 180 or 210 for Bachelor; 90 or 120 for Master
    "general_rule_wahlkat_b": "Brief summary of elective selection rules"
  },
  "profiles": {
    "[Specialization / Schwerpunkt / Vertiefungsrichtung Name]": {
      "description": "Concise 1-sentence profile summary in document language",
      "requirements": { "Pflicht": 30, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
      "mandatory_module_ids": ["MODULE_ID_1", "MODULE_ID_2"]
    }
  },
  "core_mandatory": [
    {
      "id": "THESIS",
      "title": "Bachelorarbeit oder Masterarbeit",
      "credits": 12,
      "turnus": "WiSe+SoSe",
      "semester_recommended": 6,
      "language": "Deutsch",
      "responsible": "Prüfungsausschuss",
      "teaching_format": "Abschlussarbeit",
      "sws": 0,
      "exam": { "type": "Abschlussarbeit", "details": "Schriftliche Arbeit & Kolloquium" },
      "content": "Selbstständige wissenschaftliche Bearbeitung einer Aufgabenstellung.",
      "competencies": "Fähigkeit zur wissenschaftlichen Methodik und Problemlösung."
    }
  ],
  "modules": [
    {
      "id": "MODULE_ID",
      "title": "Exact Module Title in Document Language",
      "credits": 6.0,
      "turnus": "WiSe" | "SoSe" | "WiSe+SoSe",
      "semester_recommended": 1,
      "language": "Deutsch" | "Englisch" | "Deutsch/Englisch",
      "responsible": "Modulverantwortliche/r / Lehrstuhl (e.g. Prof. Dr. Müller / Lehrstuhl für ...)",
      "teaching_format": "e.g. 2V + 2Ü, Seminar, Praktikum",
      "sws": 4,
      "exam": {
        "type": "Klausur" | "Mündliche Prüfung" | "Teilleistungen" | "Hausarbeit" | "Modulprüfung",
        "details": "e.g. Klausur (90 Min.) oder Portfolioprüfung"
      },
      "prerequisites": {
        "hard": ["MANDATORY_PREREQ_MODULE_ID_OR_TITLE"],
        "recommended": ["RECOMMENDED_PREREQ_MODULE_ID_OR_TITLE"],
        "raw": "Brief prerequisite text from handbook (or 'Keine')"
      },
      "content": "Concise 1-2 sentence summary of actual Lehrinhalte / topics covered.",
      "competencies": "Concise 1 sentence summary of Lernergebnisse / Qualifikationsziele.",
      "career_tags": ["Skill1", "Skill2", "Skill3"],
      "verwendbarkeit": { "[Profile Name]": "Pflicht" | "Wahlkatalog A" | "Wahlkatalog B" }
    }
  ],
  "careers": [
    {
      "id": "slug_id",
      "title": "Target Career Title in DACH/European Industry",
      "description": "Concise overview of this role in industry",
      "recommended_profiles": ["Profile Name"],
      "target_skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5", "Skill 6"],
      "priority_modules": ["MODULE_ID_1", "MODULE_ID_2", "MODULE_ID_3", "MODULE_ID_4"],
      "market_demand_level": "Very High" | "High",
      "salary_range_dach": "€60.000 - €78.000 / Jahr",
      "hiring_locations": ["München", "Stuttgart", "Berlin", "Zürich"],
      "top_certifications": ["Cert 1", "Cert 2"]
    }
  ]
}

Critical Extraction Rules:
1. ACCURATE UNIVERSITY, DEGREE & PO VERSION:
   - Extract the exact university name, faculty, degree (B.Sc., B.Eng., M.Sc., B.A., M.A.), PO version, total ECTS (90, 120, 180, 210), and standard semesters (3, 4, 6, 7).
2. COMPLETE MODULE COVERAGE (DO NOT STOP EARLY):
   - Extract ALL distinct modules from the Studienverlaufsplan / Modultabelle / Modulbeschreibungen (typically 25-65 modules).
   - Ensure every semester 1..standard_semesters has appropriate modules assigned.
   - Place the Thesis (Bachelorarbeit / Masterarbeit) and central mandatory labs/seminars in core_mandatory or mandatory_module_ids.
3. PREREQUISITE CHAINS (HARD vs RECOMMENDED):
   - Carefully extract both mandatory prerequisites ("Zulassungsvoraussetzung", "Verpflichtende Voraussetzung" -> prerequisites.hard) and recommended prior courses ("Empfohlene Vorkenntnisse", "Inhaltliche Voraussetzungen" -> prerequisites.recommended) using exact module IDs whenever possible.
   - Link sequential modules (e.g., Mathematik I -> Mathematik II, Mechanik 1 -> Mechanik 2).
4. AUTHENTIC CONCISE SUMMARIES:
   - Keep "content" and "competencies" to 1 concise sentence each in the document's language (German or English) so the JSON stays compact and never truncates.
5. Output ONLY raw valid JSON without markdown code fences.
`;

/**
 * Uploads a document buffer to Google Generative Language Files API
 * Supports files up to 2GB with streaming upload
 */
async function uploadToGeminiFilesApi(
  buffer: Buffer,
  mimeType: string,
  apiKey: string
): Promise<string> {
  const uploadUrl = `https://generativelanguage.googleapis.com/upload/v1beta/files?key=${apiKey}`;

  const uploadRes = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "X-Goog-Upload-Command": "start, upload, finalize",
      "X-Goog-Upload-Header-Content-Length": buffer.length.toString(),
      "X-Goog-Upload-Header-Content-Type": mimeType,
      "Content-Type": mimeType,
    },
    body: new Uint8Array(buffer),
  });

  if (!uploadRes.ok) {
    const errText = await uploadRes.text();
    throw new Error(`Google File Upload API hatası (${uploadRes.status}): ${errText}`);
  }

  const uploadData = await uploadRes.json();
  if (!uploadData?.file?.uri) {
    throw new Error("Dosya Google File API'ye yüklenemedi (URI alınamadı).");
  }

  return uploadData.file.uri;
}

/**
 * Detects German/DACH/European university name from text or filename
 */
function inferUniversity(text: string, defaultName = "Technische Universität"): string {
  const t = text.toLowerCase();
  if (t.includes("tu münchen") || t.includes("technische universität münchen") || /\btum\b/.test(t))
    return "Technische Universität München (TUM)";
  if (t.includes("lmu") || t.includes("ludwig-maximilians"))
    return "Ludwig-Maximilians-Universität München (LMU)";
  if (t.includes("hm münchen") || t.includes("hochschule münchen"))
    return "Hochschule München (HM)";
  if (t.includes("rwth") || t.includes("aachen"))
    return t.includes("fh aachen") ? "FH Aachen" : "RWTH Aachen University";
  if (t.includes("karlsruhe") || /\bkit\b/.test(t))
    return "Karlsruher Institut für Technologie (KIT)";
  if (t.includes("tu dortmund") || t.includes("dortmund"))
    return t.includes("fh dortmund") ? "Fachhochschule Dortmund" : "Technische Universität Dortmund";
  if (t.includes("tu berlin") || t.includes("technische universität berlin"))
    return "Technische Universität Berlin";
  if (t.includes("hu berlin") || t.includes("humboldt"))
    return "Humboldt-Universität zu Berlin";
  if (t.includes("fu berlin") || t.includes("freie universität berlin"))
    return "Freie Universität Berlin";
  if (t.includes("htw berlin"))
    return "HTW Berlin";
  if (t.includes("stuttgart"))
    return "Universität Stuttgart";
  if (t.includes("darmstadt"))
    return t.includes("h_da") || t.includes("hochschule darmstadt")
      ? "Hochschule Darmstadt"
      : "Technische Universität Darmstadt";
  if (t.includes("erlangen") || /\bfau\b/.test(t) || t.includes("nürnberg"))
    return "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)";
  if (t.includes("dresden"))
    return "Technische Universität Dresden";
  if (t.includes("hannover") || /\bluh\b/.test(t))
    return "Leibniz Universität Hannover";
  if (t.includes("braunschweig"))
    return "Technische Universität Braunschweig";
  if (t.includes("bochum") || /\brub\b/.test(t))
    return "Ruhr-Universität Bochum (RUB)";
  if (t.includes("eth zürich") || t.includes("eth zurich") || /\bethz\b/.test(t))
    return "ETH Zürich";
  if (t.includes("epfl") || t.includes("lausanne"))
    return "EPFL Lausanne";
  if (t.includes("uzH") || t.includes("universität zürich"))
    return "Universität Zürich (UZH)";
  if (t.includes("tu wien"))
    return "Technische Universität Wien (TU Wien)";
  if (t.includes("universität wien") || t.includes("uni wien"))
    return "Universität Wien";
  if (t.includes("tu graz"))
    return "Technische Universität Graz";
  if (t.includes("köln") || t.includes("cologne"))
    return t.includes("th köln") ? "TH Köln" : "Universität zu Köln";
  if (t.includes("frankfurt") || t.includes("goethe"))
    return "Goethe-Universität Frankfurt am Main";
  if (t.includes("mannheim"))
    return "Universität Mannheim";
  if (t.includes("münster"))
    return "Universität Münster";
  if (t.includes("hamburg"))
    return t.includes("tuhh")
      ? "Technische Universität Hamburg (TUHH)"
      : t.includes("haw")
      ? "HAW Hamburg"
      : "Universität Hamburg";
  if (t.includes("freiburg"))
    return "Albert-Ludwigs-Universität Freiburg";
  if (t.includes("heidelberg"))
    return "Universität Heidelberg";
  if (t.includes("bonn"))
    return "Rheinische Friedrich-Wilhelms-Universität Bonn";
  if (t.includes("tübingen"))
    return "Eberhard Karls Universität Tübingen";
  if (t.includes("göttingen"))
    return "Georg-August-Universität Göttingen";
  if (t.includes("paderborn"))
    return "Universität Paderborn";
  if (t.includes("duisburg") || t.includes("essen"))
    return "Universität Duisburg-Essen";
  if (t.includes("bremen"))
    return "Universität Bremen";
  if (t.includes("siegen"))
    return "Universität Siegen";
  if (t.includes("kaiserslautern") || t.includes("rptu"))
    return "RPTU Kaiserslautern-Landau";
  if (t.includes("ilmenau"))
    return "Technische Universität Ilmenau";
  if (t.includes("chemnitz"))
    return "Technische Universität Chemnitz";
  if (t.includes("clausthal"))
    return "Technische Universität Clausthal";
  if (t.includes("freiberg"))
    return "TU Bergakademie Freiberg";
  if (t.includes("augsburg"))
    return "Universität Augsburg";
  if (t.includes("ulm"))
    return "Universität Ulm";
  if (t.includes("mainz"))
    return "Johannes Gutenberg-Universität Mainz";
  if (t.includes("marburg"))
    return "Philipps-Universität Marburg";
  if (t.includes("gießen"))
    return "Justus-Liebig-Universität Gießen";
  if (t.includes("kassel"))
    return "Universität Kassel";
  if (t.includes("wuppertal"))
    return "Bergische Universität Wuppertal";
  if (t.includes("bielefeld"))
    return "Universität Bielefeld";
  if (t.includes("konstanz"))
    return "Universität Konstanz";
  if (t.includes("regensburg"))
    return "Universität Regensburg";
  if (t.includes("würzburg"))
    return "Julius-Maximilians-Universität Würzburg";
  if (t.includes("kiel"))
    return "Christian-Albrechts-Universität zu Kiel";
  if (t.includes("rostock"))
    return "Universität Rostock";
  if (t.includes("magdeburg"))
    return "Otto-von-Guericke-Universität Magdeburg";
  if (t.includes("leipzig"))
    return "Universität Leipzig";
  if (t.includes("jena"))
    return "Friedrich-Schiller-Universität Jena";
  if (t.includes("potsdam"))
    return "Universität Potsdam";
  if (t.includes("saarland") || t.includes("saarbrücken"))
    return "Universität des Saarlandes";
  return defaultName;
}

/**
 * Detects discipline, faculty, and degree across all major academic fields
 */
function inferDegreeAndFaculty(
  text: string,
  isBachelor: boolean
): { degree: string; faculty: string; discipline: string } {
  const t = text.toLowerCase();
  let major = "Ingenieurwissenschaften";
  let faculty = "Fakultät für Ingenieurwissenschaften";
  let discipline = "general_stem";

  if (
    t.includes("wirtschaftsinformatik") ||
    t.includes("information systems") ||
    t.includes("business informatics")
  ) {
    major = "Wirtschaftsinformatik";
    faculty = "Fakultät für Informatik und Wirtschaftswissenschaften";
    discipline = "cs";
  } else if (
    t.includes("data science") ||
    t.includes("künstliche intelligenz") ||
    t.includes("artificial intelligence") ||
    t.includes("machine learning")
  ) {
    major = "Data Science & Artificial Intelligence";
    faculty = "Fakultät für Informatik & Data Science";
    discipline = "cs";
  } else if (
    t.includes("informatik") ||
    t.includes("computer science") ||
    t.includes("software engineering") ||
    t.includes("medieninformatik") ||
    t.includes("cybersecurity")
  ) {
    major = "Informatik";
    faculty = "Fakultät für Informatik";
    discipline = "cs";
  } else if (
    t.includes("wirtschaftsingenieur") ||
    t.includes("industrial engineering") ||
    t.includes("technologiemanagement")
  ) {
    major = "Wirtschaftsingenieurwesen";
    faculty = "Fakultät für Wirtschafts- und Ingenieurwissenschaften";
    discipline = "industrial_engineering";
  } else if (
    t.includes("betriebswirtschaft") ||
    t.includes("business administration") ||
    /\bbwl\b/.test(t) ||
    t.includes("management & economics") ||
    t.includes("finance")
  ) {
    major = "Betriebswirtschaftslehre (BWL)";
    faculty = "Wirtschaftswissenschaftliche Fakultät";
    discipline = "business_econ";
  } else if (t.includes("volkswirtschaft") || t.includes("economics") || /\bvwl\b/.test(t)) {
    major = "Volkswirtschaftslehre (VWL)";
    faculty = "Wirtschaftswissenschaftliche Fakultät";
    discipline = "business_econ";
  } else if (t.includes("mechatronik") || t.includes("robotik") || t.includes("automation")) {
    major = "Mechatronik & Robotik";
    faculty = "Fakultät für Maschinenbau und Elektrotechnik";
    discipline = "ee";
  } else if (
    t.includes("elektro") ||
    t.includes("electrical") ||
    t.includes("elektronik") ||
    t.includes("informationstechnik")
  ) {
    major = "Elektrotechnik und Informationstechnik";
    faculty = "Fakultät für Elektrotechnik und Informationstechnik";
    discipline = "ee";
  } else if (
    t.includes("luft-") ||
    t.includes("raumfahrt") ||
    t.includes("aerospace") ||
    t.includes("fahrzeugtechnik") ||
    t.includes("automotive")
  ) {
    major = t.includes("fahrzeug") || t.includes("automotive") ? "Fahrzeugtechnik" : "Luft- und Raumfahrttechnik";
    faculty = "Fakultät für Maschinenbau und Fahrzeugtechnik";
    discipline = "me";
  } else if (
    t.includes("maschinenbau") ||
    t.includes("mechanical engineering") ||
    t.includes("produktionstechnik") ||
    t.includes("fertigungstechnik")
  ) {
    major = "Maschinenbau";
    faculty = "Fakultät Maschinenbau";
    discipline = "me";
  } else if (
    t.includes("bauingenieur") ||
    t.includes("civil engineering") ||
    t.includes("umweltingenieur") ||
    t.includes("architektur")
  ) {
    major = t.includes("architektur") ? "Architektur" : "Bauingenieurwesen";
    faculty = "Fakultät für Bau- und Umweltingenieurwissenschaften";
    discipline = "civil";
  } else if (
    t.includes("physik") ||
    t.includes("physics") ||
    t.includes("mathematik") ||
    t.includes("mathematics") ||
    t.includes("chemie") ||
    t.includes("biologie") ||
    t.includes("biotechnologie")
  ) {
    major = t.includes("physik")
      ? "Physik"
      : t.includes("mathematik")
      ? "Mathematik"
      : t.includes("chemie")
      ? "Chemie"
      : "Biotechnologie";
    faculty = "Mathematisch-Naturwissenschaftliche Fakultät";
    discipline = "natural_sciences";
  } else if (t.includes("logistik") || t.includes("supply chain")) {
    major = "Logistik & Supply Chain Management";
    faculty = "Fakultät für Logistik und Wirtschaftsingenieurwesen";
    discipline = "industrial_engineering";
  }

  const degree = isBachelor
    ? `Bachelor of Science (B.Sc.) ${major}`
    : `Master of Science (M.Sc.) ${major}`;

  return { degree, faculty, discipline };
}

/**
 * Normalizes Roman numerals and common German module title variations for matching
 */
function normalizeTitleForMatching(rawTitle: string): string {
  return rawTitle
    .toLowerCase()
    .replace(/\biii\b/g, "3")
    .replace(/\bii\b/g, "2")
    .replace(/\bi\b/g, "1")
    .replace(/\biv\b/g, "4")
    .replace(/teil\s*(\d)/g, "$1")
    .replace(/[^a-z0-9äöüß\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extracts base stem and sequence number if a module title is part of a sequence
 * e.g. "Höhere Mathematik I" -> { stem: "höhere mathematik", seq: 1 }
 * e.g. "Technische Mechanik 2" -> { stem: "technische mechanik", seq: 2 }
 */
function parseSequentialModuleTitle(title: string): { stem: string; seq: number } | null {
  const cleaned = title
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[-–:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Match trailing Roman or Arabic numeral
  const match = cleaned.match(/^(.+?)\s+(?:teil\s+|part\s+)?(i|ii|iii|iv|1|2|3|4|a|b)$/i);
  if (!match) return null;

  const stem = match[1].trim();
  if (stem.length < 4) return null;

  const token = match[2].toLowerCase();
  const seqMap: Record<string, number> = {
    "1": 1,
    i: 1,
    a: 1,
    "2": 2,
    ii: 2,
    b: 2,
    "3": 3,
    iii: 3,
    "4": 4,
    iv: 4,
  };

  const seq = seqMap[token];
  if (!seq) return null;

  return { stem, seq };
}

/**
 * Fallback regex extractor if JSON stream is severely corrupted
 */
function extractModulesViaRegex(text: string, fileName: string): any {
  const modules: any[] = [];
  const regex = /"id"\s*:\s*"([^"]+)"[\s\S]*?"title"\s*:\s*"([^"]+)"[\s\S]*?"credits"\s*:\s*([0-9.]+)/g;
  let match;
  let semCounter = 1;
  while ((match = regex.exec(text)) !== null) {
    modules.push({
      id: match[1],
      title: match[2],
      credits: parseFloat(match[3]) || 5,
      turnus: "WiSe+SoSe",
      semester_recommended: (semCounter % 6) + 1,
      prerequisites: { hard: [], recommended: [], raw: "Keine" },
      career_tags: ["Methodik", "Fachkompetenz"],
    });
    semCounter++;
  }

  const combinedContext = `${fileName} ${text.slice(0, 2500)}`;
  const isBachelor =
    fileName.toLowerCase().includes("bachelor") ||
    fileName.toLowerCase().includes("b.sc") ||
    fileName.toLowerCase().includes("b.eng") ||
    text.toLowerCase().includes("bachelor");

  const inferred = inferDegreeAndFaculty(combinedContext, isBachelor);
  const inferredUni = inferUniversity(combinedContext, "Technische Universität");

  return {
    program: {
      university: inferredUni,
      faculty: inferred.faculty,
      degree: inferred.degree,
      standard_semesters: isBachelor ? 6 : 3,
      total_credits: isBachelor ? 180 : 90,
    },
    modules,
  };
}

/**
 * Removes any cycles from prerequisite lists so the graph is guaranteed to be a DAG
 */
function removePrerequisiteCycles(modules: Module[]): void {
  const modMap = new Map<string, Module>();
  for (const m of modules) modMap.set(m.id, m);

  const visited = new Set<string>();
  const inStack = new Set<string>();

  function dfs(id: string): void {
    visited.add(id);
    inStack.add(id);
    const mod = modMap.get(id);
    if (mod && mod.prerequisites) {
      mod.prerequisites.hard = (mod.prerequisites.hard || []).filter((prereqId) => {
        if (prereqId === id || inStack.has(prereqId)) return false;
        if (!visited.has(prereqId) && modMap.has(prereqId)) {
          dfs(prereqId);
        }
        return true;
      });
      mod.prerequisites.recommended = (mod.prerequisites.recommended || []).filter((prereqId) => {
        if (prereqId === id || inStack.has(prereqId)) return false;
        if (!visited.has(prereqId) && modMap.has(prereqId)) {
          dfs(prereqId);
        }
        return true;
      });
    }
    inStack.delete(id);
  }

  for (const m of modules) {
    if (!visited.has(m.id)) {
      dfs(m.id);
    }
  }
}

/**
 * Normalizes dataset to conform strictly to CurriculumDataset interface
 * and enriches prerequisites, descriptions, profiles, careers, and quality metrics.
 */
function normalizeCurriculumDataset(
  parsed: any,
  fileName: string,
  meta?: { extractionTimeMs?: number; modelUsed?: string; cached?: boolean }
): CurriculumDataset {
  const combinedContext = `${fileName} ${JSON.stringify(parsed.program || "")} ${JSON.stringify(parsed.modules?.slice(0, 12) || "")}`;

  const isBachelorFile =
    fileName.toLowerCase().includes("bachelor") ||
    fileName.toLowerCase().includes("b.sc") ||
    fileName.toLowerCase().includes("b.eng") ||
    fileName.toLowerCase().includes("b.a") ||
    String(parsed.program?.degree || "").toLowerCase().includes("bachelor") ||
    String(parsed.program?.degree || "").toLowerCase().includes("b.sc") ||
    String(parsed.program?.degree || "").toLowerCase().includes("b.eng") ||
    Number(parsed.program?.total_credits) >= 150 ||
    Number(parsed.program?.standard_semesters) >= 6;

  const inferred = inferDegreeAndFaculty(combinedContext, isBachelorFile);
  const rawUni = String(parsed.program?.university || "").trim();
  const isPlaceholderUni =
    !rawUni ||
    rawUni.toLowerCase().includes("official university") ||
    rawUni.toLowerCase().includes("university name") ||
    rawUni.toLowerCase().includes("üniversite") ||
    rawUni.toLowerCase().includes("staatliche universität");

  const detectedUni = !isPlaceholderUni
    ? rawUni
    : inferUniversity(combinedContext, "Technische Universität");

  const rawFaculty = String(parsed.program?.faculty || "").trim();
  const isPlaceholderFaculty =
    !rawFaculty ||
    rawFaculty.toLowerCase().includes("faculty name") ||
    rawFaculty.toLowerCase().includes("official faculty") ||
    rawFaculty.toLowerCase().includes("fakültesi");

  const rawDegree = String(parsed.program?.degree || "").trim();
  const isPlaceholderDegree =
    !rawDegree ||
    rawDegree.toLowerCase().includes("degree name") ||
    rawDegree.toLowerCase().includes("full degree");

  const detectedTotalCredits =
    Number(parsed.program?.total_credits) > 0
      ? Number(parsed.program.total_credits)
      : isBachelorFile
      ? 180
      : 90;

  const detectedSemesters =
    Number(parsed.program?.standard_semesters) >= 2
      ? Number(parsed.program.standard_semesters)
      : isBachelorFile
      ? detectedTotalCredits >= 210
        ? 7
        : 6
      : detectedTotalCredits >= 120
      ? 4
      : 3;

  const program: ProgramInfo = {
    university: detectedUni,
    faculty: !isPlaceholderFaculty ? rawFaculty : inferred.faculty,
    degree: !isPlaceholderDegree ? rawDegree : inferred.degree,
    version: parsed.program?.version || "PO 2024/25",
    version_date: parsed.program?.version_date || "Aktuelle Fassung",
    standard_semesters: detectedSemesters,
    total_credits: detectedTotalCredits,
    general_rule_wahlkat_b:
      parsed.program?.general_rule_wahlkat_b &&
      parsed.program.general_rule_wahlkat_b !== "Seçmeli ders kataloğu"
        ? parsed.program.general_rule_wahlkat_b
        : "Freie Modulwahl aus den Vertiefungs- und Wahlpflichtkatalogen gemäß Prüfungsordnung.",
  };

  const rawModules: any[] = Array.isArray(parsed.modules) ? parsed.modules : [];
  const rawCoreMandatory: any[] = Array.isArray(parsed.core_mandatory) ? parsed.core_mandatory : [];
  const allRawModules = [...rawCoreMandatory, ...rawModules];

  // Build resilient lookup maps for prerequisite ID resolution (exact ID, normalized title, Roman numerals)
  const rawIdSet = new Set<string>();
  const lowerIdToCanonicalId = new Map<string, string>();
  const titleToIdMap = new Map<string, string>();
  const normTitleToIdMap = new Map<string, string>();

  allRawModules.forEach((m, idx) => {
    const id = m.id ? String(m.id).trim() : `MOD-${idx + 1}`;
    rawIdSet.add(id);
    lowerIdToCanonicalId.set(id.toLowerCase(), id);
    if (m.title) {
      const tLower = String(m.title).trim().toLowerCase();
      titleToIdMap.set(tLower, id);
      normTitleToIdMap.set(normalizeTitleForMatching(String(m.title)), id);
    }
  });

  const resolvePrereq = (req: string): string => {
    const trimmed = String(req || "").trim();
    if (!trimmed || trimmed.toLowerCase() === "keine" || trimmed.toLowerCase() === "none") return "";
    if (rawIdSet.has(trimmed)) return trimmed;

    const lower = trimmed.toLowerCase();
    if (lowerIdToCanonicalId.has(lower)) return lowerIdToCanonicalId.get(lower)!;
    if (titleToIdMap.has(lower)) return titleToIdMap.get(lower)!;

    const normReq = normalizeTitleForMatching(trimmed);
    if (normTitleToIdMap.has(normReq)) return normTitleToIdMap.get(normReq)!;

    // Check if the string starts with a known ID (e.g. "MB-101: Höhere Mathematik I")
    for (const [idLower, canonicalId] of lowerIdToCanonicalId.entries()) {
      if (idLower.length >= 3 && (lower.startsWith(idLower + " ") || lower.startsWith(idLower + ":") || lower.includes(`(${idLower})`))) {
        return canonicalId;
      }
    }

    // Substring match against normalized titles
    for (const [normTitle, id] of normTitleToIdMap.entries()) {
      if (normTitle.length >= 5 && normReq.length >= 5 && (normReq.includes(normTitle) || normTitle.includes(normReq))) {
        return id;
      }
    }
    return "";
  };

  const normalizeSingleModule = (m: any, idx: number, isCore = false): Module => {
    const id = m.id ? String(m.id).trim() : isCore ? `CORE-${idx + 1}` : `MOD-${idx + 1}`;
    const title = m.title ? String(m.title).trim() : `Modul ${idx + 1}`;
    const credits = Number(m.credits) > 0 ? Number(m.credits) : 5;
    const rawTurnus = String(m.turnus || "").trim();
    const turnus: "SoSe" | "WiSe" | "WiSe+SoSe" =
      rawTurnus === "SoSe" || rawTurnus.toLowerCase().includes("sommer")
        ? "SoSe"
        : rawTurnus === "WiSe" || rawTurnus.toLowerCase().includes("winter")
        ? "WiSe"
        : "WiSe+SoSe";

    const sem =
      Number(m.semester_recommended) >= 1 && Number(m.semester_recommended) <= program.standard_semesters
        ? Math.round(Number(m.semester_recommended))
        : (idx % program.standard_semesters) + 1;

    const hardPrereqs: string[] = Array.from(
      new Set<string>(
        (Array.isArray(m.prerequisites?.hard) ? m.prerequisites.hard : [])
          .map(resolvePrereq)
          .filter((p: string) => Boolean(p) && p !== id)
      )
    );

    const recPrereqs: string[] = Array.from(
      new Set<string>(
        (Array.isArray(m.prerequisites?.recommended) ? m.prerequisites.recommended : [])
          .map(resolvePrereq)
          .filter((p: string) => Boolean(p) && p !== id && !hardPrereqs.includes(p))
      )
    );

    // Clean responsible name (avoid double "Prof. Prof." or Turkish placeholders)
    let responsible = String(m.responsible || "").trim();
    if (!responsible || responsible === "Dozententeam") {
      responsible = "Modulbeauftragte/r der Fakultät";
    }

    // Clean exam object
    const examObj =
      typeof m.exam === "string"
        ? { type: "Modulprüfung", details: m.exam }
        : {
            type: m.exam?.type || "Klausur / Modulprüfung",
            details: m.exam?.details || "Prüfungsleistung gemäß aktueller Prüfungsordnung",
          };

    // Authentic academic fallback for content & competencies (never hardcoded Turkish on German/English modules)
    const isEnglish =
      String(m.language || "").toLowerCase().includes("engl") ||
      /\b(introduction|advanced|systems|engineering|science|management|analysis)\b/i.test(title);

    const rawContent = String(m.content || "").trim();
    const hasPlaceholderContent =
      !rawContent || rawContent.includes("dersi teorik ve uygulamalı mühendislik ilkeleri");
    const content = !hasPlaceholderContent
      ? rawContent
      : isEnglish
      ? `Core concepts, theoretical foundations, and applied methodologies in ${title}.`
      : `Fundierte theoretische Grundlagen, Methodenkompetenz und praxisnahe Anwendungen im Bereich ${title}.`;

    const rawComp = String(m.competencies || "").trim();
    const hasPlaceholderComp =
      !rawComp || rawComp.includes("Mühendislik metodolojisi ve problem çözme yetkinliği");
    const competencies = !hasPlaceholderComp
      ? rawComp
      : isEnglish
      ? `Students are able to analyze complex problems in ${title} and apply systematic domain methods.`
      : `Die Studierenden beherrschen die zentralen Fachmethoden in ${title} und können komplexe Fragestellungen selbstständig analysieren und lösen.`;

    const tags =
      Array.isArray(m.career_tags) && m.career_tags.length > 0
        ? m.career_tags.map((t: any) => String(t).trim()).filter(Boolean)
        : title
            .split(/[\s,&/()-]+/)
            .filter((w) => w.length >= 4)
            .slice(0, 3);

    const rawPrereqText =
      m.prerequisites?.raw && String(m.prerequisites.raw).trim() !== ""
        ? String(m.prerequisites.raw).trim()
        : hardPrereqs.length > 0
        ? `Verpflichtend: ${hardPrereqs.join(", ")}`
        : recPrereqs.length > 0
        ? `Empfohlen: ${recPrereqs.join(", ")}`
        : "Keine formalen Voraussetzungen";

    return {
      id,
      title,
      credits,
      turnus,
      language: m.language || (isEnglish ? "Englisch" : "Deutsch"),
      responsible,
      faculty: m.faculty || program.faculty,
      teaching_format: m.teaching_format || "Vorlesung + Übung",
      sws: Number(m.sws) > 0 ? Number(m.sws) : Math.max(2, Math.round(credits * 0.75)),
      semester_recommended: sem,
      workload_hours: m.workload_hours || {
        total: credits * 30,
        presence: Math.round(credits * 10),
        self_study: Math.round(credits * 20),
      },
      exam: examObj,
      prerequisites: {
        hard: hardPrereqs,
        recommended: recPrereqs,
        raw: rawPrereqText,
      },
      verwendbarkeit: typeof m.verwendbarkeit === "object" && m.verwendbarkeit ? m.verwendbarkeit : {},
      content,
      competencies,
      career_tags: tags.length > 0 ? tags : ["Fachkompetenz", "Methodik"],
    };
  };

  // Deduplicate modules by ID
  const seenIds = new Set<string>();
  const normalizedModules: Module[] = [];
  for (let i = 0; i < rawModules.length; i++) {
    const norm = normalizeSingleModule(rawModules[i], i, false);
    if (!seenIds.has(norm.id)) {
      seenIds.add(norm.id);
      normalizedModules.push(norm);
    }
  }

  // Ensure Core Mandatory / Thesis exists
  const coreMandatory: Module[] = [];
  for (let i = 0; i < rawCoreMandatory.length; i++) {
    const norm = normalizeSingleModule(rawCoreMandatory[i], i, true);
    if (!seenIds.has(norm.id)) {
      seenIds.add(norm.id);
      coreMandatory.push(norm);
    }
  }

  // Check if a Thesis exists in either coreMandatory or normalizedModules
  const hasThesis = [...coreMandatory, ...normalizedModules].some(
    (m) =>
      m.id.toLowerCase().includes("thesis") ||
      m.title.toLowerCase().includes("bachelorarbeit") ||
      m.title.toLowerCase().includes("masterarbeit") ||
      m.title.toLowerCase().includes("thesis") ||
      m.title.toLowerCase().includes("abschlussarbeit")
  );

  if (!hasThesis) {
    const thesisCredits = isBachelorFile ? 12 : 30;
    coreMandatory.push({
      id: isBachelorFile ? "BA-THESIS" : "MA-THESIS",
      title: isBachelorFile ? "Bachelorarbeit & Kolloquium" : "Masterarbeit & Kolloquium",
      credits: thesisCredits,
      turnus: "WiSe+SoSe",
      language: "Deutsch/Englisch",
      responsible: "Prüfungsausschuss / Betreuende Professur",
      faculty: program.faculty,
      teaching_format: "Abschlussarbeit",
      sws: 0,
      semester_recommended: program.standard_semesters,
      workload_hours: {
        total: thesisCredits * 30,
        presence: 0,
        self_study: thesisCredits * 30,
      },
      exam: { type: "Abschlussarbeit", details: "Schriftliche Abschlussarbeit & Kolloquium" },
      prerequisites: { hard: [], recommended: [], raw: "Mindest-ECTS gemäß Prüfungsordnung" },
      verwendbarkeit: {},
      content: "Selbstständige wissenschaftliche Bearbeitung einer fachspezifischen Forschungs- oder Entwicklungsaufgabe.",
      competencies: "Fähigkeit zur wissenschaftlich fundierten Problemlösung, Dokumentation und Verteidigung.",
      career_tags: ["Thesis", "Research", "Project Management"],
    });
  }

  // --- INTELLIGENT SEQUENTIAL PREREQUISITE INFERENCE ---
  // Automatically link sequential modules (e.g. "Höhere Mathematik I" -> "Höhere Mathematik II")
  const allCombinedModules = [...coreMandatory, ...normalizedModules];
  const stemGroups = new Map<string, Array<{ mod: Module; seq: number }>>();

  for (const mod of allCombinedModules) {
    const parsedSeq = parseSequentialModuleTitle(mod.title);
    if (parsedSeq) {
      if (!stemGroups.has(parsedSeq.stem)) {
        stemGroups.set(parsedSeq.stem, []);
      }
      stemGroups.get(parsedSeq.stem)!.push({ mod, seq: parsedSeq.seq });
    }
  }

  let inferredSequentialCount = 0;
  for (const group of stemGroups.values()) {
    if (group.length < 2) continue;
    group.sort((a, b) => a.seq - b.seq);
    for (let i = 1; i < group.length; i++) {
      const prev = group[i - 1];
      const curr = group[i];
      if (prev.seq < curr.seq && prev.mod.id !== curr.mod.id) {
        const alreadyLinked =
          curr.mod.prerequisites.hard.includes(prev.mod.id) ||
          curr.mod.prerequisites.recommended.includes(prev.mod.id);

        if (!alreadyLinked) {
          curr.mod.prerequisites.recommended.push(prev.mod.id);
          if (curr.mod.prerequisites.raw === "Keine formalen Voraussetzungen") {
            curr.mod.prerequisites.raw = `Aufbauend auf ${prev.mod.title} (${prev.mod.id})`;
          }
          inferredSequentialCount++;
        }
        // Ensure recommended semester ordering makes sense
        const prevSem = Number(prev.mod.semester_recommended) || 1;
        const currSem = Number(curr.mod.semester_recommended) || 1;
        if (currSem <= prevSem && prevSem < program.standard_semesters) {
          curr.mod.semester_recommended = prevSem + 1;
        }
      }
    }
  }

  // Ensure DAG acyclicity
  removePrerequisiteCycles(allCombinedModules);

  // Profiles normalization (field-tailored fallback if document has fewer than 2 profiles)
  const profiles: Record<string, Profile> = {};
  if (parsed.profiles && typeof parsed.profiles === "object" && Object.keys(parsed.profiles).length >= 1) {
    for (const [pName, pVal] of Object.entries(parsed.profiles)) {
      const p = pVal as any;
      const validMandatoryIds = (Array.isArray(p?.mandatory_module_ids) ? p.mandatory_module_ids : [])
        .map((id: string) => resolvePrereq(id) || String(id).trim())
        .filter((id: string) => seenIds.has(id));

      profiles[pName] = {
        description: p?.description || `${pName} Schwerpunktprofil (${program.degree})`,
        requirements: p?.requirements || { Pflicht: 30, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
        available_lp: p?.available_lp || { "Wahlkatalog A": 45, "Wahlkatalog B": 45 },
        mandatory_module_ids: validMandatoryIds,
      };
    }
  }

  if (Object.keys(profiles).length === 0) {
    const specializationTracksByDiscipline: Record<string, string[]> = {
      cs: [
        "Software Engineering & Cloud Architecture",
        "Data Science & Artificial Intelligence",
        "Cybersecurity & Distributed Systems",
      ],
      ee: [
        "Automatisierungstechnik & Robotik",
        "Leistungselektronik & Smart Grid",
        "Eingebettete Systeme & Mikroelektronik",
      ],
      me: [
        "IT in Produktion und Logistik",
        "Konstruktion, CAE & Leichtbau",
        "Mechatronik & Robotik",
      ],
      industrial_engineering: [
        "Digitale Fabrik & Supply Chain",
        "Strategisches Technologiemanagement",
        "Data-Driven Operations & Finance",
      ],
      business_econ: [
        "Corporate Finance, Accounting & Taxation",
        "Strategy, Management & Marketing",
        "Business Analytics & Information Systems",
      ],
      natural_sciences: [
        "Computational Science & Modellierung",
        "Experimentelle Forschung & Analytik",
        "Angewandte Technologieentwicklung",
      ],
      civil: [
        "Digital Construction & BIM",
        "Konstruktiver Ingenieurbau & Tragwerke",
        "Nachhaltiges Bauen & Umwelttechnik",
      ],
    };

    const tracks = specializationTracksByDiscipline[inferred.discipline] || [
      "Schwerpunkt Systementwicklung & Methodik",
      "Schwerpunkt Angewandte Forschung",
      "Schwerpunkt Digitalisierung & Management",
    ];

    // Identify foundational mandatory courses (semesters 1-2 or explicit Pflicht)
    const foundationIds = normalizedModules
      .filter((m) => Number(m.semester_recommended) <= 2 && Object.values(m.verwendbarkeit).some((v) => v.includes("Pflicht")))
      .map((m) => m.id);

    tracks.forEach((trackName, tIdx) => {
      const trackMandatory =
        foundationIds.length > 0
          ? foundationIds
          : normalizedModules.slice(tIdx * 2, tIdx * 2 + 2).map((m) => m.id);

      profiles[trackName] = {
        description: `${trackName} – Vertiefungsrichtung im Studiengang ${program.degree}`,
        requirements: { Pflicht: 30, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
        available_lp: { "Wahlkatalog A": 45, "Wahlkatalog B": 45 },
        mandatory_module_ids: trackMandatory,
      };
    });
  }

  // Ensure every module has valid verwendbarkeit mappings across active profiles
  const profileNames = Object.keys(profiles);
  normalizedModules.forEach((m, mIdx) => {
    const existingKeys = Object.keys(m.verwendbarkeit || {}).filter((k) => profileNames.includes(k));
    if (existingKeys.length === 0) {
      const assignedProfile = profileNames[mIdx % profileNames.length];
      const secondProfile = profileNames[(mIdx + 1) % profileNames.length];
      const isFoundation = Number(m.semester_recommended) <= (isBachelorFile ? 3 : 1);

      if (isFoundation) {
        const allProfMap: Record<string, string> = {};
        for (const pName of profileNames) {
          allProfMap[pName] = "Pflicht";
        }
        m.verwendbarkeit = allProfMap;
      } else {
        m.verwendbarkeit = {
          [assignedProfile]: "Wahlkatalog A",
          [secondProfile]: "Wahlkatalog B",
        };
      }
    }
  });

  // Careers normalization & enrichment
  let normalizedCareers: CareerTarget[] = [];
  const generatedFallbackCareers = generateDepartmentCareers(program, profiles, normalizedModules);

  if (Array.isArray(parsed.careers) && parsed.careers.length > 0) {
    normalizedCareers = parsed.careers.map((c: any, idx: number) => {
      const fallbackTemplate = generatedFallbackCareers[idx % generatedFallbackCareers.length];
      const validPriorityMods = (Array.isArray(c.priority_modules) ? c.priority_modules : [])
        .map((id: string) => resolvePrereq(id) || String(id).trim())
        .filter((id: string) => seenIds.has(id));

      return {
        id: c.id ? String(c.id).trim() : `career_${idx + 1}`,
        title: c.title ? String(c.title).trim() : fallbackTemplate?.title || `Karrierepfad ${idx + 1}`,
        description:
          c.description ? String(c.description).trim() : fallbackTemplate?.description || "Spezialisiertes Berufsbild im europäischen Technologiesektor.",
        recommended_profiles:
          Array.isArray(c.recommended_profiles) && c.recommended_profiles.some((p: string) => profileNames.includes(p))
            ? c.recommended_profiles.filter((p: string) => profileNames.includes(p))
            : profileNames.slice(0, 2),
        target_skills:
          Array.isArray(c.target_skills) && c.target_skills.length >= 3
            ? c.target_skills
            : fallbackTemplate?.target_skills || ["Systemanalyse", "Projektmanagement", "Methodenkompetenz"],
        priority_modules:
          validPriorityMods.length >= 2
            ? validPriorityMods
            : fallbackTemplate?.priority_modules || normalizedModules.slice(0, 5).map((m) => m.id),
        market_demand_level: c.market_demand_level || fallbackTemplate?.market_demand_level || "Very High",
        salary_range_dach: c.salary_range_dach || fallbackTemplate?.salary_range_dach || "€58.000 - €75.000 / Jahr",
        hiring_locations:
          Array.isArray(c.hiring_locations) && c.hiring_locations.length > 0
            ? c.hiring_locations
            : fallbackTemplate?.hiring_locations || ["München", "Stuttgart", "Berlin", "Zürich"],
        top_certifications:
          Array.isArray(c.top_certifications) && c.top_certifications.length > 0
            ? c.top_certifications
            : fallbackTemplate?.top_certifications || ["Six Sigma Green Belt", "Scrum Master (PSM I)"],
      };
    });
  }

  if (normalizedCareers.length < 3) {
    for (const fc of generatedFallbackCareers) {
      if (!normalizedCareers.some((nc) => nc.id === fc.id)) {
        normalizedCareers.push(fc);
      }
      if (normalizedCareers.length >= 5) break;
    }
  }

  // --- COMPUTE EXTRACTION QUALITY & AUDIT REPORT ---
  let hardPrereqCount = 0;
  let recommendedPrereqCount = 0;
  const semestersSet = new Set<number>();

  for (const m of allCombinedModules) {
    hardPrereqCount += m.prerequisites.hard.length;
    recommendedPrereqCount += m.prerequisites.recommended.length;
    const s = Number(m.semester_recommended);
    if (s >= 1 && s <= program.standard_semesters) {
      semestersSet.add(s);
    }
  }

  const mandatoryIdsUnion = new Set<string>(coreMandatory.map((m) => m.id));
  for (const p of Object.values(profiles)) {
    for (const id of p.mandatory_module_ids || []) mandatoryIdsUnion.add(id);
  }
  for (const m of normalizedModules) {
    if (Object.values(m.verwendbarkeit).some((v) => v.toLowerCase().includes("pflicht"))) {
      mandatoryIdsUnion.add(m.id);
    }
  }

  const totalExtracted = allCombinedModules.length;
  const mandatoryCount = mandatoryIdsUnion.size;
  const electiveCount = Math.max(0, totalExtracted - mandatoryCount);
  const prerequisiteEdgesCount = hardPrereqCount + recommendedPrereqCount;

  // Calculate confidence score (0..99)
  let confidenceScore = 72;
  if (totalExtracted >= 20) confidenceScore += 10;
  else if (totalExtracted >= 10) confidenceScore += 5;
  if (prerequisiteEdgesCount >= 4) confidenceScore += 6;
  if (semestersSet.size >= Math.min(3, program.standard_semesters)) confidenceScore += 5;
  if (!isPlaceholderUni) confidenceScore += 4;
  if (!isPlaceholderDegree) confidenceScore += 2;
  confidenceScore = Math.min(99, confidenceScore);

  const highlights: string[] = [
    `${program.university} • ${program.degree} (${program.total_credits} ECTS, ${program.standard_semesters} Semester)`,
    `${totalExtracted} Module extrahiert (${mandatoryCount} Pflicht / Kern, ${electiveCount} Wahlpflicht)`,
    `${prerequisiteEdgesCount} Voraussetzungsketten kartiert (${hardPrereqCount} Pflicht, ${recommendedPrereqCount} empfohlen)`,
    `${profileNames.length} Schwerpunktprofile & ${normalizedCareers.length} DACH-Karrierepfade verknüpft`,
  ];

  const warnings: string[] = [];
  if (totalExtracted < 10) {
    warnings.push("Wenige Module im Dokument erkannt – möglicherweise nur ein Teilauszug des Modulhandbuchs.");
  }

  const qualityReport: ExtractionQualityReport = {
    confidenceScore,
    totalModulesExtracted: totalExtracted,
    mandatoryCount,
    electiveCount,
    prerequisiteEdgesCount,
    hardPrereqCount,
    recommendedPrereqCount,
    inferredSequentialCount,
    profilesDetectedCount: profileNames.length,
    careersGeneratedCount: normalizedCareers.length,
    semestersCovered: Array.from(semestersSet).sort((a, b) => a - b),
    extractionTimeMs: meta?.extractionTimeMs,
    modelUsed: meta?.modelUsed,
    cached: meta?.cached,
    fileName,
    analyzedAt: new Date().toISOString(),
    highlights,
    warnings,
  };

  return {
    program,
    profiles,
    core_mandatory: coreMandatory,
    modules: normalizedModules,
    careers: normalizedCareers,
    qualityReport,
  };
}

/**
 * Self-healing resilient JSON parsing for curriculum LLM outputs
 */
function safeParseCurriculumJson(
  rawContent: string,
  fileName: string,
  meta?: { extractionTimeMs?: number; modelUsed?: string; cached?: boolean }
): CurriculumDataset {
  let text = rawContent.trim();

  // 1. Strip markdown fences if present
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)(?:```|$)/);
  if (fenceMatch && fenceMatch[1]) {
    text = fenceMatch[1].trim();
  }

  // 2. Locate the first '{'
  const firstBrace = text.indexOf("{");
  if (firstBrace !== -1) {
    text = text.slice(firstBrace);
  }

  let parsed: any = null;

  // Attempt 1: Direct JSON parse
  try {
    parsed = JSON.parse(text);
  } catch {
    // Attempt 2: Remove trailing commas before } or ]
    try {
      const withoutTrailingCommas = text.replace(/,(\s*[}\]])/g, "$1");
      parsed = JSON.parse(withoutTrailingCommas);
    } catch {
      // Attempt 3: Truncation self-healing repair
      console.warn("[analyze] Standart JSON ayrıştırma başarısız oldu, otomatik onarım deneniyor...");

      const lastCloseBrace = text.lastIndexOf("}");
      if (lastCloseBrace > 0) {
        let candidate = text.slice(0, lastCloseBrace + 1);

        let openBraces = 0;
        let openBrackets = 0;
        let inString = false;
        let escape = false;

        for (let i = 0; i < candidate.length; i++) {
          const ch = candidate[i];
          if (escape) {
            escape = false;
            continue;
          }
          if (ch === "\\") {
            escape = true;
            continue;
          }
          if (ch === '"') {
            inString = !inString;
            continue;
          }
          if (!inString) {
            if (ch === "{") openBraces++;
            else if (ch === "}") openBraces--;
            else if (ch === "[") openBrackets++;
            else if (ch === "]") openBrackets--;
          }
        }

        if (inString) candidate += '"';

        while (openBrackets > 0) {
          candidate += "\n]";
          openBrackets--;
        }
        while (openBraces > 0) {
          candidate += "\n}";
          openBraces--;
        }

        candidate = candidate.replace(/,(\s*[}\]])/g, "$1");

        try {
          parsed = JSON.parse(candidate);
          console.log(`[analyze] Truncation basariyla onarildi! Kurtarilan modul: ${parsed.modules?.length || 0}`);
        } catch {
          console.warn("[analyze] Bracket onarımı yetersiz kaldı, regex modul ayıklayıcı çalıştırılıyor...");
          parsed = extractModulesViaRegex(text, fileName);
        }
      } else {
        parsed = extractModulesViaRegex(text, fileName);
      }
    }
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Müfredat JSON verisi geçerli bir nesneye dönüştürülemedi.");
  }

  return normalizeCurriculumDataset(parsed, fileName, meta);
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  try {
    let fileBuffer: Buffer | null = null;
    let mimeType = "application/pdf";
    let fileName = "Modulhandbuch.pdf";

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") as File | null;
      if (!file) {
        return NextResponse.json(
          { error: "Yüklenecek dosya bulunamadı." },
          { status: 400 }
        );
      }

      fileName = file.name;
      mimeType = file.type || "application/pdf";
      const arrayBuf = await file.arrayBuffer();
      fileBuffer = Buffer.from(arrayBuf);
    } else {
      const body = await request.json();
      if (body.fileBase64) {
        fileBuffer = Buffer.from(body.fileBase64, "base64");
        mimeType = body.mimeType || "application/pdf";
        fileName = body.fileName || fileName;
      }
    }

    if (!fileBuffer || fileBuffer.length === 0) {
      return NextResponse.json(
        { error: "Dosya verisi boş veya okunamadı." },
        { status: 400 }
      );
    }

    // 1. Direct JSON Curriculum File Support (Instant 0ms parsing without LLM)
    if (fileName.toLowerCase().endsWith(".json") || mimeType.includes("json")) {
      const rawJsonText = fileBuffer.toString("utf-8");
      const dataset = safeParseCurriculumJson(rawJsonText, fileName, {
        extractionTimeMs: Date.now() - startTime,
        modelUsed: "json-direct-parser",
        cached: false,
      });
      return NextResponse.json({
        success: true,
        modelUsed: "json-direct-parser",
        cached: false,
        fileName,
        dataset,
      });
    }

    // 2. Check SHA-256 Content Hash Cache for instant repeat PDF scans (< 20ms)
    const fileHash = crypto.createHash("sha256").update(fileBuffer).digest("hex");
    const cachedHit = getCachedAnalysis(fileHash);
    if (cachedHit) {
      console.log(`[analyze] Önbellek isabeti (Cache Hit): ${fileName} (${fileHash.slice(0, 10)})`);
      const cachedDataset: CurriculumDataset = {
        ...cachedHit.dataset,
        qualityReport: cachedHit.dataset.qualityReport
          ? {
              ...cachedHit.dataset.qualityReport,
              cached: true,
              extractionTimeMs: Date.now() - startTime,
              fileName,
            }
          : undefined,
      };
      return NextResponse.json({
        success: true,
        modelUsed: cachedHit.modelUsed,
        cached: true,
        fileName,
        dataset: cachedDataset,
      });
    }

    const apiKey =
      request.headers.get("x-gemini-api-key") ||
      process.env.GEMINI_API_KEY ||
      "";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API anahtarı bulunamadı. Lütfen .env.local dosyasına GEMINI_API_KEY ekleyin.",
        },
        { status: 400 }
      );
    }

    console.log(`[analyze] Dosya alindi: ${fileName} (${(fileBuffer.length / (1024 * 1024)).toFixed(2)} MB)`);

    // Prepare content parts for Gemini
    let contentPart: any = null;

    if (fileBuffer.length > 12 * 1024 * 1024) {
      // Large file (>12MB): Upload to Gemini Files API
      console.log(`[analyze] Buyuk dosya tespit edildi, Google File API'ye yukleniyor...`);
      const fileUri = await uploadToGeminiFilesApi(fileBuffer, mimeType, apiKey);
      console.log(`[analyze] Google File API yukleme basarili: ${fileUri}`);
      contentPart = {
        fileData: {
          fileUri,
          mimeType,
        },
      };
    } else {
      // Small/medium file (<=12MB): Use inlineData for fastest single-roundtrip processing
      contentPart = {
        inlineData: {
          mimeType,
          data: fileBuffer.toString("base64"),
        },
      };
    }

    // Attempt generation with preferred models
    let lastError: any = null;
    let extractedDataset: CurriculumDataset | null = null;
    let successfulModel = "";

    for (const model of PREFERRED_MODELS) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 95000);

      try {
        console.log(`[analyze] Model deneniyor: ${model}`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const generationConfig: Record<string, any> = {
          temperature: 0.1,
          responseMimeType: "application/json",
          maxOutputTokens: 32768,
        };

        // Disable hidden thinking delay on Gemini 2.5 Flash for 2x-3x faster JSON extraction
        if (model.includes("2.5")) {
          generationConfig.thinkingConfig = {
            thinkingBudget: 0,
          };
        }

        const payload = {
          contents: [
            {
              role: "user",
              parts: [
                { text: CURRICULUM_EXTRACTION_PROMPT },
                contentPart,
              ],
            },
          ],
          generationConfig,
        };

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errText = await response.text();
          console.warn(`[analyze] Model ${model} basarisiz (${response.status}):`, errText);
          lastError = new Error(`Model ${model} hatası (${response.status}): ${errText}`);
          continue;
        }

        const data = await response.json();
        const candidate = data.candidates?.[0];
        const parts = candidate?.content?.parts || [];
        // Find the text part (skipping any thought parts if present)
        const textPart = parts.find((p: any) => typeof p.text === "string" && !p.thought) || parts[0];
        const rawContent = textPart?.text;

        if (!rawContent) {
          lastError = new Error(`Model ${model} bos yanit dondu`);
          continue;
        }

        const elapsedMs = Date.now() - startTime;
        const parsed = safeParseCurriculumJson(rawContent, fileName, {
          extractionTimeMs: elapsedMs,
          modelUsed: model,
          cached: false,
        });

        if (!parsed.program || !parsed.modules || parsed.modules.length === 0) {
          lastError = new Error(`Model ${model} geçerli modül listesi üretemedi`);
          continue;
        }

        extractedDataset = parsed;
        successfulModel = model;
        setCachedAnalysis(fileHash, parsed, model);
        console.log(
          `[analyze] Basarili! Model: ${model}, Modul Sayisi: ${parsed.modules.length}, Sure: ${elapsedMs}ms`
        );
        break;
      } catch (err: any) {
        clearTimeout(timeoutId);
        console.error(`[analyze] Model ${model} istisna:`, err);
        lastError = err;
      }
    }

    if (!extractedDataset) {
      return NextResponse.json(
        {
          error: `Gemini analizi başarısız oldu: ${lastError?.message || "Bilinmeyen hata"}`,
          details: lastError?.toString(),
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      modelUsed: successfulModel,
      cached: false,
      fileName,
      dataset: extractedDataset,
    });
  } catch (error: any) {
    console.error("API /api/analyze error:", error);
    return NextResponse.json(
      { error: "Sunucu hatası: " + (error?.message || "Bilinmeyen hata") },
      { status: 500 }
    );
  }
}
