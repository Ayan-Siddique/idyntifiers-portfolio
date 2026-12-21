"use client";

import type { SVGProps } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Title from "@/components/Title";
import { cn } from "@/lib/utils";

type ServiceCard = {
  id: string;
  title: string;
  description: string;
  offerings: string[];
  gridClass: string;
  cardClass: string;
  titleClass: string;
  descriptionClass: string;
  offeringsClass: string;
  iconClass: string;
  buttonClass: string;
  icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

function NeuralBrainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15.5 8.5a4.5 4.5 0 0 0-8.2 2.6c-2.2 1-3.3 3.6-2.5 5.9a4.5 4.5 0 0 0 .6 7.8 4.5 4.5 0 0 0 7.1 4.2V12.2" />
      <path d="M24.5 8.5a4.5 4.5 0 0 1 8.2 2.6c2.2 1 3.3 3.6 2.5 5.9a4.5 4.5 0 0 1-.6 7.8 4.5 4.5 0 0 1-7.1 4.2V12.2" />
      <path d="M20 7.5v25" />
      <circle cx="14.5" cy="17" r="1.6" />
      <circle cx="25.5" cy="17" r="1.6" />
      <circle cx="14.5" cy="24.5" r="1.6" />
      <circle cx="25.5" cy="24.5" r="1.6" />
      <path d="M16.1 17H20m0 7.5h3.9" />
    </svg>
  );
}

function CodeBracketsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M13 13 6.5 20 13 27" />
      <path d="m27 13 6.5 7-6.5 7" />
      <path d="M22.5 10.5 17.5 29.5" />
    </svg>
  );
}

function BrowserWindowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="5" y="7" width="30" height="26" rx="4" />
      <path d="M5 14.5h30" />
      <circle cx="9.5" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="13" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
      <rect x="22" y="19.5" width="8" height="8" rx="1.5" />
      <path d="M10 20.5h7.5M10 25h5.5" />
    </svg>
  );
}

function SmartphoneOutlineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="10.5" y="5" width="19" height="30" rx="4" />
      <path d="M17.5 9h5" />
      <rect x="14.5" y="13.5" width="11" height="8" rx="1.5" />
      <path d="M15 26h10M17 30h6" />
    </svg>
  );
}

function DesignCursorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m14 13 16 6.5-6.8 2.7-2.7 6.8L14 13Z" />
      <path d="m23.5 22.5 5.5 5.5" />
      <path d="M10 10 7.5 7.5M14 7.5V5M7.5 14H5" />
    </svg>
  );
}

function InfrastructureNetworkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="15.5" y="15.5" width="9" height="9" rx="2" />
      <circle cx="9" cy="10" r="3" />
      <circle cx="31" cy="10" r="3" />
      <circle cx="9" cy="30" r="3" />
      <circle cx="31" cy="30" r="3" />
      <path d="m11.2 12.2 4.3 4.3M28.8 12.2l-4.3 4.3M11.2 27.8l4.3-4.3M28.8 27.8l-4.3-4.3" />
    </svg>
  );
}

