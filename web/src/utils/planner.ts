import {
  CurriculumDataset,
  CareerTarget,
  Module,
  PlannedModule,
  ValidationStatus,
  PlanConflict,
} from "@/types/curriculum";

/**
 * Strictly verifies whether a module is eligible for a specific Schwerpunkt (profile).
 * A module is eligible if:
 * 1. It is in core_mandatory (available to all students in the degree).
 * 2. It is listed in the profile's mandatory_module_ids.
 * 3. Its verwendbarkeit explicitly includes this profile (e.g. "Wahlkat. A" or "Wahlkat. B").
 * 4. The module has no profile restrictions at all in the catalog.
 * A module is strictly REJECTED if its verwendbarkeit specifies other profiles in the same handbook
 * but omits the active profile.
 */
export function isModuleEligibleForProfile(
  module: Module,
  profileName: string,
  dataset: CurriculumDataset
): boolean {
  if (!module) return false;

  const allProfileNames = Object.keys(dataset.profiles || {});
  if (allProfileNames.length <= 1) return true;

  // 1. Core mandatory modules are valid for every student in the degree
  if (dataset.core_mandatory?.some((m) => m.id === module.id)) return true;

  // 2. Profile mandatory modules
  const profileObj = dataset.profiles?.[profileName];
  if (profileObj?.mandatory_module_ids?.includes(module.id)) return true;

  // 3. Check explicit verwendbarkeit mapping
  if (module.verwendbarkeit && typeof module.verwendbarkeit === "object") {
    const vKeys = Object.keys(module.verwendbarkeit);
    if (vKeys.length > 0) {
      // If active profile is explicitly listed in verwendbarkeit, it is valid!
      if (module.verwendbarkeit[profileName]) return true;

      // If other profiles from this dataset are listed in verwendbarkeit,
      // but active profile is NOT listed, then this course belongs strictly to other Schwerpunkte!
      const isForOtherProfiles = allProfileNames.some((p) => Boolean(module.verwendbarkeit[p]));
      if (isForOtherProfiles) {
        return false;
      }
    }
  }

  return true;
}

export function getSemesterTurnus(startTurnus: "WiSe" | "SoSe", semester: number): "WiSe" | "SoSe" {
  if (startTurnus === "WiSe") {
    return semester % 2 === 1 ? "WiSe" : "SoSe";
  }
  return semester % 2 === 1 ? "SoSe" : "WiSe";
}

export function scoreModule(module: Module, career: CareerTarget | null): number {
  if (!career) return 1.0;

  let score = 1;
  const pIdx = career.priority_modules?.indexOf(module.id) ?? -1;
  if (pIdx !== -1) {
    score += 100 - pIdx * 5;
  }

  const lowerSkills = (career.target_skills || []).map((s) => s.toLowerCase());
  for (const tag of module.career_tags || []) {
    const tLower = tag.toLowerCase();
    if (lowerSkills.includes(tLower)) {
      score += 30;
    }
    for (const skill of lowerSkills) {
      if (skill.includes(tLower) || tLower.includes(skill)) {
        score += 15;
      }
    }
  }

  // Also check if course title contains relevant skill keywords
  const titleLower = module.title.toLowerCase();
  for (const skill of lowerSkills) {
    if (titleLower.includes(skill)) {
      score += 20;
    }
  }

  return score;
}

