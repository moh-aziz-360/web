"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-obsidian/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <BrandMark className="h-9 w-9" />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold text-warm-gold">AziNxt</span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-off-white/50">
              Solutions
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-off-white/80 transition-colors hover:text-warm-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            href="/start-project"
            className="rounded-full bg-warm-gold px-4 py-2 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90"
          >
            Start Project
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden text-off-white"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-obsidian md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-off-white/80 hover:bg-deep-blue hover:text-warm-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/start-project"
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-full bg-warm-gold px-3 py-2 text-center text-sm font-semibold text-obsidian",
                )}
              >
                Start Project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}