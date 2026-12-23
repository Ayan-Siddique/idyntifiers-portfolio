import type { SVGProps } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { FooterIllustration } from "@/components/layout/FooterIllustration";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

type SocialLink = {
  name: string;
  href: string;
  icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XTwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", href: "https://github.com", icon: GitHubIcon },
  { name: "LinkedIn", href: "https://linkedin.com", icon: LinkedInIcon },
  { name: "Twitter / X", href: "https://x.com", icon: XTwitterIcon },
  { name: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
];

const SERVICE_LINKS = [
  { label: "Web Development", href: "#services" },
  { label: "UI/UX Design", href: "#services" },
  { label: "MVP Development", href: "#services" },
  { label: "Consulting", href: "#services" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Our Work", href: "#portfolio" },
  { label: "Careers", href: "#contact" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-black font-sans text-white">
      {/* Decorative Background Cityscape Anchored at Bottom (~45-50% of footer height) */}
      <FooterIllustration className="pointer-events-none absolute -bottom-3 left-0 z-0 h-[230px] w-full sm:-bottom-4 sm:h-[280px] md:-bottom-5 md:h-auto lg:-bottom-6" />

      {/* Existing Footer Content Above Illustration */}
      <div className="relative z-10">
        {/* Giant Full-Width Outlined Brand Wordmark */}
      <div className="w-full overflow-hidden px-4 pt-6 pb-2 sm:px-6 sm:pt-10">
        <div className="mx-auto flex h-28 max-w-7xl items-center justify-center sm:h-40 md:h-52 lg:h-64">
          <TextHoverEffect text="IDYNTYFIERS" />
        </div>
      </div>

      {/* Bottom 4-Column Grid */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-4 md:px-12">
        {/* Column 1: Brand & Socials */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-90"
            >
               <img
  src="/logo/company-logo.svg"
  alt="Idyntyfiers"
  className="h-9 shrink-0 object-contain"
/>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-wider text-white">
          IDYNTYFIERS
        </span>
        <span className="text-[9px] font-medium tracking-[0.18em] text-zinc-400 uppercase">
                  Technology Pvt Ltd
                </span>
      </span>
                
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Engineering digital identities, scalable web products, and modern
              software experiences.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-neutral-950 text-white transition-all duration-200 hover:border-white/30 hover:text-zinc-300 hover:shadow-[0_0_16px_rgba(255,255,255,0.28)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: SERVICES */}
        <div>
          <h3 className="text-xs font-bold tracking-widest text-white uppercase">
            SERVICES
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {SERVICE_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-zinc-400 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: COMPANY */}
        <div>
          <h3 className="text-xs font-bold tracking-widest text-white uppercase">
            COMPANY
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {COMPANY_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-zinc-400 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: CONTACT */}
        <div>
          <h3 className="text-xs font-bold tracking-widest text-white uppercase">
            CONTACT
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-zinc-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
              <span>Bengaluru, Karnataka, India</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
              <a
                href="mailto:hello@idyntyfiers.com"
                className="transition-colors duration-200 hover:text-white"
              >
                hello@idyntyfiers.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
              <span>Mon - Fri: 9am - 6pm</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-zinc-500 sm:flex-row md:px-12">
          <p>
            &copy; 2026 IDYNTYFIERS TECHNOLOGY PVT LTD. All rights reserved.
          </p>
          <p>Crafted in Bengaluru, India.</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