export function generateOptimalPlan(
  dataset: CurriculumDataset,
  profileName: string,
  career: CareerTarget | null,
  startTurnus: "WiSe" | "SoSe"
): { plan: PlannedModule[]; validation: ValidationStatus } {
  // Detect Degree Type: Bachelor (6-7 semesters, 180-210 LP) vs Master (3-4 semesters, 90-120 LP)
  const degreeStr = (dataset.program?.degree || "").toLowerCase();
  const isBachelor =
    degreeStr.includes("bachelor") ||
    degreeStr.includes("b.sc") ||
    degreeStr.includes("b.eng") ||
    (dataset.program?.total_credits && dataset.program.total_credits > 130);

  const fallbackSemesters = isBachelor
    ? (dataset.program?.total_credits && dataset.program.total_credits > 180 ? 7 : 6)
    : (dataset.program?.total_credits && dataset.program.total_credits >= 120 ? 4 : 3);

  const standardSemesters = Math.max(
    3,
    Number(dataset.program?.standard_semesters) || fallbackSemesters
  );
  const targetTotal =
    Number(dataset.program?.total_credits) || (isBachelor ? 180 : (standardSemesters === 4 ? 120 : 90));
  const targetPerSem = Math.round(targetTotal / standardSemesters); // e.g. 30 LP per semester

  // Fallback to first available profile if requested profile is not in dataset
  const availableProfileNames = Object.keys(dataset.profiles || {});
  const activeProfileName = dataset.profiles?.[profileName]
    ? profileName
    : availableProfileNames[0] || "";
  const profile = dataset.profiles?.[activeProfileName];

  if (!profile) {
    return {
      plan: [],
      validation: {
        isValid: false,
        totalCredits: 0,
        creditsBySemester: {},
        creditsByCatalog: { pflicht: 0, wahlA: 0, wahlB: 0 },
        errors: [`Profil bulunamadı`],
        warnings: [],
      },
    };
  }

  const allModulesMap = new Map<string, Module>();
  for (const m of dataset.core_mandatory || []) allModulesMap.set(m.id, m);
  for (const m of dataset.modules || []) allModulesMap.set(m.id, m);

  const plannedMap = new Map<string, PlannedModule>();
  const semCredits: Record<number, number> = {};
  for (let s = 1; s <= standardSemesters; s++) {
    semCredits[s] = 0;
  }

  // Helper to check turnus compatibility
  const isTurnusCompatible = (mod: Module, sem: number): boolean => {
    const t = (mod.turnus || "WiSe+SoSe").trim();
    if (t === "WiSe+SoSe" || t === "" || t.includes("+") || t.includes("/")) return true;
    const semTurnus = getSemesterTurnus(startTurnus, sem);
    return t === semTurnus;
  };

  // Title to ID map for flexible prerequisite resolution across different universities
  const titleToId = new Map<string, string>();
  for (const m of allModulesMap.values()) {
    titleToId.set(m.title.toLowerCase().trim(), m.id);
  }

  const resolvePrereqId = (req: string): string => {
    if (allModulesMap.has(req)) return req;
    const reqLower = req.toLowerCase().trim();
    if (titleToId.has(reqLower)) return titleToId.get(reqLower)!;
    for (const [title, id] of titleToId.entries()) {
      if ((title.length >= 4 && reqLower.includes(title)) || (reqLower.length >= 4 && title.includes(reqLower))) {
        return id;
      }
    }
    return req;
  };

  // Helper to check if hard prerequisites are met by semester s
  const arePrereqsSatisfied = (mod: Module, targetSem: number): boolean => {
    for (const req of mod.prerequisites?.hard || []) {
      const resolved = resolvePrereqId(req);
      const p = plannedMap.get(resolved);
      if (!p || p.semester >= targetSem) {
        return false;
      }
    }
    return true;
  };

  // 1. Schedule Core Mandatory Modules (Thesis, Lab, Skills, etc.)
  for (const coreMod of dataset.core_mandatory || []) {
    const titleLower = coreMod.title.toLowerCase();
    const idLower = coreMod.id.toLowerCase();
    const formatLower = (coreMod.teaching_format || "").toLowerCase();
    const examTypeLower = (coreMod.exam?.type || "").toLowerCase();
    const isThesis =
      idLower.includes("thesis") ||
      titleLower.includes("bachelorarbeit") ||
      titleLower.includes("masterarbeit") ||
      titleLower.includes("thesis") ||
      formatLower.includes("abschlussarbeit") ||
      examTypeLower.includes("abschlussarbeit");

    let sem = isThesis ? standardSemesters : Number(coreMod.semester_recommended) || 1;
    if (sem > standardSemesters) sem = standardSemesters;

    if (sem < standardSemesters) {
      const modTurnus = (coreMod.turnus || "WiSe+SoSe").trim();
      const semTurnus = getSemesterTurnus(startTurnus, sem);
      if (modTurnus !== "WiSe+SoSe" && modTurnus !== semTurnus) {
        sem = Math.min(standardSemesters - 1, sem + 1);
      }
    }

    plannedMap.set(coreMod.id, {
      module_id: coreMod.id,
      semester: sem,
      catalog: "Pflichtkatalog",
      module: coreMod,
      is_priority_career: false,
    });
    semCredits[sem] = (semCredits[sem] || 0) + coreMod.credits;
  }

  // 2. Profile Mandatory Modules (Pflichtmodule)
  for (const mid of profile.mandatory_module_ids || []) {
    const mod = allModulesMap.get(mid);
    if (!mod || plannedMap.has(mid)) continue;

    let targetSem = Number(mod.semester_recommended) || 1;
    if (targetSem > standardSemesters) targetSem = standardSemesters;

    if (mod.prerequisites?.hard && mod.prerequisites.hard.length > 0) {
      targetSem = Math.min(standardSemesters, Math.max(2, targetSem));
    }
    if (!isTurnusCompatible(mod, targetSem)) {
      if (targetSem + 1 === standardSemesters && targetSem > 1) {
        targetSem = targetSem - 1;
      } else {
        targetSem = Math.min(standardSemesters - 1, targetSem + 1);
      }
    }

    plannedMap.set(mid, {
      module_id: mid,
      semester: targetSem,
      catalog: "Pflichtkatalog",
      module: mod,
      is_priority_career: false,
    });
    semCredits[targetSem] = (semCredits[targetSem] || 0) + mod.credits;
  }

  // 2b. Topological Relaxation for all planned mandatory modules
  // Ensures strictly: for any module M with prerequisite P, semester(M) > semester(P).
  let relaxed = true;
  let relaxPass = 0;
  while (relaxed && relaxPass < 12) {
    relaxed = false;
    relaxPass++;
    for (const [, planned] of plannedMap.entries()) {
      const mod = planned.module;
      for (const req of mod.prerequisites?.hard || []) {
        const resolved = resolvePrereqId(req);
        const reqPlanned = plannedMap.get(resolved);
        if (reqPlanned && reqPlanned.semester >= planned.semester) {
          let nextSem = Math.min(standardSemesters, reqPlanned.semester + 1);
          while (nextSem < standardSemesters && !isTurnusCompatible(mod, nextSem)) {
            nextSem++;
          }
          if (nextSem !== planned.semester) {
            planned.semester = nextSem;
            relaxed = true;
          }
        }
      }
    }
  }

  // Recalculate semCredits after relaxation
  for (let s = 1; s <= standardSemesters; s++) {
    semCredits[s] = 0;
  }
  for (const planned of plannedMap.values()) {
    semCredits[planned.semester] = (semCredits[planned.semester] || 0) + planned.module.credits;
  }

  // 3. Prepare candidate modules and score them
  interface Candidate {
    score: number;
    module: Module;
    cat: string;
    isCareerFocus: boolean;
  }

  const candidates: Candidate[] = [];
  for (const mod of dataset.modules || []) {
    if (plannedMap.has(mod.id)) continue;

    // STRICT SCHWERPUNKT ENFORCEMENT:
    // Only modules valid for the chosen specialization can be scheduled!
    if (!isModuleEligibleForProfile(mod, activeProfileName, dataset)) {
      continue;
    }

    const cat = mod.verwendbarkeit?.[activeProfileName] || "Wahlmodul";
    const careerScore = scoreModule(mod, career);
    const isSpecialization = cat.includes("A") || cat.toLowerCase().includes("vertiefung") || cat.toLowerCase().includes("schwerpunkt");
    const isPriorityCareer = (career?.priority_modules?.includes(mod.id) ?? false) || careerScore >= 20;

    let totalScore = careerScore;
    if (isSpecialization) totalScore += 40;
    if (isPriorityCareer) totalScore += 50;

    candidates.push({
      score: totalScore,
      module: mod,
      cat,
      isCareerFocus: isSpecialization || isPriorityCareer,
    });
  }

  // Sort descending: highest career & specialization priority first
  candidates.sort((a, b) => b.score - a.score);

  // Helper to find the best available semester for a module
  const findBestSemester = (
    mod: Module,
    maxLoad = 34,
    allowFinalSemFill = false
  ): number | null => {
    const rec = Number(mod.semester_recommended);

    // Try recommended semester first
    if (rec && rec >= 1 && rec <= standardSemesters) {
      if (isTurnusCompatible(mod, rec) && arePrereqsSatisfied(mod, rec)) {
        const loadLimit =
          rec === standardSemesters
            ? allowFinalSemFill
              ? Math.min(34, maxLoad)
              : targetPerSem
            : maxLoad;
        if ((semCredits[rec] || 0) + mod.credits <= loadLimit) {
          return rec;
        }
      }
    }

    // Otherwise find semester with lowest credit load that satisfies constraints
    let bestSem: number | null = null;
    let minCredits = Infinity;

    for (let s = 1; s <= standardSemesters; s++) {
      if (s === standardSemesters && !allowFinalSemFill && (semCredits[s] || 0) >= targetPerSem - 5) {
        continue;
      }
      if (!isTurnusCompatible(mod, s)) continue;
      if (!arePrereqsSatisfied(mod, s)) continue;

      const currentLoad = semCredits[s] || 0;
      const semCap = s === standardSemesters && allowFinalSemFill ? Math.min(34, maxLoad) : maxLoad;
      if (currentLoad + mod.credits > semCap) continue;

      if (currentLoad < minCredits) {
        minCredits = currentLoad;
        bestSem = s;
      }
    }

    return bestSem;
  };

  let runningTotalCredits = Object.values(semCredits).reduce((a, b) => a + b, 0);

  // 4. Phase 2: Schedule Uzmanlık & Hedef Kariyer Priority Courses
  for (const c of candidates) {
    if (runningTotalCredits >= targetTotal) break;
    if (!c.isCareerFocus) continue;
    if (plannedMap.has(c.module.id)) continue;

    const sem = findBestSemester(c.module, 34, false);
    if (sem !== null) {
      plannedMap.set(c.module.id, {
        module_id: c.module.id,
        semester: sem,
        catalog: "Uzmanlık & Kariyer",
        module: c.module,
        is_priority_career: true,
      });
      semCredits[sem] = (semCredits[sem] || 0) + c.module.credits;
      runningTotalCredits += c.module.credits;
    }
  }

  // 5. Phase 3: Mezuniyet Yolunu Doldurma (Every semester MUST reach ~30 LP, NO EMPTY SEMESTERS!)
  for (let s = 1; s <= standardSemesters; s++) {
    while ((semCredits[s] || 0) < 25) {
      let bestCandidate: Module | null = null;
      let bestCandidateScore = -Infinity;

      for (const c of candidates) {
        if (plannedMap.has(c.module.id)) continue;
        if (!isTurnusCompatible(c.module, s)) continue;
        if (!arePrereqsSatisfied(c.module, s)) continue;

        let matchScore = c.score;
        const rec = Number(c.module.semester_recommended);
        if (rec === s) matchScore += 100;
        else if (rec && Math.abs(rec - s) === 1) matchScore += 30;

        if (matchScore > bestCandidateScore) {
          bestCandidateScore = matchScore;
          bestCandidate = c.module;
        }
      }

      // If no strict turnus match found, relax turnus to prevent empty semesters
      if (!bestCandidate) {
        for (const c of candidates) {
          if (plannedMap.has(c.module.id)) continue;
          if (!arePrereqsSatisfied(c.module, s)) continue;

          let matchScore = c.score;
          const rec = Number(c.module.semester_recommended);
          if (rec === s) matchScore += 50;

          if (matchScore > bestCandidateScore) {
            bestCandidateScore = matchScore;
            bestCandidate = c.module;
          }
        }
      }

      if (!bestCandidate) {
        break; // No more eligible candidates
      }

      const isPriCareer = (career?.priority_modules?.includes(bestCandidate.id) ?? false) || scoreModule(bestCandidate, career) >= 20;
      plannedMap.set(bestCandidate.id, {
        module_id: bestCandidate.id,
        semester: s,
        catalog: isPriCareer ? "Uzmanlık & Kariyer" : "Bölüm Tamamlayıcı (Mezuniyet Yolu)",
        module: bestCandidate,
        is_priority_career: isPriCareer,
      });
      semCredits[s] = (semCredits[s] || 0) + bestCandidate.credits;
    }
  }

  // 6. Phase 4: Global Credit Balancing to reach targetTotal (180 LP Bachelor, 90/120 Master)
  let totalPlannedCredits = Object.values(semCredits).reduce((a, b) => a + b, 0);

  if (totalPlannedCredits < targetTotal) {
    for (const c of candidates) {
      if (totalPlannedCredits >= targetTotal) break;
      if (plannedMap.has(c.module.id)) continue;

      const sem =
        findBestSemester(c.module, 35, false) ??
        findBestSemester(c.module, 36, true);
      if (sem !== null) {
        const isPriCareer = (career?.priority_modules?.includes(c.module.id) ?? false) || scoreModule(c.module, career) >= 20;
        plannedMap.set(c.module.id, {
          module_id: c.module.id,
          semester: sem,
          catalog: isPriCareer ? "Uzmanlık & Kariyer" : "Bölüm Tamamlayıcı (Mezuniyet Yolu)",
          module: c.module,
          is_priority_career: isPriCareer,
        });
        semCredits[sem] = (semCredits[sem] || 0) + c.module.credits;
        totalPlannedCredits += c.module.credits;
      }
    }
  }

  // 7. Phase 5: Ensure every semester has at least one module (safety fallback for small datasets)
  for (let s = 1; s <= standardSemesters; s++) {
    if ((semCredits[s] || 0) === 0) {
      for (const [, pmod] of Array.from(plannedMap.entries())) {
        const modTitleLower = pmod.module.title.toLowerCase();
        const isThesisMod =
          modTitleLower.includes("thesis") ||
          modTitleLower.includes("bachelorarbeit") ||
          modTitleLower.includes("masterarbeit") ||
          (pmod.module.teaching_format || "").toLowerCase().includes("abschlussarbeit");
        if (pmod.semester !== s && (semCredits[pmod.semester] || 0) > 25 && !isThesisMod) {
          let canMove = true;
          for (const rawReq of pmod.module.prerequisites?.hard || []) {
            const req = resolvePrereqId(rawReq);
            const p = plannedMap.get(req);
            if (p && p.semester >= s) canMove = false;
          }
          if (canMove) {
            semCredits[pmod.semester] -= pmod.module.credits;
            pmod.semester = s;
            semCredits[s] = (semCredits[s] || 0) + pmod.module.credits;
            break;
          }
        }
      }
    }
  }

  // 8. Phase 6: Enforce Hard Prerequisite Order
  for (const [mid, pmod] of Array.from(plannedMap.entries())) {
    for (const rawReqId of pmod.module.prerequisites?.hard || []) {
      const reqId = resolvePrereqId(rawReqId);
      if (!plannedMap.has(reqId)) {
        const reqMod = allModulesMap.get(reqId);
        if (reqMod && reqMod.credits) {
          const reqSem = Math.max(1, pmod.semester - 1);
          plannedMap.set(reqId, {
            module_id: reqId,
            semester: reqSem,
            catalog: "Pflichtkatalog (Önkoşul)",
            module: reqMod,
            is_priority_career: false,
          });
          semCredits[reqSem] = (semCredits[reqSem] || 0) + reqMod.credits;
        }
      } else {
        const reqPlan = plannedMap.get(reqId)!;
        if (reqPlan.semester >= pmod.semester) {
          if (reqPlan.semester > 1) {
            semCredits[reqPlan.semester] -= reqPlan.module.credits;
            reqPlan.semester = Math.max(1, pmod.semester - 1);
            semCredits[reqPlan.semester] = (semCredits[reqPlan.semester] || 0) + reqPlan.module.credits;
          } else {
            semCredits[pmod.semester] -= pmod.module.credits;
            pmod.semester = Math.min(standardSemesters, reqPlan.semester + 1);
            semCredits[pmod.semester] = (semCredits[pmod.semester] || 0) + pmod.module.credits;
          }
        }
      }
    }
  }

  const plan = Array.from(plannedMap.values()).sort((a, b) => {
    return a.semester - b.semester || a.module_id.localeCompare(b.module_id);
  });

  const validation = validateStudyPlan(plan, dataset, activeProfileName, career, startTurnus);

  return { plan, validation };
}

