import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const SITE_NAME = siteConfig.name;
const SITE_URL = siteConfig.url;

export function buildMetadata(title: string, description: string): Metadata {
  return {
    title: { default: `${title} | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
    description,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      siteName: SITE_NAME,
      type: "website",
      url: SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}