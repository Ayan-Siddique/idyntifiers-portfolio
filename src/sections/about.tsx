"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Title from "@/components/Title";
import { AboutArchitectureVisual } from "@/components/about/about-visual";
import {
  EDITORIAL_EASE,
  RevealText,
  VIEWPORT_ONCE,
} from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

type Principle = {
  number: string;
  tag: string;
  title: string;
  description: string;
  cardClass: string;
  numberClass: string;
  tagClass: string;
  titleClass: string;
  descClass: string;
  dividerClass: string;
  arrowClass: string;
};

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    tag: "Discovery & Clarity",
    title: "Problem First",
    description:
      "We understand the challenge before deciding on the technology.",
    cardClass:
      "bg-[#004AE0] text-white hover:shadow-[0_24px_48px_rgba(0,82,255,0.24)]",
    numberClass: "text-white/25 group-hover:text-white/45",
    tagClass: "text-blue-100/80",
    titleClass: "text-white",
    descClass: "text-blue-50/90",
    dividerClass: "border-white/20",
    arrowClass: "text-white",
  },
  {
    number: "02",
    tag: "Business Alignment",
    title: "Built With Purpose",
    description:
      "Every solution is designed around real business needs and practical outcomes.",
    cardClass:
      "bg-[#E4DDFF] text-neutral-950 hover:shadow-[0_20px_40px_rgba(124,58,237,0.14)]",
    numberClass: "text-violet-950/20 group-hover:text-violet-950/35",
    tagClass: "text-violet-950/70",
    titleClass: "text-neutral-950",
    descClass: "text-neutral-700",
    dividerClass: "border-violet-950/15",
    arrowClass: "text-violet-950",
  },
  {
    number: "03",
    tag: "Long-Term Architecture",
    title: "Designed For Growth",
    description:
      "We build scalable, maintainable solutions that evolve alongside businesses.",
    cardClass:
      "bg-[#D6EFE1] text-neutral-950 hover:shadow-[0_20px_40px_rgba(21,128,61,0.14)]",
    numberClass: "text-emerald-950/20 group-hover:text-emerald-950/35",
    tagClass: "text-emerald-950/70",
    titleClass: "text-neutral-950",
    descClass: "text-neutral-700",
    dividerClass: "border-emerald-950/15",
    arrowClass: "text-emerald-950",
  },
];

export function About() {
  const [activePrinciple, setActivePrinciple] = useState<number | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const revealInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };

  return (
    <section
      id="about"
      className="w-full bg-[#080808] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Shared Editorial Section Heading */}
        <Title
          eyebrow="ABOUT IDYNTIFIERS"
          heading="Technology should solve problems."
          subHeading="Not create more of them."
          description="At Idyntifiers, we identify business challenges and turn them into practical digital solutions. We combine thoughtful strategy, modern technology and purposeful development to help businesses move forward."
          linkText="Work with us"
          linkHref="#contact"
          className="mb-12 md:mb-14"
        />

        {/* Bento Composition Matching Services & Tech Stack */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Architectural Visual Card */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className="lg:col-span-6"
          >
            <AboutArchitectureVisual activePrinciple={activePrinciple} />
          </motion.div>

          {/* Right Column: Three Signature Bento Principle Cards */}
          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {PRINCIPLES.map((principle, index) => {
              const isHighlighted = activePrinciple === index;
              const baseDelay = prefersReducedMotion ? 0 : index * 0.1;
              return (
                <motion.button
                  key={principle.number}
                  type="button"
                  aria-pressed={isHighlighted}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.62,
                    delay: baseDelay,
                    ease: EDITORIAL_EASE,
                  }}
                  onClick={() =>
                    setActivePrinciple((prev) =>
                      prev === index ? null : index,
                    )
                  }
                  onMouseEnter={() => setActivePrinciple(index)}
                  onMouseLeave={() => setActivePrinciple(null)}
                  onFocus={() => setActivePrinciple(index)}
                  onBlur={() => setActivePrinciple(null)}
                  className={cn(
                    "group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-7 text-left ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:p-8 motion-reduce:transition-none motion-reduce:transform-none",
                    principle.cardClass,
                    isHighlighted && "-translate-y-1 ring-2 ring-[#FF7900]",
                  )}
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <div>
                      <RevealText delay={baseDelay + 0.05} yOffset={6}>
                        <span
                          className={cn(
                            "inline-block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase",
                            principle.tagClass,
                          )}
                        >
                          {principle.tag}
                        </span>
                      </RevealText>
                      <RevealText delay={baseDelay + 0.1} yOffset={8}>
                        <h3
                          className={cn(
                            "mt-2 text-2xl leading-[1.15] font-semibold tracking-tight sm:text-[28px]",
                            principle.titleClass,
                          )}
                        >
                          {principle.title}
                        </h3>
                      </RevealText>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-mono text-[52px] leading-none font-bold tracking-tighter transition-colors duration-300 select-none sm:text-[64px]",
                        principle.numberClass,
                      )}
                    >
                      {principle.number}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "mt-5 flex items-end justify-between gap-4 border-t pt-4",
                      principle.dividerClass,
                    )}
                  >
                    <RevealText delay={baseDelay + 0.16} yOffset={8}>
                      <p
                        className={cn(
                          "max-w-lg text-sm leading-relaxed sm:text-base",
                          principle.descClass,
                        )}
                      >
                        {principle.description}
                      </p>
                    </RevealText>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none",
                        principle.arrowClass,
                      )}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
