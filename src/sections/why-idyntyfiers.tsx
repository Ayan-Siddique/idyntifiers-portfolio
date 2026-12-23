"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Title from "@/components/Title";
import {
  EDITORIAL_EASE,
  RevealText,
  VIEWPORT_ONCE,
} from "@/components/ui/text-reveal";

type Differentiator = {
  number: string;
  title: string;
  description: string;
  tag: string;
};

const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "Problem-First Thinking",
    tag: "CLARITY BEFORE CODE",
    description:
      "We start by understanding the challenge, identifying opportunities and finding the right direction before writing a single line of code.",
  },
  {
    number: "02",
    title: "Built Around Your Needs",
    tag: "TAILORED ARCHITECTURE",
    description:
      "No predefined solutions. We shape every project around your business objectives, requirements and long-term vision.",
  },
  {
    number: "03",
    title: "Smart & Practical Solutions",
    tag: "INTENTIONAL ENGINEERING",
    description:
      "Technology should solve problems, not create unnecessary complexity. We balance performance, quality and budget to deliver practical results.",
  },
  {
    number: "04",
    title: "A Partner, Not Just a Vendor",
    tag: "LONG-TERM COLLABORATION",
    description:
      "We believe great work comes from collaboration, transparency and continuous communication. Your growth matters beyond project delivery.",
  },
];

