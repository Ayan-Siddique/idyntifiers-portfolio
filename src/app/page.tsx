import { Hero } from "@/sections/hero";
import { Services } from "@/sections/services";
import { TechStack } from "@/sections/tech-stack";
import { Portfolio } from "@/sections/portfolio";
import { About } from "@/sections/about";
import { Approach } from "@/sections/approach";
import { WhyIdyntyfiers } from "@/sections/why-idyntyfiers";
import { Contact } from "@/sections/contact";
import TextLoop from "@/components/TextLoop";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* text ribbon */}
      <TextLoop
        text="INNOVATE ✦ BUILD ✦ SCALE"
        shape="wave"
        speed={90}
        direction="forward"
        separator="✦"
        curviness={0}
        tilt={-2.2}
        fontSize={38}
        fontWeight={800}
        letterSpacing={2}
        uppercase
        ribbon
        ribbonColor="#f97316"
        ribbonWidth={68}
        edgeFade={0}
        cross={false}
        crossAngle={16}
        draggable={false}
        scrollBoost={0}
        outline={false}
        pauseOnHover
        outlineWidth={1.5}
        className="min-h-[68px] max-h-[140px] sm:min-h-[96px] md:min-h-[120px]"
      />
      <Services />
      <TechStack />
      <Portfolio />
      <About />
      <Approach />
      <WhyIdyntyfiers />
      <Contact />
    </main>
  );
}
