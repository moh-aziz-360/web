import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-warm-gold">
          AziNxt Solutions
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-off-white sm:text-5xl md:text-6xl">
          Turning Business Challenges Into Powerful Digital Solutions.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-off-white/80">
          We design and develop websites, e-commerce platforms and custom business
          software that help businesses simplify operations, connect with customers
          and grow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/start-project"
            className="inline-flex items-center gap-2 rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian transition-opacity hover:opacity-90"
          >
            Start a Project <ArrowRight size={18} />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-warm-gold px-6 py-3 font-semibold text-warm-gold transition-colors hover:bg-warm-gold/10"
          >
            View Our Work
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-2 text-sm text-off-white/70">
          {["Web Development", "Custom Software", "Business Automation"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-deep-blue px-4 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}