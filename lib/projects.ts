export type ProjectScreenshot = {
  label: string;
  src?: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  category: string;
  tags: string[];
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
    features: [
      {
        title: "Storefront",
        description:
          "Vehicle-focused spare-parts discovery with GH₵ pricing, compatibility details, and live stock status.",
      },
      {
        title: "Search & Filtering",
        description:
          "Keyword/SKU search plus filters by vehicle type, make, and part category.",
      },
      {
        title: "Cart & Checkout",
        description:
          "Persistent cart, pickup/delivery fee calculation, and local payment options.",
      },
      {
        title: "WhatsApp Ordering",
        description:
          "Order reference generation with a pre-filled WhatsApp summary sent to the store.",
      },
      {
        title: "Workshop Booking",
        description:
          "Vehicle type/make/model/year selection, service choice, date/time picker, and WhatsApp dispatch.",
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
      { label: "Storefront & Parts Filter View" },
      { label: "Workshop Booking Flow" },
      { label: "Admin Inventory Console" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}