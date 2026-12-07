import Link from "next/link";

export function ConversionCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl bg-deep-blue p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
          Ready to build something that works?
        </h2>
        <p className="mt-3 text-off-white/75">
          Tell us about your challenge. We&apos;ll respond within 24 hours.
        </p>
        <Link
          href="/start-project"
          className="mt-6 inline-block rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian"
        >
          Start a Project
        </Link>
      </div>
    </section>
  );
}