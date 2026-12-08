import { NextResponse } from "next/server";
import {
  contactSchema,
  isSpamSubmission,
  projectQualificationSchema,
} from "@/lib/validation";

type RateEntry = { count: number; resetAt: number };
const rateLimit = new Map<string, RateEntry>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

async function dispatchEmail(subject: string, body: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.log("[contact] Email not configured. Payload:", body);
    return;
  }
  const from = process.env.CONTACT_FROM_EMAIL ?? "AziNxt Solutions <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text: body }),
  });
  if (!res.ok) {
    const text = await res.text();
    console.error("[contact] Resend failed:", res.status, text);
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const intent = record.intent === "start-project" ? "start-project" : "contact";

  // Honeypot check — silently accept so bots do not learn they were filtered.
  const honeypot =
    typeof record.honeypot === "string" ? record.honeypot : undefined;
  if (isSpamSubmission({ honeypot })) {
    return NextResponse.json({ ok: true });
  }

  if (intent === "start-project") {
    const parsed = projectQualificationSchema.safeParse(record);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 },
      );
    }
    const data = parsed.data;
    const subject = `New Project Qualification - ${data.fullName}`;
    const text = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone/WhatsApp: ${data.phone}`,
      `Organization: ${data.organization}`,
      `Sector: ${data.sector}`,
      `Service Needed: ${data.serviceNeeded}`,
      `Timeline: ${data.timeline}`,
      `Budget Range: ${data.budgetRange}`,
      "",
      "Goals:",
      data.goals,
    ].join("\n");
    await dispatchEmail(subject, text);
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(record);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const data = parsed.data;
  const subject = `New General Enquiry - ${data.name}`;
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Project: ${data.project}`,
    `Budget: ${data.budget ?? "N/A"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
  await dispatchEmail(subject, text);
  return NextResponse.json({ ok: true });
}