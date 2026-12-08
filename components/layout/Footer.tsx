import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-deep-blue">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="text-lg font-extrabold text-warm-gold">AziNxt</div>
            <p className="mt-2 text-sm text-off-white/70">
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