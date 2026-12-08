import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const capabilities = [
  "Storefront & Inventory Engine",
  "Local Payment & WhatsApp Dispatch",
  "Custom Admin Operations",
];

const statusPills = [
  "Production-Ready",
  "Full Code Ownership",
  "GH₵ / Global Checkout",
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0), radial-gradient(ellipse at 75% 20%, rgba(213,170,90,0.16), transparent 55%), radial-gradient(ellipse at 15% 85%, rgba(21,29,48,0.9), transparent 60%)",
        backgroundSize: "28px 28px, 100% 100%, 100% 100%",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
              AziNxt Solutions
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-off-white sm:text-5xl md:text-6xl">
              Turning Business Challenges Into Powerful Digital Solutions.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-off-white/80">
              We design and develop websites, e-commerce platforms and custom business
              software that help businesses simplify operations, connect with customers
              and grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian transition-opacity hover:opacity-90"
              >
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-warm-gold px-6 py-3 font-semibold text-warm-gold transition-colors hover:bg-warm-gold/10"
              >
                View Our Work
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-sm text-off-white/70">
              {["Web Development", "Custom Software", "Business Automation"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-deep-blue/80 px-4 py-1.5 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md shadow-2xl">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
              <p className="font-mono text-xs uppercase tracking-widest text-warm-gold">
                System Architecture & Delivery Blueprint
              </p>
              <ul className="mt-4 space-y-3">
                {capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-off-white"
                  >
                    <CheckCircle2 size={16} className="text-warm-gold" />
                    {cap}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {statusPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-warm-gold/40 bg-warm-gold/10 px-3 py-1 font-mono text-xs text-warm-gold"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}