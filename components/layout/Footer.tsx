import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { siteConfig } from "@/lib/site-config";

const serviceLinks = [
  { label: "Websites & Web Applications", href: "/services" },
  { label: "E-Commerce Solutions", href: "/services" },
  { label: "Custom Business Software", href: "/services" },
  { label: "Maintenance & Technical Support", href: "/services" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-obsidian">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.35] mask-fade-b" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-9 w-9" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold text-warm-gold">AziNxt</span>
                <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.24em] text-white/45">
                  Solutions
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Websites, e-commerce platforms and custom business software —
              scoped in writing, built in the open, handed over with the code.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                {siteConfig.location}
              </span>
              <span className="rounded-full border border-warm-gold/25 bg-warm-gold/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-warm-gold">
                Replies within 24h
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/60 transition-colors hover:text-warm-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/60 transition-colors hover:text-warm-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-warm-gold"
                >
                  {siteConfig.whatsapp.display}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-white/60 transition-colors hover:text-warm-gold"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-1.5 text-warm-gold transition-colors hover:text-[#E4C483]"
                >
                  Start a project
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-warm-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-warm-gold">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
