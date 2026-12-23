"use client";

import { useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Title from "@/components/Title";
import { APPROACH_STAGES } from "@/components/approach/approach-data";
import { StageContentPanel } from "@/components/approach/stage-content-panel";
import { TimelineNavigation } from "@/components/approach/timeline-navigation";
import { cn } from "@/lib/utils";

export function Approach() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      APPROACH_STAGES.length - 1,
      Math.max(0, Math.floor(latest * APPROACH_STAGES.length)),
    );
    setActiveStage((prev) => (prev === next ? prev : next));
  });

  const handleSelectStage = (index: number) => {
    setActiveStage(index);
    const track = scrollTrackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const trackTop = window.scrollY + rect.top;
    const targetFraction = (index + 0.5) / APPROACH_STAGES.length;
    window.scrollTo({
      top: trackTop + scrollable * targetFraction,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const currentStage = APPROACH_STAGES[activeStage] ?? APPROACH_STAGES[0];

  return (
    <section
      id="approach"
      className="w-full bg-[#080808] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Shared Editorial Section Heading */}
        <Title
          eyebrow="HOW WE WORK"
          heading="From understanding problems"
          subHeading="to building possibilities."
          description="Every successful solution starts with understanding. Our approach brings together thoughtful planning, purposeful engineering and continuous improvement to turn challenges into meaningful digital experiences."
          linkText="Start a project"
          linkHref="#contact"
          className="mb-12 md:mb-14"
        />

        {/* DESKTOP & TABLET: Scroll-Driven Synchronized Two-Column Experience */}
        <div
          ref={scrollTrackRef}
          className="relative hidden md:block md:h-[300vh] lg:h-[320vh]"
        >
          <div className="sticky top-24 flex min-h-[calc(100vh-7rem)] items-center py-4">
            <div className="grid w-full grid-cols-12 items-center gap-6 lg:gap-10">
              {/* Left Column: Process Navigation */}
              <div className="col-span-5 rounded-3xl bg-[#111111] p-7 ring-1 ring-white/10 lg:col-span-4 lg:p-8">
                <TimelineNavigation
                  stages={APPROACH_STAGES}
                  activeStage={activeStage}
                  progress={smoothProgress}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelectStage={handleSelectStage}
                />
              </div>

              {/* Right Column: Dynamic Active Content Panel */}
              <div className="col-span-7 lg:col-span-8">
                <StageContentPanel
                  stage={currentStage}
                  totalStages={APPROACH_STAGES.length}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: Compact Vertical Timeline with Inline Expandable Stage Content */}
        <div className="relative pl-8 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-[#292929]"
          />

          <div className="space-y-6">
            {APPROACH_STAGES.map((stage, index) => {
              const isCurrent = activeStage === index;
              const isCompleted = index < activeStage;

              return (
                <div key={stage.number} className="relative">
                  <button
                    type="button"
                    aria-expanded={isCurrent}
                    onClick={() => setActiveStage(index)}
                    className="group relative flex w-full cursor-pointer items-start gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1.5 -left-8 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none",
                        isCurrent || isCompleted
                          ? "border-[#FF7900] bg-[#FF7900]"
                          : "border-[#3A3A3A] bg-[#080808]",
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
                            "font-mono text-xs font-semibold tracking-[0.16em]",
                            isCurrent ? "text-[#FF7900]" : "text-zinc-500",
                          )}
                        >
                          {stage.number}
                        </span>
                        <h3
                          className={cn(
                            "text-lg font-semibold tracking-tight",
                            isCurrent || isCompleted
                              ? "text-white"
                              : "text-zinc-400",
                          )}
                        >
                          {stage.title}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-sm text-zinc-400">
                        {stage.subtitle}
                      </p>
                    </div>
                  </button>

                  {isCurrent && (
                    <div className="mt-4">
                      <StageContentPanel
                        stage={stage}
                        totalStages={APPROACH_STAGES.length}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
