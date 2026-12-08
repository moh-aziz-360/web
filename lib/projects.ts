export type ProjectFilter = "E-Commerce" | "Custom Software" | "Websites";

export type ProjectScreenshot = {
  label: string;
  /** Short tab label used by the showcase rails. */
  shortLabel: string;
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

export type ProjectDecision = {
  title: string;
  body: string;
};

export type ProjectNarrative = {
  challenge: string[];
  solution: string[];
  designDecisions: ProjectDecision[];
  security: string[];
  testing: string[];
  outcome: string[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  category: string;
  filterCategory: ProjectFilter;
  tags: string[];
  liveUrl?: string;
  facts?: ProjectFact[];
  narrative?: ProjectNarrative;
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
    filterCategory: "E-Commerce",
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
    narrative: {
      challenge: [
        "GUSTO Service sells car, motorbike and Aboboyaa parts from a counter at Apam Junction on the Accra–Cape Coast Highway. Before the platform, a buyer with a CG150 or GN125 had to call or message to ask whether a specific part was on the shelf, whether it fitted, and what it cost.",
        "Workshop bays were booked by phone, and orders were confirmed through WhatsApp without a shared reference number. Checking a pickup or a booking meant scrolling back through a chat.",
        "The shop also takes MTN MoMo, Telecel Cash and cash on pickup or delivery, so a card-first checkout would have fought against how customers already pay.",
      ],
      solution: [
        "A public storefront lists real shelf stock with GH₵ prices, fitment notes and stock states, filtered by part category and vehicle model, with a cart and pickup or highway‑delivery fees.",
        "A fixed-price workshop menu lets a customer choose Oil Change, Engine Diagnostic or Full Vehicle Service, pick a bay date and time, and send the request through with a booking reference for WhatsApp confirmation.",
        "Orders and bookings can be tracked later with the reference plus the phone number used — no account and no password.",
        "A protected staff console sits behind a login for inventory, image uploads, orders and booking queues.",
      ],
      designDecisions: [
        {
          title: "WhatsApp is the confirmation channel, not a fallback",
          body: "Buyers already settle parts and bays in WhatsApp. Checkout and booking generate a reference and a pre-filled thread instead of adding account creation or card capture, so the platform supports the habit the counter already has.",
        },
        {
          title: "Fixed prices before the form",
          body: "Each workshop service lists its starting price and what is included before a customer books, so the conversation starts from a known GH₵ number rather than a vague range.",
        },
        {
          title: "Tracking without customer accounts",
          body: "A reference code plus the phone number used at checkout opens an order or booking. There is no customer password to store, reset or leak, which keeps the security surface small.",
        },
        {
          title: "Shelf photography instead of stock imagery",
          body: "Featured parts use photographs taken at the Apam Junction counter, so the picture on the product card matches the part handed over.",
        },
      ],
      security: [
        "Staff pages are separated from the public storefront and reached through /admin/login; the customer site links to it only as a small staff entry point.",
        "Customers never create accounts, so there are no customer passwords on the platform.",
        "Order and booking lookups require both the reference and the phone number used, so a reference alone does not open a record.",
        "Inventory edits, image uploads and order queues live inside the staff console, while public pages only read prices and stock states.",
      ],
      testing: [
        "The public flow was checked at desktop (1440 × 900) and mobile (390 × 844) sizes while capturing the screenshots in this case study, including navigation, category filters, the booking form and tracking lookups.",
        "Form submissions were checked against their required fields before dispatch, and the staff console was kept out of every public capture.",
        "No load, penetration or uptime figures are published here — those tests were not run by us for this write-up.",
      ],
      outcome: [
        "The storefront is live at gusto-service.vercel.app with spare parts listed at GH₵ prices, fitment notes and current stock states.",
        "Customers can book a service bay from a fixed-price menu and track an order or booking without creating an account.",
        "Order and booking confirmation still runs through WhatsApp and the counter, which is how the shop already operates day to day.",
        "We publish no traffic, revenue or conversion figures for this project: the platform is new, and we only report what the live site actually shows.",
      ],
    },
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
        shortLabel: "Storefront",
        src: "/images/projects/gusto-hero-storefront.png",
        width: 1440,
        height: 900,
        wide: true,
      },
      {
        label: "Spare-parts catalogue with search and category filters",
        shortLabel: "Parts Catalogue",
        src: "/images/projects/gusto-parts-catalog.png",
        width: 1440,
        height: 900,
      },
      {
        label: "Workshop bay booking with the fixed-price service menu",
        shortLabel: "Workshop Booking",
        src: "/images/projects/gusto-workshop-booking.png",
        width: 1440,
        height: 900,
      },
      {
        label: "Order and booking tracking by reference and phone number",
        shortLabel: "Order Tracking",
        src: "/images/projects/gusto-order-tracking.png",
        width: 1440,
        height: 900,
        wide: true,
      },
      {
        label: "Mobile storefront at 390 × 844",
        shortLabel: "Mobile View",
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
