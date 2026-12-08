"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

type SpotlightTone = "light" | "dark";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  tone?: SpotlightTone;
  /** Optional full-card link target. */
  href?: string;
  /** Accessible label for the full-card link. */
  hrefLabel?: string;
};

const surfaces: Record<SpotlightTone, string> = {
  light:
    "border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(9,13,22,0.04),0_18px_44px_-30px_rgba(9,13,22,0.38)]",
  dark: "border-white/[0.09] bg-white/[0.03] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)]",
};

const rings: Record<SpotlightTone, string> = {
  light: "ring-gold/35",
  dark: "ring-warm-gold/35",
};

/**
 * A hairline card with a soft radial spotlight that follows the cursor.
 * Hovering lifts it on a spring; the effect degrades to a static card when
 * reduced motion is requested.
 */
export function SpotlightCard({
  children,
  className,
  tone = "light",
  href,
  hrefLabel,
}: SpotlightCardProps) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const glowLight = useMotionTemplate`radial-gradient(340px circle at ${pointerX}px ${pointerY}px, rgba(196, 147, 63, 0.16), transparent 70%)`;
  const glowDark = useMotionTemplate`radial-gradient(340px circle at ${pointerX}px ${pointerY}px, rgba(213, 170, 90, 0.18), transparent 70%)`;

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
  }

  return (
    <motion.div
      onMouseMove={handlePointerMove}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={cn(
        "group relative isolate overflow-hidden rounded-2xl border",
        surfaces[tone],
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        style={{ backgroundImage: tone === "light" ? glowLight : glowDark }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 ring-1 ring-inset transition-opacity duration-300 group-hover:opacity-100",
          rings[tone],
        )}
      />
      {tone === "dark" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      ) : null}

      <div className="relative z-10 flex h-full flex-col">{children}</div>

      {href ? (
        <Link
          href={href}
          className="absolute inset-0 z-20 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold/70"
        >
          <span className="sr-only">{hrefLabel ?? "Open"}</span>
        </Link>
      ) : null}
    </motion.div>
  );
}
