import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface FooterIllustrationProps {
  className?: string;
  style?: CSSProperties;
}

const VIEW_W = 1920;
const VIEW_H = 500;

const LEFT_PYLON_X = 610;
const RIGHT_PYLON_X = 1310;

// Exact quadratic Bezier deck curve: M 0 322 Q 960 286 1920 322
function deckY(x: number): number {
  const t = x / VIEW_W;
  return Number((322 - 72 * t * (1 - t)).toFixed(2));
}

const LEFT_BACK_CABLES = [210, 265, 320, 375, 430, 485, 540];
const LEFT_MAIN_CABLES = [680, 735, 790, 845, 900, 952];
const RIGHT_MAIN_CABLES = [968, 1020, 1075, 1130, 1185, 1240];
const RIGHT_BACK_CABLES = [1380, 1435, 1490, 1545, 1600, 1655, 1710];

const DECK_LAMP_X = [
  160, 290, 420, 550, 700, 830, 960, 1090, 1220, 1370, 1500, 1630, 1760,
];
const APPROACH_PIERS_X = [140, 275, 405, 515, 1405, 1515, 1608, 1805];

function renderStayFan(
  pylonX: number,
  targets: number[],
  reverseAnchorOrder: boolean,
  isRearPlane = false,
) {
  const xTop = isRearPlane ? pylonX + 7 : pylonX - 7;
  return targets.map((tx, idx) => {
    const slot = reverseAnchorOrder ? targets.length - 1 - idx : idx;
    const tyTop = 82 + slot * 9.5;
    const tyDeck = deckY(tx) - 2;
    return (
      <line
        key={`${pylonX}-${isRearPlane ? "r" : "f"}-${tx}`}
        x1={xTop}
        y1={tyTop}
        x2={isRearPlane ? tx + 6 : tx}
        y2={tyDeck}
        stroke="var(--fi-cables)"
        strokeWidth={isRearPlane ? 0.9 : 1.35}
        strokeOpacity={isRearPlane ? 0.42 : 0.88}
      />
    );
  });
}

function BridgePylon({ cx }: { cx: number }) {
  return (
    <g>
      {/* River Submerged Pier & Concrete Cap */}
      <rect
        x={cx - 34}
        y="376"
        width="74"
        height="28"
        rx="2"
        fill="var(--fi-bridge)"
      />
      <rect
        x={cx - 40}
        y="394"
        width="86"
        height="10"
        rx="2"
        fill="var(--fi-bridge-highlight)"
        fillOpacity="0.45"
      />

      {/* Rear Tapered Leg (3/4 perspective depth) */}
      <polygon
        points={`${cx + 4},68 ${cx + 15},68 ${cx + 26},378 ${cx + 12},378`}
        fill="var(--fi-bridge)"
        fillOpacity="0.72"
      />

      {/* Front Tapered Leg + Structural Highlight Edge */}
      <polygon
        points={`${cx - 17},68 ${cx - 4},68 ${cx - 12},378 ${cx - 28},378`}
        fill="var(--fi-bridge)"
      />
      <line
        x1={cx - 16}
        y1="72"
        x2={cx - 26.5}
        y2="375"
        stroke="var(--fi-bridge-highlight)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Sub-deck Portal Cross-beam */}
      <rect
        x={cx - 24}
        y="324"
        width="48"
        height="11"
        rx="1.5"
        fill="var(--fi-bridge)"
      />

      {/* Mid Portal Strut */}
      <rect
        x={cx - 20}
        y="218"
        width="40"
        height="8"
        rx="1"
        fill="var(--fi-bridge)"
      />
      <line
        x1={cx - 19}
        y1="218.5"
        x2={cx + 19}
        y2="218.5"
        stroke="var(--fi-bridge-highlight)"
        strokeOpacity="0.6"
        strokeWidth="1"
      />

      {/* Upper Cable-Anchor Portal Beam + Subtle Orange Architectural Trim */}
      <rect
        x={cx - 18}
        y="144"
        width="36"
        height="11"
        rx="1.5"
        fill="var(--fi-bridge)"
      />
      <rect
        x={cx - 13}
        y="153"
        width="26"
        height="2.2"
        rx="1"
        fill="var(--fi-accent)"
        fillOpacity="0.9"
      />

      {/* Crown Portal Cap + Aviation Beacon */}
      <rect
        x={cx - 19}
        y="64"
        width="36"
        height="11"
        rx="1.5"
        fill="var(--fi-bridge)"
      />
      <line
        x1={cx - 18}
        y1="64.5"
        x2={cx + 16}
        y2="64.5"
        stroke="var(--fi-bridge-highlight)"
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
      <line
        x1={cx - 1}
        y1="64"
        x2={cx - 1}
        y2="46"
        stroke="var(--fi-cables)"
        strokeWidth="1.6"
      />
      <circle cx={cx - 1} cy="45" r="2.6" fill="var(--fi-accent)" />
    </g>
  );
}

