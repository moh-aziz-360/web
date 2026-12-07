"use client";

import { useState } from "react";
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
      <div className="rounded-xl border border-white/10 bg-deep-blue p-6 text-center">
        <h2 className="text-xl font-semibold text-off-white">Thank you!</h2>
        <p className="mt-2 text-off-white/75">
          Your enquiry has been received. We will respond within 24 hours.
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

      <div>
        <label className="text-sm font-medium text-off-white" htmlFor="name">
          Full Name
        </label>
        <input
          id="name"
          className={inputClass}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          required
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-400">{errors.name}</p>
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

      <div>
        <label className="text-sm font-medium text-off-white" htmlFor="project">
          Project Type
        </label>
        <select
          id="project"
          className={inputClass}
          value={values.project}
          onChange={(e) => update("project", e.target.value)}
          required
        >
          <option value="">Select...</option>
          <option value="Website">Website</option>
          <option value="E-Commerce">E-Commerce</option>
          <option value="Custom Software">Custom Software</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Other">Other</option>
        </select>
        {errors.project && (
          <p className="mt-1 text-sm text-red-400">{errors.project}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-off-white" htmlFor="budget">
          Estimated Budget (optional)
        </label>
        <select
          id="budget"
          className={inputClass}
          value={values.budget}
          onChange={(e) => update("budget", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="Under GH₵ 3,000">Under GH₵ 3,000</option>
          <option value="GH₵ 3,000 – 6,000">GH₵ 3,000 – 6,000</option>
          <option value="GH₵ 6,000 – 10,000">GH₵ 6,000 – 10,000</option>
          <option value="GH₵ 10,000+">GH₵ 10,000+</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-off-white" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          className={inputClass}
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          required
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-400">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}