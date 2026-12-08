import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-obsidian">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-warm-gold">
          Error 404
        </p>
        <p className="mt-6 font-display text-[88px] font-extrabold leading-none tracking-[-0.05em] text-white/10 sm:text-[140px]">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
          This page is not on the map.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50">
          The link may be out of date. The work, the services and the brief
          builder are all still where you left them.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-6 py-3 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-[filter] hover:brightness-[1.06] sm:w-auto"
          >
            <ArrowLeft
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back home
          </Link>
          <Link
            href="/projects"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:w-auto"
          >
            See the work
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
