"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Title from "@/components/Title";
import {
  EDITORIAL_EASE,
  RevealText,
  VIEWPORT_ONCE,
} from "@/components/ui/text-reveal";

type ServiceData = {
  number: string;
  title: string;
  description: string;
  offerings: string[];
};

const AI_SERVICE: ServiceData = {
  number: "01",
  title: "Artificial Intelligence & ML",
  description: "Harness the power of data and intelligent automation.",
  offerings: [
    "GenAI Solutions",
    "LLMs",
    "Predictive Analytics",
    "Computer Vision",
  ],
};

const SOFTWARE_SERVICE: ServiceData = {
  number: "02",
  title: "Software Development",
  description: "Robust, scalable systems built for enterprise needs.",
  offerings: [
    "Custom Software",
    "SaaS Apps",
    "API Integration",
    "System Modernization",
  ],
};

const WEB_SERVICE: ServiceData = {
  number: "03",
  title: "Web Development",
  description: "High-performance websites and complex web platforms.",
  offerings: ["Full-Stack Dev", "E-commerce", "PWAs", "CMS Development"],
};

const MOBILE_SERVICE: ServiceData = {
  number: "04",
  title: "Mobile App Development",
  description: "Native and cross-platform apps that users love.",
  offerings: ["iOS & Android", "React Native", "App UI/UX", "Maintenance"],
};

const DESIGN_SERVICE: ServiceData = {
  number: "05",
  title: "UI/UX & Product Design",
  description: "Crafting intuitive interfaces and seamless user journeys.",
  offerings: [
    "UI/UX Design",
    "Prototyping",
    "Design Systems",
    "Product Design",
  ],
};