/**
 * Live Regulation, Turnus, Prerequisite & Workload Validator for both AI-generated and user-customized plans.
 */
export function validateStudyPlan(
  plan: PlannedModule[],
  dataset: CurriculumDataset,
  profileName: string,
  career: CareerTarget | null,
  startTurnus: "WiSe" | "SoSe",
  locale: string = "de"
): ValidationStatus {
  const degreeStr = (dataset.program?.degree || "").toLowerCase();
  const isBachelor =
    degreeStr.includes("bachelor") ||
    degreeStr.includes("b.sc") ||
    degreeStr.includes("b.eng") ||
    (dataset.program?.total_credits && dataset.program.total_credits > 130);

  const fallbackSemesters = isBachelor
    ? dataset.program?.total_credits && dataset.program.total_credits > 180
      ? 7
      : 6
    : dataset.program?.total_credits && dataset.program.total_credits >= 120
    ? 4
    : 3;

  const standardSemesters = Math.max(
    3,
    Number(dataset.program?.standard_semesters) || fallbackSemesters,
    ...plan.map((p) => p.semester)
  );
  const targetTotal =
    Number(dataset.program?.total_credits) || (isBachelor ? 180 : standardSemesters === 4 ? 120 : 90);

  const allModulesMap = new Map<string, Module>();
  for (const m of dataset.core_mandatory || []) allModulesMap.set(m.id, m);
  for (const m of dataset.modules || []) allModulesMap.set(m.id, m);

  const titleToId = new Map<string, string>();
  for (const m of allModulesMap.values()) {
    titleToId.set(m.title.toLowerCase().trim(), m.id);
  }

  const resolvePrereqId = (req: string): string => {
    if (allModulesMap.has(req)) return req;
    const reqLower = req.toLowerCase().trim();
    if (titleToId.has(reqLower)) return titleToId.get(reqLower)!;
    for (const [title, id] of titleToId.entries()) {
      if ((title.length >= 4 && reqLower.includes(title)) || (reqLower.length >= 4 && title.includes(reqLower))) {
        return id;
      }
    }
    return req;
  };

  const semCredits: Record<number, number> = {};
  for (let s = 1; s <= standardSemesters; s++) {
    semCredits[s] = 0;
  }

  const plannedById = new Map<string, PlannedModule>();
  for (const p of plan) {
    plannedById.set(p.module_id, p);
    semCredits[p.semester] = (semCredits[p.semester] || 0) + (Number(p.module.credits) || 0);
  }

  const errors: string[] = [];
  const warnings: string[] = [];
  const conflicts: PlanConflict[] = [];

  // 1. Check Turnus & Prerequisite constraints per planned module
  for (const p of plan) {
    const mod = p.module;
    const sem = p.semester;
    const semTurnus = getSemesterTurnus(startTurnus, sem);
    const modTurnus = (mod.turnus || "WiSe+SoSe").trim();

    if (
      modTurnus !== "WiSe+SoSe" &&
      modTurnus !== "" &&
      !modTurnus.includes("+") &&
      !modTurnus.includes("/") &&
      modTurnus !== semTurnus
    ) {
      const msg =
        locale === "tr"
          ? `${mod.id} (${mod.title}) yalnızca ${modTurnus} döneminde açılıyor, ancak ${sem}. dönem (${semTurnus}) içine yerleştirilmiş.`
          : locale === "en"
          ? `${mod.id} (${mod.title}) is only offered in ${modTurnus}, but is scheduled in Semester ${sem} (${semTurnus}).`
          : `${mod.id} (${mod.title}) wird nur im ${modTurnus} angeboten, ist aber im ${sem}. Semester (${semTurnus}) eingeplant.`;
      warnings.push(msg);
      conflicts.push({
        type: "turnus",
        severity: "warning",
        moduleId: mod.id,
        semester: sem,
        message: msg,
      });
    }

    for (const rawReq of mod.prerequisites?.hard || []) {
      const reqId = resolvePrereqId(rawReq);
      if (!allModulesMap.has(reqId)) continue;
      const reqMod = allModulesMap.get(reqId)!;
      const reqPlanned = plannedById.get(reqId);

      if (!reqPlanned) {
        const msg =
          locale === "tr"
            ? `${mod.id} için zorunlu önkoşul olan ${reqMod.id} (${reqMod.title}) planda yer almıyor.`
            : locale === "en"
            ? `Required prerequisite ${reqMod.id} (${reqMod.title}) for ${mod.id} is missing from the plan.`
            : `Pflichtvoraussetzung ${reqMod.id} (${reqMod.title}) für ${mod.id} fehlt im Studienplan.`;
        errors.push(msg);
        conflicts.push({
          type: "prereq_missing",
          severity: "error",
          moduleId: mod.id,
          semester: sem,
          message: msg,
        });
      } else if (reqPlanned.semester >= sem) {
        const msg =
          locale === "tr"
            ? `Önkoşul hatası: ${mod.id} (${sem}. Dönem), zorunlu önkoşulu olan ${reqMod.id} (${reqPlanned.semester}. Dönem) dersinden sonra alınmalıdır.`
            : locale === "en"
            ? `Prerequisite order error: ${mod.id} (Sem ${sem}) must be taken after its prerequisite ${reqMod.id} (Sem ${reqPlanned.semester}).`
            : `Reihenfolgefehler: ${mod.id} (${sem}. Sem.) muss nach der Voraussetzung ${reqMod.id} (${reqPlanned.semester}. Sem.) belegt werden.`;
        errors.push(msg);
        conflicts.push({
          type: "prereq_order",
          severity: "error",
          moduleId: mod.id,
          semester: sem,
          message: msg,
        });
      }
    }
  }

  // 2. Check semester workload overload
  for (let s = 1; s <= standardSemesters; s++) {
    const lp = semCredits[s] || 0;
    if (lp > 36) {
      const msg =
        locale === "tr"
          ? `${s}. Dönem iş yükü çok yüksek (${lp} AKTS > 36 AKTS).`
          : locale === "en"
          ? `Semester ${s} workload is very high (${lp} ECTS > 36 ECTS).`
          : `${s}. Semester hat eine sehr hohe Arbeitslast (${lp} LP > 36 LP).`;
      warnings.push(msg);
      conflicts.push({
        type: "overload",
        severity: "warning",
        semester: s,
        message: msg,
      });
    }
  }

  const finalTotalCredits = Object.values(semCredits).reduce((sum, v) => sum + v, 0);
  const pflichtCredits = plan
    .filter((p) => p.catalog.toLowerCase().includes("pflicht"))
    .reduce((sum, p) => sum + p.module.credits, 0);
  const careerCredits = plan
    .filter((p) => p.is_priority_career && !p.catalog.toLowerCase().includes("pflicht"))
    .reduce((sum, p) => sum + p.module.credits, 0);
  const completionCredits = Math.max(0, finalTotalCredits - pflichtCredits - careerCredits);

  if (finalTotalCredits < targetTotal - 10) {
    const msg =
      locale === "tr"
        ? `Toplam kredi hedefi henüz tamamlanmadı (${finalTotalCredits} / ${targetTotal} AKTS).`
        : locale === "en"
        ? `Total credit target not yet reached (${finalTotalCredits} / ${targetTotal} ECTS).`
        : `Gesamt-ECTS noch unter Zielwert (${finalTotalCredits} / ${targetTotal} LP).`;
    warnings.push(msg);
  }

  return {
    isValid: errors.length === 0 && finalTotalCredits >= targetTotal - 15,
    totalCredits: finalTotalCredits,
    targetCredits: targetTotal,
    creditsBySemester: semCredits,
    creditsByCatalog: {
      pflicht: pflichtCredits,
      wahlA: careerCredits,
      wahlB: completionCredits,
    },
    errors,
    warnings,
    conflicts,
  };
}

