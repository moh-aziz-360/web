import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function ConversionCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div
        className="rounded-2xl border border-warm-gold/30 p-8 text-center sm:p-12"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(213,170,90,0.18), transparent 60%), #151D30",
        }}
      >
        <h2 className="font-display text-2xl font-bold text-off-white sm:text-3xl">
          Ready to build something that works?
        </h2>
        <p className="mt-3 text-off-white/75">
          Tell us about your challenge. We&apos;ll respond within 24 hours.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/start-project"
            className="inline-block rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian"
          >
            Start a Project
          </Link>
          <a
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-warm-gold px-6 py-3 font-semibold text-warm-gold transition-colors hover:bg-warm-gold/10"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}