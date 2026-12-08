"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type FormState = {
  name: string;
  email: string;
  project: string;
  budget: string;
  message: string;
  honeypot: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  project: "",
  budget: "",
  message: "",
  honeypot: "",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200/80 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink/25 transition-colors focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20";
const labelClass = "text-xs font-medium text-ink/70";
const errorClass = "mt-1.5 text-xs text-red-600";

export function GeneralEnquiryForm() {
  const [values, setValues] = useState<FormState>(initialState);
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
        body: JSON.stringify({ intent: "contact", ...values }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        errors?: { fieldErrors?: Record<string, string[]> };
      };
      if (!res.ok || !data.ok) {
        const fieldErrors = data.errors?.fieldErrors ?? {};
        const mapped: Errors = {};
        for (const key of Object.keys(fieldErrors) as (keyof FormState)[]) {
          const msg = fieldErrors[key]?.[0];
          if (msg) mapped[key] = msg;
        }
        setErrors(mapped);
        return;
      }
      setSubmitted(true);
    } catch {
      setErrors({ message: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    const summary = `Hello AziNxt, I submitted a general enquiry.\nName: ${values.name}\nEmail: ${values.email}\nProject: ${values.project}\nBudget: ${values.budget || "N/A"}\nMessage: ${values.message}`;
    const whatsappUrl = `${siteConfig.whatsapp.href}?text=${encodeURIComponent(summary)}`;
    return (
      <div className="rounded-2xl border border-gold/25 bg-gold/[0.05] p-6 text-center">
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white text-gold">
          <Check size={18} aria-hidden="true" strokeWidth={2.5} />
        </span>
        <h3 className="mt-4 font-display text-lg font-bold text-ink">
          Thank you — your enquiry is in.
        </h3>
        <p className="mt-2 text-sm text-ink/55">
          We will respond within 24 hours. If it is urgent, continue on WhatsApp.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-xs font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-[filter] hover:brightness-[1.06]"
        >
          Continue on WhatsApp
          <ArrowRight
            size={13}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    );
  }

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
            onChange={(event) => update("honeypot", event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            className={inputClass}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name ? <p className={errorClass}>{errors.name}</p> : null}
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
            required
          />
          {errors.email ? <p className={errorClass}>{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="project">
            Project type
          </label>
          <select
            id="project"
            className={inputClass}
            value={values.project}
            onChange={(event) => update("project", event.target.value)}
            aria-invalid={Boolean(errors.project)}
            required
          >
            <option value="">Select…</option>
            <option value="Website">Website</option>
            <option value="E-Commerce">E-Commerce</option>
            <option value="Custom Software">Custom Software</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Other">Other</option>
          </select>
          {errors.project ? <p className={errorClass}>{errors.project}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="budget">
            Estimated budget <span className="text-ink/35">(optional)</span>
          </label>
          <select
            id="budget"
            className={inputClass}
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Select…</option>
            <option value="Under GH₵ 3,000">Under GH₵ 3,000</option>
            <option value="GH₵ 3,000 – 6,000">GH₵ 3,000 – 6,000</option>
            <option value="GH₵ 6,000 – 10,000">GH₵ 6,000 – 10,000</option>
            <option value="GH₵ 10,000+">GH₵ 10,000+</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          className={inputClass}
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          placeholder="What are you trying to fix or build?"
          required
        />
        {errors.message ? <p className={errorClass}>{errors.message}</p> : null}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_26px_-14px_rgba(196,147,63,0.9)] transition-[filter] hover:brightness-[1.06] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send enquiry"}
          {loading ? null : (
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          )}
        </button>
        <p className="text-[11px] text-ink/35">
          We reply within 24 hours. No marketing lists.
        </p>
      </div>
    </form>
  );
}
