import { Node, Edge, MarkerType } from "@xyflow/react";
import { CurriculumDataset, CareerTarget, PlannedModule, Module, PlanConflict } from "@/types/curriculum";
import { ModuleNodeData } from "@/components/ModuleNode";
import { LaneHeaderData } from "@/components/LaneHeaderNode";
import { Locale } from "@/locales";

export type ViewMode = "plan" | "full" | "prereqs";
export type CatalogFilter = "all" | "mandatory" | "career" | "wahl_a" | "wahl_b";

export interface LayoutOptions {
  dataset: CurriculumDataset;
  selectedProfile: string;
  selectedCareer: CareerTarget | null;
  startTurnus: "WiSe" | "SoSe";
  plan: PlannedModule[];
  viewMode: ViewMode;
  catalogFilter: CatalogFilter;
  searchQuery: string;
  activeModuleId: string | null;
  hoveredModuleId: string | null;
  onSelectModule: (id: string) => void;
  locale?: Locale;
  completedModules?: Set<string>;
  moduleGrades?: Record<string, string>;
  conflicts?: PlanConflict[];
}

export interface LayoutResult {
  nodes: Node[];
  edges: Edge[];
  stats: {
    totalModules: number;
    totalSemesters: number;
    edgeCount: number;
    prereqChainCount: number;
  };
}

interface InternalEdge {
  source: string;
  target: string;
  type: "hard" | "recommended";
}

export function getSemesterTurnus(startTurnus: "WiSe" | "SoSe", semester: number): "WiSe" | "SoSe" {
  if (startTurnus === "WiSe") {
    return semester % 2 === 1 ? "WiSe" : "SoSe";
  }
  return semester % 2 === 1 ? "SoSe" : "WiSe";
}

/**
 * Extracts all direct prerequisite edges within the curriculum dataset
 */
export function getInternalPrerequisiteEdges(dataset: CurriculumDataset): InternalEdge[] {
  const allModules = [...(dataset.core_mandatory || []), ...(dataset.modules || [])];
  const allIds = new Set(allModules.map((m) => m.id));
  const titleToId = new Map<string, string>();
  for (const m of allModules) {
    titleToId.set(m.title.toLowerCase().trim(), m.id);
  }

  const resolvePrereqId = (req: string): string | null => {
    if (allIds.has(req)) return req;
    const reqLower = req.toLowerCase().trim();
    if (titleToId.has(reqLower)) return titleToId.get(reqLower)!;
    // Substring match (e.g. "Mechanik 1" in "Technische Mechanik 1")
    for (const [title, id] of titleToId.entries()) {
      if ((title.length >= 4 && reqLower.includes(title)) || (reqLower.length >= 4 && title.includes(reqLower))) {
        return id;
      }
    }
    return null;
  };

  const edges: InternalEdge[] = [];

  for (const m of allModules) {
    const pr = m.prerequisites;
    if (!pr) continue;

    for (const h of pr.hard || []) {
      const sourceId = resolvePrereqId(h);
      if (sourceId && sourceId !== m.id) {
        edges.push({ source: sourceId, target: m.id, type: "hard" });
      }
    }
    for (const r of pr.recommended || []) {
      const sourceId = resolvePrereqId(r);
      if (sourceId && sourceId !== m.id) {
        edges.push({ source: sourceId, target: m.id, type: "recommended" });
      }
    }
  }

  return edges;
}

/**
 * Degree-Aware Multi-Semester Flowchart Layout Engine.
 * Dynamically supports Bachelor (6-7 semesters) and Master (3-4 semesters).
 */
