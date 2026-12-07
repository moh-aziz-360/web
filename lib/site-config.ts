export type SocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "AziNxt Solutions",
  tagline: "Turning Business Challenges Into Powerful Digital Solutions.",
  description:
    "We design and develop websites, e-commerce platforms and custom business software that help businesses simplify operations, connect with customers and grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://azinxtsolutions.com",
  whatsapp: {
    number: "+233595107319",
    display: "+233 595 107 319",
    href: "https://wa.me/233595107319",
  },
  email: process.env.NEXT_PUBLIC_BRANDED_EMAIL ?? "hello@azinxtsolutions.com",
  location: "Ghana, West Africa",
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ] satisfies SocialLink[],
  founderPortfolio: {
    name: "Sopholio / SophDev360",
    url: "https://sopholio.vercel.app/",
  },
} as const;