"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

const faqItems = [
  {
    question: "How much does a project cost?",
    answer:
      "Pricing depends on scope. Indicative starting estimates are listed on the Services page and are subject to written scope.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines vary by complexity. A focused website can take a few weeks; larger platforms take longer. We agree a timeline during planning.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You own the final deliverable and source code on handover, as agreed in scope.",
  },
  {
    question: "How are payments structured?",
    answer:
      "Payments are milestone-based and agreed in writing before work begins.",
  },
  {
    question: "Do you offer maintenance?",
    answer:
      "Yes. Three maintenance plans are available with clear scope notes on the Services page.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  return (
    <section className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeader
            eyebrow="Questions"
            title="The things clients ask before we start."
            subtitle="If your question is not here, a short message is enough — we answer within 24 hours."
          />

          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "text-[15px] font-medium transition-colors",
                          isOpen ? "text-ink" : "text-ink/75 group-hover:text-ink",
                        )}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                          isOpen
                            ? "border-gold/40 bg-gold/[0.1] text-gold"
                            : "border-slate-200/90 bg-white text-ink/40 group-hover:border-slate-300",
                        )}
                      >
                        <span className="absolute h-px w-2.5 rounded-full bg-current" />
                        <span
                          className={cn(
                            "absolute h-2.5 w-px rounded-full bg-current transition-transform duration-300",
                            isOpen ? "scale-y-0" : "scale-y-100",
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-5 pr-10 text-sm leading-relaxed text-ink/60">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
