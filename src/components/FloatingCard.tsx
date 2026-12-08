"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  enableTilt?: boolean;
  delay?: number;
}

export default function FloatingCard({
  children,
  className = "",
  enableTilt = true,
  delay = 0,
}: FloatingCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canFloat = enableTilt && hasFinePointer && !prefersReducedMotion;

  // Forward-and-backward depth float only (no sideways or rotational tilt)
  const rawScale = useMotionValue(1);
  const rawLiftY = useMotionValue(0);

  const scale = useSpring(rawScale, { stiffness: 320, damping: 24, mass: 0.55 });
  const y = useSpring(rawLiftY, { stiffness: 320, damping: 24, mass: 0.55 });

  const handlePointerEnter = () => {
    if (!canFloat) return;
    rawScale.set(1.022);
    rawLiftY.set(-6);
  };

  const handlePointerLeave = () => {
    rawScale.set(1);
    rawLiftY.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <motion.div
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={canFloat ? { scale, y } : undefined}
        className={`group relative h-full overflow-hidden rounded-sm border border-hairline bg-surface shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_16px_38px_-16px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow] duration-200 will-change-transform hover:border-accent/55 hover:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_26px_54px_-16px_rgba(0,0,0,0.9)] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-accent2/50 opacity-50 transition-opacity duration-300 group-hover:opacity-100"
        />
        {children}
      </motion.div>
    </motion.div>
  );
}
