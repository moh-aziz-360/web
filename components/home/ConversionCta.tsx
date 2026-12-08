import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { MotionReveal } from "@/components/ui/MotionReveal";

const notes = [
  "A short brief is enough to start",
  "We reply within 24 hours",
  "No obligation until scope is signed",
];

export function ConversionCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/15 bg-obsidian">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,170,90,0.22),transparent_68%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-warm-gold">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-warm-gold" />
            Next step
          </span>

          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
            Ready to build something that works?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
            Tell us what is slowing the business down. We will come back with the
            smallest build that fixes it — scoped in writing.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/start-project"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-6 py-3 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_16px_44px_-18px_rgba(196,147,63,0.95)] transition-[filter] hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:w-auto"
            >
              Start a project
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href={siteConfig.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:w-auto"
            >
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-white/35">
            {notes.map((note) => (
              <li key={note} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-warm-gold/60" />
                {note}
              </li>
            ))}
          </ul>
        </MotionReveal>
      </div>
    </section>
  );
}
