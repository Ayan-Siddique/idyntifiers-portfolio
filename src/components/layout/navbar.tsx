"use client";

import { useState } from "react";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar as ResizableNavbar,
  NavbarButton,
  NavbarLogo,
  NavBody,
  NavItems,
} from "@/components/ui/resizable-navbar";

const NAV_ITEMS = [
  { name: "Services", link: "#services" },
  { name: "Tech Stack", link: "#tech-stack" },
  { name: "Portfolio", link: "#portfolio" },
  { name: "About", link: "#about" },
  { name: "Contact", link: "#contact" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <ResizableNavbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={NAV_ITEMS} />
        <div className="flex shrink-0 items-center gap-2">
          <NavbarButton href="#contact" variant="primary">
            Start a Project
          </NavbarButton>
        </div>
      </NavBody>

      {/* Mobile & Tablet Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo onClick={closeMenu} />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen} onClose={closeMenu}>
          <nav
            aria-label="Mobile navigation"
            className="flex w-full flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={`mobile-link-${item.link}`}
                href={item.link}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="mt-2 border-t border-neutral-800 pt-3">
            <NavbarButton
              href="#contact"
              onClick={closeMenu}
              variant="primary"
              className="w-full"
            >
              Start a Project
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}
