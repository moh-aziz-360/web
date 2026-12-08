"use client";

import { useState } from "react";
import {
  ArrowRight,
  Boxes,
  Check,
  Monitor,
  ShoppingCart,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import {
  sectors,
  servicesNeeded,
  budgetRanges,
} from "@/lib/validation";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  sector: string;
  serviceNeeded: string;
  goals: string;
  timeline: string;
  budgetRange: string;
  honeypot: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const requiredKeys = [
  "fullName",
  "email",
  "phone",
  "organization",
  "sector",
  "serviceNeeded",
  "goals",
  "timeline",
  "budgetRange",
] as const;

const serviceOptions: Array<{
  value: (typeof servicesNeeded)[number];
  icon: LucideIcon;
}> = [
  { value: "Business Website", icon: Monitor },
  { value: "E-Commerce Platform", icon: ShoppingCart },
  { value: "Custom Business Software", icon: Boxes },
  { value: "Maintenance & Support", icon: Wrench },
];

const nextSteps = [
  "We read the brief and reply within 24 hours.",
  "A short call to confirm scope and constraints.",
  "You receive a written scope, timeline and milestones.",
  "Build begins once the scope is signed and the deposit is in.",
];

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  sector: "",
  serviceNeeded: "",
  goals: "",
  timeline: "",
  budgetRange: "",
  honeypot: "",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200/80 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink/25 transition-colors focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20";
const labelClass = "text-xs font-medium text-ink/70";
const errorClass = "mt-1.5 text-xs text-red-600";

function StepHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="font-mono text-[10px] font-semibold text-[#8A6524]">{index}</span>
      <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        {title}
      </h3>
      <span aria-hidden="true" className="h-px flex-1 bg-slate-200/80" />
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  const isEmpty = value.trim() === "";
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 py-2.5 last:border-0">
      <span className="text-[11px] text-ink/40">{label}</span>
      <span
        className={cn(
          "max-w-[62%] text-right text-[11px] font-medium",
          isEmpty ? "text-ink/25" : "text-ink/75",
        )}
      >
        {isEmpty ? "Not set yet" : value}
      </span>
    </div>
  );
}

