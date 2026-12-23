import { useId } from "react";
import { cn } from "@/lib/utils";

export interface StageVisualProps {
  isActive: boolean;
  isCompleted: boolean;
}

export function DiscoverVisual({ isActive, isCompleted }: StageVisualProps) {
  const uid = useId().replace(/:/g, "");
  const lit = isActive || isCompleted;

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full"
    >
      <defs>
        <pattern
          id={`disc-grid-${uid}`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            className="stroke-neutral-900/[0.04] dark:stroke-white/[0.04]"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="420" height="180" fill={`url(#disc-grid-${uid})`} />

      {/* Connecting Inquiry Conduits */}
      <path
        d="M116 42 H174 V90 M116 90 H174 M116 138 H174 V90 M264 90 H314"
        className="stroke-neutral-300 transition-colors duration-500 motion-reduce:transition-none dark:stroke-white/15"
        strokeWidth="1.25"
      />
      <path
        d="M116 90 H174 M264 90 H314"
        stroke="#FF7900"
        strokeOpacity={lit ? 0.85 : 0.25}
        strokeWidth="1.5"
        className="transition-all duration-500 motion-reduce:transition-none"
      />

      {/* Input Research Nodes */}
      {[
        { y: 28, label: "STAKEHOLDERS" },
        { y: 76, label: "CHALLENGES" },
        { y: 124, label: "OBJECTIVES" },
      ].map((node, idx) => (
        <g key={node.label}>
          <rect
            x="24"
            y={node.y}
            width="92"
            height="28"
            rx="3"
            className={cn(
              "transition-colors duration-300 motion-reduce:transition-none",
              lit && idx === 1
                ? "fill-[#FF7900]/12 stroke-[#FF7900]"
                : "fill-white stroke-neutral-300 dark:fill-[#11141C] dark:stroke-white/15",
            )}
            strokeWidth="1.2"
          />
          <text
            x="70"
            y={node.y + 17}
            textAnchor="middle"
            className="fill-neutral-700 dark:fill-zinc-300"
            fontSize="8.5"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            letterSpacing="0.08em"
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Central Synthesis Node */}
      <g
        className={cn(
          "transition-transform duration-500 motion-reduce:transition-none motion-reduce:transform-none",
          isActive ? "scale-[1.03]" : "scale-100",
        )}
        style={{ transformOrigin: "219px 90px" }}
      >
        <rect
          x="174"
          y="62"
          width="90"
          height="56"
          rx="4"
          className={cn(
            "transition-all duration-500 motion-reduce:transition-none",
            lit
              ? "fill-[#FF7900]/15 stroke-[#FF7900]"
              : "fill-white stroke-neutral-300 dark:fill-[#0F131C] dark:stroke-white/20",
          )}
          strokeWidth="1.5"
        />
        <circle
          cx="219"
          cy="82"
          r="4"
          fill={lit ? "#FF7900" : "#71717A"}
        />
        <text
          x="219"
          y="102"
          textAnchor="middle"
          className="fill-neutral-900 dark:fill-white"
          fontSize="9"
          fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          DISCOVERY
        </text>
      </g>

      {/* Output Problem Brief */}
      <rect
        x="314"
        y="66"
        width="82"
        height="48"
        rx="4"
        className="fill-white stroke-neutral-300 dark:fill-[#11141C] dark:stroke-white/20"
        strokeWidth="1.2"
      />
      <line
        x1="326"
        y1="82"
        x2="380"
        y2="82"
        stroke="#FF7900"
        strokeOpacity={lit ? 0.9 : 0.35}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="326"
        y1="93"
        x2="368"
        y2="93"
        className="stroke-neutral-300 dark:stroke-white/20"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="326"
        y1="103"
        x2="358"
        y2="103"
        className="stroke-neutral-300 dark:stroke-white/15"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StrategizeVisual({ isActive, isCompleted }: StageVisualProps) {
  const lit = isActive || isCompleted;

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full"
    >
      {/* Architecture Frame */}
      <rect
        x="18"
        y="16"
        width="384"
        height="148"
        rx="4"
        className="fill-white/80 stroke-neutral-200 dark:fill-[#0E1118] dark:stroke-white/10"
        strokeWidth="1"
      />

      {/* Top Roadmap Lanes */}
      <text
        x="34"
        y="38"
        className="fill-neutral-500 dark:fill-zinc-500"
        fontSize="8.5"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.12em"
      >
        ARCHITECTURE &amp; ROADMAP
      </text>

      {/* Track 1 */}
      <rect
        x="34"
        y="52"
        width="352"
        height="22"
        rx="3"
        className="fill-neutral-100 dark:fill-white/[0.03]"
      />
      <rect
        x="38"
        y="56"
        width={lit ? "132" : "96"}
        height="14"
        rx="2"
        fill="#FF7900"
        fillOpacity={lit ? 0.85 : 0.35}
        className="transition-all duration-500 motion-reduce:transition-none"
      />
      <text
        x="48"
        y="66"
        fill="#FFFFFF"
        fontSize="7.5"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.08em"
      >
        01 STACK SELECTION
      </text>

      {/* Track 2 */}
      <rect
        x="34"
        y="84"
        width="352"
        height="22"
        rx="3"
        className="fill-neutral-100 dark:fill-white/[0.03]"
      />
      <rect
        x="126"
        y="88"
        width={lit ? "148" : "112"}
        height="14"
        rx="2"
        fill="#FF7900"
        fillOpacity={lit ? 0.55 : 0.22}
        stroke="#FF7900"
        strokeOpacity="0.7"
        className="transition-all duration-500 motion-reduce:transition-none"
      />
      <text
        x="136"
        y="98"
        className="fill-neutral-900 dark:fill-white"
        fontSize="7.5"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.08em"
      >
        02 SYSTEM BLUEPRINT
      </text>

      {/* Track 3 */}
      <rect
        x="34"
        y="116"
        width="352"
        height="22"
        rx="3"
        className="fill-neutral-100 dark:fill-white/[0.03]"
      />
      <rect
        x="234"
        y="120"
        width={lit ? "144" : "110"}
        height="14"
        rx="2"
        className={cn(
          "transition-all duration-500 motion-reduce:transition-none",
          lit
            ? "fill-neutral-900 dark:fill-white/90"
            : "fill-neutral-300 dark:fill-white/20",
        )}
      />
      <text
        x="244"
        y="130"
        className="fill-white dark:fill-neutral-950"
        fontSize="7.5"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.08em"
      >
        03 DELIVERY PLAN
      </text>

      {/* Dependency Connector */}
      <path
        d="M170 63 H186 V88 M274 95 H290 V120"
        stroke="#FF7900"
        strokeOpacity={lit ? 0.75 : 0.3}
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

export function DesignVisual({ isActive, isCompleted }: StageVisualProps) {
  const lit = isActive || isCompleted;

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full"
    >
      {/* Left: UI Wireframe Canvas */}
      <rect
        x="22"
        y="18"
        width="232"
        height="144"
        rx="5"
        className={cn(
          "transition-colors duration-500 motion-reduce:transition-none",
          lit
            ? "fill-white stroke-[#FF7900]/50 dark:fill-[#0E1118] dark:stroke-[#FF7900]/60"
            : "fill-white stroke-neutral-300 dark:fill-[#0E1118] dark:stroke-white/15",
        )}
        strokeWidth="1.25"
      />
      <line
        x1="22"
        y1="40"
        x2="254"
        y2="40"
        className="stroke-neutral-200 dark:stroke-white/10"
      />
      <circle cx="35" cy="29" r="2.3" fill="#FF7900" />
      <circle
        cx="44"
        cy="29"
        r="2.3"
        className="fill-neutral-300 dark:fill-white/20"
      />
      <circle
        cx="53"
        cy="29"
        r="2.3"
        className="fill-neutral-300 dark:fill-white/20"
      />

      {/* Wireframe Sidebar & Grid */}
      <rect
        x="34"
        y="50"
        width="54"
        height="100"
        rx="3"
        className="fill-neutral-100 stroke-neutral-200 dark:fill-white/[0.03] dark:stroke-white/10"
      />
      <rect
        x="98"
        y="50"
        width="144"
        height="46"
        rx="3"
        fill="#FF7900"
        fillOpacity={lit ? 0.14 : 0.06}
        stroke="#FF7900"
        strokeOpacity={lit ? 0.6 : 0.25}
      />
      <rect
        x="98"
        y="106"
        width="68"
        height="44"
        rx="3"
        className="fill-neutral-100 stroke-neutral-200 dark:fill-white/[0.03] dark:stroke-white/10"
      />
      <rect
        x="174"
        y="106"
        width="68"
        height="44"
        rx="3"
        className="fill-neutral-100 stroke-neutral-200 dark:fill-white/[0.03] dark:stroke-white/10"
      />

      {/* Right: Design System Tokens & Bezier Specimen */}
      <g
        className={cn(
          "transition-transform duration-500 motion-reduce:transition-none motion-reduce:transform-none",
          isActive ? "translate-x-1" : "translate-x-0",
        )}
      >
        <rect
          x="270"
          y="18"
          width="128"
          height="144"
          rx="5"
          className="fill-white stroke-neutral-200 dark:fill-[#0E1118] dark:stroke-white/12"
          strokeWidth="1.2"
        />
        <text
          x="284"
          y="40"
          className="fill-neutral-500 dark:fill-zinc-500"
          fontSize="8"
          fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
          letterSpacing="0.12em"
        >
          DESIGN TOKENS
        </text>
        <text
          x="284"
          y="74"
          className="fill-neutral-950 dark:fill-white"
          fontSize="26"
          fontWeight="700"
        >
          Aa
        </text>

        {/* Vector Handle Preview */}
        <path
          d="M286 122 C308 88, 344 134, 378 96"
          stroke="#FF7900"
          strokeOpacity={lit ? 0.9 : 0.45}
          strokeWidth="1.75"
        />
        <rect
          x="283"
          y="119"
          width="6"
          height="6"
          fill="#FF7900"
        />
        <rect
          x="375"
          y="93"
          width="6"
          height="6"
          className="fill-neutral-900 dark:fill-white"
        />

        {/* Swatches */}
        <rect x="284" y="138" width="16" height="10" rx="2" fill="#FF7900" />
        <rect
          x="306"
          y="138"
          width="16"
          height="10"
          rx="2"
          className="fill-neutral-900 dark:fill-white"
        />
        <rect
          x="328"
          y="138"
          width="16"
          height="10"
          rx="2"
          className="fill-neutral-400 dark:fill-zinc-600"
        />
        <rect
          x="350"
          y="138"
          width="16"
          height="10"
          rx="2"
          className="fill-neutral-200 dark:fill-zinc-800"
        />
      </g>
    </svg>
  );
}

export function DevelopVisual({ isActive, isCompleted }: StageVisualProps) {
  const lit = isActive || isCompleted;

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full"
    >
      {/* Code Module Panel */}
      <rect
        x="20"
        y="18"
        width="216"
        height="144"
        rx="5"
        className="fill-white stroke-neutral-200 dark:fill-[#0B0E16] dark:stroke-white/12"
        strokeWidth="1.2"
      />
      <text
        x="34"
        y="38"
        className="fill-neutral-500 dark:fill-zinc-500"
        fontSize="8"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.1em"
      >
        src/core/service.ts
      </text>
      <line
        x1="20"
        y1="46"
        x2="236"
        y2="46"
        className="stroke-neutral-200 dark:stroke-white/10"
      />

      {/* Structured Code Syntax Bars */}
      {[
        { y: 62, x: 34, w: 62, accent: true },
        { y: 76, x: 48, w: 118, accent: false },
        { y: 90, x: 48, w: 92, accent: false },
        { y: 104, x: 62, w: 130, accent: true },
        { y: 118, x: 62, w: 84, accent: false },
        { y: 132, x: 48, w: 66, accent: false },
        { y: 146, x: 34, w: 38, accent: false },
      ].map((line, i) => (
        <rect
          key={`code-${i}`}
          x={line.x}
          y={line.y}
          width={line.w}
          height="5.5"
          rx="2"
          fill={line.accent ? "#FF7900" : undefined}
          fillOpacity={line.accent ? (lit ? 0.85 : 0.4) : undefined}
          className={
            line.accent
              ? "transition-opacity duration-500 motion-reduce:transition-none"
              : "fill-neutral-300 dark:fill-white/20"
          }
        />
      ))}

      {/* Integration & Test Pipeline */}
      <path
        d="M236 62 H268 M236 118 H268"
        stroke="#FF7900"
        strokeOpacity={lit ? 0.75 : 0.3}
        strokeWidth="1.25"
      />

      {[
        { y: 40, title: "API LAYER", badge: "READY" },
        { y: 96, title: "CI / TESTS", badge: "PASS" },
      ].map((box, idx) => (
        <g
          key={box.title}
          className={cn(
            "transition-transform duration-500 motion-reduce:transition-none motion-reduce:transform-none",
            isActive && idx === 1 ? "translate-x-1" : "translate-x-0",
          )}
        >
          <rect
            x="268"
            y={box.y}
            width="132"
            height="44"
            rx="4"
            className={cn(
              "transition-colors duration-300 motion-reduce:transition-none",
              lit
                ? "fill-white stroke-[#FF7900]/50 dark:fill-[#0F1420] dark:stroke-[#FF7900]/55"
                : "fill-white stroke-neutral-300 dark:fill-[#0F1420] dark:stroke-white/15",
            )}
            strokeWidth="1.2"
          />
          <text
            x="282"
            y={box.y + 20}
            className="fill-neutral-800 dark:fill-zinc-200"
            fontSize="8.5"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            fontWeight="600"
          >
            {box.title}
          </text>
          <text
            x="282"
            y={box.y + 34}
            fill="#FF7900"
            fontSize="8"
            fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
            letterSpacing="0.08em"
          >
            ● {box.badge}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function DeliverVisual({ isActive, isCompleted }: StageVisualProps) {
  const uid = useId().replace(/:/g, "");
  const lit = isActive || isCompleted;

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full"
    >
      <defs>
        <linearGradient id={`deliv-area-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect
        x="20"
        y="18"
        width="380"
        height="144"
        rx="5"
        className="fill-white stroke-neutral-200 dark:fill-[#0B0E16] dark:stroke-white/12"
        strokeWidth="1.2"
      />

      {/* Horizontal Telemetry Grid */}
      {[56, 86, 116].map((y) => (
        <line
          key={y}
          x1="36"
          y1={y}
          x2="384"
          y2={y}
          className="stroke-neutral-200 dark:stroke-white/[0.06]"
          strokeDasharray="3 3"
        />
      ))}

      {/* Top Status Badges */}
      <circle cx="42" cy="36" r="3" fill="#FF7900" />
      <text
        x="52"
        y="39"
        className="fill-neutral-700 dark:fill-zinc-300"
        fontSize="8.5"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        letterSpacing="0.1em"
      >
        PRODUCTION · TELEMETRY
      </text>
      <text
        x="384"
        y="39"
        textAnchor="end"
        fill="#FF7900"
        fontSize="9"
        fontFamily="var(--font-space-grotesk), var(--font-display), sans-serif"
        fontWeight="700"
      >
        99.98% UPTIME
      </text>

      {/* Growth & Performance Curve */}
      <path
        d="M36 142 C96 138, 134 114, 188 106 C244 98, 286 72, 384 48 L384 146 L36 146 Z"
        fill={`url(#deliv-area-${uid})`}
        opacity={lit ? 1 : 0.4}
        className="transition-opacity duration-500 motion-reduce:transition-none"
      />
      <path
        d="M36 142 C96 138, 134 114, 188 106 C244 98, 286 72, 384 48"
        stroke="#FF7900"
        strokeOpacity={lit ? 1 : 0.45}
        strokeWidth="2"
        className="transition-all duration-500 motion-reduce:transition-none"
      />

      {/* Milestone Nodes on Curve */}
      {[
        [188, 106],
        [286, 75],
        [384, 48],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={lit ? 4 : 3}
          fill="#FF7900"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
      ))}
    </svg>
  );
}
