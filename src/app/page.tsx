import { Hero } from "@/sections/hero";
import { Services } from "@/sections/services";
import { TechStack } from "@/sections/tech-stack";
import { Portfolio } from "@/sections/portfolio";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <TechStack />
      <Portfolio />
      <About />
      <Contact />
    </main>
  );
}