export function FooterIllustration({
  className = "",
  style,
}: FooterIllustrationProps) {
  const rawId = useId();
  const uid = `fi-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const maskGradient =
    "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.16) 28%, rgba(0,0,0,0.44) 56%, rgba(0,0,0,0.82) 82%, rgba(0,0,0,0.98) 100%)";

  return (
    <div
      className={cn(
        "pointer-events-none relative w-full overflow-hidden select-none",
        // Light theme palette
        "[--fi-buildings:#D9D5CE] [--fi-buildings-mid:#E7E0D4] [--fi-buildings-light:#C6D0D6] [--fi-skyline:#EAE5DC] [--fi-bridge:#77736D] [--fi-bridge-highlight:#9A958E] [--fi-cables:#94908A] [--fi-river:#C8D5DC] [--fi-reflection:#8FA6B5] [--fi-trees:#9AAE98] [--fi-windows:#B8B2A7] [--fi-win-gold:#D9A441] [--fi-win-warm:#F7F1E3] [--fi-accent:#E87516] [--fi-bank:#CFC9BE] [--fi-ground:#8C877E] [--fi-detail:#595651] [--fi-sky:#B6BFC4]",
        // Dark theme palette
        "dark:[--fi-buildings:#202020] dark:[--fi-buildings-mid:#292929] dark:[--fi-buildings-light:#353535] dark:[--fi-skyline:#191919] dark:[--fi-bridge:#888888] dark:[--fi-bridge-highlight:#ACACAC] dark:[--fi-cables:#8A8A8A] dark:[--fi-river:#111820] dark:[--fi-reflection:#3B5066] dark:[--fi-trees:#34443B] dark:[--fi-windows:#414141] dark:[--fi-win-gold:#D9A441] dark:[--fi-win-warm:#EFE3CE] dark:[--fi-accent:#FF7900] dark:[--fi-bank:#1C2025] dark:[--fi-ground:#3D454E] dark:[--fi-detail:#6D7680] dark:[--fi-sky:#353A40]",
        className,
      )}
      style={{
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
        ...style,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="block h-full w-full opacity-75 md:h-auto md:opacity-90"
      >
        <defs>
          {/* River Clip */}
          <clipPath id={`${uid}-river-clip`}>
            <rect x="0" y="368" width={VIEW_W} height="132" />
          </clipPath>

          {/* Subtle Cloud */}
          <path
            id={`${uid}-cloud`}
            d="M0 20h84a10 10 0 0 0 .8-20A16 16 0 0 0 54 4a13 13 0 0 0-23 5A9 9 0 0 0 0 20Z"
            fill="var(--fi-skyline)"
            stroke="var(--fi-sky)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Bird Silhouette */}
          <path
            id={`${uid}-bird`}
            d="M0 4.5C3.5 0.5 7.5 0.5 11 4.5C14.5 0.5 18.5 0.5 22 4.5"
            stroke="var(--fi-sky)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Architectural Banyan / Rain Tree */}
          <g id={`${uid}-tree-canopy`}>
            <path
              d="M-2 0v-28m0 12-7-9m7 6 7-8"
              stroke="var(--fi-ground)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M-28-26c-4-11 4-23 16-25 4-9 19-9 24 0 11 2 19 14 14 25-4 8-14 9-26 9-12 0-24-1-28-9Z"
              fill="var(--fi-trees)"
            />
            <path
              d="M-19-30c3-7 11-11 19-11"
              stroke="var(--fi-ground)"
              strokeOpacity="0.25"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* Compact Promenade Tree */}
          <g id={`${uid}-tree-compact`}>
            <rect
              x="-1.6"
              y="-22"
              width="3.2"
              height="22"
              fill="var(--fi-ground)"
            />
            <path
              d="M-18-20c-3-8 3-17 11-18 3-6 12-6 15 0 8 1 13 10 10 18-3 6-9 7-18 7-9 0-15-1-18-7Z"
              fill="var(--fi-trees)"
            />
          </g>

          {/* Heritage Cast-Iron Promenade Lamp */}
          <g id={`${uid}-promenade-lamp`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-56"
              stroke="var(--fi-detail)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M-4-2h8M-2-50h4"
              stroke="var(--fi-detail)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0-56c0-5 3-7 7-7"
              stroke="var(--fi-detail)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="8" cy="-61" r="2.3" fill="var(--fi-accent)" />
          </g>

          {/* Promenade Bench */}
          <g id={`${uid}-bench`}>
            <rect
              x="-16"
              y="-14"
              width="32"
              height="2.8"
              rx="1"
              fill="var(--fi-detail)"
            />
            <rect
              x="-17.5"
              y="-8.5"
              width="35"
              height="2.6"
              rx="1"
              fill="var(--fi-detail)"
            />
            <path
              d="M-13-14v14M13-14v14"
              stroke="var(--fi-detail)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Office Window Units */}
          <rect
            id={`${uid}-win`}
            width="10"
            height="14"
            rx="1"
            fill="var(--fi-windows)"
          />
          <rect
            id={`${uid}-win-lit`}
            width="10"
            height="14"
            rx="1"
            fill="var(--fi-accent)"
            fillOpacity="0.82"
          />
          <rect
            id={`${uid}-win-gold`}
            width="10"
            height="14"
            rx="1"
            fill="var(--fi-win-gold)"
            fillOpacity="0.72"
          />
          <rect
            id={`${uid}-win-warm`}
            width="10"
            height="14"
            rx="1"
            fill="var(--fi-win-warm)"
            fillOpacity="0.65"
          />

          {/* Traditional Hooghly Country Boat (Nouka) */}
          <g id={`${uid}-boat`}>
            <path
              d="M-34 0c8 7 18 9 34 9s26-2 34-9c-10 2-22 3-34 3s-24-1-34-3Z"
              fill="var(--fi-detail)"
            />
            {/* Curved Bamboo Canopy (Chhai) */}
            <path
              d="M-13 1c2-9 20-9 22 0H-13Z"
              fill="var(--fi-buildings-mid)"
              stroke="var(--fi-detail)"
              strokeWidth="1.2"
            />
            {/* Boatman Silhouette & Oar */}
            <circle cx="17" cy="-9" r="2.3" fill="var(--fi-detail)" />
            <path
              d="M17-6.5v7M17-4l8 12"
              stroke="var(--fi-detail)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Water Ripple */}
            <line
              x1="-42"
              y1="12"
              x2="42"
              y2="12"
              stroke="var(--fi-reflection)"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          {/* Pedestrians */}
          <g id={`${uid}-ped-walk`}>
            <circle cx="0" cy="-27" r="2.6" fill="var(--fi-detail)" />
            <path
              d="M0-23.5v10.5M0-21l-4 6M0-21l4 5M0-13l-3.5 13M0-13l4 13"
              stroke="var(--fi-detail)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g id={`${uid}-ped-sit`}>
            <circle cx="0" cy="-23" r="2.5" fill="var(--fi-detail)" />
            <path
              d="M-1-19.5l-1 9h7l2 8.5M-1-16l6 3"
              stroke="var(--fi-detail)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </defs>

        {/* LAYER 1: SKY CLOUDS & BIRDS */}
        <g opacity="0.72">
          <use href={`#${uid}-cloud`} x="170" y="54" />
          <g transform="translate(880 34) scale(0.85)">
            <use href={`#${uid}-cloud`} />
          </g>
          <use href={`#${uid}-cloud`} x="1480" y="48" />
        </g>

        <g opacity="0.75">
          <use href={`#${uid}-bird`} x="435" y="76" />
          <use href={`#${uid}-bird`} x="462" y="64" />
          <use href={`#${uid}-bird`} x="1080" y="84" />
          <use href={`#${uid}-bird`} x="1108" y="72" />
          <use href={`#${uid}-bird`} x="1132" y="92" />
        </g>

        {/* LAYER 2: BACKGROUND KOLKATA SKYLINE (TRADITIONAL + CONTEMPORARY) */}
        {/* Distant Skyline Silhouette Pass */}
        <g opacity="0.85">
          <rect
            x="92"
            y="188"
            width="68"
            height="168"
            fill="var(--fi-skyline)"
          />
          <rect
            x="336"
            y="176"
            width="78"
            height="180"
            fill="var(--fi-skyline)"
          />
          <rect
            x="728"
            y="162"
            width="82"
            height="194"
            fill="var(--fi-skyline)"
          />
          <rect
            x="1088"
            y="178"
            width="72"
            height="178"
            fill="var(--fi-skyline)"
          />
          <rect
            x="1518"
            y="164"
            width="88"
            height="192"
            fill="var(--fi-skyline)"
          />
        </g>

        {/* Left Contemporary Tech Towers */}
        <g>
          <rect
            x="166"
            y="156"
            width="84"
            height="198"
            rx="2"
            fill="var(--fi-buildings)"
          />
          {[174, 196, 218, 240, 262, 284].map((yPos, r) =>
            [178, 196, 214, 232].map((xPos, c) => {
              const winType =
                r === 1 && c === 2
                  ? "win-lit"
                  : (r === 3 && c === 0) || (r === 2 && c === 3)
                    ? "win-gold"
                    : (r === 4 && c === 3) || (r === 1 && c === 0)
                      ? "win-warm"
                      : "win";
              return (
                <use
                  key={`lt1-${r}-${c}`}
                  href={`#${uid}-${winType}`}
                  x={xPos}
                  y={yPos}
                />
              );
            }),
          )}

          {/* Stepped Modern Office Block */}
          <rect
            x="258"
            y="206"
            width="74"
            height="148"
            rx="2"
            fill="var(--fi-buildings-mid)"
          />
          <rect
            x="270"
            y="188"
            width="50"
            height="18"
            rx="1"
            fill="var(--fi-buildings-mid)"
          />
          {[220, 242, 264, 286].map((yPos, r) => (
            <rect
              key={`lt2-band-${r}`}
              x="268"
              y={yPos}
              width="54"
              height="9"
              rx="1"
              fill={
                r === 1
                  ? "var(--fi-accent)"
                  : r === 2
                    ? "var(--fi-win-warm)"
                    : "var(--fi-windows)"
              }
              fillOpacity={r === 1 ? 0.7 : r === 2 ? 0.35 : 1}
            />
          ))}
        </g>

        {/* Left-Center Heritage Colonnade Facade (Dalhousie / Esplanade Inspired) */}
        <g>
          <rect
            x="418"
            y="224"
            width="138"
            height="130"
            fill="var(--fi-buildings-light)"
          />
          <polygon
            points="446,224 487,204 528,224"
            fill="var(--fi-buildings-light)"
          />
          <rect
            x="414"
            y="221"
            width="146"
            height="5"
            fill="var(--fi-windows)"
          />
          {[432, 456, 480, 504, 528].map((xPos, i) => (
            <g key={`col-${i}`}>
              <path
                d={`M${xPos} 252a7 7 0 0 1 14 0v18h-14v-18Z`}
                fill={i === 1 ? "var(--fi-win-warm)" : "var(--fi-windows)"}
                fillOpacity={i === 1 ? 0.45 : 1}
              />
              <path
                d={`M${xPos} 288a7 7 0 0 1 14 0v22h-14v-22Z`}
                fill={i === 2 ? "var(--fi-win-gold)" : "var(--fi-windows)"}
                fillOpacity={i === 2 ? 0.72 : 1}
              />
            </g>
          ))}
        </g>

        {/* Central Skyline Behind Main Span: Victoria Memorial Heritage Dome + "The 42" Style Tall Tower */}
        <g>
          {/* Traditional Kolkata Memorial Dome Silhouette */}
          <g transform="translate(874 354)">
            <rect
              x="-74"
              y="-46"
              width="148"
              height="46"
              fill="var(--fi-buildings-mid)"
            />
            <rect
              x="-52"
              y="-66"
              width="104"
              height="20"
              fill="var(--fi-buildings-mid)"
            />
            {/* Main Central Dome & Lantern */}
            <path
              d="M-30-66c0-26 12-40 30-46 18 6 30 20 30 46H-30Z"
              fill="var(--fi-buildings-mid)"
            />
            <rect
              x="-4"
              y="-121"
              width="8"
              height="10"
              fill="var(--fi-buildings-mid)"
            />
            <line
              x1="0"
              y1="-121"
              x2="0"
              y2="-131"
              stroke="var(--fi-windows)"
              strokeWidth="1.6"
            />
            {/* Flanking Chhatri Cupolas */}
            {[-54, 54].map((cx) => (
              <g key={`chhatri-${cx}`}>
                <rect
                  x={cx - 8}
                  y="-62"
                  width="16"
                  height="16"
                  fill="var(--fi-buildings-mid)"
                />
                <path
                  d={`M${cx - 10}-62c0-10 4-15 10-18 6 3 10 8 10 18h-20Z`}
                  fill="var(--fi-buildings-mid)"
                />
              </g>
            ))}
            {/* Subtle Arched Openings */}
            {[-42, -20, 10, 32].map((xOff, idx) => (
              <path
                key={`vm-arch-${xOff}`}
                d={`M${xOff}-26a5 5 0 0 1 10 0v14h-10v-14Z`}
                fill={idx === 1 ? "var(--fi-win-warm)" : "var(--fi-windows)"}
                fillOpacity={idx === 1 ? 0.5 : 1}
              />
            ))}
          </g>

          {/* Tall Slender Contemporary Kolkata Tower (The 42 / Chowringhee Inspired) */}
          <g>
            <rect
              x="982"
              y="108"
              width="66"
              height="246"
              rx="2"
              fill="var(--fi-buildings)"
            />
            <rect
              x="996"
              y="88"
              width="38"
              height="20"
              rx="1"
              fill="var(--fi-buildings)"
            />
            <line
              x1="1015"
              y1="88"
              x2="1015"
              y2="68"
              stroke="var(--fi-windows)"
              strokeWidth="1.6"
            />
            {[124, 146, 168, 190, 212, 234, 256, 278].map((yPos, r) =>
              [992, 1009, 1026].map((xPos, c) => {
                const winType =
                  r === 2 && c === 1
                    ? "win-lit"
                    : r === 4 && c === 0
                      ? "win-warm"
                      : r === 6 && c === 2
                        ? "win-gold"
                        : "win";
                return (
                  <use
                    key={`ct1-${r}-${c}`}
                    href={`#${uid}-${winType}`}
                    x={xPos}
                    y={yPos}
                  />
                );
              }),
            )}
          </g>

          {/* Mid-Rise Contemporary Glass Office */}
          <g>
            <rect
              x="1166"
              y="192"
              width="92"
              height="162"
              rx="2"
              fill="var(--fi-buildings-light)"
            />
            {[208, 232, 256, 280].map((yPos, r) => (
              <rect
                key={`ct2-band-${r}`}
                x="1176"
                y={yPos}
                width="72"
                height="10"
                rx="1"
                fill={r === 1 ? "var(--fi-win-warm)" : "var(--fi-windows)"}
                fillOpacity={r === 1 ? 0.38 : 1}
              />
            ))}
          </g>
        </g>

        {/* Right Sector V / Modern Corporate Skyline */}
        <g>
          <path
            d="M1402 154L1498 134v220h-96V154Z"
            fill="var(--fi-buildings-mid)"
          />
          {[168, 192, 216, 240, 264, 288].map((yPos, r) => (
            <rect
              key={`rt1-band-${r}`}
              x="1414"
              y={yPos}
              width="72"
              height="10"
              rx="1"
              fill={
                r === 2
                  ? "var(--fi-accent)"
                  : r === 4
                    ? "var(--fi-win-gold)"
                    : "var(--fi-windows)"
              }
              fillOpacity={r === 2 ? 0.72 : r === 4 ? 0.65 : 1}
            />
          ))}

          <rect
            x="1618"
            y="186"
            width="108"
            height="168"
            rx="2"
            fill="var(--fi-buildings)"
          />
          {[204, 228, 252, 276].map((yPos, r) =>
            [1634, 1656, 1678, 1700].map((xPos, c) => {
              const winType =
                r === 1 && c === 3
                  ? "win-lit"
                  : r === 2 && c === 0
                    ? "win-warm"
                    : "win";
              return (
                <use
                  key={`rt2-${r}-${c}`}
                  href={`#${uid}-${winType}`}
                  x={xPos}
                  y={yPos}
                />
              );
            }),
          )}
        </g>

        {/* Far Riverbank / Embankment Wall */}
        <rect
          x="0"
          y="348"
          width={VIEW_W}
          height="22"
          fill="var(--fi-bank)"
        />
        <line
          x1="0"
          y1="348"
          x2={VIEW_W}
          y2="348"
          stroke="var(--fi-ground)"
          strokeWidth="1.2"
        />

        {/* LAYER 3: HOOGHLY RIVER & BRIDGE REFLECTIONS */}
        <g clipPath={`url(#${uid}-river-clip)`}>
          <rect
            x="0"
            y="368"
            width={VIEW_W}
            height="132"
            fill="var(--fi-river)"
          />

          {/* Subtle Bridge Pylon & Cable Reflections */}
          {[LEFT_PYLON_X, RIGHT_PYLON_X].map((px) => (
            <g key={`ref-${px}`} opacity="0.58">
              <rect
                x={px - 22}
                y="372"
                width="14"
                height="112"
                fill="var(--fi-reflection)"
              />
              <rect
                x={px + 6}
                y="372"
                width="12"
                height="104"
                fill="var(--fi-reflection)"
              />
              {/* Soft Cable & Span Reflection Hints */}
              <line
                x1={px - 10}
                y1="372"
                x2={px - 75}
                y2="450"
                stroke="var(--fi-reflection)"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
              <line
                x1={px + 10}
                y1="372"
                x2={px + 75}
                y2="450"
                stroke="var(--fi-reflection)"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
              {/* Broken Water Shimmer Stripes */}
              {[386, 402, 418, 434, 452, 470].map((ry, i) => (
                <rect
                  key={`shim-${px}-${ry}`}
                  x={px - 34 + i * 3}
                  y={ry}
                  width={68 - i * 6}
                  height="2.5"
                  rx="1.2"
                  fill="var(--fi-river)"
                />
              ))}
              {/* Subtle Orange & Warm Gold Reflection Shimmers */}
              <rect
                x={px - 6}
                y="428"
                width="12"
                height="2"
                rx="1"
                fill="var(--fi-accent)"
                fillOpacity="0.6"
              />
              <rect
                x={px - 4}
                y="444"
                width="8"
                height="2"
                rx="1"
                fill="var(--fi-win-gold)"
                fillOpacity="0.45"
              />
            </g>
          ))}

          {/* Distant Skyline & Deck Light Shimmers on River */}
          {[
            { x: 205, y: 390, color: "var(--fi-win-gold)", op: 0.32 },
            { x: 486, y: 396, color: "var(--fi-win-warm)", op: 0.28 },
            { x: 874, y: 388, color: "var(--fi-win-warm)", op: 0.35 },
            { x: 1012, y: 398, color: "var(--fi-accent)", op: 0.35 },
            { x: 1450, y: 392, color: "var(--fi-win-gold)", op: 0.3 },
          ].map((sh) => (
            <rect
              key={`sky-ref-${sh.x}`}
              x={sh.x - 10}
              y={sh.y}
              width="20"
              height="1.8"
              rx="0.9"
              fill={sh.color}
              fillOpacity={sh.op}
            />
          ))}

          {/* Gentle Horizontal River Ripples */}
          {[
            { x: 430, y: 392, w: 96 },
            { x: 760, y: 408, w: 130 },
            { x: 940, y: 386, w: 80 },
            { x: 1090, y: 422, w: 115 },
            { x: 1380, y: 395, w: 92 },
            { x: 820, y: 454, w: 160 },
          ].map((rip) => (
            <line
              key={`rip-${rip.x}-${rip.y}`}
              x1={rip.x}
              y1={rip.y}
              x2={rip.x + rip.w}
              y2={rip.y}
              stroke="var(--fi-reflection)"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}

          {/* Traditional Boats on the Hooghly River */}
          <use href={`#${uid}-boat`} x="455" y="422" />
          <g transform="translate(960 442) scale(1.08)">
            <use href={`#${uid}-boat`} />
          </g>
          <g transform="translate(1435 412) scale(0.9)">
            <use href={`#${uid}-boat`} />
          </g>
        </g>

        {/* LAYER 4: VIDYASAGAR SETU (SECOND HOOGHLY BRIDGE) */}
        <g>
          {/* Approach Viaduct Piers */}
          {APPROACH_PIERS_X.map((px) => {
            const topY = deckY(px) + 7;
            return (
              <rect
                key={`pier-${px}`}
                x={px - 4}
                y={topY}
                width="8"
                height={374 - topY}
                fill="var(--fi-bridge)"
                fillOpacity="0.82"
              />
            );
          })}

          {/* Rear-Plane Stay Cables (depth) */}
          {renderStayFan(LEFT_PYLON_X, LEFT_BACK_CABLES, false, true)}
          {renderStayFan(LEFT_PYLON_X, LEFT_MAIN_CABLES, true, true)}
          {renderStayFan(RIGHT_PYLON_X, RIGHT_MAIN_CABLES, false, true)}
          {renderStayFan(RIGHT_PYLON_X, RIGHT_BACK_CABLES, true, true)}

          {/* Front-Plane Stay Cables */}
          {renderStayFan(LEFT_PYLON_X, LEFT_BACK_CABLES, false, false)}
          {renderStayFan(LEFT_PYLON_X, LEFT_MAIN_CABLES, true, false)}
          {renderStayFan(RIGHT_PYLON_X, RIGHT_MAIN_CABLES, false, false)}
          {renderStayFan(RIGHT_PYLON_X, RIGHT_BACK_CABLES, true, false)}

          {/* Two Iconic H-Portal Bridge Pylons */}
          <BridgePylon cx={LEFT_PYLON_X} />
          <BridgePylon cx={RIGHT_PYLON_X} />

          {/* Continuous Cambered Box-Girder Bridge Deck + Structural Highlight */}
          <path
            d="M0 322 Q960 286 1920 322 L1920 331 Q960 295 0 331 Z"
            fill="var(--fi-bridge)"
          />
          <path
            d="M0 322 Q960 286 1920 322"
            stroke="var(--fi-bridge-highlight)"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          {/* Upper Guardrail */}
          <path
            d="M0 318 Q960 282 1920 318"
            stroke="var(--fi-cables)"
            strokeWidth="1.2"
          />

          {/* Bridge Deck Highway Lamps + Sparse Warm Orange Illumination */}
          {DECK_LAMP_X.map((lx, idx) => {
            const ly = deckY(lx);
            return (
              <g key={`dl-${lx}`}>
                <line
                  x1={lx}
                  y1={ly}
                  x2={lx}
                  y2={ly - 13}
                  stroke="var(--fi-cables)"
                  strokeWidth="1.2"
                />
                <circle
                  cx={lx}
                  cy={ly - 13.5}
                  r="1.7"
                  fill={
                    idx % 2 === 0 ? "var(--fi-accent)" : "var(--fi-cables)"
                  }
                />
              </g>
            );
          })}
        </g>

        {/* LAYER 5: FOREGROUND RIVERBANK GHATS, TREES, HERITAGE PAVILION & PEOPLE */}
        {/* Left Riverbank Promenade & Stepped Ghat */}
        <g>
          <path d="M0 374H356L388 410H0V374Z" fill="var(--fi-bank)" />
          {/* Ghat Steps Descending into Water */}
          <path
            d="M0 410H388M0 418H372M0 426H354"
            stroke="var(--fi-ground)"
            strokeWidth="1.5"
          />
          {/* Promenade Railing */}
          <line
            x1="0"
            y1="374"
            x2="356"
            y2="374"
            stroke="var(--fi-ground)"
            strokeWidth="2"
          />

          {/* Trees, Lamp, Bench & Pedestrians (Left Ghat) */}
          <use href={`#${uid}-tree-canopy`} x="66" y="374" />
          <use href={`#${uid}-tree-compact`} x="128" y="374" />
          <use href={`#${uid}-promenade-lamp`} x="184" y="374" />
          <use href={`#${uid}-bench`} x="240" y="374" />
          <use href={`#${uid}-ped-sit`} x="236" y="365" />
          <use href={`#${uid}-ped-walk`} x="304" y="374" />
        </g>

        {/* Right Riverbank Promenade, Prinsep Ghat Inspired Pavilion & Trees */}
        <g>
          <path d="M1532 410L1564 374H1920V410H1532Z" fill="var(--fi-bank)" />
          <path
            d="M1532 410H1920M1548 418H1920M1566 426H1920"
            stroke="var(--fi-ground)"
            strokeWidth="1.5"
          />
          <line
            x1="1564"
            y1="374"
            x2={VIEW_W}
            y2="374"
            stroke="var(--fi-ground)"
            strokeWidth="2"
          />

          {/* Prinsep Ghat Inspired Neo-Classical Pavilion */}
          <g transform="translate(1686 374)">
            <rect
              x="-44"
              y="-6"
              width="88"
              height="6"
              fill="var(--fi-ground)"
            />
            <rect
              x="-38"
              y="-46"
              width="76"
              height="7"
              fill="var(--fi-buildings-light)"
              stroke="var(--fi-ground)"
              strokeWidth="1"
            />
            <polygon
              points="-42,-46 0,-58 42,-46"
              fill="var(--fi-buildings-light)"
              stroke="var(--fi-ground)"
              strokeWidth="1"
            />
            {[-30, -14, 14, 30].map((cx) => (
              <rect
                key={`pg-col-${cx}`}
                x={cx - 2.5}
                y="-39"
                width="5"
                height="33"
                fill="var(--fi-buildings-light)"
                stroke="var(--fi-ground)"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="0" cy="-32" r="2.2" fill="var(--fi-accent)" />
          </g>

          {/* Trees, Lamps, Bench & Pedestrians (Right Ghat) */}
          <use href={`#${uid}-ped-walk`} x="1596" y="374" />
          <use href={`#${uid}-promenade-lamp`} x="1628" y="374" />
          <use href={`#${uid}-tree-canopy`} x="1776" y="374" />
          <use href={`#${uid}-bench`} x="1836" y="374" />
          <use href={`#${uid}-ped-sit`} x="1840" y="365" />
          <use href={`#${uid}-tree-compact`} x="1886" y="374" />
        </g>

        {/* Continuous Foreground Horizon Line */}
        <line
          x1="0"
          y1="498"
          x2={VIEW_W}
          y2="498"
          stroke="var(--fi-ground)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default FooterIllustration;
