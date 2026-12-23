import { useId } from "react";
import { cn } from "@/lib/utils";

interface AboutVisualProps {
  activePrinciple: number | null;
}

export function AboutArchitectureVisual({ activePrinciple }: AboutVisualProps) {
  const rawId = useId().replace(/:/g, "");
  const gridId = `about-grid-${rawId}`;
  const glowId = `about-glow-${rawId}`;

  const isOne = activePrinciple === 0;
  const isTwo = activePrinciple === 1;
  const isThree = activePrinciple === 2;

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl bg-[#111111] p-7 text-white ring-1 ring-white/10 sm:p-9 lg:p-10">
      {/* Top Technical Header Metadata */}
      <div className="mb-6 flex items-center justify-between border-b border-[#292929] pb-4 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
        <span>SYSTEMS ARCHITECTURE</span>
        <span className="inline-flex items-center gap-2 text-[#FF7900]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#FF7900]"
          />
          {activePrinciple === null
            ? "01 — 03"
            : `0${activePrinciple + 1} ACTIVE`}
        </span>
      </div>

      {/* Architectural Systems Diagram */}
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Architectural diagram illustrating Idyntifiers' problem-first, purposeful, and scalable engineering model"
        className="my-auto block h-auto w-full"
      >
        <defs>
          <pattern
            id={gridId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>

          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Precision Coordinate Grid */}
        <rect width="480" height="340" rx="12" fill={`url(#${gridId})`} />

        {/* Subtle Ambient Light */}
        <circle cx="240" cy="170" r="150" fill={`url(#${glowId})`} />

        {/* Outer Architectural Frame & Axis Marks */}
        <line
          x1="28"
          y1="26"
          x2="452"
          y2="26"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <line
          x1="28"
          y1="314"
          x2="452"
          y2="314"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <line
          x1="240"
          y1="16"
          x2="240"
          y2="324"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Interconnected Structural Conduits */}
        <path
          d="M116 94 H240 V170 M364 170 H240 M156 246 H240 V170 M324 94 H240"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.25"
        />
        <path
          d="M116 94 V170 H240 M364 170 V246 H240"
          stroke="#FF7900"
          strokeOpacity={activePrinciple !== null ? 0.9 : 0.45}
          strokeWidth="1.5"
          className="transition-all duration-500 motion-reduce:transition-none"
        />

        {/* STRATUM 01: PROBLEM FIRST */}
        <g
          className={cn(
            "transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none",
            isOne ? "-translate-y-1.5" : "translate-y-0",
          )}
        >
          <polygon
            points="64,74 148,50 202,74 118,98"
            className={cn(
              "transition-all duration-300 motion-reduce:transition-none",
              isOne
                ? "fill-[#0052FF]/30 stroke-[#3B82F6]"
                : "fill-[#18181B] stroke-white/25",
            )}
            strokeWidth="1.35"
          />
          <polygon
            points="64,74 118,98 118,122 64,98"
            fill="#121318"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />
          <polygon
            points="118,98 202,74 202,98 118,122"
            fill="#0C0D12"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />
          <circle
            cx="133"
            cy="74"
            r="3.5"
            fill={isOne ? "#FF7900" : "#71717A"}
          />
          <text
            x="64"
            y="42"
            fill="#A1A1AA"
            fontSize="9.5"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            letterSpacing="0.14em"
          >
            01 · PROBLEM FIRST
          </text>
        </g>

        {/* STRATUM 02: BUILT WITH PURPOSE */}
        <g
          className={cn(
            "transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none",
            isTwo ? "scale-[1.03]" : "scale-100",
          )}
          style={{ transformOrigin: "240px 170px" }}
        >
          <polygon
            points="164,170 240,136 316,170 240,204"
            className={cn(
              "transition-all duration-300 motion-reduce:transition-none",
              isTwo
                ? "fill-[#EDE9FE]/25 stroke-[#E4DDFF]"
                : "fill-[#FF7900]/12 stroke-[#FF7900]/75",
            )}
            strokeWidth="1.6"
          />
          <polygon
            points="164,170 240,204 240,224 164,190"
            fill="#FF7900"
            fillOpacity={isTwo ? 0.35 : 0.2}
            stroke="#FF7900"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <polygon
            points="240,204 316,170 316,190 240,224"
            fill="#FF7900"
            fillOpacity={isTwo ? 0.22 : 0.12}
            stroke="#FF7900"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <circle cx="240" cy="170" r="6" fill="#FF7900" />
          <circle
            cx="240"
            cy="170"
            r="13"
            stroke="#FF7900"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <text
            x="334"
            y="144"
            fill="#D4D4D8"
            fontSize="9.5"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            letterSpacing="0.14em"
          >
            02 · PURPOSE
          </text>
        </g>

        {/* STRATUM 03: DESIGNED FOR GROWTH */}
        <g
          className={cn(
            "transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none",
            isThree ? "translate-y-1.5" : "translate-y-0",
          )}
        >
          <polygon
            points="278,246 362,222 416,246 332,270"
            className={cn(
              "transition-all duration-300 motion-reduce:transition-none",
              isThree
                ? "fill-[#D6EFE1]/22 stroke-[#D6EFE1]"
                : "fill-[#18181B] stroke-white/25",
            )}
            strokeWidth="1.35"
          />
          <polygon
            points="278,246 332,270 332,294 278,270"
            fill="#121318"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />
          <polygon
            points="332,270 416,246 416,270 332,294"
            fill="#0C0D12"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />
          <path
            d="M332 252 H362 M347 240 V252"
            stroke="#FF7900"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <text
            x="278"
            y="307"
            fill="#A1A1AA"
            fontSize="9.5"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            letterSpacing="0.14em"
          >
            03 · DESIGNED FOR GROWTH
          </text>
        </g>

        {/* Precision Terminal Nodes on Conduits */}
        {[
          [116, 170],
          [364, 170],
          [240, 94],
          [240, 246],
        ].map(([cx, cy]) => (
          <circle
            key={`node-${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3"
            fill="#FF7900"
            fillOpacity="0.9"
          />
        ))}
      </svg>

      {/* Bottom Architectural Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292929] pt-4 text-xs text-zinc-500">
        <span className="font-mono">STRATEGY → ENGINEERING → SCALE</span>
        <span className="font-mono text-zinc-300">IDYNTYFIERS METHOD</span>
      </div>
    </div>
  );
}
