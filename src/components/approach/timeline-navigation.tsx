"use client";

import { motion, type MotionValue } from "framer-motion";
import type { ApproachStage } from "@/components/approach/approach-data";
import { cn } from "@/lib/utils";

interface TimelineNavigationProps {
  stages: ApproachStage[];
  activeStage: number;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean;
  onSelectStage: (index: number) => void;
}

export function TimelineNavigation({
  stages,
  activeStage,
  progress,
  prefersReducedMotion,
  onSelectStage,
}: TimelineNavigationProps) {
  return (
    <nav aria-label="Our approach stages" className="relative pl-9">
      {/* Continuous Vertical Progress Line Track */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-[#292929]"
      />

      {/* Progressive Brand Orange Fill */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: prefersReducedMotion ? 1 : progress,
          transformOrigin: "top",
        }}
        className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-[#FF7900]"
      />

      <div className="space-y-6 lg:space-y-7">
        {stages.map((stage, index) => {
          const isCurrent = activeStage === index;
          const isCompleted = index < activeStage;

          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => onSelectStage(index)}
              aria-current={isCurrent ? "step" : undefined}
              className="group relative flex w-full cursor-pointer items-start gap-4 rounded-xl py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
            >
              {/* Circular Stage Indicator */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-2.5 -left-9 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 motion-reduce:transition-none",
                  isCurrent
                    ? "scale-110 border-[#FF7900] bg-[#FF7900] ring-4 ring-[#FF7900]/20"
                    : isCompleted
                      ? "border-[#FF7900] bg-[#FF7900]"
                      : "border-[#3A3A3A] bg-[#111111] group-hover:border-zinc-500",
                )}
              >
                {isCurrent && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </span>

              <div className="min-w-0">
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold tracking-[0.16em] transition-colors duration-300 motion-reduce:transition-none",
                      isCurrent
                        ? "text-[#FF7900]"
                        : isCompleted
                          ? "text-zinc-300"
                          : "text-zinc-600 group-hover:text-zinc-400",
                    )}
                  >
                    {stage.number}
                  </span>
                  <h3
                    className={cn(
                      "text-base font-semibold tracking-tight transition-all duration-300 lg:text-lg motion-reduce:transition-none",
                      isCurrent
                        ? "text-white opacity-100"
                        : isCompleted
                          ? "text-zinc-300 opacity-75"
                          : "text-zinc-500 opacity-45 group-hover:text-zinc-300 group-hover:opacity-80",
                    )}
                  >
                    {stage.title}
                  </h3>
                </div>

                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed transition-all duration-300 sm:text-[13px] motion-reduce:transition-none",
                    isCurrent
                      ? "text-zinc-300 opacity-100"
                      : isCompleted
                        ? "text-zinc-400 opacity-70"
                        : "text-zinc-600 opacity-45 group-hover:opacity-75",
                  )}
                >
                  {stage.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
