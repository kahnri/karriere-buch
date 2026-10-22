"use client";

import React, { memo } from "react";
import { NodeProps } from "@xyflow/react";

export interface LaneHeaderData {
  title: string;
  semester: number;
  turnus: string;
  targetCredits: number;
  moduleCount: number;
  subtitle: string;
  isFinalSemester?: boolean;
  width?: number;
  [key: string]: unknown;
}

function LaneHeaderNodeComponent({ data }: NodeProps) {
  const laneData = data as unknown as LaneHeaderData;
  const isFinal = Boolean(laneData.isFinalSemester);

  return (
    <div
      style={{ width: laneData.width ? `${laneData.width}px` : "240px" }}
      className="pointer-events-none select-none rounded-xl bg-white/95 dark:bg-[#1C1C1C]/95 border border-[#E2DCCF] dark:border-[#333333] px-3 py-2 shadow-2xs backdrop-blur-md font-sans transition-colors"
    >
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <div
            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-extrabold ${
              isFinal
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
                : "bg-[#F1EDE2] dark:bg-[#2A2A2A] text-[#121212] dark:text-[#F5F5F5] border border-[#E6E0D2] dark:border-[#3E3E3E]"
            }`}
          >
            {laneData.semester}
          </div>
          <div>
            <h3 className="font-extrabold text-[11px] tracking-tight text-[#121212] dark:text-white uppercase leading-none">
              {laneData.title}
            </h3>
            <p className="text-[9px] text-[#737373] dark:text-[#A3A3A3] leading-none mt-0.5">
              {laneData.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-[#F8F6F0] dark:bg-[#262626] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333]">
            {laneData.turnus}
          </span>
          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
            {laneData.targetCredits} LP
          </span>
        </div>
      </div>
    </div>
  );
}

export const LaneHeaderNode = memo(LaneHeaderNodeComponent);
