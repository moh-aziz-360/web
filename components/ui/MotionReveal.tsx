"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { REVEAL_TRANSITION } from "@/lib/motion";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the reveal starts. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  /** Initial scale, kept subtle so text stays legible mid-animation. */
  scale?: number;
};

/**
 * Fades and lifts its children into view once, when 15% of the block is visible.
 * When the visitor prefers reduced motion the content renders immediately.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 18,
  scale = 0.99,
}: MotionRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...REVEAL_TRANSITION, delay }}
    >
      {children}
    </motion.div>
  );
}