function ArchitecturalCornerGraphic() {
  return (
    <svg
      viewBox="0 0 220 84"
      fill="none"
      aria-hidden="true"
      className="my-4 w-full max-w-[220px] transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
    >
      <line
        x1="0"
        y1="42"
        x2="220"
        y2="42"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      <line
        x1="48"
        y1="10"
        x2="48"
        y2="74"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      <line
        x1="168"
        y1="16"
        x2="168"
        y2="68"
        stroke="rgba(255,255,255,0.3)"
        strokeDasharray="3 3"
        strokeWidth="1"
      />
      <line
        x1="48"
        y1="42"
        x2="168"
        y2="42"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.5"
      />
      <rect
        x="43"
        y="37"
        width="10"
        height="10"
        fill="#004AE0"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <circle cx="168" cy="42" r="4" fill="#FFFFFF" />
      <circle
        cx="168"
        cy="42"
        r="11"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function WhyIdyntyfiers() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const revealInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };

  const itemTransition = (delay: number) => ({
    duration: 0.62,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EDITORIAL_EASE,
  });

  const [lead, second, third, fourth] = DIFFERENTIATORS;

  return (
    <section
      id="why-idyntyfiers"
      className="w-full bg-[#080808] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Shared Editorial Section Heading */}
        <Title
          eyebrow="WHY IDYNTIFIERS"
          heading="Not just building software."
          subHeading="Building what matters."
          description="We combine thoughtful problem-solving, practical engineering and a deep understanding of business needs to create technology that delivers real value."
          linkText="Start a partnership"
          linkHref="#contact"
          className="mb-12 md:mb-14"
        />

        {/* Asymmetric Editorial Bento Grid Matching Services */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* 01 — Problem-First Thinking: Electric Blue Lead Card */}
          <motion.article
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={itemTransition(0)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#004AE0] p-7 text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,82,255,0.24)] sm:p-9 md:col-span-2 lg:col-span-7 lg:p-10 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-12">
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <RevealText delay={0.05} yOffset={6}>
                    <span className="inline-block font-mono text-xs font-semibold tracking-[0.18em] text-blue-100/80 uppercase">
                      {lead.tag}
                    </span>
                  </RevealText>
                  <RevealText delay={0.11} yOffset={10}>
                    <h3 className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl">
                      {lead.title}
                    </h3>
                  </RevealText>
                  <RevealText delay={0.18} yOffset={10}>
                    <p className="mt-4 text-base leading-relaxed text-blue-50/90 sm:text-lg">
                      {lead.description}
                    </p>
                  </RevealText>
                </div>

                <RevealText delay={0.25} yOffset={8}>
                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-85"
                  >
                    <span>Explore how we solve</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                </RevealText>
              </div>

              <div className="flex flex-col justify-between md:col-span-5 md:items-end">
                <span
                  aria-hidden="true"
                  className="font-mono text-[64px] leading-none font-bold tracking-tighter text-white/25 transition-colors duration-300 select-none group-hover:text-white/40 sm:text-[84px] lg:text-[96px]"
                >
                  {lead.number}
                </span>
                <ArchitecturalCornerGraphic />
              </div>
            </div>
          </motion.article>

          {/* 02 — Built Around Your Needs: Warm Cream Card */}
          <motion.article
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={itemTransition(0.06)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#F5EAD0] p-7 text-neutral-950 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(180,130,20,0.14)] sm:p-9 md:col-span-1 lg:col-span-5 lg:p-10 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="font-mono text-[56px] leading-none font-bold tracking-tighter text-amber-950/20 transition-colors duration-300 select-none group-hover:text-amber-950/35 sm:text-[68px]"
              >
                {second.number}
              </span>

              <svg
                viewBox="0 0 88 56"
                fill="none"
                aria-hidden="true"
                className="h-14 w-22 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <rect
                  x="6"
                  y="8"
                  width="32"
                  height="40"
                  rx="4"
                  stroke="#78350F"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <rect
                  x="46"
                  y="8"
                  width="36"
                  height="18"
                  rx="4"
                  fill="#B45309"
                  fillOpacity="0.16"
                  stroke="#78350F"
                  strokeOpacity="0.6"
                  strokeWidth="1.4"
                />
                <rect
                  x="46"
                  y="32"
                  width="36"
                  height="16"
                  rx="4"
                  stroke="#78350F"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
              </svg>
            </div>

            <div className="mt-8">
              <RevealText delay={0.1} yOffset={6}>
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-amber-950/65 uppercase">
                  {second.tag}
                </span>
              </RevealText>
              <RevealText delay={0.15} yOffset={10}>
                <h3 className="mt-2 text-2xl leading-[1.15] font-semibold tracking-tight text-neutral-950 sm:text-3xl">
                  {second.title}
                </h3>
              </RevealText>
              <RevealText delay={0.22} yOffset={10}>
                <p className="mt-3 text-base leading-relaxed text-neutral-700">
                  {second.description}
                </p>
              </RevealText>
            </div>
          </motion.article>

          {/* 03 — Smart & Practical Solutions: Warm Yellow Card */}
          <motion.article
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={itemTransition(0.1)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#F5B700] p-7 text-neutral-950 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(245,180,0,0.22)] sm:p-9 md:col-span-1 lg:col-span-5 lg:p-10 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-950/15 pb-5">
              <div>
                <RevealText delay={0.1} yOffset={6}>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-neutral-950/70 uppercase">
                    {third.tag}
                  </span>
                </RevealText>
                <RevealText delay={0.15} yOffset={10}>
                  <h3 className="mt-2 text-2xl leading-[1.15] font-semibold tracking-tight text-neutral-950 sm:text-3xl">
                    {third.title}
                  </h3>
                </RevealText>
              </div>
              <span
                aria-hidden="true"
                className="font-mono text-[56px] leading-none font-bold tracking-tighter text-neutral-950/20 transition-colors duration-300 select-none group-hover:text-neutral-950/35 sm:text-[64px]"
              >
                {third.number}
              </span>
            </div>

            <RevealText delay={0.22} yOffset={10}>
              <p className="mt-6 text-base leading-relaxed text-neutral-900/85 sm:text-[17px]">
                {third.description}
              </p>
            </RevealText>
          </motion.article>

          {/* 04 — A Partner, Not Just a Vendor: Soft Lavender Card */}
          <motion.article
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={itemTransition(0.14)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#E4DDFF] p-7 text-neutral-950 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(124,58,237,0.14)] sm:p-9 md:col-span-2 lg:col-span-7 lg:p-10 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <RevealText delay={0.12} yOffset={6}>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-violet-950/70 uppercase">
                    {fourth.tag}
                  </span>
                </RevealText>
                <RevealText delay={0.18} yOffset={10}>
                  <h3 className="mt-2 text-2xl leading-[1.15] font-semibold tracking-tight text-neutral-950 sm:text-3xl lg:text-[34px]">
                    {fourth.title}
                  </h3>
                </RevealText>
              </div>

              <span
                aria-hidden="true"
                className="font-mono text-[60px] leading-none font-bold tracking-tighter text-violet-950/20 transition-colors duration-300 select-none group-hover:text-violet-950/35 sm:text-[76px]"
              >
                {fourth.number}
              </span>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-5 border-t border-violet-950/15 pt-5 sm:flex-row sm:items-end">
              <RevealText delay={0.24} yOffset={10}>
                <p className="max-w-xl text-base leading-relaxed text-neutral-700">
                  {fourth.description}
                </p>
              </RevealText>

              <RevealText delay={0.3} yOffset={8}>
                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-violet-950"
                >
                  <span>Start a partnership</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                </a>
              </RevealText>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
