"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import { BackgroundLines } from "@/components/ui/background-lines";
import {
  ExpandableScreen,
  ExpandableScreenContent,
  ExpandableScreenTrigger,
} from "@/components/ui/expandable-screen";
import {
  EDITORIAL_EASE,
  RevealText,
  SplitTextReveal,
} from "@/components/ui/text-reveal";

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="hero" className="-mt-20 w-full bg-black">
      <ExpandableScreen
        layoutId="hero-cta-expandable"
        triggerRadius="9999px"
        contentRadius="24px"
        animationDuration={0.35}
      >
        <BackgroundLines className="flex min-h-screen flex-col items-center justify-center bg-black px-4 pt-28 pb-16 sm:px-6 lg:px-8">
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
            {/* Top Tagline */}
            <RevealText immediate delay={0.06} yOffset={8} duration={0.55}>
              <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase sm:text-sm">
                INNOVATE. BUILD. SCALE.
              </p>
            </RevealText>

            {/* Main Headline */}
            <h1 className="mt-5 text-center text-2xl leading-tight font-semibold tracking-tight text-white sm:text-5xl md:text-7xl lg:text-6xl">
              <SplitTextReveal
                text="We Build Software That"
                immediate
                delay={0.14}
                stagger={0.055}
                duration={0.72}
              />{" "}
              <motion.span
                data-text-reveal=""
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.4,
                  ease: EDITORIAL_EASE,
                }}
                className="inline-block rounded-md border border-white/20 bg-white/5 px-2 py-1 shadow-[0_0_25px_rgba(255,255,255,0.08)] md:px-4"
              >
                Companies
              </motion.span>{" "}
              <SplitTextReveal
                text="Love To Scale!"
                immediate
                delay={0.48}
                stagger={0.055}
                duration={0.72}
              />
            </h1>

            {/* Sub-headline */}
            <RevealText immediate delay={0.66} yOffset={12} duration={0.68}>
              <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-zinc-400 sm:text-lg md:text-lg">
                A modern tech startup specializing in full-stack web
                development, scalable MERN solutions, and intuitive UI/UX
                design.
              </p>
            </RevealText>

            {/* Social Proof / Trust Line */}
            <RevealText immediate delay={0.8} yOffset={10} duration={0.62}>
              <p className="mt-8 inline-flex items-center justify-center gap-2 text-center text-xs text-zinc-500 sm:text-sm">
                <Sparkles className="h-4 w-4 shrink-0 text-orange-500/80" />
                <span>
                  Empowering founders and businesses to build their next big
                  idea.
                </span>
              </p>
            </RevealText>

            {/* CTA Button */}
            <RevealText
              immediate
              delay={0.92}
              yOffset={10}
              duration={0.62}
              className="mt-10 flex min-h-[56px] w-full items-center justify-center"
            >
              <ExpandableScreenTrigger>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-orange-500 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-[0_0_30px_rgba(249,115,22,0.55)] sm:text-base"
                >
                  Start Your Project
                </button>
              </ExpandableScreenTrigger>
            </RevealText>
          </div>
        </BackgroundLines>

        <ExpandableScreenContent
          className="border border-white/10 bg-zinc-950 text-white shadow-2xl"
          closeButtonClassName="cursor-pointer border border-white/10 bg-zinc-900/80 text-zinc-200 hover:border-white/25 hover:bg-zinc-800 hover:text-white"
        >
          <div className="flex min-h-full w-full flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase sm:text-sm">
              Start Your Project
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Let&apos;s build something amazing.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Contact us at{" "}
              <a
                href="mailto:hello@idyntyfiers.com"
                className="font-medium text-orange-400 underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-300"
              >
                hello@idyntyfiers.com
              </a>
            </p>
            <a
              href="mailto:hello@idyntyfiers.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-[0_0_25px_rgba(249,115,22,0.45)] sm:text-base"
            >
              <Mail className="h-4 w-4" />
              hello@idyntyfiers.com
            </a>
          </div>
        </ExpandableScreenContent>
      </ExpandableScreen>
    </section>
  );
}
