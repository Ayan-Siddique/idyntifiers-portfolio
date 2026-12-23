"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ApproachStage } from "@/components/approach/approach-data";
import { EDITORIAL_EASE } from "@/components/ui/text-reveal";

interface StageContentPanelProps {
  stage: ApproachStage;
  totalStages: number;
  prefersReducedMotion: boolean;
}

export function StageContentPanel({
  stage,
  totalStages,
  prefersReducedMotion,
}: StageContentPanelProps) {
  const Visual = stage.Visual;
  const totalLabel = String(totalStages).padStart(2, "0");

  const fadeSlide = (delay: number, y = 10) => ({
    initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.54,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EDITORIAL_EASE,
    },
  });

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#111111] p-7 text-white ring-1 ring-white/10 sm:p-9 lg:p-10">
      {/* Subtle Top Orange Accent Line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[#FF7900]/80"
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage.number}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
        >
          {/* 1. Active Phase Label & Heading First */}
          <div className="flex items-start justify-between gap-4">
            <motion.div {...fadeSlide(0, 12)}>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF7900] uppercase">
                PHASE {stage.number} OF {totalLabel}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[38px] lg:leading-[1.1]">
                {stage.title}
              </h3>
            </motion.div>

            <motion.span
              {...fadeSlide(0.06, 8)}
              aria-hidden="true"
              className="font-mono text-[60px] leading-none font-bold tracking-tighter text-white/15 select-none sm:text-[80px] lg:text-[96px]"
            >
              {stage.number}
            </motion.span>
          </div>

          {/* 2. Description Reveals Next */}
          <motion.p
            {...fadeSlide(0.16, 10)}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
          >
            {stage.description}
          </motion.p>

          {/* 3. Visual Mockup Reveals Smoothly */}
          <motion.div
            {...fadeSlide(0.26, 8)}
            className="mt-6 flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080808] px-3 py-2 [&>svg]:max-h-[205px] lg:[&>svg]:max-h-[230px]"
          >
            <Visual isActive isCompleted={false} />
          </motion.div>

          {/* 4. Supporting Label & Bullet Points Afterward */}
          <div className="mt-6 border-t border-[#292929] pt-5">
            <motion.p
              {...fadeSlide(0.34, 6)}
              className="font-mono text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase"
            >
              KEY DELIVERABLES
            </motion.p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-zinc-200">
              {stage.deliverables.map((item, idx) => (
                <motion.li
                  key={item}
                  {...fadeSlide(0.4 + idx * 0.07, 8)}
                  className="flex items-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#FF7900]"
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
