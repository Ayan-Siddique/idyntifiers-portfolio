"use client";

import { useMemo } from "react";
import { LogoLoop } from "@/components/LogoLoop";
import Title from "@/components/Title";
import { getTechLogoRows } from "@/components/tech/tech-logos";
import { RevealText } from "@/components/ui/text-reveal";



export function TechStack() {
  const { rowOne, rowTwo } = useMemo(() => getTechLogoRows(), []);

  return (
    <section
      id="tech-stack"
      className="w-full overflow-hidden bg-[#080808] px-4 py-16 sm:px-6 sm:py-24 md:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Reuse Existing Section Heading */}
        <Title
          eyebrow="Our Tech Stack"
          heading="Modern tools. Meaningful solutions."
          description="Carefully selected technologies power our websites, applications and digital products."
          linkText="Start a project"
          linkHref="#contact"
        />

        {/* Four Core Technology Categories */}
        
      </div>

      {/* Two Horizontal Rows via React Bits LogoLoop */}
      <RevealText
        delay={0.28}
        yOffset={14}
        duration={0.72}
        className="mx-auto mt-12 max-w-7xl py-6 sm:mt-16 sm:py-8"
      >
        <LogoLoop
          logos={rowOne}
          speed={55}
          direction="left"
          logoHeight={56}
          gap={68}
          pauseOnHover
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.12}
          labels="none"
          ariaLabel="Frontend, Commerce, and CMS technologies"
        />

        <div className="mt-10 sm:mt-14">
          <LogoLoop
            logos={rowTwo}
            speed={55}
            direction="right"
            logoHeight={56}
            gap={68}
            pauseOnHover
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutWidth={0.12}
            labels="none"
            ariaLabel="Backend, Data, Design, and Delivery technologies"
          />
        </div>
      </RevealText>
    </section>
  );
}
