import { z } from "zod";

export const contactSchema = z.object({
  intent: z.literal("contact").optional().default("contact"),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  project: z.string().min(1, "Project type is required"),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const sectors = [
  "Automotive",
  "Retail",
  "Hospitality",
  "Agriculture & Distribution",
  "Education",
  "Healthcare Administration",
  "Other",
] as const;

export const servicesNeeded = [
  "Business Website",
  "E-Commerce Platform",
  "Custom Business Software",
  "Maintenance & Support",
] as const;

export const budgetRanges = [
  "Under GH₵ 3,000",
  "GH₵ 3,000 – 6,000",
  "GH₵ 6,000 – 10,000",
  "GH₵ 10,000+",
  "Not sure yet",
] as const;

export const projectQualificationSchema = z.object({
  intent: z.literal("start-project").optional().default("start-project"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone/WhatsApp is required"),
  organization: z.string().min(2, "Business/Organization name is required"),
  sector: z.enum(sectors, { message: "Sector is required" }),
  serviceNeeded: z.enum(servicesNeeded, { message: "Service needed is required" }),
  goals: z.string().min(20, "Please describe your goals (min 20 chars)"),
  timeline: z.string().min(2, "Target timeline is required"),
  budgetRange: z.enum(budgetRanges, { message: "Budget range is required" }),
  honeypot: z.string().optional(),
});

export type ProjectQualificationInput = z.infer<
  typeof projectQualificationSchema
>;

/**
 * Honeypot field is hidden from people and filled by most simple bots.
 * Submissions with a non-blank value are treated as spam and silently dropped.
 */
export function isSpamSubmission(input: { honeypot?: string }): boolean {
  return typeof input.honeypot === "string" && input.honeypot.trim() !== "";
}
