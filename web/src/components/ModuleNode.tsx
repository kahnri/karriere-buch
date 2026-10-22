"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Check, Sparkles, AlertTriangle, KeyRound } from "lucide-react";

export interface ModuleNodeData {
  id: string;
  title: string;
  credits: number;
  turnus: string;
  semester_recommended: number | string;
  catalog: string;
  is_mandatory: boolean;
  is_highlighted: boolean;
  isInPlan?: boolean;
  plannedSemester?: number;
  isCompleted?: boolean;
  grade?: string;
  hasConflict?: boolean;
  conflictMessage?: string;
  prerequisiteCount?: number;
  prerequisites?: string[];
  unlocksCount?: number;
  unlocks?: string[];
  connectionState?: "normal" | "active" | "predecessor" | "successor" | "dimmed";
  responsible: string;
  language: string;
  career_tags: string[];
  exam: string;
  badgeCareer?: string;
  badgeCore?: string;
  badgeMandatory?: string;
  prereqTooltip?: string;
  unlocksTooltip?: string;
  onSelectModule?: (id: string) => void;
  onHoverModule?: (id: string | null) => void;
  [key: string]: unknown;
}

function ModuleNodeComponent({ data }: NodeProps) {
  const nodeData = data as unknown as ModuleNodeData;
  const isHardMandatory = nodeData.is_mandatory || nodeData.catalog === "Pflicht";
  const isCareerTarget = nodeData.is_highlighted;
  const isCompleted = Boolean(nodeData.isCompleted);
  const hasConflict = Boolean(nodeData.hasConflict);
  const state = nodeData.connectionState || "normal";
  const isDimmed = state === "dimmed";

  // Indicator color on the left accent edge
  let accentColor = "bg-[#CBD5E1] dark:bg-[#475569]"; // default neutral elective
  if (hasConflict) {
    accentColor = "bg-[#DC2626]"; // conflict red
  } else if (isCompleted) {
    accentColor = "bg-[#10B981]"; // passed emerald
  } else if (isHardMandatory) {
    accentColor = "bg-[#121212] dark:bg-white"; // mandatory black / white
  } else if (isCareerTarget) {
    accentColor = "bg-[#F59E0B]"; // career & specialization vibrant amber
  } else if (nodeData.isInPlan) {
    accentColor = "bg-[#3B82F6]"; // graduation completion blue
  }

  // Border & Glow styling based on connection / focus state
  let containerClasses = "bg-white dark:bg-[#1A1A1A] border border-[#E2DCCF] dark:border-[#2D2D2D] hover:border-[#121212] dark:hover:border-[#666666] shadow-2xs hover:shadow-sm";
  if (state === "active") {
    containerClasses = "bg-[#FCFBF9] dark:bg-[#222222] border-2 border-[#121212] dark:border-white ring-3 ring-[#121212]/15 dark:ring-white/20 shadow-md scale-[1.02] z-30";
  } else if (state === "predecessor") {
    containerClasses = "bg-amber-50/90 dark:bg-amber-950/40 border-2 border-amber-600 dark:border-amber-500 ring-3 ring-amber-500/25 shadow-md scale-[1.02] z-20";
  } else if (state === "successor") {
    containerClasses = "bg-emerald-50/90 dark:bg-emerald-950/40 border-2 border-emerald-600 dark:border-emerald-500 ring-3 ring-emerald-500/25 shadow-md scale-[1.02] z-20";
  } else if (hasConflict) {
    containerClasses = "bg-rose-50/80 dark:bg-rose-950/30 border-1.5 border-rose-500 dark:border-rose-500 shadow-2xs";
  } else if (isCompleted) {
    containerClasses = "bg-emerald-50/60 dark:bg-emerald-950/25 border-1.5 border-emerald-400 dark:border-emerald-700 shadow-2xs";
  } else if (isHardMandatory) {
    containerClasses = "bg-white dark:bg-[#1C1C1C] border-1.5 border-[#121212] dark:border-[#444444] shadow-2xs";
  } else if (isCareerTarget) {
    containerClasses = "bg-[#FFFDF7] dark:bg-[#201A12] border-1.5 border-amber-400 dark:border-amber-600/70 hover:border-amber-600 dark:hover:border-amber-400 shadow-2xs";
  } else if (nodeData.isInPlan) {
    containerClasses = "bg-white dark:bg-[#151C26] border border-blue-200 dark:border-blue-800/60 hover:border-blue-400 dark:hover:border-blue-500 shadow-2xs";
  }

  return (
    <div
      onClick={() => nodeData.onSelectModule?.(nodeData.id)}
      onMouseEnter={() => nodeData.onHoverModule?.(nodeData.id)}
      onMouseLeave={() => nodeData.onHoverModule?.(null)}
      style={{ opacity: isDimmed ? 0.25 : 1 }}
      className={`relative w-[240px] h-[54px] rounded-xl pl-2.5 pr-2 py-1.5 transition-all duration-150 cursor-pointer select-none text-left font-sans flex items-center gap-2 overflow-hidden ${containerClasses}`}
      title={`${nodeData.id}: ${nodeData.title} (${nodeData.credits} LP)`}
    >
      {/* Left Input Handle (Target) */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-[#121212] dark:!bg-white !border !border-white dark:!border-[#121212] !rounded-full !-left-1"
      />

      {/* Left Accent Strip */}
      <div className={`w-1 h-8 rounded-full shrink-0 ${accentColor}`} />

      {/* Main Content (2 lines) */}
      <div className="flex-1 min-w-0 pr-1">
        {/* Row 1: ID, Turnus, Credits, Status */}
        <div className="flex items-center justify-between gap-1 leading-none mb-1">
          <div className="flex items-center gap-1">
            <span className="font-mono font-bold text-[11px] text-[#121212] dark:text-white tracking-tight">
              {nodeData.id}
            </span>
            <span className="text-[9px] font-semibold px-1 py-0.2 rounded bg-[#F1EDE2] dark:bg-[#262626] text-[#444444] dark:text-[#A3A3A3] border border-[#E6E0D2] dark:border-[#333333]">
              {nodeData.turnus === "WiSe+SoSe" ? "Wi+So" : nodeData.turnus}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {hasConflict && (
              <span
                className="flex items-center gap-0.5 text-[9px] font-bold text-white bg-rose-600 px-1 py-0.2 rounded"
                title={nodeData.conflictMessage || "Konflikt im Studienplan"}
              >
                <AlertTriangle className="w-2.5 h-2.5" />
              </span>
            )}
            {isCompleted ? (
              <span className="flex items-center gap-0.5 text-[9px] font-bold text-white bg-emerald-600 px-1 py-0.2 rounded shadow-2xs">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>{nodeData.grade ? nodeData.grade : nodeData.plannedSemester ? `S${nodeData.plannedSemester}` : "✓"}</span>
              </span>
            ) : nodeData.isInPlan ? (
              <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#059669] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1 py-0.2 rounded border border-emerald-200 dark:border-emerald-800">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>{nodeData.plannedSemester ? `S${nodeData.plannedSemester}` : "Plan"}</span>
              </span>
            ) : null}
            {isHardMandatory && !nodeData.isInPlan && !isCompleted && (
              <span className="text-[9px] font-bold px-1 py-0.2 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
                {nodeData.badgeMandatory || "Pflicht"}
              </span>
            )}
            {isCareerTarget && !isCompleted && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 flex items-center gap-0.5">
                <Sparkles className="w-2 h-2 text-amber-600 dark:text-amber-400" />
                <span>{nodeData.badgeCareer || "Kariyer"}</span>
              </span>
            )}
            {!isHardMandatory && !isCareerTarget && nodeData.isInPlan && !isCompleted && (
              <span className="text-[9px] font-medium px-1 py-0.2 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {nodeData.badgeCore || "Bölüm"}
              </span>
            )}
            <span className="font-mono text-[10px] font-bold text-[#121212] dark:text-[#E5E5E5]">
              {nodeData.credits} LP
            </span>
          </div>
        </div>

        {/* Row 2: Title & Prereq Indicators */}
        <div className="flex items-center justify-between gap-1 leading-tight">
          <h4 className="font-semibold text-[#121212] dark:text-[#EDEDED] text-[11px] truncate" title={nodeData.title}>
            {nodeData.title}
          </h4>

          {/* Inline Prerequisite / Unlock Pill */}
          <div className="flex items-center gap-0.5 shrink-0">
            {Boolean(nodeData.prerequisiteCount && nodeData.prerequisiteCount > 0) && (
              <span
                className="text-[9px] font-bold px-1 py-0.2 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700"
                title={nodeData.prereqTooltip || `${nodeData.prerequisiteCount} ders önkoşul olarak gereklidir`}
              >
                ⚠️{nodeData.prerequisiteCount}
              </span>
            )}
            {Boolean(nodeData.unlocksCount && nodeData.unlocksCount > 0) && (
              <span
                className="text-[9px] font-bold px-1 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700"
                title={nodeData.unlocksTooltip || `Bu ders ${nodeData.unlocksCount} ileri dersin önünü açar`}
              >
                🔓{nodeData.unlocksCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Output Handle (Source) */}
      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-[#121212] dark:!bg-white !border !border-white dark:!border-[#121212] !rounded-full !-right-1"
      />
    </div>
  );
}

export const ModuleNode = memo(ModuleNodeComponent);
