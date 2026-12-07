import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedWork() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
        Featured Work
      </h2>
      <div className="mt-6 rounded-2xl border border-white/10 bg-deep-blue p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-warm-gold">
          Flagship Case Study
        </p>
        <h3 className="mt-2 text-xl font-bold text-off-white sm:text-2xl">
          GUSTO Service — Automotive E-commerce & Workshop Management Platform
        </h3>
        <p className="mt-3 text-off-white/75">
          A vehicle-focused spare-parts storefront with local payments, WhatsApp
          ordering, workshop booking, tracking and an admin console.
        </p>
        <Link
          href="/projects/gusto-service"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-warm-gold hover:underline"
        >
          Read the case study <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}