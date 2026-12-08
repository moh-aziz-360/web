"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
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
      <div className="rounded-xl border border-white/10 bg-deep-blue p-6 text-center">
        <h2 className="text-xl font-semibold text-off-white">Thank you!</h2>
        <p className="mt-2 text-off-white/75">
          Your project enquiry has been received. We will respond within 24 hours.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian"
        >
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-white/10 bg-obsidian px-3 py-2 text-off-white focus:outline-none focus:ring-2 focus:ring-warm-gold";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => update("honeypot", e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="fullName">
            Full Name
          </label>
          <input
            id="fullName"
            className={inputClass}
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            required
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="phone">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            className={inputClass}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="organization">
            Business / Organization
          </label>
          <input
            id="organization"
            className={inputClass}
            value={values.organization}
            onChange={(e) => update("organization", e.target.value)}
            required
          />
          {errors.organization && (
            <p className="mt-1 text-sm text-red-400">{errors.organization}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="sector">
            Sector
          </label>
          <select
            id="sector"
            className={inputClass}
            value={values.sector}
            onChange={(e) => update("sector", e.target.value)}
            required
          >
            <option value="">Select...</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.sector && (
            <p className="mt-1 text-sm text-red-400">{errors.sector}</p>
          )}
        </div>
        <div>
          <label
            className="text-sm font-medium text-off-white"
            htmlFor="serviceNeeded"
          >
            Service Needed
          </label>
          <select
            id="serviceNeeded"
            className={inputClass}
            value={values.serviceNeeded}
            onChange={(e) => update("serviceNeeded", e.target.value)}
            required
          >
            <option value="">Select...</option>
            {servicesNeeded.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.serviceNeeded && (
            <p className="mt-1 text-sm text-red-400">{errors.serviceNeeded}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-off-white" htmlFor="goals">
          Problem / Goals Summary
        </label>
        <textarea
          id="goals"
          className={inputClass}
          rows={5}
          value={values.goals}
          onChange={(e) => update("goals", e.target.value)}
          required
        />
        {errors.goals && (
          <p className="mt-1 text-sm text-red-400">{errors.goals}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-off-white" htmlFor="timeline">
            Target Timeline
          </label>
          <input
            id="timeline"
            className={inputClass}
            value={values.timeline}
            onChange={(e) => update("timeline", e.target.value)}
            required
            placeholder="e.g. 6-8 weeks"
          />
          {errors.timeline && (
            <p className="mt-1 text-sm text-red-400">{errors.timeline}</p>
          )}
        </div>
        <div>
          <label
            className="text-sm font-medium text-off-white"
            htmlFor="budgetRange"
          >
            Estimated Budget Range (GH₵)
          </label>
          <select
            id="budgetRange"
            className={inputClass}
            value={values.budgetRange}
            onChange={(e) => update("budgetRange", e.target.value)}
            required
          >
            <option value="">Select...</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="mt-1 text-sm text-red-400">{errors.budgetRange}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Qualification"}
      </button>
    </form>
  );
}