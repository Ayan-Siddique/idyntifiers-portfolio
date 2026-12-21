import {
  siCss,
  siDocker,
  siElementor,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGoogleanalytics,
  siGsap,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSanity,
  siShopify,
  siStripe,
  siTailwindcss,
  siTypescript,
  siWebflow,
  siWoocommerce,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";
import type { LogoLoopItem } from "@/components/LogoLoop";

type TechBrandConfig = {
  label: string;
  icon: SimpleIcon;
  monochrome?: boolean;
  darkColor?: string;
};

// Row 1 (14): Frontend (9) + Commerce & CMS (5)
const ROW_ONE_CONFIG: TechBrandConfig[] = [
  { label: "React", icon: siReact },
  { label: "Next.js", icon: siNextdotjs, monochrome: true },
  { label: "TypeScript", icon: siTypescript },
  { label: "JavaScript", icon: siJavascript },
  { label: "HTML5", icon: siHtml5 },
  { label: "CSS3", icon: siCss },
  { label: "Tailwind CSS", icon: siTailwindcss },
  { label: "Webflow", icon: siWebflow },
  { label: "GSAP", icon: siGsap },
  { label: "WordPress", icon: siWordpress },
  { label: "WooCommerce", icon: siWoocommerce },
  { label: "Elementor", icon: siElementor, darkColor: "#E6487D" },
  { label: "Shopify", icon: siShopify },
  { label: "Stripe", icon: siStripe },
];

// Row 2 (13): Sanity CMS + Backend & Data (6) + Design & Delivery (6)
const ROW_TWO_CONFIG: TechBrandConfig[] = [
  { label: "Sanity CMS", icon: siSanity, monochrome: true },
  { label: "PHP", icon: siPhp },
  { label: "Laravel", icon: siLaravel },
  { label: "Node.js", icon: siNodedotjs },
  { label: "MySQL", icon: siMysql },
  { label: "PostgreSQL", icon: siPostgresql },
  { label: "Firebase", icon: siFirebase },
  { label: "Figma", icon: siFigma },
  { label: "Flutter", icon: siFlutter, darkColor: "#29B6F6" },
  { label: "React Native", icon: siReact },
  { label: "Git", icon: siGit },
  { label: "Docker", icon: siDocker },
  { label: "Google Analytics 4", icon: siGoogleanalytics },
];

function renderSimpleIcon({
  label,
  icon,
  monochrome,
  darkColor,
}: TechBrandConfig): LogoLoopItem {
  return {
    title: label,
    ariaLabel: label,
    node: (
      <span title={label} className="inline-flex items-center px-1">
        <svg
          role="img"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={
            monochrome
              ? "h-10 w-10 text-neutral-950 sm:h-12 sm:w-12 lg:h-14 lg:w-14 dark:text-white"
              : "h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
          }
          style={
            monochrome
              ? undefined
              : {
                  color: `#${icon.hex}`,
                  ...(darkColor ? { ["--si-dark" as string]: darkColor } : {}),
                }
          }
        >
          <path
            d={icon.path}
            fill="currentColor"
            className={darkColor ? "dark:fill-[var(--si-dark)]" : undefined}
          />
        </svg>
      </span>
    ),
  };
}

export function getTechLogoRows(): {
  rowOne: LogoLoopItem[];
  rowTwo: LogoLoopItem[];
} {
  return {
    rowOne: ROW_ONE_CONFIG.map(renderSimpleIcon),
    rowTwo: ROW_TWO_CONFIG.map(renderSimpleIcon),
  };
}
