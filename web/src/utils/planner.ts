import { CurriculumDataset, CareerTarget, Module, PlannedModule, ValidationStatus } from "@/types/curriculum";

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
    const isThesis =
      coreMod.id.toLowerCase().includes("thesis") ||
      coreMod.title.toLowerCase().includes("bachelorarbeit") ||
      coreMod.title.toLowerCase().includes("masterarbeit") ||
      coreMod.title.toLowerCase().includes("thesis") ||
      (coreMod.credits >= 12 && (coreMod.semester_recommended === standardSemesters || Number(coreMod.semester_recommended) >= 5));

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
      targetSem = Math.min(standardSemesters, targetSem + 1);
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
  const findBestSemester = (mod: Module, maxLoad = 34): number | null => {
    const rec = Number(mod.semester_recommended);

    // Try recommended semester first
    if (rec && rec >= 1 && rec <= standardSemesters) {
      if (isTurnusCompatible(mod, rec) && arePrereqsSatisfied(mod, rec)) {
        const loadLimit = rec === standardSemesters ? targetPerSem : maxLoad;
        if ((semCredits[rec] || 0) + mod.credits <= loadLimit + 2) {
          return rec;
        }
      }
    }

    // Otherwise find semester with lowest credit load that satisfies constraints
    let bestSem: number | null = null;
    let minCredits = Infinity;

    for (let s = 1; s <= standardSemesters; s++) {
      if (s === standardSemesters && (semCredits[s] || 0) >= (targetPerSem - 5)) continue;
      if (!isTurnusCompatible(mod, s)) continue;
      if (!arePrereqsSatisfied(mod, s)) continue;

      const currentLoad = semCredits[s] || 0;
      if (currentLoad + mod.credits > maxLoad) continue;

      if (currentLoad < minCredits) {
        minCredits = currentLoad;
        bestSem = s;
      }
    }

    return bestSem;
  };

  // 4. Phase 2: Schedule Uzmanlık & Hedef Kariyer Priority Courses
  for (const c of candidates) {
    if (!c.isCareerFocus) continue;
    if (plannedMap.has(c.module.id)) continue;

    const sem = findBestSemester(c.module, 32);
    if (sem !== null) {
      plannedMap.set(c.module.id, {
        module_id: c.module.id,
        semester: sem,
        catalog: "Uzmanlık & Kariyer",
        module: c.module,
        is_priority_career: true,
      });
      semCredits[sem] = (semCredits[sem] || 0) + c.module.credits;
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

      const sem = findBestSemester(c.module, 35);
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
      for (const [mid, pmod] of Array.from(plannedMap.entries())) {
        if (pmod.semester !== s && (semCredits[pmod.semester] || 0) > 25 && !pmod.module.title.toLowerCase().includes("thesis")) {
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

  const finalTotalCredits = Object.values(semCredits).reduce((sum, v) => sum + v, 0);
  const pflichtCredits = plan
    .filter((p) => p.catalog.includes("Pflicht"))
    .reduce((sum, p) => sum + p.module.credits, 0);
  const careerCredits = plan
    .filter((p) => p.is_priority_career)
    .reduce((sum, p) => sum + p.module.credits, 0);
  const completionCredits = finalTotalCredits - pflichtCredits - careerCredits;

  const errors: string[] = [];
  const warnings: string[] = [];

  if (finalTotalCredits < (targetTotal - 15)) {
    warnings.push(`Toplam AKTS ${finalTotalCredits}/${targetTotal}. Müfredattaki tüm modüller plana dahil edildi.`);
  }

  const validation: ValidationStatus = {
    isValid: errors.length === 0 && finalTotalCredits >= (targetTotal - 15),
    totalCredits: finalTotalCredits,
    creditsBySemester: semCredits,
    creditsByCatalog: {
      pflicht: pflichtCredits,
      wahlA: careerCredits,
      wahlB: completionCredits,
    },
    errors,
    warnings,
  };

  return { plan, validation };
}