export function computeGraphLayout({
  dataset,
  selectedProfile,
  selectedCareer,
  startTurnus,
  plan,
  viewMode,
  catalogFilter,
  searchQuery,
  activeModuleId,
  hoveredModuleId,
  onSelectModule,
  locale = "de",
  completedModules,
  moduleGrades,
  conflicts,
}: LayoutOptions): LayoutResult {
  // Detect Degree Type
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
    Number(dataset.program?.standard_semesters) || fallbackSemesters,
    ...plan.map((p) => p.semester)
  );
  const targetTotal =
    Number(dataset.program?.total_credits) || (isBachelor ? 180 : (standardSemesters === 4 ? 120 : 90));

  const allModulesMap = new Map<string, Module>();
  for (const m of dataset.core_mandatory || []) allModulesMap.set(m.id, m);
  for (const m of dataset.modules || []) allModulesMap.set(m.id, m);
  // Also include any custom modules added to the plan
  for (const p of plan) {
    if (p.module && !allModulesMap.has(p.module_id)) {
      allModulesMap.set(p.module_id, p.module);
    }
  }

  const conflictByModuleId = new Map<string, string>();
  for (const c of conflicts || []) {
    if (c.moduleId && !conflictByModuleId.has(c.moduleId)) {
      conflictByModuleId.set(c.moduleId, c.message);
    }
  }

  const availableProfileNames = Object.keys(dataset.profiles || {});
  const activeProfileName = dataset.profiles?.[selectedProfile]
    ? selectedProfile
    : availableProfileNames[0] || "";
  const profile = dataset.profiles?.[activeProfileName];

  const mandatorySet = new Set<string>([
    ...(profile?.mandatory_module_ids || []),
    ...(dataset.core_mandatory || []).map((m) => m.id),
  ]);

  const careerPrioritySet = new Set<string>([
    ...(selectedCareer?.priority_modules || []),
    ...plan.filter((p) => p.is_priority_career).map((p) => p.module_id),
  ]);

  const planMap = new Map<string, PlannedModule>();
  for (const p of plan) {
    planMap.set(p.module_id, p);
  }

  // Pre-calculate prerequisite and unlock dependencies
  const allEdges = getInternalPrerequisiteEdges(dataset);
  const prereqMap = new Map<string, string[]>(); // target -> sources (prerequisites)
  const unlocksMap = new Map<string, string[]>(); // source -> targets (unlocked)

  for (const edge of allEdges) {
    if (!prereqMap.has(edge.target)) prereqMap.set(edge.target, []);
    prereqMap.get(edge.target)!.push(edge.source);

    if (!unlocksMap.has(edge.source)) unlocksMap.set(edge.source, []);
    unlocksMap.get(edge.source)!.push(edge.target);
  }

  // Usable modules for this profile
  const usableModules: Module[] = [];
  for (const m of dataset.core_mandatory || []) {
    usableModules.push(m);
  }
  for (const m of dataset.modules || []) {
    if (m.verwendbarkeit && (m.verwendbarkeit[activeProfileName] || Object.keys(m.verwendbarkeit).length === 0)) {
      usableModules.push(m);
    }
  }
  const usableIds = new Set(usableModules.map((m) => m.id));

  // Determine candidate modules based on viewMode
  let candidateIds = new Set<string>();

  if (viewMode === "plan") {
    // Show only modules in active study plan, plus direct prerequisites
    for (const p of plan) {
      candidateIds.add(p.module_id);
      const prs = prereqMap.get(p.module_id) || [];
      for (const pr of prs) {
        if (usableIds.has(pr)) candidateIds.add(pr);
      }
    }
  } else if (viewMode === "prereqs") {
    for (const edge of allEdges) {
      if (usableIds.has(edge.source) && usableIds.has(edge.target)) {
        candidateIds.add(edge.source);
        candidateIds.add(edge.target);
      }
    }
  } else {
    // "full" mode
    candidateIds = new Set(usableIds);
  }

  // Search filter
  const q = searchQuery.toLowerCase().trim();
  const searchMatchedIds = new Set<string>();

  for (const id of candidateIds) {
    const mod = allModulesMap.get(id);
    if (!mod) continue;
    if (
      !q ||
      id.toLowerCase().includes(q) ||
      mod.title.toLowerCase().includes(q) ||
      mod.responsible?.toLowerCase().includes(q) ||
      mod.career_tags?.some((t) => t.toLowerCase().includes(q))
    ) {
      searchMatchedIds.add(id);
    }
  }

  // Catalog filter
  const filteredIds = new Set<string>();
  for (const id of searchMatchedIds) {
    const mod = allModulesMap.get(id);
    if (!mod) continue;

    const isMandatory = mandatorySet.has(id);
    const isCareer = careerPrioritySet.has(id);
    const cat = isMandatory ? "Pflicht" : mod.verwendbarkeit?.[activeProfileName] || "";

    if (catalogFilter === "mandatory" && !isMandatory) continue;
    if (catalogFilter === "career" && !isCareer) continue;
    if (catalogFilter === "wahl_a" && !cat.includes("A") && !cat.includes("Wahl")) continue;
    if (catalogFilter === "wahl_b" && !cat.includes("B")) continue;

    filteredIds.add(id);
  }

  // Focus tracking
  const focalId = hoveredModuleId || activeModuleId;
  const predecessorsOfFocal = new Set<string>(focalId ? prereqMap.get(focalId) || [] : []);
  const successorsOfFocal = new Set<string>(focalId ? unlocksMap.get(focalId) || [] : []);

  // Initialize semester buckets dynamically (1 .. standardSemesters)
  const semesterBuckets: Record<number, Module[]> = {};
  for (let s = 1; s <= standardSemesters; s++) {
    semesterBuckets[s] = [];
  }

  for (const id of filteredIds) {
    const mod = allModulesMap.get(id);
    if (!mod) continue;

    // Check plan first
    const planned = planMap.get(id);
    if (planned && planned.semester >= 1 && planned.semester <= standardSemesters) {
      semesterBuckets[planned.semester].push(mod);
      continue;
    }

    // Check thesis
    const isThesis =
      id.toLowerCase().includes("thesis") ||
      mod.title.toLowerCase().includes("bachelorarbeit") ||
      mod.title.toLowerCase().includes("masterarbeit") ||
      mod.title.toLowerCase().includes("thesis");

    if (isThesis) {
      semesterBuckets[standardSemesters].push(mod);
      continue;
    }

    // Recommended semester
    const recSem = Number(mod.semester_recommended);
    if (recSem && recSem >= 1 && recSem <= standardSemesters) {
      semesterBuckets[recSem].push(mod);
      continue;
    }

    // Turnus fallback
    const turnus = mod.turnus;
    let targetSem = 1;
    if (turnus === "SoSe") {
      targetSem = startTurnus === "WiSe" ? 2 : 1;
    } else if (turnus === "WiSe") {
      targetSem = startTurnus === "WiSe" ? 1 : 2;
    }
    if (targetSem > standardSemesters) targetSem = standardSemesters;
    semesterBuckets[targetSem].push(mod);
  }

  // --- MULTI-SEMESTER FLOWCHART GEOMETRY ---
  const CARD_WIDTH = 240;
  const CARD_HEIGHT = 54;
  const ROW_GAP = 22;
  const STEP_Y = CARD_HEIGHT + ROW_GAP; // 76px
  const HEADER_Y = 20;
  const CONTENT_START_Y = 86;
  const CORRIDOR_GAP = 100; // 100px clear corridor between semester columns

  const getColX = (sem: number) => 60 + (sem - 1) * (CARD_WIDTH + CORRIDOR_GAP);

  const nodePositions = new Map<string, { x: number; y: number }>();

  // Sort helper: Pflicht first, then Career, then inPlan, then ID
  const sortModuleList = (mods: Module[]) => {
    return [...mods].sort((a, b) => {
      const aMand = mandatorySet.has(a.id) ? 1 : 0;
      const bMand = mandatorySet.has(b.id) ? 1 : 0;
      if (aMand !== bMand) return bMand - aMand;

      const aCareer = careerPrioritySet.has(a.id) ? 1 : 0;
      const bCareer = careerPrioritySet.has(b.id) ? 1 : 0;
      if (aCareer !== bCareer) return bCareer - aCareer;

      const aPlan = planMap.has(a.id) ? 1 : 0;
      const bPlan = planMap.has(b.id) ? 1 : 0;
      if (aPlan !== bPlan) return bPlan - aPlan;

      return a.id.localeCompare(b.id);
    });
  };

  // Find consecutive prerequisite pairs (sem -> sem+1) to align horizontally
  const pairedModules = new Set<string>();
  const pairedRows: Array<{ srcId: string; tgtId: string; srcSem: number; tgtSem: number }> = [];

  for (let s = 1; s < standardSemesters; s++) {
    for (const mod of semesterBuckets[s] || []) {
      const targets = unlocksMap.get(mod.id) || [];
      for (const tgt of targets) {
        if (filteredIds.has(tgt) && (semesterBuckets[s + 1] || []).some((m) => m.id === tgt)) {
          if (!pairedModules.has(mod.id) && !pairedModules.has(tgt)) {
            pairedModules.add(mod.id);
            pairedModules.add(tgt);
            pairedRows.push({ srcId: mod.id, tgtId: tgt, srcSem: s, tgtSem: s + 1 });
            break;
          }
        }
      }
    }
  }

  // Row tracking per semester column
  const semCurrentRow: Record<number, number> = {};
  for (let s = 1; s <= standardSemesters; s++) {
    semCurrentRow[s] = 0;
  }

  // Assign paired prerequisite rows
  for (const pair of pairedRows) {
    const row = Math.max(semCurrentRow[pair.srcSem], semCurrentRow[pair.tgtSem]);
    const y = CONTENT_START_Y + row * STEP_Y;

    nodePositions.set(pair.srcId, { x: getColX(pair.srcSem), y });
    nodePositions.set(pair.tgtId, { x: getColX(pair.tgtSem), y });

    semCurrentRow[pair.srcSem] = row + 1;
    semCurrentRow[pair.tgtSem] = row + 1;
  }

  // Place remaining unpaired modules in each semester column
  for (let s = 1; s <= standardSemesters; s++) {
    const unpaired = sortModuleList(
      (semesterBuckets[s] || []).filter((m) => !pairedModules.has(m.id))
    );

    for (const m of unpaired) {
      const row = semCurrentRow[s];
      const y = CONTENT_START_Y + row * STEP_Y;
      nodePositions.set(m.id, { x: getColX(s), y });
      semCurrentRow[s] = row + 1;
    }
  }

  // --- BUILD REACT FLOW NODES ---
  const nodes: Node[] = [];

  // 1. Dynamic Lane Headers for 1 .. standardSemesters
  for (let s = 1; s <= standardSemesters; s++) {
    const semTurnus = getSemesterTurnus(startTurnus, s);
    const semCredits = (semesterBuckets[s] || []).reduce((sum, m) => sum + (m.credits || 5), 0);
    const isFinalSem = s === standardSemesters;

    nodes.push({
      id: `lane-header-${s}`,
      type: "laneHeader",
      position: { x: getColX(s), y: HEADER_Y },
      draggable: false,
      selectable: false,
      data: {
        title: `${s}. SEMESTER`,
        semester: s,
        turnus: semTurnus,
        targetCredits: semCredits > 0 ? semCredits : Math.round(targetTotal / standardSemesters),
        moduleCount: (semesterBuckets[s] || []).length,
        isFinalSemester: isFinalSem,
        subtitle: isFinalSem
          ? (locale === "en"
              ? (isBachelor ? "Bachelor Thesis & Graduation" : "Master Thesis & Graduation")
              : (isBachelor ? "Bachelorarbeit & Abschluss" : "Masterarbeit & Abschluss"))
          : (locale === "de"
              ? (s <= 2 ? "Basis- & Orientierungsphase" : "Vertiefungs- & Schwerpunktphase")
              : locale === "en"
              ? (s <= 2 ? "Foundation & Orientation Phase" : "Advanced & Specialization Phase")
              : (s <= 2 ? "Temel & Giriş Aşaması" : "İleri & Uzmanlık Aşaması")),
        width: CARD_WIDTH,
      } as LaneHeaderData,
    });
  }

  // 2. Flowchart Module Nodes
  for (const id of filteredIds) {
    const mod = allModulesMap.get(id);
    const pos = nodePositions.get(id) || { x: 100, y: 100 };
    if (!mod) continue;

    const isMandatory = mandatorySet.has(id);
    const isCareer = careerPrioritySet.has(id);
    const inPlan = planMap.has(id);
    const plannedSem = planMap.get(id)?.semester;
    const isCompleted = completedModules?.has(id) ?? false;
    const grade = moduleGrades?.[id];
    const conflictMsg = conflictByModuleId.get(id);
    const hasConflict = Boolean(conflictMsg);

    const catalogStr = isMandatory
      ? "Pflicht"
      : mod.verwendbarkeit?.[activeProfileName] || "Wahlmodul";

    let connectionState: "normal" | "active" | "predecessor" | "successor" | "dimmed" = "normal";
    if (focalId) {
      if (id === focalId) {
        connectionState = "active";
      } else if (predecessorsOfFocal.has(id)) {
        connectionState = "predecessor";
      } else if (successorsOfFocal.has(id)) {
        connectionState = "successor";
      } else {
        connectionState = "dimmed";
      }
    }

    const prList = prereqMap.get(id) || [];
    const unList = unlocksMap.get(id) || [];

    const badgeCareer = locale === "de" ? "Karriere" : locale === "en" ? "Career" : "Kariyer";
    const badgeCore = locale === "de" ? "Fach" : locale === "en" ? "Core" : "Bölüm";
    const badgeMandatory = locale === "en" ? "Required" : "Pflicht";
    const prereqTooltip =
      locale === "de"
        ? `${prList.length} Modul(e) als Voraussetzung erforderlich`
        : locale === "en"
        ? `${prList.length} prerequisite module(s) required`
        : `${prList.length} ders önkoşul olarak gereklidir`;
    const unlocksTooltip =
      locale === "de"
        ? `Schaltet ${unList.length} weiterführende(s) Modul(e) frei`
        : locale === "en"
        ? `Unlocks ${unList.length} advanced module(s)`
        : `Bu ders ${unList.length} ileri dersin önünü açar`;

    nodes.push({
      id: mod.id,
      type: "moduleNode",
      position: pos,
      data: {
        id: mod.id,
        title: mod.title,
        credits: mod.credits,
        turnus: mod.turnus,
        semester_recommended: mod.semester_recommended,
        catalog: catalogStr,
        is_mandatory: isMandatory,
        is_highlighted: isCareer,
        isInPlan: inPlan,
        plannedSemester: plannedSem,
        isCompleted,
        grade,
        hasConflict,
        conflictMessage: conflictMsg,
        prerequisiteCount: prList.length,
        prerequisites: prList,
        unlocksCount: unList.length,
        unlocks: unList,
        connectionState,
        responsible: mod.responsible,
        language: mod.language,
        career_tags: mod.career_tags || [],
        exam: mod.exam?.type || "Modulprüfung",
        badgeCareer,
        badgeCore,
        badgeMandatory,
        prereqTooltip,
        unlocksTooltip,
        onSelectModule,
      } as unknown as ModuleNodeData,
    });
  }

  // --- BUILD REACT FLOW EDGES ---
  const edges: Edge[] = [];
  let edgeIdx = 1;

  for (const edge of allEdges) {
    if (!filteredIds.has(edge.source) || !filteredIds.has(edge.target)) {
      continue;
    }

    const isHard = edge.type === "hard";
    const isConnectedToFocal =
      focalId && (edge.source === focalId || edge.target === focalId);
    const isDimmed = focalId && !isConnectedToFocal;

    const strokeColor = isConnectedToFocal
      ? isHard
        ? "#DC2626"
        : "#4F46E5"
      : isHard
      ? "#DC2626"
      : "#4F46E5";

    const strokeWidth = isConnectedToFocal ? 3 : isHard ? 2.2 : 1.6;

    edges.push({
      id: `edge-${edge.source}-${edge.target}-${edgeIdx++}`,
      source: edge.source,
      target: edge.target,
      type: "smoothstep",
      animated: isHard || Boolean(isConnectedToFocal),
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: strokeColor,
        width: 14,
        height: 14,
      },
      style: {
        stroke: strokeColor,
        strokeWidth,
        strokeDasharray: isHard ? undefined : "4,4",
        opacity: isDimmed ? 0.15 : 1,
        transition: "opacity 0.2s ease, stroke 0.2s ease, stroke-width 0.2s ease",
      },
      label: locale === "de"
        ? (isHard ? "Pflicht" : "Empfohlen")
        : locale === "en"
        ? (isHard ? "Required" : "Recommended")
        : (isHard ? "Zorunlu" : "Tavsiye"),
      labelStyle: {
        fill: strokeColor,
        fontSize: 9,
        fontWeight: 700,
      },
      labelBgStyle: {
        fill: "#FFFFFF",
        rx: 3,
        ry: 3,
        stroke: "#E6E0D2",
        strokeWidth: 1,
      },
      data: {
        prerequisite_type: edge.type,
        is_hard: isHard,
      },
    });
  }

  return {
    nodes,
    edges,
    stats: {
      totalModules: filteredIds.size,
      totalSemesters: standardSemesters,
      edgeCount: edges.length,
      prereqChainCount: pairedRows.length,
    },
  };
}