const SERVICES: ServiceCard[] = [
  {
    id: "01",
    title: "Artificial Intelligence & ML",
    description: "Harness the power of data and intelligent automation.",
    offerings: [
      "GenAI Solutions",
      "LLMs",
      "Predictive Analytics",
      "Computer Vision",
    ],
    gridClass: "md:col-span-2 lg:col-span-7",
    cardClass:
      "bg-gradient-to-br from-[#0052FF] via-[#074BE8] to-[#1A6DFF] text-white hover:shadow-[0_22px_50px_rgba(0,82,255,0.28)]",
    titleClass: "text-white",
    descriptionClass: "text-blue-50/90",
    offeringsClass: "text-blue-100/75",
    iconClass: "text-white",
    buttonClass:
      "border-white/45 text-white group-hover:border-white group-hover:bg-white group-hover:text-[#0052FF]",
    icon: NeuralBrainIcon,
  },
  {
    id: "02",
    title: "Software Development",
    description: "Robust, scalable systems built for enterprise needs.",
    offerings: [
      "Custom Software",
      "SaaS Apps",
      "API Integration",
      "System Modernization",
    ],
    gridClass: "md:col-span-1 lg:col-span-5",
    cardClass:
      "bg-[#F1F5FE] text-neutral-950 hover:bg-[#E8EFFD] hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]",
    titleClass: "text-neutral-950",
    descriptionClass: "text-neutral-600",
    offeringsClass: "text-neutral-500",
    iconClass: "text-[#0A54FF]",
    buttonClass:
      "border-neutral-900/35 text-neutral-900 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white",
    icon: CodeBracketsIcon,
  },
  {
    id: "03",
    title: "Web Development",
    description: "High-performance websites and complex web platforms.",
    offerings: ["Full-Stack Dev", "E-commerce", "PWAs", "CMS Development"],
    gridClass: "md:col-span-1 lg:col-span-4",
    cardClass:
      "bg-[#FFBE0B] text-neutral-950 hover:bg-[#F5B400] hover:shadow-[0_18px_40px_rgba(245,180,0,0.22)]",
    titleClass: "text-neutral-950",
    descriptionClass: "text-neutral-900/80",
    offeringsClass: "text-neutral-900/70",
    iconClass: "text-neutral-950",
    buttonClass:
      "border-neutral-950/35 text-neutral-950 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-[#FFBE0B]",
    icon: BrowserWindowIcon,
  },
  {
    id: "04",
    title: "Mobile App Development",
    description: "Native and cross-platform apps that users love.",
    offerings: ["iOS & Android", "React Native", "App UI/UX", "Maintenance"],
    gridClass: "md:col-span-1 lg:col-span-4",
    cardClass:
      "bg-[#FFF8E7] text-neutral-950 hover:bg-[#FDF2D6] hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]",
    titleClass: "text-neutral-950",
    descriptionClass: "text-neutral-600",
    offeringsClass: "text-neutral-500",
    iconClass: "text-[#B58214]",
    buttonClass:
      "border-neutral-900/35 text-neutral-900 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white",
    icon: SmartphoneOutlineIcon,
  },
  {
    id: "05",
    title: "UI/UX & Product Design",
    description: "Crafting intuitive interfaces and seamless user journeys.",
    offerings: [
      "UI/UX Design",
      "Prototyping",
      "Design Systems",
      "Product Design",
    ],
    gridClass: "md:col-span-1 lg:col-span-4",
    cardClass:
      "bg-[#E9F5EE] text-neutral-950 hover:bg-[#DEF0E5] hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]",
    titleClass: "text-neutral-950",
    descriptionClass: "text-neutral-600",
    offeringsClass: "text-neutral-500",
    iconClass: "text-[#15803D]",
    buttonClass:
      "border-neutral-900/35 text-neutral-900 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white",
    icon: DesignCursorIcon,
  },
  {
    id: "06",
    title: "IT Consulting & Enterprise",
    description: "Guiding your digital transformation and IT infrastructure.",
    offerings: [
      "Digital Transformation",
      "ERP Solutions",
      "IT Consulting",
      "App Integration",
    ],
    gridClass: "md:col-span-2 lg:col-span-12",
    cardClass:
      "bg-gradient-to-br from-[#0052FF] via-[#0647EC] to-[#1A6DFF] text-white hover:shadow-[0_22px_50px_rgba(0,82,255,0.28)]",
    titleClass: "text-white",
    descriptionClass: "text-blue-50/90",
    offeringsClass: "text-blue-100/75",
    iconClass: "text-white",
    buttonClass:
      "border-white/45 text-white group-hover:border-white group-hover:bg-white group-hover:text-[#0052FF]",
    icon: InfrastructureNetworkIcon,
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="w-full bg-[#080808] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <Title
          eyebrow="WHAT WE DO"
          heading="Technology solutions "
          subHeading="built around your business."
          description="We identify challenges and create practical digital solutions that help businesses move forward."
          linkText="Start a project"
          linkHref="#contact"
          className="mb-12 md:mb-14"
        />

        {/* Asymmetric Reference Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isFullWidthFeature = service.id === "06";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative flex min-h-[280px] flex-col justify-between rounded-[28px] p-7 transition-all duration-300 hover:-translate-y-1 sm:min-h-[320px] sm:p-9 lg:min-h-[340px] lg:p-10",
                  isFullWidthFeature && "lg:min-h-[280px]",
                  service.gridClass,
                  service.cardClass,
                )}
              >
                {/* Top Row: Minimal Line Icon + Circular Arrow Button */}
                <div className="flex items-start justify-between gap-4">
                  <Icon
                    className={cn(
                      "h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12",
                      service.iconClass,
                    )}
                  />

                  <a
                    href="#contact"
                    aria-label={`Start a project for ${service.title}`}
                    className={cn(
                      "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      service.buttonClass,
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Bottom Content: Title, Description, Offerings */}
                <div
                  className={cn(
                    "mt-10 sm:mt-12",
                    isFullWidthFeature &&
                      "lg:flex lg:items-end lg:justify-between lg:gap-10",
                  )}
                >
                  <div className={cn(isFullWidthFeature && "lg:max-w-2xl")}>
                    <h3
                      className={cn(
                        "text-2xl font-semibold tracking-tight sm:text-3xl lg:text-[36px] lg:leading-[1.12]",
                        service.titleClass,
                      )}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 max-w-xl text-base leading-relaxed sm:text-[18px]",
                        service.descriptionClass,
                      )}
                    >
                      {service.description}
                    </p>
                  </div>

                  <p
                    className={cn(
                      "mt-4 text-xs font-medium tracking-wide sm:text-sm",
                      isFullWidthFeature && "lg:mt-0 lg:shrink-0 lg:text-right",
                      service.offeringsClass,
                    )}
                  >
                    {service.offerings.join("  ·  ")}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
