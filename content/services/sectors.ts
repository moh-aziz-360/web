import { sectors } from "@/lib/validation";

export type TargetSector = Exclude<(typeof sectors)[number], "Other">;

export type SectorSolution = {
  name: TargetSector;
  problem: string;
  build: string;
};

export const sectorSolutions: SectorSolution[] = [
  {
    name: "Automotive",
    problem:
      "Buyers arrive with a model number rather than a part name, and call ahead to ask whether the item is on the shelf and what it costs.",
    build:
      "A searchable parts catalogue with fitment notes, GH₵ prices and stock states, plus workshop bay booking confirmed on WhatsApp.",
  },
  {
    name: "Retail",
    problem:
      "Counter sales, stock and prices live in notebooks or separate spreadsheets, so the same product can be sold twice or priced two ways.",
    build:
      "A storefront and order queue where stock, prices and pickup or delivery fees are managed from one console.",
  },
  {
    name: "Hospitality",
    problem:
      "Bookings and enquiries arrive through calls, walk-ins and social messages, then get written down in more than one place.",
    build:
      "A booking site with clear availability and enquiry capture, so the team works from one list instead of chat history.",
  },
  {
    name: "Agriculture & Distribution",
    problem:
      "Distributors carry stock and dealer orders across routes, with quantities confirmed by phone and reconciled after delivery.",
    build:
      "A dealer ordering and inventory platform where stock levels, outstanding orders and delivery confirmations are visible in one place.",
  },
  {
    name: "Education",
    problem:
      "Admissions, fees and parent updates are handled with paper forms and scattered messages, which makes follow-up slow and easy to lose.",
    build:
      "A portal for applications, payment records and announcements, with staff-only administration.",
  },
  {
    name: "Healthcare Administration",
    problem:
      "Clinics and pharmacies manage appointments, stock and supplier orders on paper, separate from the front desk.",
    build:
      "Administrative scheduling and inventory tools — appointments, stock and supplier orders — kept separate from any clinical records.",
  },
];