export function ProjectQualificationForm({
  defaultSector,
}: {
  defaultSector?: (typeof sectors)[number];
}) {
  const [values, setValues] = useState<FormState>(() => ({
    ...initialState,
    sector: defaultSector ?? "",
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const completed = requiredKeys.filter(
    (key) => values[key].trim() !== "",
  ).length;
  const progress = Math.round((completed / requiredKeys.length) * 100);

  function update<K extends keyof FormState>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: "start-project", ...values }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        errors?: { fieldErrors?: Record<string, string[]> };
      };
      if (!res.ok || !data.ok) {
        const fieldErrors = data.errors?.fieldErrors ?? {};
        const mapped: Errors = {};
        for (const key of Object.keys(fieldErrors)) {
          const msg = fieldErrors[key]?.[0];
          if (msg) mapped[key as keyof FormState] = msg;
        }
        setErrors(mapped);
        return;
      }
      setSubmitted(true);
    } catch {
      setErrors({ goals: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    const summary = `Hello AziNxt, I submitted a project qualification.\nName: ${values.fullName}\nEmail: ${values.email}\nPhone: ${values.phone}\nOrganization: ${values.organization}\nSector: ${values.sector}\nService: ${values.serviceNeeded}\nTimeline: ${values.timeline}\nBudget: ${values.budgetRange}\nGoals: ${values.goals}`;
    const whatsappUrl = `${siteConfig.whatsapp.href}?text=${encodeURIComponent(summary)}`;

    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-ambient sm:p-10">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.07] text-gold">
          <Check size={19} aria-hidden="true" strokeWidth={2.5} />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-ink">
          Brief received.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/55">
          Thank you — your project enquiry is in. We will respond within 24
          hours with the next step.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200/80 bg-paper p-4 text-left">
          <SummaryRow label="Business" value={values.organization} />
          <SummaryRow label="Sector" value={values.sector} />
          <SummaryRow label="Service" value={values.serviceNeeded} />
          <SummaryRow label="Budget" value={values.budgetRange} />
          <SummaryRow label="Timeline" value={values.timeline} />
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-[filter] hover:brightness-[1.06]"
        >
          Continue on WhatsApp
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start lg:gap-8">
      <form
        onSubmit={handleSubmit}
        className="order-2 space-y-7 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient sm:p-8 lg:order-1"
        noValidate
      >
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input
              type="text"
              name="honeypot"
              tabIndex={-1}
              autoComplete="off"
              value={values.honeypot}
              onChange={(event) => update("honeypot", event.target.value)}
            />
          </label>
        </div>

        {Object.keys(errors).length > 0 ? (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
          >
            Please check the highlighted fields below.
          </p>
        ) : null}

        <fieldset className="space-y-4">
          <legend className="sr-only">Who you are</legend>
          <StepHeading index="01" title="Who you are" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="fullName">
                Full name
              </label>
              <input
                id="fullName"
                className={inputClass}
                value={values.fullName}
                onChange={(event) => update("fullName", event.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                autoComplete="name"
                required
              />
              {errors.fullName ? <p className={errorClass}>{errors.fullName}</p> : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={inputClass}
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                required
              />
              {errors.email ? <p className={errorClass}>{errors.email}</p> : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone / WhatsApp
              </label>
              <input
                id="phone"
                className={inputClass}
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                autoComplete="tel"
                required
              />
              {errors.phone ? <p className={errorClass}>{errors.phone}</p> : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="organization">
                Business / organization
              </label>
              <input
                id="organization"
                className={inputClass}
                value={values.organization}
                onChange={(event) => update("organization", event.target.value)}
                aria-invalid={Boolean(errors.organization)}
                autoComplete="organization"
                required
              />
              {errors.organization ? (
                <p className={errorClass}>{errors.organization}</p>
              ) : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="sr-only">The business</legend>
          <StepHeading index="02" title="The business" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sector">
                Sector
              </label>
              <select
                id="sector"
                className={inputClass}
                value={values.sector}
                onChange={(event) => update("sector", event.target.value)}
                aria-invalid={Boolean(errors.sector)}
                required
              >
                <option value="">Select…</option>
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
              {errors.sector ? <p className={errorClass}>{errors.sector}</p> : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="timeline">
                Target timeline
              </label>
              <input
                id="timeline"
                className={inputClass}
                value={values.timeline}
                onChange={(event) => update("timeline", event.target.value)}
                aria-invalid={Boolean(errors.timeline)}
                placeholder="e.g. 6–8 weeks"
                required
              />
              {errors.timeline ? <p className={errorClass}>{errors.timeline}</p> : null}
            </div>
          </div>
        </fieldset>

        <fieldset aria-describedby={errors.serviceNeeded ? "serviceNeeded-error" : undefined}>
          <legend className="sr-only">Service needed</legend>
          <StepHeading index="03" title="Service needed" />

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {serviceOptions.map(({ value, icon: Icon }) => {
              const isActive = values.serviceNeeded === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => update("serviceNeeded", value)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                    isActive
                      ? "border-gold/50 bg-gold/[0.06] shadow-[0_1px_2px_rgba(196,147,63,0.16)]"
                      : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-paper",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                      isActive
                        ? "border-gold/30 bg-white text-gold"
                        : "border-slate-200/80 bg-paper text-ink/40",
                    )}
                  >
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "text-[13px] font-medium leading-snug",
                      isActive ? "text-ink" : "text-ink/60",
                    )}
                  >
                    {value}
                  </span>
                  <span
                    className={cn(
                      "ml-auto flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all",
                      isActive
                        ? "border-gold bg-gold text-white"
                        : "border-slate-300 text-transparent",
                    )}
                  >
                    <Check size={9} aria-hidden="true" strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>
          {errors.serviceNeeded ? (
            <p id="serviceNeeded-error" className={errorClass}>
              {errors.serviceNeeded}
            </p>
          ) : null}
        </fieldset>

        <fieldset aria-describedby={errors.budgetRange ? "budgetRange-error" : undefined}>
          <legend className="sr-only">Estimated budget range</legend>
          <StepHeading index="04" title="Estimated budget range (GH₵)" />

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {budgetRanges.map((range) => {
              const isActive = values.budgetRange === range;
              return (
                <button
                  key={range}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => update("budgetRange", range)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                    isActive
                      ? "border-gold/50 bg-gold/[0.06]"
                      : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-paper",
                  )}
                >
                  <span
                    className={cn(
                      "text-[13px] font-medium",
                      isActive ? "text-ink" : "text-ink/60",
                    )}
                  >
                    {range}
                  </span>
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all",
                      isActive
                        ? "border-gold bg-gold text-white"
                        : "border-slate-300 text-transparent",
                    )}
                  >
                    <Check size={9} aria-hidden="true" strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>
          {errors.budgetRange ? (
            <p id="budgetRange-error" className={errorClass}>
              {errors.budgetRange}
            </p>
          ) : (
            <p className="mt-2 text-[11px] text-ink/35">
              Indicative — final pricing follows a written scope.
            </p>
          )}
        </fieldset>

        <fieldset>
          <legend className="sr-only">Problem and goals</legend>
          <StepHeading index="05" title="Problem & goals" />

          <div className="mt-3">
            <label className={labelClass} htmlFor="goals">
              What should this build fix?
            </label>
            <textarea
              id="goals"
              className={inputClass}
              rows={5}
              value={values.goals}
              onChange={(event) => update("goals", event.target.value)}
              aria-invalid={Boolean(errors.goals)}
              placeholder="Describe the workflow that hurts today, who it affects, and what a good outcome looks like."
              required
            />
            {errors.goals ? <p className={errorClass}>{errors.goals}</p> : null}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-6 py-3 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_30px_-16px_rgba(196,147,63,0.95)] transition-[filter] hover:brightness-[1.06] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting…" : "Submit the brief"}
            {loading ? null : (
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            )}
          </button>
          <p className="text-[11px] text-ink/35">
            Your details are only used to respond to this enquiry.
          </p>
        </div>
      </form>

      <aside className="order-1 h-fit lg:order-2 lg:sticky lg:top-24">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-ambient">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
              Project brief
            </p>
            <span className="font-mono text-[9px] text-ink/30">
              {completed}/{requiredKeys.length}
            </span>
          </div>

          <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-200/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E4C483] to-[#C4933F] transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3">
            <SummaryRow label="Business" value={values.organization} />
            <SummaryRow label="Sector" value={values.sector} />
            <SummaryRow label="Service" value={values.serviceNeeded} />
            <SummaryRow label="Budget" value={values.budgetRange} />
            <SummaryRow label="Timeline" value={values.timeline} />
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
            What happens next
          </p>
          <ol className="mt-3 space-y-3">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] font-mono text-[8px] font-semibold text-[#8A6524]">
                  {index + 1}
                </span>
                <span className="text-[11px] leading-relaxed text-ink/55">{step}</span>
              </li>
            ))}
          </ol>

          <a
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#8A6524] transition-colors hover:text-gold"
          >
            Prefer WhatsApp? Chat now
            <ArrowRight
              size={11}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
