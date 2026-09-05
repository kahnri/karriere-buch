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
  width?: number;
  [key: string]: unknown;
}

function LaneHeaderNodeComponent({ data }: NodeProps) {
  const laneData = data as unknown as LaneHeaderData;
  const isMasterThesis = laneData.semester === 3;

  return (
    <div
      style={{ width: laneData.width ? `${laneData.width}px` : "240px" }}
      className="pointer-events-none select-none rounded-xl bg-white/95 border border-[#E2DCCF] px-3 py-2 shadow-2xs backdrop-blur-md font-sans"
    >
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <div
            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-extrabold ${
              isMasterThesis
                ? "bg-[#121212] text-white"
                : "bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]"
            }`}
          >
            {laneData.semester}
          </div>
          <div>
            <h3 className="font-extrabold text-[11px] tracking-tight text-[#121212] uppercase leading-none">
              {laneData.title}
            </h3>
            <p className="text-[9px] text-[#737373] leading-none mt-0.5">
              {laneData.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-[#F8F6F0] text-[#121212] border border-[#E6E0D2]">
            {laneData.turnus}
          </span>
          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#121212] text-white">
            {laneData.targetCredits} LP
          </span>
        </div>
      </div>
    </div>
  );
}

export const LaneHeaderNode = memo(LaneHeaderNodeComponent);
