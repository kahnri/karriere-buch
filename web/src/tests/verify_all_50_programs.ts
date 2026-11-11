import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { generateOptimalPlan, validateStudyPlan } from "@/utils/planner";

export function runComprehensive50ProgramsAudit() {
  console.log("=================================================================");
  console.log(`Starting Comprehensive Audit on ALL ${VERIFIED_PROGRAMS.length} Verified Programs`);
  console.log("=================================================================\n");

  let passedCount = 0;
  let failedCount = 0;
  const seenSlugs = new Set<string>();

  for (const entry of VERIFIED_PROGRAMS) {
    const { slug, shortLabel, credits, semesters, degreeType, dataset } = entry;
    const issues: string[] = [];

    // 1. Slug check
    if (seenSlugs.has(slug)) {
      issues.push(`Duplicate slug detected: ${slug}`);
    }
    seenSlugs.add(slug);

    // 2. Credits & Semesters sanity
    if (![120, 180, 210].includes(credits)) {
      issues.push(`Unexpected credit total: ${credits}`);
    }
    if (![4, 6, 7].includes(semesters)) {
      issues.push(`Unexpected semester count: ${semesters}`);
    }

    // 3. Dataset sanity
    if (!dataset || !dataset.program) {
      issues.push("Dataset or dataset.program missing");
    } else {
      const allModules = [
        ...(dataset.core_mandatory || []),
        ...(dataset.modules || []),
      ];
      const moduleMap = new Map(allModules.map((m) => [m.id, m]));

      // Check duplicate module IDs
      if (moduleMap.size !== allModules.length) {
        issues.push(`Duplicate module IDs detected (expected ${allModules.length}, got ${moduleMap.size})`);
      }

      // Check hard prerequisite integrity (no dangling edges)
      for (const mod of allModules) {
        for (const req of mod.prerequisites?.hard || []) {
          if (!moduleMap.has(req)) {
            issues.push(`Module ${mod.id} has dangling hard prerequisite: ${req}`);
          }
        }
      }

      // 4. Test planner with WiSe & SoSe starts
      const firstProfile = Object.keys(dataset.profiles || {})[0] || "Standard";
      const firstCareer = dataset.careers?.[0] || null;

      for (const startTurnus of ["WiSe", "SoSe"] as const) {
        try {
          const { plan } = generateOptimalPlan(
            dataset,
            firstProfile,
            firstCareer,
            startTurnus
          );

          if (!plan || plan.length === 0) {
            issues.push(`Planner returned empty plan for ${startTurnus}`);
          } else {
            const planTotalEcts = plan.reduce(
              (sum, item) => sum + item.module.credits,
              0
            );
            if (planTotalEcts < credits * 0.7) {
              issues.push(
                `Planner scheduled only ${planTotalEcts}/${credits} ECTS for ${startTurnus}`
              );
            }

            const liveValidation = validateStudyPlan(
              plan,
              dataset,
              firstProfile,
              firstCareer,
              startTurnus
            );

            // Filter out non-fatal credit warnings, look for hard prerequisite or cyclic violations
            if (liveValidation.errors && liveValidation.errors.length > 0) {
              // Critical prerequisite violations
              const criticalErrors = liveValidation.errors.filter(
                (err) => err.includes("Voraussetzung") || err.includes("Zyklus") || err.includes("Turnus")
              );
              if (criticalErrors.length > 0) {
                issues.push(
                  `Validation errors for ${startTurnus}: ${criticalErrors.join("; ")}`
                );
              }
            }
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);
          issues.push(`Exception running planner for ${startTurnus}: ${msg}`);
        }
      }
    }

    if (issues.length > 0) {
      console.error(`❌ FAIL [${degreeType}] ${shortLabel} (${slug}):`);
      issues.forEach((iss) => console.error(`    - ${iss}`));
      failedCount++;
    } else {
      console.log(`✅ PASS [${degreeType}] ${shortLabel} (${credits} ECTS, ${semesters} Sem, ${entry.modulesCount} Mods)`);
      passedCount++;
    }
  }

  console.log("\n=================================================================");
  console.log(`Audit Summary: ${passedCount} Passed, ${failedCount} Failed out of ${VERIFIED_PROGRAMS.length} Programs`);
  console.log("=================================================================");

  return { passedCount, failedCount, total: VERIFIED_PROGRAMS.length };
}
