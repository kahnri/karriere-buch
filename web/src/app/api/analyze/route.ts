import { NextRequest, NextResponse } from "next/server";
import { CurriculumDataset, Module, ProgramInfo, Profile, CareerTarget } from "@/types/curriculum";
import { generateDepartmentCareers } from "@/utils/careerGenerator";

export const maxDuration = 120; // 2 minutes max execution time for large PDFs

// Primary and fallback models (token-efficient, high quality, active in 2026)
const PREFERRED_MODELS = [
  process.env.GEMINI_MODEL || "gemini-3.5-flash",
  "gemini-3.5-flash",
  "gemini-3.7-flash",
  "gemini-3-flash-preview",
  "gemini-flash-latest",
];

const CURRICULUM_EXTRACTION_PROMPT = `
You are an expert academic curriculum parsing engine for European Bologna/ECTS university Modulhandbuch documents.
Extract the complete curriculum dataset from the provided document.

Return a strictly valid JSON object conforming to this schema:
{
  "program": {
    "university": "University Name",
    "faculty": "Faculty Name",
    "degree": "e.g. B.Sc. Maschinenbau or M.Sc. Maschinenbau",
    "standard_semesters": number, // 6 or 7 for Bachelor; 3 or 4 for Master
    "total_credits": number // 180 or 210 for Bachelor; 90 or 120 for Master
  },
  "profiles": {
    "[Profile Name]": {
      "description": "Short profile summary",
      "requirements": { "Pflicht": 30, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
      "mandatory_module_ids": ["MODULE_ID"]
    }
  },
  "core_mandatory": [
    {
      "id": "THESIS",
      "title": "Bachelorarbeit oder Masterarbeit",
      "credits": 12,
      "turnus": "WiSe+SoSe",
      "semester_recommended": 6
    }
  ],
  "modules": [
    {
      "id": "MODULE_ID",
      "title": "Module Title",
      "credits": 5.0,
      "turnus": "WiSe" | "SoSe" | "WiSe+SoSe",
      "semester_recommended": 1,
      "prerequisites": { "hard": ["REQ_MODULE_ID"] },
      "career_tags": ["Tag1", "Tag2"],
      "verwendbarkeit": { "[Profile Name]": "Wahlkatalog A" | "Wahlkatalog B" | "Pflicht" }
    }
  ],
  "careers": [
    {
      "id": "slug_id",
      "title": "Target Career Title in European Industry",
      "description": "Overview of this role in industry",
      "recommended_profiles": ["Profile Name"],
      "target_skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"],
      "priority_modules": ["MODULE_ID_1", "MODULE_ID_2"]
    }
  ]
}

Important Rules:
1. DETECT DEGREE & SEMESTERS ACCURATELY:
   - For Bachelor: standard_semesters is 6 (or 7), total_credits is 180 (or 210). Assign modules across semesters 1..6 according to the Studienverlaufsplan. Bachelor thesis goes in final semester.
   - For Master: standard_semesters is 3 or 4, total_credits is 90 or 120. Master thesis goes in final semester.
2. COMPLETE COVERAGE (DO NOT STOP EARLY):
   - Extract ALL unique modules from the Studienverlaufsplan / Modultabelle / Modulübersicht (typically 30-50 modules for Bachelor, 18-25 for Master).
   - Ensure every semester 1, 2, 3, 4, 5, 6 has its modules assigned to 'semester_recommended'. No semester should be left empty!
3. Keep module definitions concise so the entire curriculum fits cleanly.
4. Correctly extract prerequisite codes where specified.
5. FIELD-SPECIFIC CAREERS (4 to 6): Synthesize realistic, in-demand industry roles for this major in Germany/Europe, linking relevant extracted module IDs in 'priority_modules'.
6. Output ONLY raw JSON without markdown fences.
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
      prerequisites: { hard: [], recommended: [], raw: "" },
      career_tags: ["Mühendislik"],
    });
    semCounter++;
  }
  return {
    program: {
      university: "Üniversite",
      faculty: "Mühendislik Fakültesi",
      degree: fileName.toLowerCase().includes("bachelor") ? "B.Sc. Maschinenbau" : "M.Sc. Maschinenbau",
      standard_semesters: fileName.toLowerCase().includes("bachelor") ? 6 : 3,
      total_credits: fileName.toLowerCase().includes("bachelor") ? 180 : 90,
    },
    modules,
  };
}

/**
 * Normalizes dataset to conform strictly to CurriculumDataset interface
 */
function normalizeCurriculumDataset(parsed: any, fileName: string): CurriculumDataset {
  const isBachelorFile =
    fileName.toLowerCase().includes("bachelor") ||
    fileName.toLowerCase().includes("b.sc") ||
    fileName.toLowerCase().includes("b.eng");

  const program: ProgramInfo = {
    university: parsed.program?.university || "Alman Devlet Üniversitesi",
    faculty: parsed.program?.faculty || "Mühendislik Fakültesi",
    degree: parsed.program?.degree || (isBachelorFile ? "B.Sc. Maschinenbau" : "M.Sc. Maschinenbau"),
    version: parsed.program?.version || "2024",
    version_date: parsed.program?.version_date || "2024/2025",
    standard_semesters: Number(parsed.program?.standard_semesters) || (isBachelorFile ? 6 : 3),
    total_credits: Number(parsed.program?.total_credits) || (isBachelorFile ? 180 : 90),
    general_rule_wahlkat_b: parsed.program?.general_rule_wahlkat_b || "Seçmeli ders kataloğu",
  };

  const rawModules: any[] = Array.isArray(parsed.modules) ? parsed.modules : [];
  const normalizedModules: Module[] = rawModules.map((m, idx) => {
    const id = m.id ? String(m.id).trim() : `MOD-${idx + 1}`;
    const title = m.title ? String(m.title).trim() : `Modül ${idx + 1}`;
    const credits = Number(m.credits) > 0 ? Number(m.credits) : 5;
    const turnus = m.turnus === "SoSe" || m.turnus === "WiSe" ? m.turnus : "WiSe+SoSe";
    const sem = Number(m.semester_recommended) >= 1 ? Number(m.semester_recommended) : ((idx % program.standard_semesters) + 1);

    const hardPrereqs = Array.isArray(m.prerequisites?.hard) ? m.prerequisites.hard : [];
    const recPrereqs = Array.isArray(m.prerequisites?.recommended) ? m.prerequisites.recommended : [];

    return {
      id,
      title,
      credits,
      turnus,
      language: m.language || "Deutsch",
      responsible: m.responsible || "Dozententeam",
      faculty: m.faculty || program.faculty,
      teaching_format: m.teaching_format || "Vorlesung + Übung",
      sws: Number(m.sws) || 4,
      semester_recommended: sem,
      workload_hours: m.workload_hours || {
        total: credits * 30,
        presence: Math.round(credits * 10),
        self_study: Math.round(credits * 20),
      },
      exam: typeof m.exam === "string" ? { type: "Modulprüfung", details: m.exam } : (m.exam || { type: "Modulprüfung", details: "Klausur" }),
      prerequisites: {
        hard: hardPrereqs,
        recommended: recPrereqs,
        raw: m.prerequisites?.raw || "",
      },
      verwendbarkeit: typeof m.verwendbarkeit === "object" && m.verwendbarkeit ? m.verwendbarkeit : {},
      content: m.content || `${title} dersi teorik ve uygulamalı mühendislik ilkeleri.`,
      competencies: m.competencies || "Mühendislik metodolojisi ve problem çözme yetkinliği.",
      career_tags: Array.isArray(m.career_tags) && m.career_tags.length > 0 ? m.career_tags : ["Mühendislik", "Analiz"],
    };
  });

  // Ensure Core Mandatory / Thesis exists
  const isThesisNeeded = (Number(parsed.core_mandatory?.length) || 0) === 0;
  const coreMandatory: Module[] = !isThesisNeeded
    ? parsed.core_mandatory.map((c: any, idx: number) => ({
        id: c.id || `THESIS-${idx + 1}`,
        title: c.title || (isBachelorFile ? "Bachelorarbeit" : "Masterarbeit"),
        credits: Number(c.credits) || (isBachelorFile ? 12 : 30),
        turnus: "WiSe+SoSe" as const,
        language: "Deutsch",
        responsible: "Prüfungsausschuss",
        faculty: program.faculty,
        teaching_format: "Abschlussarbeit",
        sws: 0,
        semester_recommended: program.standard_semesters,
        workload_hours: {
          total: (Number(c.credits) || (isBachelorFile ? 12 : 30)) * 30,
          presence: 0,
          self_study: (Number(c.credits) || (isBachelorFile ? 12 : 30)) * 30,
        },
        exam: { type: "Abschlussarbeit", details: "Thesis & Kolloquium" },
        prerequisites: { hard: [], recommended: [], raw: "" },
        verwendbarkeit: {},
        content: "Bilimsel araştırma ve bitirme tezi çalışması.",
        competencies: "Bağımsız akademik ve mühendislik çalışma yetkinliği.",
        career_tags: ["Thesis", "Research"],
      }))
    : [
        {
          id: isBachelorFile ? "BA-THESIS" : "MA-THESIS",
          title: isBachelorFile ? "Bachelorarbeit & Kolloquium" : "Masterarbeit & Kolloquium",
          credits: isBachelorFile ? 12 : 30,
          turnus: "WiSe+SoSe" as const,
          language: "Deutsch",
          responsible: "Prüfungsausschuss",
          faculty: program.faculty,
          teaching_format: "Abschlussarbeit",
          sws: 0,
          semester_recommended: program.standard_semesters,
          workload_hours: {
            total: (isBachelorFile ? 12 : 30) * 30,
            presence: 0,
            self_study: (isBachelorFile ? 12 : 30) * 30,
          },
          exam: { type: "Abschlussarbeit", details: "Thesis & Kolloquium" },
          prerequisites: { hard: [], recommended: [], raw: "" },
          verwendbarkeit: {},
          content: "Bilimsel araştırma ve bitirme tezi.",
          competencies: "Bağımsız akademik problem çözme.",
          career_tags: ["Thesis", "Research"],
        },
      ];

  // Profiles normalization
  const profiles: Record<string, Profile> = {};
  if (parsed.profiles && typeof parsed.profiles === "object" && Object.keys(parsed.profiles).length > 0) {
    for (const [pName, pVal] of Object.entries(parsed.profiles)) {
      const p = pVal as any;
      profiles[pName] = {
        description: p?.description || `${pName} uzmanlık alanı`,
        requirements: p?.requirements || { Pflicht: 30, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
        available_lp: p?.available_lp || { "Wahlkatalog A": 45, "Wahlkatalog B": 45 },
        mandatory_module_ids: Array.isArray(p?.mandatory_module_ids) ? p.mandatory_module_ids : [],
      };
    }
  } else {
    profiles["Genel Mühendislik"] = {
      description: "Genel Bölüm Müfredatı",
      requirements: { Pflicht: 60, "Wahlkatalog A": 30, "Wahlkatalog B": 30 },
      available_lp: { "Wahlkatalog A": 60, "Wahlkatalog B": 60 },
      mandatory_module_ids: [],
    };
  }

  // Careers normalization (field-specific)
  let normalizedCareers: CareerTarget[] = [];
  if (Array.isArray(parsed.careers) && parsed.careers.length > 0) {
    normalizedCareers = parsed.careers.map((c: any, idx: number) => ({
      id: c.id ? String(c.id).trim() : `career_${idx + 1}`,
      title: c.title ? String(c.title).trim() : `Kariyer Hedefi ${idx + 1}`,
      description: c.description ? String(c.description).trim() : "Hedeflenen sektörel mühendislik rolü.",
      recommended_profiles: Array.isArray(c.recommended_profiles) ? c.recommended_profiles : Object.keys(profiles).slice(0, 2),
      target_skills: Array.isArray(c.target_skills) ? c.target_skills : ["Mühendislik", "Sistem Tasarımı"],
      priority_modules: Array.isArray(c.priority_modules) ? c.priority_modules : normalizedModules.slice(0, 5).map((m) => m.id),
      market_demand_level: c.market_demand_level || "Very High",
      salary_range_dach: c.salary_range_dach || "€58.000 - €75.000 / Jahr",
      hiring_locations: Array.isArray(c.hiring_locations) ? c.hiring_locations : ["München", "Stuttgart", "Berlin"],
      top_certifications: Array.isArray(c.top_certifications) ? c.top_certifications : [],
    }));
  }

  // Fallback to intelligent programmatic career generator if empty or insufficient
  if (normalizedCareers.length === 0) {
    normalizedCareers = generateDepartmentCareers(program, profiles, normalizedModules);
  }

  return {
    program,
    profiles,
    core_mandatory: coreMandatory,
    modules: normalizedModules,
    careers: normalizedCareers,
  };
}

/**
 * Self-healing resilient JSON parsing for curriculum LLM outputs
 */
function safeParseCurriculumJson(rawContent: string, fileName: string): CurriculumDataset {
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

  return normalizeCurriculumDataset(parsed, fileName);
}

export async function POST(request: NextRequest) {
  try {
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

    console.log(`[analyze] Dosya alindi: ${fileName} (${(fileBuffer.length / (1024 * 1024)).toFixed(2)} MB)`);

    // Prepare content parts for Gemini
    let contentPart: any = null;

    if (fileBuffer.length > 10 * 1024 * 1024) {
      // Large file (>10MB): Upload to Gemini Files API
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
      // Small/medium file (<=10MB): Use inlineData for fastest processing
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
      try {
        console.log(`[analyze] Model deneniyor: ${model}`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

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
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
            maxOutputTokens: 24576,
          },
        };

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errText = await response.text();
          console.warn(`[analyze] Model ${model} basarisiz (${response.status}):`, errText);
          lastError = new Error(`Model ${model} hatası (${response.status}): ${errText}`);
          continue;
        }

        const data = await response.json();
        const candidate = data.candidates?.[0];
        const rawContent = candidate?.content?.parts?.[0]?.text;

        if (!rawContent) {
          lastError = new Error(`Model ${model} bos yanit dondu`);
          continue;
        }

        const parsed = safeParseCurriculumJson(rawContent, fileName);

        if (!parsed.program || !parsed.modules || parsed.modules.length === 0) {
          lastError = new Error(`Model ${model} geçerli modül listesi üretemedi`);
          continue;
        }

        extractedDataset = parsed;
        successfulModel = model;
        console.log(`[analyze] Basarili! Model: ${model}, Modul Sayisi: ${parsed.modules.length}`);
        break;
      } catch (err) {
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
