"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Compass,
  Github,
  Layers,
  Linkedin,
  Mail,
  Palette,
  Sparkles,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useTheme } from "./ThemeContext";

interface FloatingDockProps {
  onOpenAskDrawer: (initialQuery?: string) => void;
}

interface DockItemSpec {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  external?: boolean;
  accent?: boolean;
  accent2?: boolean;
  onClick?: () => void;
}

function DockIcon({
  item,
  mouseX,
  enableMagnify,
}: {
  item: DockItemSpec;
  mouseX: MotionValue<number>;
  enableMagnify: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || val === Infinity) return 200;
    return val - (bounds.left + bounds.width / 2);
  });

  // Parabolic magnification: center 1.35x, adjacent (~50px) ~1.15x, far 1.0x
  const rawScale = useTransform(
    distance,
    [-105, -52, 0, 52, 105],
    [1, 1.15, 1.35, 1.15, 1]
  );
  const rawY = useTransform(
    distance,
    [-105, -52, 0, 52, 105],
    [0, -3, -8, -3, 0]
  );

  const scale = useSpring(rawScale, { stiffness: 400, damping: 25 });
  const y = useSpring(rawY, { stiffness: 400, damping: 25 });

  const Icon = item.icon;

  const baseClasses = item.accent
    ? "flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-accent text-paper shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-colors hover:bg-accent2 hover:border-accent2"
    : item.accent2
    ? "flex h-10 w-10 items-center justify-center rounded-full border border-accent2/50 bg-paper text-accent2 transition-colors hover:border-accent2 hover:bg-accent2 hover:text-paper"
    : "flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper text-ink transition-colors hover:border-accent hover:text-accent";

  const content = item.href ? (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      aria-label={item.label}
      className={baseClasses}
    >
      <Icon className="h-4 w-4" />
    </a>
  ) : (
    <button
      type="button"
      onClick={item.onClick}
      aria-label={item.label}
      className={`${baseClasses} cursor-pointer`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );

  return (
    <div
      ref={ref}
      onMouseEnter={() => enableMagnify && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center"
    >
      <AnimatePresence>
        {hovered && enableMagnify && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-sm border border-hairline bg-ink px-2 py-1 font-mono text-[10px] font-medium tracking-wide text-paper shadow-md"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        style={enableMagnify ? { scale, y } : undefined}
        className="origin-bottom will-change-transform"
      >
        {content}
      </motion.div>
    </div>
  );
}

export default function FloatingDock({ onOpenAskDrawer }: FloatingDockProps) {
  const { theme, cycleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const mouseX = useMotionValue(Infinity);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enableMagnify = hasFinePointer && !prefersReducedMotion;

  const primaryItems: DockItemSpec[] = [
    { id: "profile", label: "Profile", icon: User, href: "#profile" },
    { id: "systems", label: "Systems", icon: Layers, href: "#projects" },
    {
      id: "vector-lab",
      label: "Vector Lab",
      icon: Compass,
      href: "#vector-space",
    },
    {
      id: "ask-ai",
      label: "Ask AI",
      icon: Sparkles,
      accent: true,
      onClick: () => onOpenAskDrawer(),
    },
    {
      id: "theme",
      label: `Theme: ${theme.name}`,
      icon: Palette,
      accent2: true,
      onClick: cycleTheme,
    },
  ];

  const socialItems: DockItemSpec[] = [
    {
      id: "email",
      label: "Email",
      icon: Mail,
      href: `mailto:${PROFILE.links.email}`,
    },
    {
      id: "github",
      label: "GitHub",
      icon: Github,
      href: PROFILE.links.github,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: Linkedin,
      href: PROFILE.links.linkedin,
      external: true,
    },
  ];

  return (
    <motion.nav
      aria-label="Floating navigation dock"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => enableMagnify && mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-hairline bg-surface/90 px-2.5 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md sm:gap-2.5 sm:px-3.5">
        {primaryItems.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            enableMagnify={enableMagnify}
          />
        ))}

        <div aria-hidden="true" className="mx-0.5 h-6 w-px bg-hairline" />

        {socialItems.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            enableMagnify={enableMagnify}
          />
        ))}
      </div>
    </motion.nav>
  );
}
