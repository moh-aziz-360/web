import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("About", "About AziNxt Solutions.");

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-8 backdrop-blur-md">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
        <h1 className="font-display text-3xl font-bold text-off-white sm:text-4xl">
          About
        </h1>
        <p className="mt-4 max-w-3xl text-off-white/75">
          AziNxt Solutions is a founder-led digital agency. We combine founder
          architecture and delivery with AI-assisted workflows and vetted specialists
          to ship reliable websites, e-commerce platforms and custom business
          software.
        </p>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h2 className="font-display text-2xl font-bold text-off-white">
            Hybrid Engineering Model
          </h2>
          <ul className="mt-4 space-y-2 text-off-white/75">
            <li>• Founder-led architecture and delivery</li>
            <li>• AI-assisted workflows for speed and quality</li>
            <li>• Vetted specialists for scale</li>
          </ul>
        </div>
        <div className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h2 className="font-display text-2xl font-bold text-off-white">
            Founder Portfolio
          </h2>
          <p className="mt-4 text-off-white/75">
            The founder also maintains a supporting personal developer portfolio at{" "}
            <a
              href={siteConfig.founderPortfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-gold hover:underline"
            >
              {siteConfig.founderPortfolio.name}
            </a>
            , without duplicating AziNxt case studies.
          </p>
        </div>
      </section>
    </main>
  );
}