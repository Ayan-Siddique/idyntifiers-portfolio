import type { ReactNode } from "react";

type TechItem = {
  name: string;
  icon: ReactNode;
};

const ROW_ONE_TECH: TechItem[] = [
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-cyan-400">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9 16V8l7.5 10M15 8v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-blue-400">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M7.5 11.5h4.5M9.75 11.5v5.5M14 15.8c.4.8 1.1 1.2 2 1.2 1 0 1.7-.5 1.7-1.4 0-.8-.5-1.2-1.5-1.5l-.8-.2c-.9-.3-1.4-.7-1.4-1.4 0-.9.8-1.5 1.8-1.5.9 0 1.5.4 1.8 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-sky-400">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-emerald-400">
        <path
          d="M12 3c2.8 3.2 4.5 6.4 4.5 9.7 0 3.2-1.8 5.9-4.5 7.3-2.7-1.4-4.5-4.1-4.5-7.3C7.5 9.4 9.2 6.2 12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 8v13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-green-400">
        <path
          d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5v-5l5 5v-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Express",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-zinc-200">
        <path
          d="M4 12h6.5M4 7.5h7.5M4 16.5h7.5M14.5 8l5.5 8M20 8l-5.5 8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-orange-500">
        <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 8v8M9 6.5c4 0 6 1 7.2 2.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const ROW_TWO_TECH: TechItem[] = [
  {
    name: "Framer Motion",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-purple-400">
        <path
          d="M5 3h14v6H12L5 3Zm0 6h7l7 6H5V9Zm0 6h7v6l-7-6Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
        <path d="M12 4 21 19H3L12 4Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-zinc-100">
        <path
          d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 18c-4.51 2-5-2-7-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "VS Code",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-sky-400">
        <path
          d="m17 3 4 2v14l-4 2-9-8.5L4.5 16 3 14.8 6.8 12 3 9.2 4.5 8 8 11.5 17 3Zm0 4.5L11.2 12 17 16.5v-9Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Postman",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-orange-400">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9.5 14.5 16 8M12 8h4v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Docker",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-blue-400">
        <path
          d="M3 13h15c1.5 0 2.5-1 3-2.5-.8-.4-1.8-.4-2.5 0-.3-1.2-1.2-2-2.2-2.4-.5 1-.4 2 .2 2.9H3Zm3-3h2.5v2H6v-2Zm3.5 0H12v2H9.5v-2Zm3.5 0h2.5v2H13v-2Zm-3.5-3H12v2H9.5V7Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 13.5C3.5 17.5 6.5 20 11 20c4.8 0 8.5-2.5 9.5-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Linux",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-amber-400">
        <path
          d="M12 3c-2.5 0-4 2-4 5.5 0 2-1.5 4.2-2.5 6-.8 1.5.2 3.5 2 3.5h9c1.8 0 2.8-2 2-3.5-1-1.8-2.5-4-2.5-6C16 5 14.5 3 12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M10 10h.01M14 10h.01M10.5 13l1.5 1 1.5-1"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Firebase",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-amber-500">
        <path
          d="m6 18 2.5-13 4 7 3.5-4 2 10-6 3.5L6 18Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function TechBadge({ item }: { item: TechItem }) {
  return (
    <div className="mx-4 flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/50 px-6 py-3 text-sm font-medium whitespace-nowrap text-zinc-300 transition-all duration-200 hover:border-white/30 hover:bg-zinc-800 hover:text-white">
      {item.icon}
      <span>{item.name}</span>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: TechItem[];
  direction: "left" | "right";
}) {
  // Duplicate twice into two equal halves (List + List per half) so -50% loops seamlessly on any viewport width.
  const doubled = [...items, ...items];

  return (
    <div className="w-full overflow-hidden py-1">
      <div
        className={`flex w-max will-change-transform hover:[animation-play-state:paused] ${
          direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
        }`}
      >
        <div className="flex shrink-0 items-center">
          {doubled.map((item, idx) => (
            <TechBadge key={`a-${item.name}-${idx}`} item={item} />
          ))}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {doubled.map((item, idx) => (
            <TechBadge key={`b-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section
      id="tech-stack"
      className="w-full overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
          Built With Modern Tools
        </p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Our Tech Stack
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
          Powered by industry-leading technologies.
        </p>
      </div>

      {/* Marquee Container with Edge Fade */}
      <div className="relative mx-auto mt-14 max-w-7xl overflow-hidden py-4">
        {/* Left & Right Edge Gradient Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent sm:w-28"
        />

        {/* Row 1: Scrolls Left */}
        <MarqueeRow items={ROW_ONE_TECH} direction="left" />

        {/* Row 2: Scrolls Right */}
        <div className="mt-8">
          <MarqueeRow items={ROW_TWO_TECH} direction="right" />
        </div>
      </div>
    </section>
  );
}
