"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useTheme } from "./ThemeContext";

/**
 * Lightweight GPU-only ambient dual-accent spotlight that softly tracks
 * the cursor on fine-pointer devices and respects prefers-reduced-motion.
 */
export default function AmbientGlow() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 240);
      rawY.set(e.clientY - 240);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle static dual-accent corner atmospheric wash */}
      <div
        className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full opacity-[0.09] blur-3xl transition-colors duration-500"
        style={{ background: theme.accent }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full opacity-[0.08] blur-3xl transition-colors duration-500"
        style={{ background: theme.accent2 }}
      />

      {/* Interactive cursor-following spotlight */}
      {enabled && (
        <motion.div
          style={{
            x,
            y,
            background: `radial-gradient(circle, ${theme.accent}24 0%, ${theme.accent2}12 42%, transparent 72%)`,
          }}
          className="h-[480px] w-[480px] rounded-full will-change-transform"
        />
      )}
    </div>
  );
}
