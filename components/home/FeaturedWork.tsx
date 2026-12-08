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

        <div className="relative rounded-2xl border border-white/10 bg-deep-blue/80 p-4 backdrop-blur-md">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
          <div className="rounded-xl border border-white/10 bg-obsidian/70 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-off-white/60">
                Spare-Parts Compatibility Filter
              </span>
              <span className="rounded-full bg-warm-gold/15 px-2 py-0.5 font-mono text-xs text-warm-gold">
                Live
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Vehicle Type", "Make", "Category"].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-deep-blue px-3 py-2 text-xs text-off-white/70"
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-white/10 bg-deep-blue p-3">
              <div className="flex items-center justify-between text-xs text-off-white/70">
                <span>Brake Pad Set — Toyota Corolla</span>
                <span className="text-warm-gold">GH₵ 420</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-off-white/50">
                <span>In stock</span>
                <span>SKU: BP-TC-001</span>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-warm-gold/30 bg-warm-gold/5 p-3">
              <p className="font-mono text-xs text-warm-gold">Workshop Booking</p>
              <p className="mt-1 text-xs text-off-white/70">
                Vehicle + service + date/time → WhatsApp dispatch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}