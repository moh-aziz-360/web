export type Service = {
  slug: string;
  title: string;
  description: string;
  deliverables: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Websites & Web Applications",
    description:
      "Marketing sites, portals and custom web apps built for performance, clarity and growth.",
    deliverables: [
      "Responsive, accessible UI",
      "CMS or admin integration",
      "Performance & SEO foundations",
      "Analytics-ready structure",
    ],
    outcome: "A credible digital presence that converts visitors into enquiries.",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    description:
      "Online stores with local payment flows, inventory awareness and order management.",
    deliverables: [
      "Product catalogue & search",
      "Cart, checkout & order tracking",
      "Payment & delivery fee logic",
      "Admin order management",
    ],
    outcome: "Sell reliably online with transparent operations.",
  },
  {
    slug: "custom-software",
    title: "Custom Business Software",
    description:
      "Internal tools, automations and platforms tailored to your operations.",
    deliverables: [
      "Discovery & specification",
      "Domain-driven data model",
      "Role-based access",
      "Integrations & automation",
    ],
    outcome: "Less manual work, fewer errors, clearer ownership.",
  },
  {
    slug: "maintenance",
    title: "Maintenance & Technical Support",
    description: "Ongoing care to keep your digital assets secure and current.",
    deliverables: [
      "Security updates",
      "Bug fixes & monitoring",
      "Content & feature updates",
      "Technical support",
    ],
    outcome: "Predictable upkeep with a single accountable partner.",
  },
];

export type MaintenancePlan = {
  name: string;
  price: string;
  scope: string;
};

export const maintenancePlans: MaintenancePlan[] = [
  {
    name: "Basic Care",
    price: "GH₵ 300/mo",
    scope: "Security updates, uptime monitoring, minor fixes, monthly check-in.",
  },
  {
    name: "Business Care",
    price: "GH₵ 500/mo",
    scope: "Everything in Basic plus content updates, priority support, monthly report.",
  },
  {
    name: "Premium Care",
    price: "GH₵ 1,000+/mo",
    scope: "Dedicated support, SLA response, feature iterations, roadmap planning.",
  },
];

export const pricingGuidance = [
  { label: "Business Website", price: "Starting from GH₵ 2,500" },
  { label: "Professional E-Commerce", price: "Starting from GH₵ 6,000" },
  {
    label: "Custom Business Platform",
    price: "Starting from GH₵ 10,000+ (Discovery & spec required)",
  },
] as const;