import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]",
          tone === "light"
            ? "border-slate-200/80 bg-white text-gold shadow-[0_1px_2px_rgba(9,13,22,0.04)]"
            : "border-white/10 bg-white/[0.04] text-warm-gold",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-1 w-1 rounded-full",
            tone === "light" ? "bg-gold" : "bg-warm-gold",
          )}
        />
        {eyebrow}
      </span>

      <h2
        className={cn(
          "mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[44px]",
          tone === "light" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-ink/60" : "text-white/60",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
