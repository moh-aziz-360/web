import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-deep-blue">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <span className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-warm-gold">
                  AziNxt
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-off-white/50">
                  Solutions
                </span>
              </span>
            </div>
            <p className="mt-3 text-sm text-off-white/70">
              Transforming businesses through innovative digital solutions.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-off-white">Services</h4>
            <ul className="mt-3 space-y-2 text-sm text-off-white/70">
              <li><Link href="/services" className="hover:text-warm-gold">Websites & Web Applications</Link></li>
              <li><Link href="/services" className="hover:text-warm-gold">E-Commerce Solutions</Link></li>
              <li><Link href="/services" className="hover:text-warm-gold">Custom Business Software</Link></li>
              <li><Link href="/services" className="hover:text-warm-gold">Maintenance & Technical Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-off-white">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-off-white/70">
              <li><Link href="/about" className="hover:text-warm-gold">About</Link></li>
              <li><Link href="/projects" className="hover:text-warm-gold">Projects</Link></li>
              <li><Link href="/process" className="hover:text-warm-gold">Process</Link></li>
              <li><Link href="/contact" className="hover:text-warm-gold">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-off-white">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-off-white/70">
              <li>Phone: {siteConfig.whatsapp.display}</li>
              <li>Email: {siteConfig.email}</li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-off-white/60 sm:flex-row">
          <p>&copy; {year} AziNxt Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-warm-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-warm-gold">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}