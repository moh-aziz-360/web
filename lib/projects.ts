export type ProjectScreenshot = {
  label: string;
  src: string;
  width: number;
  height: number;
  wide?: boolean;
  portrait?: boolean;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  category: string;
  tags: string[];
  liveUrl?: string;
  facts?: ProjectFact[];
  features: ProjectFeature[];
  screenshots: ProjectScreenshot[];
};

export const projects: Project[] = [
  {
    slug: "gusto-service",
    title: "GUSTO Service",
    subtitle: "Automotive E-commerce & Workshop Management Platform",
    summary:
      "A vehicle-focused spare-parts storefront and workshop booking platform with local payments and WhatsApp ordering.",
    description:
      "GUSTO Service connects vehicle owners and workshops with a searchable spare-parts catalogue, transparent GH₵ pricing, compatibility and stock status, cart and checkout with local payment options, WhatsApp order summaries, workshop booking, order/booking tracking, and a protected admin console for inventory and order management.",
    category: "E-Commerce & Operations",
    tags: ["Next.js", "E-Commerce", "Workshop Booking", "Admin Console"],
    liveUrl: "https://gusto-service.vercel.app/",
    facts: [
      {
        label: "Client",
        value: "GUSTO Service — Car & Motor Spare Parts",
      },
      {
        label: "Location",
        value: "Apam Junction, Central Region (Accra–Cape Coast Highway), Ghana",
      },
      {
        label: "Vehicles Served",
        value:
          "Cars, motorbikes (CG125/CG150/CG200, BM150, GN125) and Aboboyaa tricycles",
      },
      {
        label: "Local Payments",
        value:
          "MTN MoMo, Telecel Cash and Cash on Pickup / Delivery, confirmed over WhatsApp",
      },
      {
        label: "Workshop Services",
        value:
          "Fixed-price service bay scheduling — Oil Change, Engine Diagnostic, Full Vehicle Service — with WhatsApp confirmation",
      },
    ],
    features: [
      {
        title: "Storefront",
        description:
          "Vehicle-focused spare-parts discovery with GH₵ pricing, compatibility details, and live stock status.",
      },
      {
        title: "Search & Filtering",
        description:
          "Keyword search plus filters by part category, vehicle model and make.",
      },
      {
        title: "Cart & Checkout",
        description:
          "Persistent cart, pickup/delivery fee calculation, and MTN MoMo, Telecel Cash or cash on delivery.",
      },
      {
        title: "WhatsApp Ordering",
        description:
          "Order reference generation with a pre-filled WhatsApp summary sent to the store.",
      },
      {
        title: "Workshop Booking",
        description:
          "Vehicle type/make/model/year selection, fixed-price service choice, date/time picker, and WhatsApp dispatch.",
      },
      {
        title: "Order & Booking Tracking",
        description: "Lookup by reference code and phone number.",
      },
      {
        title: "Admin Console",
        description:
          "Protected login, inventory management, image uploads, and order/booking queues.",
      },
    ],
    screenshots: [
      {
        label:
          "Storefront — hero, featured spare-parts shelf and live stock figures",
        src: "/images/projects/gusto-hero-storefront.png",
        width: 1440,
        height: 900,
        wide: true,
      },
      {
        label: "Spare-parts catalogue with search and category filters",
        src: "/images/projects/gusto-parts-catalog.png",
        width: 1440,
        height: 900,
      },
      {
        label: "Workshop bay booking with the fixed-price service menu",
        src: "/images/projects/gusto-workshop-booking.png",
        width: 1440,
        height: 900,
      },
      {
        label: "Order and booking tracking by reference and phone number",
        src: "/images/projects/gusto-order-tracking.png",
        width: 1440,
        height: 900,
        wide: true,
      },
      {
        label: "Mobile storefront at 390 × 844",
        src: "/images/projects/gusto-mobile-view.png",
        width: 390,
        height: 844,
        wide: true,
        portrait: true,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
