"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { BackgroundLines } from "@/components/ui/background-lines";

export function Hero() {
  return (
    <section id="hero" className="-mt-20 w-full bg-black">
      <BackgroundLines className="flex min-h-screen flex-col items-center justify-center bg-black px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          {/* Top Tagline */}
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase sm:text-sm">
            INNOVATE. BUILD. SCALE.
          </p>

          {/* Main Headline */}
          <h1 className="mt-5 text-center text-2xl leading-tight font-bold tracking-tight text-white sm:text-5xl md:text-7xl lg:text-6xl">
            We Build Software That{" "}
            <span className="inline-block rounded-md border border-white/20 bg-white/5 px-2 py-1 shadow-[0_0_25px_rgba(255,255,255,0.08)] md:px-4">
              Companies
            </span>{" "}
            Love To Scale!
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-zinc-400 sm:text-lg md:text-lg">
            A modern tech startup specializing in full-stack web development,
            scalable MERN solutions, and intuitive UI/UX design.
          </p>

          {/* Social Proof / Trust Line */}
          <p className="mt-8 inline-flex items-center justify-center gap-2 text-center text-xs text-zinc-500 sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-orange-500/80" />
            <span>
              Empowering founders and businesses to build their next big idea.
            </span>
          </p>

          {/* CTA Button */}
          <div className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-[0_0_30px_rgba(249,115,22,0.55)] sm:text-base"
            >
              Start Your Project &rarr;
            </a>
          </div>
        </motion.div>
      </BackgroundLines>
    </section>
  );
}
