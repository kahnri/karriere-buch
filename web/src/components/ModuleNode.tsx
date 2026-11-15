"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Check, AlertTriangle } from "lucide-react";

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

  // Subtle status indicator strip on the left edge
  let accentColor = "bg-stone-300 dark:bg-stone-700";
  if (hasConflict) {
    accentColor = "bg-[#DC2626]";
  } else if (isCompleted) {
    accentColor = "bg-emerald-500";
  } else if (isHardMandatory) {
    accentColor = "bg-[#1C1917] dark:bg-stone-200";
  } else if (isCareerTarget) {
    accentColor = "bg-amber-500";
  } else if (nodeData.isInPlan) {
    accentColor = "bg-sky-500";
  }

  // Crisp 1px surface borders, ring-2 only for active focus/connection states
  let containerClasses =
    "bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 shadow-2xs hover:shadow-sm";

  if (state === "active") {
    containerClasses =
      "bg-white dark:bg-[#1E1D1B] border border-[#1C1917] dark:border-stone-100 ring-2 ring-[#1C1917]/20 dark:ring-white/20 shadow-md z-30";
  } else if (state === "predecessor") {
    containerClasses =
      "bg-amber-50/90 dark:bg-amber-950/40 border border-amber-500 ring-2 ring-amber-500/25 shadow-sm z-20";
  } else if (state === "successor") {
    containerClasses =
      "bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-500 ring-2 ring-emerald-500/25 shadow-sm z-20";
  } else if (hasConflict) {
    containerClasses =
      "bg-rose-50/80 dark:bg-rose-950/30 border border-rose-400 dark:border-rose-600 shadow-2xs";
  } else if (isCompleted) {
    containerClasses =
      "bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-300/80 dark:border-emerald-800/70 shadow-2xs";
  }

  return (
    <div
      onClick={() => nodeData.onSelectModule?.(nodeData.id)}
      onMouseEnter={() => nodeData.onHoverModule?.(nodeData.id)}
      onMouseLeave={() => nodeData.onHoverModule?.(null)}
      style={{ opacity: isDimmed ? 0.25 : 1 }}
      className={`relative w-[240px] h-[54px] rounded-xl pl-2.5 pr-2.5 py-1.5 transition-all duration-150 cursor-pointer select-none text-left font-sans flex items-center gap-2 overflow-hidden ${containerClasses}`}
      title={`${nodeData.id}: ${nodeData.title} (${nodeData.credits} LP)`}
    >
      {/* Left Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-1.5 !h-1.5 !bg-[#1C1917] dark:!bg-stone-200 !border !border-white dark:!border-[#121211] !rounded-full !-left-1"
      />

      {/* Thin Status Accent Strip */}
      <div className={`w-1 h-7 rounded-full shrink-0 ${accentColor}`} />

      {/* Main Content (2 crisp lines) */}
      <div className="flex-1 min-w-0">
        {/* Row 1: Module ID + Turnus | Status + Credits */}
        <div className="flex items-center justify-between gap-1 leading-none mb-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono font-bold text-[10px] text-stone-500 dark:text-stone-400 tracking-tight truncate">
              {nodeData.id}
            </span>
            <span className="text-[9px] font-medium px-1 py-0.2 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 shrink-0">
              {nodeData.turnus === "WiSe+SoSe" ? "Wi+So" : nodeData.turnus}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {hasConflict && (
              <span
                className="text-rose-600 dark:text-rose-400"
                title={nodeData.conflictMessage || "Konflikt im Studienplan"}
              >
                <AlertTriangle className="w-3 h-3" />
              </span>
            )}
            {isCompleted ? (
              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-white bg-emerald-600 px-1 py-0.2 rounded">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>{nodeData.grade ? nodeData.grade : nodeData.plannedSemester ? `S${nodeData.plannedSemester}` : "✓"}</span>
              </span>
            ) : nodeData.isInPlan ? (
              <span className="text-[9px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1 py-0.2 rounded border border-emerald-200/80 dark:border-emerald-800">
                {nodeData.plannedSemester ? `S${nodeData.plannedSemester}` : "Plan"}
              </span>
            ) : null}
            {isCareerTarget && !isCompleted && (
              <span
                className="text-[10px] text-amber-500 leading-none"
                title={nodeData.badgeCareer || "Kariyer Hedefi İçin Öncelikli"}
              >
                ★
              </span>
            )}
            <span className="font-mono text-[10px] font-bold text-[#1C1917] dark:text-stone-200">
              {nodeData.credits} LP
            </span>
          </div>
        </div>

        {/* Row 2: Module Title + Compact Prerequisite Indicator */}
        <div className="flex items-center justify-between gap-1.5 leading-tight">
          <h4 className="font-semibold text-[#1C1917] dark:text-stone-100 text-[11px] truncate" title={nodeData.title}>
            {nodeData.title}
          </h4>

          {Boolean(nodeData.prerequisiteCount && nodeData.prerequisiteCount > 0) && (
            <span
              className="text-[9px] font-mono font-semibold text-amber-700 dark:text-amber-400 shrink-0"
              title={nodeData.prereqTooltip || `${nodeData.prerequisiteCount} Voraussetzungen`}
            >
              ↑{nodeData.prerequisiteCount}
            </span>
          )}
        </div>
      </div>

      {/* Right Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="!w-1.5 !h-1.5 !bg-[#1C1917] dark:!bg-stone-200 !border !border-white dark:!border-[#121211] !rounded-full !-right-1"
      />
    </div>
  );
}

export const ModuleNode = memo(ModuleNodeComponent);
