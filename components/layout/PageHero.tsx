import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export type Breadcrumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: Breadcrumb[];
  children?: ReactNode;
};

/**
 * Shared dark header for every inner page: breadcrumb trail, pill eyebrow,
 * tight-tracked display headline and an optional action row.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-obsidian pb-16 pt-24 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-obsidian" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-30 mask-fade-b" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-[32rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,170,90,0.18),transparent_68%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="transition-colors hover:text-warm-gold">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-white/70" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                  {isLast ? null : (
                    <ChevronRight size={12} aria-hidden="true" className="text-white/25" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-warm-gold">
          <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warm-gold/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-warm-gold" />
          </span>
          {eyebrow}
        </span>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
          {title}
        </h1>

        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            {description}
          </p>
        ) : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
