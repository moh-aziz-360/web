"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import type { ProjectScreenshot } from "@/lib/projects";

/**
 * Compact visual showcase that sticks beside the case-study narrative on
 * desktop. Tabs switch between the real captures of the public platform.
 */
export function CaseStudyRail({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const [index, setIndex] = useState(0);
  const active = screenshots[index];

  if (!active) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 px-3.5 py-2.5">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
          Live screens
        </span>
        <span className="font-mono text-[9px] text-ink/30">
          {index + 1} / {screenshots.length}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.src}
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.995 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="absolute inset-0"
          >
            <Image
              src={active.src}
              alt={active.label}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-slate-200/80 p-2">
        {screenshots.map((shot, shotIndex) => {
          const isActive = shotIndex === index;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => setIndex(shotIndex)}
              aria-pressed={isActive}
              className={cn(
                "shrink-0 rounded-md px-2 py-1 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                isActive
                  ? "bg-ink text-white"
                  : "text-ink/45 hover:bg-paper hover:text-ink",
              )}
            >
              {shot.shortLabel}
            </button>
          );
        })}
      </div>

      <p className="p-3 text-[11px] leading-relaxed text-ink/45">
        {active.label}
      </p>
    </div>
  );
}