/**
 * Returns all eligible handbook modules that are NOT currently in the student's plan,
 * sorted by relevance to the active profile and career goal.
 */
export function getAvailableModulesForPlan(
  dataset: CurriculumDataset,
  profileName: string,
  career: CareerTarget | null,
  currentPlan: PlannedModule[]
): Array<{ module: Module; catalog: string; isCareerPriority: boolean; score: number }> {
  const plannedIds = new Set(currentPlan.map((p) => p.module_id));
  const availableProfileNames = Object.keys(dataset.profiles || {});
  const activeProfileName = dataset.profiles?.[profileName]
    ? profileName
    : availableProfileNames[0] || "";
  const profile = dataset.profiles?.[activeProfileName];
  const mandatoryIds = new Set<string>([
    ...(dataset.core_mandatory || []).map((m) => m.id),
    ...(profile?.mandatory_module_ids || []),
  ]);

  const allModules = [...(dataset.core_mandatory || []), ...(dataset.modules || [])];
  const results: Array<{ module: Module; catalog: string; isCareerPriority: boolean; score: number }> = [];

  for (const mod of allModules) {
    if (plannedIds.has(mod.id)) continue;
    if (!isModuleEligibleForProfile(mod, activeProfileName, dataset)) continue;

    const isMand = mandatoryIds.has(mod.id);
    const careerScore = scoreModule(mod, career);
    const isCareerPriority = (career?.priority_modules?.includes(mod.id) ?? false) || careerScore >= 20;
    const cat = isMand
      ? "Pflichtkatalog"
      : isCareerPriority
      ? "Uzmanlık & Kariyer"
      : mod.verwendbarkeit?.[activeProfileName] || "Wahlmodul";

    results.push({
      module: mod,
      catalog: cat,
      isCareerPriority,
      score: (isMand ? 200 : 0) + (isCareerPriority ? 80 : 0) + careerScore,
    });
  }

  results.sort((a, b) => b.score - a.score || a.module.id.localeCompare(b.module.id));
  return results;
}
