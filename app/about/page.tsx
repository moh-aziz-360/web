import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("About", "About AziNxt Solutions.");

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">About</h1>
      <p className="mt-4 max-w-3xl text-off-white/75">
        AziNxt Solutions is a founder-led digital agency. We combine founder
        architecture and delivery with AI-assisted workflows and vetted specialists
        to ship reliable websites, e-commerce platforms and custom business
        software.
      </p>
      <h2 className="mt-8 text-2xl font-bold text-off-white">
        Hybrid Engineering Model
      </h2>
      <ul className="mt-4 space-y-2 text-off-white/75">
        <li>• Founder-led architecture and delivery</li>
        <li>• AI-assisted workflows for speed and quality</li>
        <li>• Vetted specialists for scale</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold text-off-white">Founder Portfolio</h2>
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
    </main>
  );
}