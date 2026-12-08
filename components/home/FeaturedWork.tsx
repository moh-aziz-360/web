import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const stack = [
  "Next.js",
  "TypeScript",
  "PostgreSQL / Prisma",
  "WhatsApp API",
  "GH₵ Checkout",
];

export function FeaturedWork() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="font-display text-2xl font-bold text-off-white sm:text-3xl">
        Featured Work
      </h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
            Flagship Case Study
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-off-white sm:text-2xl">
            GUSTO Service — Automotive E-commerce & Workshop Management Platform
          </h3>
          <p className="mt-3 text-off-white/75">
            A vehicle-focused spare-parts storefront with local payments, WhatsApp
            ordering, workshop booking, tracking and an admin console.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-obsidian/60 px-3 py-1 font-mono text-xs text-off-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
          <Link
            href="/projects/gusto-service"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-warm-gold hover:underline"
          >
            Read the case study <ArrowRight size={18} />
          </Link>
        </div>

        <div className="relative self-start overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-3 backdrop-blur-md">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
          <div className="flex items-center justify-between px-2 pt-1 pb-2.5">
            <span className="font-mono text-xs text-off-white/60">
              Spare-parts catalogue — live
            </span>
            <span className="rounded-full bg-warm-gold/15 px-2 py-0.5 font-mono text-xs text-warm-gold">
              Live
            </span>
          </div>
          <Image
            src="/images/projects/gusto-parts-catalog.png"
            alt="GUSTO Service spare-parts catalogue with search, category filters and parts in stock"
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-xl border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}