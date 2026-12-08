"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-3 pt-3 sm:px-6">
        <nav
          className={cn(
            "relative flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] px-3 py-2.5 backdrop-blur-xl transition-shadow duration-300",
            scrolled
              ? "bg-[#0B1020]/85 shadow-[0_18px_50px_-16px_rgba(4,8,20,0.9)]"
              : "bg-[#0B1020]/75",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/70"
          >
            <BrandMark className="h-9 w-9" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-extrabold tracking-[-0.01em] text-warm-gold">
                AziNxt
              </span>
              <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.24em] text-white/45">
                Solutions
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const active = isActiveRoute(pathname, link.href);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/60",
                      active
                        ? "text-white"
                        : "text-white/60 hover:text-white/90",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-white/[0.09] ring-1 ring-inset ring-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <Link
              href="/start-project"
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-4 py-2 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_24px_-12px_rgba(196,147,63,0.9)] transition-[filter] hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              Start a project
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition-colors hover:text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="mobile-nav"
              id="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-2 rounded-2xl border border-white/[0.08] bg-[#0B1020]/95 p-2 backdrop-blur-xl">
                <ul className="flex flex-col">
                  {navLinks.map((link) => {
                    const active = isActiveRoute(pathname, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                            active
                              ? "bg-white/[0.06] text-white"
                              : "text-white/65 hover:bg-white/[0.04] hover:text-white",
                          )}
                        >
                          {link.label}
                          <ArrowUpRight size={14} aria-hidden="true" className="text-white/30" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href="/start-project"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-center rounded-xl bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-3 py-2.5 text-sm font-semibold text-[#1A1305]"
                >
                  Start a project
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
