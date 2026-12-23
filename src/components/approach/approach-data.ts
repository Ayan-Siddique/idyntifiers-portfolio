import type { ComponentType } from "react";
import {
  DeliverVisual,
  DesignVisual,
  DevelopVisual,
  DiscoverVisual,
  StrategizeVisual,
  type StageVisualProps,
} from "@/components/approach/approach-visuals";

export type ApproachStage = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  Visual: ComponentType<StageVisualProps>;
};

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Understand the challenge.",
    description:
      "We begin by understanding your business, your audience and the problems you want to solve.",
    deliverables: ["Requirements", "Research", "Project Goals"],
    Visual: DiscoverVisual,
  },
  {
    number: "02",
    title: "STRATEGIZE",
    subtitle: "Plan the right direction.",
    description:
      "We define the solution, select suitable technologies and create a clear roadmap before development begins.",
    deliverables: ["Technical Planning", "Architecture", "Roadmap"],
    Visual: StrategizeVisual,
  },
  {
    number: "03",
    title: "DESIGN",
    subtitle: "Shape the experience.",
    description:
      "We turn ideas into intuitive interfaces and experiences, keeping usability and your business goals at the centre.",
    deliverables: ["Wireframes", "UI Design", "Prototypes"],
    Visual: DesignVisual,
  },
  {
    number: "04",
    title: "DEVELOP",
    subtitle: "Bring ideas to life.",
    description:
      "Our team develops, integrates and tests the solution with a focus on performance, quality and reliability.",
    deliverables: ["Development", "Integration", "Testing"],
    Visual: DevelopVisual,
  },
  {
    number: "05",
    title: "LAUNCH & EVOLVE",
    subtitle: "Deliver and keep improving.",
    description:
      "We deploy the solution, monitor its performance and help it evolve as your business grows.",
    deliverables: ["Deployment", "Monitoring", "Improvements"],
    Visual: DeliverVisual,
  },
];