export function Services() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const cardInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };
  const staggerDelay = (base: number, step = 0.04) =>
    prefersReducedMotion ? 0 : base + step;

  return (
    <section
      id="services"
      className="w-full bg-white px-4 py-20 text-neutral-950 sm:px-6 md:py-28 lg:px-8 dark:bg-[#080808] dark:text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Reuse Existing Editorial Section Heading */}
        <Title
          eyebrow="WHAT WE DO"
          heading="Technology solutions "
          subHeading="built around your business."
          description="We identify challenges and create practical digital solutions that help businesses move forward."
          linkText="Start a project"
          linkHref="#contact"
          className="mb-12 md:mb-14"
        />

        {/* Editorial Asymmetric Bento Grid — 5 Distinct Service Compositions */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* 01: ARTIFICIAL INTELLIGENCE & ML — Electric Blue (Horizontal Feature Split, Title Top-Left) */}
          <motion.article
            initial={cardInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0052FF] p-7 text-white ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,82,255,0.24)] sm:p-9 md:col-span-2 lg:col-span-8 lg:p-10 dark:bg-[#004AE0] dark:ring-white/10"
          >
            <div className="relative z-10 grid h-full grid-cols-1 gap-8 md:grid-cols-12 md:items-stretch">
              {/* Left: Primary Focus Title, Description, Structured Offerings */}
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <RevealText delay={0.04} yOffset={8}>
                    <span className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-blue-100/80 uppercase">
                      Intelligence &amp; Automation
                    </span>
                  </RevealText>
                  <RevealText delay={0.1} yOffset={10}>
                    <h3 className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                      {AI_SERVICE.title}
                    </h3>
                  </RevealText>
                  <RevealText delay={0.16} yOffset={10}>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-blue-50/90 sm:text-lg">
                      {AI_SERVICE.description}
                    </p>
                  </RevealText>
                </div>

                <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/20 pt-5 text-xs font-medium text-blue-50/90 sm:text-sm">
                  {AI_SERVICE.offerings.map((item, idx) => (
                    <li key={item}>
                      <RevealText
                        delay={staggerDelay(0.2, idx * 0.04)}
                        yOffset={6}
                        className="flex items-center gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-white/80"
                        />
                        <span>{item}</span>
                      </RevealText>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Oversized Number + Abstract Neural Lattice Graphic + Inline CTA */}
              <div className="flex flex-col justify-between md:col-span-5 md:items-end">
                <span
                  aria-hidden="true"
                  className="font-mono text-[64px] leading-none font-bold tracking-tighter text-white/25 transition-colors duration-300 select-none group-hover:text-white/40 sm:text-[84px] lg:text-[104px]"
                >
                  {AI_SERVICE.number}
                </span>

                {/* Subtle Geometric Neural Lattice */}
                <svg
                  viewBox="0 0 220 120"
                  fill="none"
                  aria-hidden="true"
                  className="my-4 w-full max-w-[220px] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M24 30 L96 60 L24 92 M96 60 L156 26 M96 60 L156 94 M156 26 L198 60 L156 94"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.25"
                  />
                  {[
                    [24, 30],
                    [24, 92],
                    [156, 26],
                    [156, 94],
                    [198, 60],
                  ].map(([cx, cy]) => (
                    <circle
                      key={`${cx}-${cy}`}
                      cx={cx}
                      cy={cy}
                      r="4"
                      fill="#0052FF"
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth="1.5"
                    />
                  ))}
                  <circle cx="96" cy="60" r="7" fill="#FFFFFF" />
                  <circle
                    cx="96"
                    cy="60"
                    r="14"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                </svg>

                <a
                  href="#contact"
                  aria-label={`Explore ${AI_SERVICE.title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-85"
                >
                  <span>Discuss AI project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* 02: SOFTWARE DEVELOPMENT — Soft Lavender (Oversized Number Top + Stacked Systems Motif) */}
          <motion.article
            initial={cardInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.62,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#EDE9FE] p-7 text-neutral-950 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(124,58,237,0.12)] sm:p-9 md:col-span-1 lg:col-span-4 lg:p-9 dark:bg-[#E4DDFF] dark:ring-white/10"
          >
            {/* Top: Oversized Number + Layered Architecture Graphic */}
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="font-mono text-[56px] leading-none font-bold tracking-tighter text-violet-950/20 transition-colors duration-300 select-none group-hover:text-violet-950/35 sm:text-[68px]"
              >
                {SOFTWARE_SERVICE.number}
              </span>

              <svg
                viewBox="0 0 96 64"
                fill="none"
                aria-hidden="true"
                className="h-14 w-24 shrink-0 transition-transform duration-500 group-hover:-translate-y-1"
              >
                <rect
                  x="12"
                  y="8"
                  width="72"
                  height="12"
                  rx="2.5"
                  stroke="#4C1D95"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <rect
                  x="6"
                  y="26"
                  width="72"
                  height="12"
                  rx="2.5"
                  fill="#4C1D95"
                  fillOpacity="0.12"
                  stroke="#4C1D95"
                  strokeOpacity="0.6"
                  strokeWidth="1.4"
                />
                <rect
                  x="18"
                  y="44"
                  width="72"
                  height="12"
                  rx="2.5"
                  stroke="#4C1D95"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
              </svg>
            </div>

            {/* Bottom: Title, Description, Offerings & Clean Link */}
            <div className="mt-10">
              <RevealText delay={0.08} yOffset={10}>
                <h3 className="text-2xl leading-[1.15] font-semibold tracking-tight text-neutral-950 sm:text-3xl">
                  {SOFTWARE_SERVICE.title}
                </h3>
              </RevealText>
              <RevealText delay={0.14} yOffset={10}>
                <p className="mt-3 text-base leading-relaxed text-neutral-700">
                  {SOFTWARE_SERVICE.description}
                </p>
              </RevealText>

              <RevealText delay={0.2} yOffset={8}>
                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-violet-950/15 pt-4 text-xs font-medium text-neutral-700">
                  {SOFTWARE_SERVICE.offerings.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      <span>{item}</span>
                      {idx < SOFTWARE_SERVICE.offerings.length - 1 && (
                        <span aria-hidden="true" className="text-violet-950/30">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </RevealText>

              <RevealText delay={0.26} yOffset={8}>
                <a
                  href="#contact"
                  aria-label={`Explore ${SOFTWARE_SERVICE.title}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-950"
                >
                  <span>Build systems</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </RevealText>
            </div>
          </motion.article>

          {/* 03: WEB DEVELOPMENT — Warm Yellow (Split Header Band + Wireframe Grid Motif + Corner Number) */}
          <motion.article
            initial={cardInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.62,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EDITORIAL_EASE,
            }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#FFBE0B] p-7 text-neutral-950 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(245,180,0,0.22)] sm:p-9 md:col-span-1 lg:col-span-5 lg:p-9 dark:bg-[#F5B700] dark:ring-white/10"
          >
            {/* Top: Title + Inline Arrow (Heading at Top!) */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-950/15 pb-5">
              <RevealText delay={0.08} yOffset={10}>
                <h3 className="text-2xl leading-[1.12] font-semibold tracking-tight text-neutral-950 sm:text-3xl lg:text-[34px]">
                  {WEB_SERVICE.title}
                </h3>
              </RevealText>
              <a
                href="#contact"
                aria-label={`Explore ${WEB_SERVICE.title}`}
                className="mt-1 inline-flex shrink-0 items-center text-neutral-950 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight className="h-6 w-6" />
              </a>
            </div>

            {/* Middle: Abstract Browser Wireframe Geometry + Oversized Number */}
            <div className="my-6 flex items-center justify-between gap-4">
              <svg
                viewBox="0 0 156 84"
                fill="none"
                aria-hidden="true"
                className="h-20 w-40 shrink-0 transition-transform duration-500 group-hover:translate-x-1"
              >
                <rect
                  x="2"
                  y="2"
                  width="152"
                  height="80"
                  rx="6"
                  stroke="#171717"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <line
                  x1="2"
                  y1="18"
                  x2="154"
                  y2="18"
                  stroke="#171717"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <circle cx="13" cy="10" r="2" fill="#171717" fillOpacity="0.5" />
                <circle cx="21" cy="10" r="2" fill="#171717" fillOpacity="0.5" />
                <rect
                  x="12"
                  y="28"
                  width="54"
                  height="42"
                  rx="3"
                  fill="#171717"
                  fillOpacity="0.1"
                  stroke="#171717"
                  strokeOpacity="0.35"
                />
                <rect
                  x="76"
                  y="28"
                  width="66"
                  height="18"
                  rx="3"
                  stroke="#171717"
                  strokeOpacity="0.35"
                />
                <rect
                  x="76"
                  y="52"
                  width="66"
                  height="18"
                  rx="3"
                  stroke="#171717"
                  strokeOpacity="0.35"
                />
              </svg>

              <span
                aria-hidden="true"
                className="font-mono text-[60px] leading-none font-bold tracking-tighter text-neutral-950/20 transition-colors duration-300 select-none group-hover:text-neutral-950/35 sm:text-[74px]"
              >
                {WEB_SERVICE.number}
              </span>
            </div>

            {/* Bottom: Description + Clean Offerings */}
            <div>
              <RevealText delay={0.14} yOffset={10}>
                <p className="text-base leading-relaxed text-neutral-900/85 sm:text-[17px]">
                  {WEB_SERVICE.description}
                </p>
              </RevealText>
              <RevealText delay={0.22} yOffset={8}>
                <p className="mt-4 text-xs font-semibold tracking-wide text-neutral-950/70">
                  {WEB_SERVICE.offerings.join("  ·  ")}
                </p>
              </RevealText>
            </div>
          </motion.article>

          {/* 04: MOBILE APP DEVELOPMENT — Warm Cream (Horizontal Split: Blueprint Left + Content Right) */}
          <motion.article
            initial={cardInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.62,
              delay: prefersReducedMotion ? 0 : 0.16,
              ease: EDITORIAL_EASE,
            }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#FFF6E0] p-7 text-neutral-950 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(180,130,20,0.12)] sm:p-9 md:col-span-2 lg:col-span-7 lg:p-10 dark:bg-[#F5EAD0] dark:ring-white/10"
          >
            <div className="grid h-full grid-cols-1 items-center gap-8 sm:grid-cols-12">
              {/* Left: Dual Device Geometric Wireframe + Oversized Number */}
              <div className="flex items-center justify-between gap-4 sm:col-span-5 sm:flex-col sm:items-start">
                <span
                  aria-hidden="true"
                  className="font-mono text-[60px] leading-none font-bold tracking-tighter text-amber-950/20 transition-colors duration-300 select-none group-hover:text-amber-950/35 sm:text-[76px]"
                >
                  {MOBILE_SERVICE.number}
                </span>

                <svg
                  viewBox="0 0 140 120"
                  fill="none"
                  aria-hidden="true"
                  className="h-28 w-36 shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
                >
                  {/* Rear Device Silhouette */}
                  <rect
                    x="14"
                    y="16"
                    width="56"
                    height="92"
                    rx="9"
                    stroke="#78350F"
                    strokeOpacity="0.35"
                    strokeWidth="1.4"
                  />
                  {/* Front Device Silhouette */}
                  <rect
                    x="56"
                    y="10"
                    width="62"
                    height="100"
                    rx="10"
                    fill="#FFF6E0"
                    stroke="#78350F"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="78"
                    y1="18"
                    x2="96"
                    y2="18"
                    stroke="#78350F"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <rect
                    x="66"
                    y="30"
                    width="42"
                    height="24"
                    rx="3"
                    fill="#B45309"
                    fillOpacity="0.14"
                    stroke="#78350F"
                    strokeOpacity="0.35"
                  />
                  <line
                    x1="66"
                    y1="66"
                    x2="104"
                    y2="66"
                    stroke="#78350F"
                    strokeOpacity="0.4"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="66"
                    y1="76"
                    x2="94"
                    y2="76"
                    stroke="#78350F"
                    strokeOpacity="0.28"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Right: Heading, Description, Capabilities & Action */}
              <div className="flex h-full flex-col justify-between sm:col-span-7">
                <div>
                  <RevealText delay={0.1} yOffset={10}>
                    <h3 className="text-2xl leading-[1.12] font-semibold tracking-tight text-neutral-950 sm:text-3xl lg:text-[36px]">
                      {MOBILE_SERVICE.title}
                    </h3>
                  </RevealText>
                  <RevealText delay={0.16} yOffset={10}>
                    <p className="mt-3 text-base leading-relaxed text-neutral-700 sm:text-[17px]">
                      {MOBILE_SERVICE.description}
                    </p>
                  </RevealText>
                </div>

                <div className="mt-8 border-t border-amber-950/15 pt-5">
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-neutral-700 sm:text-sm">
                    {MOBILE_SERVICE.offerings.map((item, idx) => (
                      <li key={item}>
                        <RevealText
                          delay={staggerDelay(0.22, idx * 0.04)}
                          yOffset={6}
                        >
                          {item}
                        </RevealText>
                      </li>
                    ))}
                  </ul>
                  <RevealText delay={0.34} yOffset={8}>
                    <a
                      href="#contact"
                      aria-label={`Explore ${MOBILE_SERVICE.title}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-950"
                    >
                      <span>Launch mobile app</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </a>
                  </RevealText>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 05: UI/UX & PRODUCT DESIGN — Mint Green (Full-Width 3-Zone Editorial Showcase) */}
          <motion.article
            initial={cardInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.62,
              delay: prefersReducedMotion ? 0 : 0.2,
              ease: EDITORIAL_EASE,
            }}
            className="group relative overflow-hidden rounded-3xl bg-[#E5F5EC] p-7 text-neutral-950 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,128,61,0.12)] sm:p-9 md:col-span-2 lg:col-span-12 lg:p-10 dark:bg-[#D6EFE1] dark:ring-white/10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Zone 1: Oversized Index Number */}
              <div className="flex items-baseline justify-between lg:col-span-2 lg:flex-col lg:justify-center">
                <span
                  aria-hidden="true"
                  className="font-mono text-[60px] leading-none font-bold tracking-tighter text-emerald-950/20 transition-colors duration-300 select-none group-hover:text-emerald-950/35 sm:text-[76px] lg:text-[96px]"
                >
                  {DESIGN_SERVICE.number}
                </span>
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-emerald-900/70 uppercase lg:mt-3">
                  Design Systems
                </span>
              </div>

              {/* Zone 2: Primary Title, Description & CTA */}
              <div className="lg:col-span-5">
                <RevealText delay={0.1} yOffset={10}>
                  <h3 className="text-2xl leading-[1.12] font-semibold tracking-tight text-neutral-950 sm:text-3xl lg:text-[38px]">
                    {DESIGN_SERVICE.title}
                  </h3>
                </RevealText>
                <RevealText delay={0.16} yOffset={10}>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-neutral-700 sm:text-[18px]">
                    {DESIGN_SERVICE.description}
                  </p>
                </RevealText>
                <RevealText delay={0.24} yOffset={8}>
                  <a
                    href="#contact"
                    aria-label={`Explore ${DESIGN_SERVICE.title}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-950"
                  >
                    <span>Explore product design</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </RevealText>
              </div>

              {/* Zone 3: Capabilities + Vector Bezier & Anchor Motif */}
              <div className="flex flex-col justify-between gap-6 border-t border-emerald-950/15 pt-6 sm:flex-row sm:items-center lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium text-neutral-800 sm:grid-cols-1">
                  {DESIGN_SERVICE.offerings.map((item, idx) => (
                    <li key={item}>
                      <RevealText
                        delay={staggerDelay(0.22, idx * 0.04)}
                        yOffset={6}
                        className="flex items-center gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-sm bg-emerald-800/60"
                        />
                        <span>{item}</span>
                      </RevealText>
                    </li>
                  ))}
                </ul>

                <svg
                  viewBox="0 0 180 110"
                  fill="none"
                  aria-hidden="true"
                  className="h-24 w-44 shrink-0 self-end transition-transform duration-500 group-hover:translate-x-1 sm:self-center"
                >
                  {/* Tangent Handles */}
                  <line
                    x1="22"
                    y1="82"
                    x2="64"
                    y2="20"
                    stroke="#065F46"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="158"
                    y1="26"
                    x2="112"
                    y2="88"
                    stroke="#065F46"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />
                  {/* Bezier Curve */}
                  <path
                    d="M22 82 C64 20, 112 88, 158 26"
                    stroke="#064E3B"
                    strokeOpacity="0.75"
                    strokeWidth="2"
                  />
                  {/* Anchor Points & Pointer */}
                  <rect
                    x="18"
                    y="78"
                    width="8"
                    height="8"
                    fill="#E5F5EC"
                    stroke="#064E3B"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="154"
                    y="22"
                    width="8"
                    height="8"
                    fill="#E5F5EC"
                    stroke="#064E3B"
                    strokeWidth="1.6"
                  />
                  <circle cx="64" cy="20" r="3.5" fill="#065F46" />
                  <circle
                    cx="112"
                    cy="88"
                    r="3.5"
                    fill="#E5F5EC"
                    stroke="#065F46"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
