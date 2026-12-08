"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { ProcessStep } from "@/content/process/steps";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

type ProcessStepperProps = {
  steps: ProcessStep[];
  className?: string;
};

export function ProcessStepper({ steps, className }: ProcessStepperProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = steps[activeIndex] ?? steps[0];
  const progress = ((activeIndex + 1) / steps.length) * 100;

  if (!active) return null;

  return (
    <div className={cn("grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]", className)}>
      <ol className="space-y-1.5" aria-label="Delivery phases">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isComplete = index < activeIndex;
          return (
            <li key={step.number}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-200",
                  isActive
                    ? "border-gold/35 bg-white shadow-[0_1px_2px_rgba(9,13,22,0.04),0_14px_30px_-22px_rgba(9,13,22,0.4)]"
                    : "border-transparent bg-transparent hover:border-slate-200/80 hover:bg-white/70",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold transition-colors",
                    isActive
                      ? "border-gold/40 bg-gold/[0.1] text-[#8A6524]"
                      : isComplete
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
                        : "border-slate-200/90 bg-white text-ink/40",
                  )}
                >
                  {isComplete ? <Check size={13} aria-hidden="true" /> : step.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-sm font-semibold transition-colors",
                      isActive ? "text-ink" : "text-ink/60 group-hover:text-ink/80",
                    )}
                  >
                    {step.title}
                  </span>
                </span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 transition-all duration-200",
                    isActive
                      ? "translate-x-0 text-gold opacity-100"
                      : "-translate-x-1 text-ink/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-12 select-none font-display text-[150px] font-extrabold leading-none text-ink/[0.035]"
        >
          {active.number}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.number}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="relative"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              Phase {active.number} of {steps.length.toString().padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink">
              {active.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
              {active.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-paper p-4">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                  You receive
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink/80">
                  {active.deliverable}
                </p>
              </div>
              <div className="rounded-xl border border-gold/25 bg-gold/[0.05] p-4">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6524]/80">
                  Client checkpoint
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink/80">
                  {active.checkpoint}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative mt-7">
          <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200/70">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#E4C483] to-[#C4933F]"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink/30">
            <span>Kick-off</span>
            <span>Handover</span>
          </div>
        </div>
      </div>
    </div>
  );
}
