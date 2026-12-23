"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    setVisible(latest > 60);
  });

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4",
        className,
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </header>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(14px)" : "blur(0px)",
        boxShadow: visible
          ? "0 12px 40px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.1)"
          : "0 0 0 1px rgba(255, 255, 255, 0)",
        maxWidth: visible ? "56rem" : "80rem",
        y: visible ? 6 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 32,
      }}
      className={cn(
        "pointer-events-auto relative z-50 mx-auto hidden w-full items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-colors lg:flex",
        visible
          ? "bg-neutral-950/85"
          : "bg-transparent",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "hidden flex-1 flex-row items-center justify-center gap-1 text-sm font-medium lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => (
        <a
          key={`link-${item.link}-${idx}`}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative whitespace-nowrap px-3.5 py-2 text-neutral-300 transition-colors hover:text-white"
        >
          {hovered === idx && (
            <motion.div
              layoutId="navbar-hovered-pill"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="absolute inset-0 rounded-full bg-neutral-800/90"
            />
          )}
          <span className="relative z-10">{item.name}</span>
        </a>
      ))}
    </nav>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(14px)" : "blur(0px)",
        boxShadow: visible
          ? "0 12px 36px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.1)"
          : "0 0 0 1px rgba(255, 255, 255, 0.06)",
        y: visible ? 4 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 32,
      }}
      className={cn(
        "pointer-events-auto relative z-50 mx-auto flex w-full flex-col rounded-2xl px-3.5 py-2.5 lg:hidden",
        visible ? "bg-neutral-950/90" : "bg-neutral-950/70 backdrop-blur-md",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between gap-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={cn(
            "mt-3 flex max-h-[calc(100vh-6.5rem)] w-full flex-col gap-2 overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-950/95 p-4 shadow-2xl",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/80 text-neutral-100 transition-colors hover:bg-neutral-800"
    >
      {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  );
};

export const NavbarLogo = ({ onClick }: { onClick?: () => void }) => {
  const pathname = usePathname();
  return (
    <a
      href={pathname === "/" ? "#hero" : "/#hero"}
      onClick={onClick}
      className="relative z-20 flex shrink-0 items-center gap-2.5 py-1 text-sm font-medium text-white"
    >
      <img
  src="/logo/company-logo.svg"
  alt="Idyntyfiers"
  className="h-9 shrink-0 object-contain"
/>
      <span className="flex flex-col leading-none">
        <span className="text-md font-semibold tracking-wider text-white">
          IDYNTYFIERS
        </span>
        <span className="hidden text-[8px] tracking-[0.18em] text-neutral-400 uppercase sm:block">
          Technology
        </span>
      </span>

      
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "inline-flex shrink-0 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition duration-200 hover:-translate-y-0.5";

  const variantStyles = {
    primary: "bg-white text-black shadow-sm hover:bg-neutral-200",
    secondary:
      "bg-transparent text-neutral-300 hover:bg-neutral-800/70 hover:text-white",
    dark: "border border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-900",
    gradient:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.25)_inset]",
  };

  return (
    <Tag
      href={href}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
