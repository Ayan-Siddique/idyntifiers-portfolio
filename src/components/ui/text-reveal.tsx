"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Progressive word-by-word masked upward reveal.
 * Preserves exact natural line wrapping and zero layout shift while keeping
 * reduced-motion and non-IO environments immediately readable.
 */
export function SplitTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  duration = 0.72,
  immediate = false,
}: SplitTextRevealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const noIntersectionObserver =
    typeof window !== "undefined" &&
    typeof window.IntersectionObserver === "undefined";

  if (prefersReducedMotion || (!immediate && noIntersectionObserver)) {
    return <span className={className}>{text}</span>;
  }

  const words = text.trim().split(/\s+/).filter(Boolean);

  return (
    <span className={className} data-text-reveal="">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              data-text-reveal=""
              className="inline-block will-change-transform"
              initial={{ opacity: 0, y: "36%" }}
              {...(immediate
                ? { animate: { opacity: 1, y: "0%" } }
                : {
                    whileInView: { opacity: 1, y: "0%" },
                    viewport: VIEWPORT_ONCE,
                  })}
              transition={{
                duration,
                delay: delay + index * stagger,
                ease: EDITORIAL_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}

interface RevealTextProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  immediate?: boolean;
}

/**
 * Smooth ease-out fade + subtle upward translation for paragraphs,
 * eyebrows, bullet items, and CTAs. Uses GPU-only opacity & transform.
 */
export function RevealText({
  children,
  className,
  delay = 0,
  duration = 0.65,
  yOffset = 12,
  immediate = false,
  ...props
}: RevealTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const noIntersectionObserver =
    typeof window !== "undefined" &&
    typeof window.IntersectionObserver === "undefined";

  if (prefersReducedMotion || (!immediate && noIntersectionObserver)) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-text-reveal=""
      initial={{ opacity: 0, y: yOffset }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={cn("will-change-transform", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
