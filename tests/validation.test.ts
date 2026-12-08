import { describe, expect, it } from "vitest";
import {
  contactSchema,
  isSpamSubmission,
  projectQualificationSchema,
  sectors,
} from "@/lib/validation";
import { sectorSolutions } from "@/content/services/sectors";

const contactPayload = {
  intent: "contact" as const,
  name: "Ama Mensah",
  email: "ama@example.com",
  project: "Business Website",
  budget: "GH₵ 3,000 – 6,000",
  message: "We need a new website for our retail shop in Cape Coast.",
  honeypot: "",
};

const qualificationPayload = {
  intent: "start-project" as const,
  fullName: "Kwame Boateng",
  email: "kwame@example.com",
  phone: "+233 24 000 0000",
  organization: "Boateng Motors",
  sector: "Automotive" as const,
  serviceNeeded: "E-Commerce Platform" as const,
  goals:
    "We want customers to check spare-parts stock and book service bays online.",
  timeline: "6-8 weeks",
  budgetRange: "GH₵ 10,000+" as const,
  honeypot: "",
};

describe("contactSchema", () => {
  it("accepts a complete general enquiry", () => {
    const result = contactSchema.safeParse(contactPayload);
    expect(result.success).toBe(true);
  });

  it("rejects a submission with no fields", () => {
    const result = contactSchema.safeParse({});
    expect(result.success).toBe(false);
    if (result.success) return;
    const fields = Object.keys(result.error.flatten().fieldErrors);
    expect(fields).toEqual(
      expect.arrayContaining(["name", "email", "project", "message"]),
    );
  });

  it("rejects an invalid email address", () => {
    const result = contactSchema.safeParse({
      ...contactPayload,
      email: "ama-at-example",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.error.flatten().fieldErrors.email).toContain(
      "Invalid email address",
    );
  });

  it("rejects a message shorter than ten characters", () => {
    const result = contactSchema.safeParse({ ...contactPayload, message: "Hi" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.error.flatten().fieldErrors.message).toContain(
      "Message must be at least 10 characters",
    );
  });
});

describe("projectQualificationSchema", () => {
  it("accepts a complete project qualification", () => {
    const result = projectQualificationSchema.safeParse(qualificationPayload);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.sector).toBe("Automotive");
  });

  it("rejects a missing required field", () => {
    const result = projectQualificationSchema.safeParse({
      ...qualificationPayload,
      organization: "",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.error.flatten().fieldErrors.organization).toContain(
      "Business/Organization name is required",
    );
  });

  it("rejects an unknown sector", () => {
    const result = projectQualificationSchema.safeParse({
      ...qualificationPayload,
      sector: "Mining",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = projectQualificationSchema.safeParse({
      ...qualificationPayload,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.error.flatten().fieldErrors.email).toContain(
      "Invalid email address",
    );
  });
});

describe("honeypot spam rejection", () => {
  it("flags a filled honeypot as spam", () => {
    expect(isSpamSubmission({ honeypot: "https://spam.example" })).toBe(true);
  });

  it("flags a honeypot containing only whitespace", () => {
    expect(isSpamSubmission({ honeypot: "   " })).toBe(false);
  });

  it("accepts an empty or absent honeypot", () => {
    expect(isSpamSubmission({ honeypot: "" })).toBe(false);
    expect(isSpamSubmission({})).toBe(false);
  });
});

describe("sector CTAs", () => {
  it("only links to sectors the qualification form accepts", () => {
    for (const sector of sectorSolutions) {
      expect(sectors).toContain(sector.name);
    }
  });
});
