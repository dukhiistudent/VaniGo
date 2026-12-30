"use client";
import { Check, Crown, Star } from "lucide-react";
import Link from "next/link";
import { CircularProgressbarWithChildren } from "react-circular-progressbar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import "react-circular-progressbar/dist/styles.css";
type LessonButtonProps = { id: number; index: number; totalCount: number; locked?: boolean; current?: boolean; percentage: number };
export const LessonButton = ({ id, index, totalCount, locked, current, percentage }: LessonButtonProps) => {
  const cycleLength = 8;
  const cycleIndex = index % cycleLength;
  let indentationLevel;
  if (cycleIndex <= 2) indentationLevel = cycleIndex;
  else if (cycleIndex <= 4) indentationLevel = 4 - cycleIndex;
  else if (cycleIndex <= 6) indentationLevel = 4 - cycleIndex;
  else indentationLevel = cycleIndex - 8;
  const rightPosition = indentationLevel * 40;
  const isFirst = index === 0;
  const isLast = index === totalCount;
  const isCompleted = !current && !locked;
  const Icon = isCompleted ? Check : isLast ? Crown : Star;
  const href = isCompleted ? `/lesson/${id}` : "/lesson";
  return (
    <Link href={href} prefetch aria-disabled={locked} style={{ pointerEvents: locked ? "none" : "auto" }}>
      <div className="vanigo-path-wrap" style={{ right: `${rightPosition}px`, marginTop: isFirst && !isCompleted ? 42 : 22 }}>
        {current ? (
          <div className="relative h-[102px] w-[102px]">
            <div className="vanigo-start-pill absolute -top-5 left-2.5 z-10 animate-bounce rounded-xl px-3 py-2 text-[10px] font-extrabold uppercase tracking-[.12em]">Begin<div className="absolute -bottom-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent border-t-[#fffaf0]" aria-hidden /></div>
            <CircularProgressbarWithChildren value={Number.isNaN(percentage) ? 0 : percentage} styles={{ path: { stroke: "#d59a43", strokeLinecap: "round" }, trail: { stroke: "#e9dfcf" } }}>
              <Button size="rounded" variant="secondary" className="vanigo-path-node h-[70px] w-[70px]"><Icon className="h-9 w-9 fill-current stroke-[2.5]" /></Button>
            </CircularProgressbarWithChildren>
          </div>
        ) : (
          <Button size="rounded" variant={locked ? "locked" : "secondary"} className={cn("vanigo-path-node h-[70px] w-[70px]", locked && "vanigo-path-node-locked")}><Icon className={cn("h-9 w-9", isCompleted ? "fill-none stroke-[3]" : "fill-current")} /></Button>
        )}
      </div>
    </Link>
  );
};
