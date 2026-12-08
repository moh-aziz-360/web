import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductPreviewWindow } from "@/components/home/ProductPreviewWindow";

const assurances = [
  "Founder-led engineering",
  "Scope agreed in writing",
  "Code ownership on handover",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-obsidian">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-[0.45] mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,170,90,0.2),transparent_66%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium tracking-[0.01em] text-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-warm-gold shadow-[0_0_14px_3px_rgba(213,170,90,0.55)]"
            />
            Websites <span className="text-white/25">•</span> E-Commerce{" "}
            <span className="text-white/25">•</span> Custom Business Software
          </span>

          <h1 className="mt-7 font-display text-5xl font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[68px]">
            Turning business challenges into powerful{" "}
            <span className="bg-gradient-to-br from-[#F0D9A6] via-[#D5AA5A] to-[#B98430] bg-clip-text text-transparent">
              digital solutions.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            We design and build websites, e-commerce platforms and custom business
            software that simplify operations, connect you with customers and hold
            up in production.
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
            <Link
              href="/projects"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:w-auto"
            >
              Explore the work
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-white/40">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-warm-gold/70" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 sm:mt-14">
          <ProductPreviewWindow />
        </div>
      </div>
    </section>
  );
}
