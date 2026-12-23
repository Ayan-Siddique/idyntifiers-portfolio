"use client";

import { useEffect } from "react";

/**
 * Ensures in-page anchor links (including Next.js Link hashes and repeated
 * clicks) scroll smoothly while clearing the fixed navbar and respecting
 * prefers-reduced-motion — without intercepting wheel, touchpad, or touch scroll.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetEl = event.target instanceof HTMLElement ? event.target : null;
      const link = targetEl?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const rawHref = link.getAttribute("href");
      if (!rawHref) return;

      let hash = "";
      if (rawHref.startsWith("#")) {
        hash = rawHref.slice(1);
      } else if (rawHref.startsWith("/#") && window.location.pathname === "/") {
        hash = rawHref.slice(2);
      } else {
        return;
      }

      if (!hash) return;

      const destination = document.getElementById(hash);
      if (!destination) return;

      event.preventDefault();

      const header = document.querySelector("header");
      const navOffset = header
        ? Math.ceil(header.getBoundingClientRect().height) + 12
        : 96;

      const top =
        hash === "hero"
          ? 0
          : Math.max(
              0,
              destination.getBoundingClientRect().top +
                window.scrollY -
                navOffset,
            );

      window.scrollTo({
        top,
        behavior: motionQuery.matches ? "auto" : "smooth",
      });

      if (window.location.hash !== `#${hash}`) {
        window.history.pushState(null, "", `#${hash}`);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return null;
}
