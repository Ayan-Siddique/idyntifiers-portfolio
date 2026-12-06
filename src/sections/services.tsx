"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Code2, PenTool, Rocket, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceCardData = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  accentGlowClass: string;
  tags: string[];
};

const SERVICES: ServiceCardData[] = [
  {
    step: "01",
    title: "Custom Web Development",
    description:
      "High-performance, scalable web applications built with the MERN stack (MongoDB, Express, React, Node.js).",
    icon: Code2,
    iconClassName: "text-orange-500 border-orange-500/30 bg-orange-500/10",
    accentGlowClass: "from-orange-500/10 via-transparent to-transparent",
    tags: ["MongoDB", "Express", "React", "Node.js", "Next.js"],
  },
  {
    step: "02",
    title: "UI/UX Design",
    description:
      "Clean, user-centric interfaces that look great and convert visitors into loyal customers.",
    icon: PenTool,
    iconClassName: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
    accentGlowClass: "from-cyan-400/10 via-transparent to-transparent",
    tags: ["Design Systems", "Prototyping", "Responsive UI", "Conversion"],
  },
  {
    step: "03",
    title: "Startup MVP Development",
    description:
      "Rapid prototyping and development to help founders launch their Minimum Viable Product quickly and efficiently.",
    icon: Rocket,
    iconClassName: "text-orange-400 border-orange-400/30 bg-orange-400/10",
    accentGlowClass: "from-orange-400/10 via-transparent to-transparent",
    tags: ["Rapid Launch", "Scalable Core", "API Architecture", "Iteration"],
  },
];

interface DeckCardProps {
  service: ServiceCardData;
  index: number;
  progress: MotionValue<number>;
}

function DeckCard({ service, index, progress }: DeckCardProps) {
  const Icon = service.icon;

  // Card 0 starts resting in front, then steps back twice.
  // Card 1 glides up from below [0.04..0.46], then steps back once [0.46..0.90].
  // Card 2 glides up from below [0.48..0.90] and lands crisp in front.
  const yInput =
    index === 0
      ? [0, 0.46, 0.9]
      : index === 1
        ? [0.04, 0.46, 0.9]
        : [0.48, 0.9];
  const yOutput =
    index === 0
      ? ["0vh", "-2.5vh", "-5vh"]
      : index === 1
        ? ["82vh", "0vh", "-2.5vh"]
        : ["82vh", "0vh"];

  const scaleInput =
    index === 0
      ? [0, 0.46, 0.9]
      : index === 1
        ? [0.04, 0.46, 0.9]
        : [0.48, 0.9];
  const scaleOutput =
    index === 0
      ? [1, 0.94, 0.88]
      : index === 1
        ? [0.96, 1, 0.94]
        : [0.96, 1];

  const opacityInput =
    index === 0 ? [0, 1] : index === 1 ? [0.04, 0.14, 1] : [0.48, 0.58, 1];
  const opacityOutput = index === 0 ? [1, 1] : [0, 1, 1];

  const dimInput =
    index === 0 ? [0, 0.46, 0.9] : index === 1 ? [0.46, 0.9] : [0, 1];
  const dimOutput =
    index === 0 ? [0, 0.28, 0.52] : index === 1 ? [0, 0.28] : [0, 0];

  const y = useTransform(progress, yInput, yOutput);
  const scale = useTransform(progress, scaleInput, scaleOutput);
  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const dimOpacity = useTransform(progress, dimInput, dimOutput);

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        zIndex: (index + 1) * 10,
        transformOrigin: "top center",
      }}
      className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 p-6 text-white shadow-[0_28px_70px_rgba(0,0,0,0.85)] will-change-transform sm:p-10"
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br",
          service.accentGlowClass,
        )}
      />

      <motion.div
        aria-hidden="true"
        style={{ opacity: dimOpacity }}
        className="pointer-events-none absolute inset-0 z-20 bg-black"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border sm:h-14 sm:w-14",
                service.iconClassName,
              )}
            >
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <span className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase sm:hidden">
              Service {service.step}
            </span>
          </div>

          <span className="hidden font-mono text-sm font-semibold tracking-widest text-zinc-500 sm:inline-block">
            {service.step}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:mt-6 md:text-3xl">
          {service.title}
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base md:text-lg">
          {service.description}
        </p>
      </div>

      <ul className="relative z-10 mt-6 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs font-medium text-zinc-300"
          >
            {tag}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

function ProgressDot({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index === 0 ? 0 : index === 1 ? 0.35 : 0.75;
  const end = index === 0 ? 0.42 : index === 1 ? 0.8 : 1;

  const scaleX = useTransform(
    progress,
    index === 0 ? [0, 0.35, 0.46] : [start - 0.1, start, end, end + 0.1],
    index === 0 ? [1, 1, 0.4] : [0.4, 1, 1, 0.4],
  );
  const opacity = useTransform(
    progress,
    index === 0 ? [0, 0.35, 0.46] : [start - 0.1, start, end, end + 0.1],
    index === 0 ? [1, 1, 0.35] : [0.35, 1, 1, 0.35],
  );

  return (
    <motion.span
      style={{ scaleX, opacity }}
      className="h-1.5 w-8 origin-center rounded-full bg-orange-500"
    />
  );
}

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  return (
    <section id="services" className="relative w-full bg-black">
      <div
        ref={containerRef}
        className="relative h-[260vh] w-full md:h-[280vh]"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-6 sm:px-6">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-6xl">
              Our Services
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base md:text-lg">
              End-to-end digital solutions tailored for modern businesses.
            </p>
          </div>

          {/* 3D Card Deck Stage (top margin reserves room for backward card peek) */}
          <div className="relative mt-14 h-[350px] w-full max-w-4xl sm:mt-16 sm:h-[340px] md:h-[350px]">
            {SERVICES.map((service, index) => (
              <DeckCard
                key={service.step}
                service={service}
                index={index}
                progress={smoothProgress}
              />
            ))}
          </div>

          {/* Active Card Progress Bar */}
          <div
            aria-hidden="true"
            className="mt-6 flex items-center justify-center gap-2 sm:mt-8"
          >
            {SERVICES.map((service, index) => (
              <ProgressDot
                key={service.step}
                index={index}
                progress={smoothProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
