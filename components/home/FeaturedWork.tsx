"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getProjectBySlug } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

const stack = [
  "Next.js",
  "React",
  "Vercel",
  "WhatsApp ordering",
  "GH₵ checkout",
];

const project = getProjectBySlug("gusto-service");
const screens = project?.screenshots ?? [];

export function FeaturedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = screens[activeIndex];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-obsidian">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            tone="dark"
            eyebrow="Featured work"
            title="GUSTO Service — a live parts storefront and workshop desk."
            subtitle="A spare-parts catalogue, fixed-price bay booking, order tracking and a staff console. Every screen below is a real capture from the public platform."
          />
          <div className="shrink-0">
            <Link
              href="/projects/gusto-service"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-warm-gold/40 hover:text-warm-gold"
            >
              Read the case study
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/50"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-300/90">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <MotionReveal className="mt-8" delay={0.05}>
          <div
            className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1"
            role="tablist"
            aria-label="GUSTO Service screens"
          >
            {screens.map((screen, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={screen.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-[11px] font-medium transition-colors sm:text-xs",
                    isActive ? "text-white" : "text-white/45 hover:text-white/75",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="gusto-screen-tab"
                      className="absolute inset-0 rounded-lg bg-white/[0.08] ring-1 ring-inset ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{screen.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060A12] shadow-[0_50px_140px_-55px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2.5 sm:px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/[0.06] bg-[#05080F] px-2.5 py-1">
                <Lock size={10} aria-hidden="true" className="shrink-0 text-white/30" />
                <span className="truncate font-mono text-[10px] text-white/45">
                  gusto-service.vercel.app
                </span>
              </div>
              <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30 sm:inline">
                {activeIndex + 1} / {screens.length}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05080F]">
              <AnimatePresence mode="wait" initial={false}>
                {active ? (
                  <motion.div
                    key={active.src}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.995 }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.src}
                      alt={active.label}
                      fill
                      sizes="(min-width: 1152px) 1100px, 100vw"
                      className="object-contain"
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <p className="text-xs text-white/45">
                {active?.label ?? "GUSTO Service"}
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
                Public pages only
              </span>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
