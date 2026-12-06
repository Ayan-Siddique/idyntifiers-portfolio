"use client";

import React, { Children, isValidElement, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollStackItemProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollStackItem({ children, className }: ScrollStackItemProps) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl sm:p-10",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface StickyCardProps {
  index: number;
  total: number;
  progress: MotionValue<number>;
  itemScale: number;
  itemStackDistance: number;
  topOffset: number;
  children: React.ReactNode;
}

function StickyCard({
  index,
  total,
  progress,
  itemScale,
  itemStackDistance,
  topOffset,
  children,
}: StickyCardProps) {
  const start = total > 1 ? index / total : 0;
  const targetScale = Math.max(0.82, 1 - (total - 1 - index) * itemScale);
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      style={{ top: `${topOffset + index * itemStackDistance}px` }}
      className="sticky will-change-transform"
    >
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  itemScale?: number;
  itemStackDistance?: number;
  topOffset?: number;
}

export function ScrollStack({
  children,
  className,
  itemScale = 0.04,
  itemStackDistance = 24,
  topOffset = 96,
}: ScrollStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children).filter(isValidElement);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className={cn("relative mx-auto w-full max-w-4xl", className)}
    >
      <div className="flex flex-col gap-12 pb-16 sm:gap-16 sm:pb-24">
        {items.map((child, index) => (
          <StickyCard
            key={child.key ?? index}
            index={index}
            total={items.length}
            progress={scrollYProgress}
            itemScale={itemScale}
            itemStackDistance={itemStackDistance}
            topOffset={topOffset}
          >
            {child}
          </StickyCard>
        ))}
      </div>
    </div>
  );
}

export default ScrollStack;
