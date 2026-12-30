import type { Metadata } from "next";

export const SITE_URL = "https://www.ayo-llc.com";
export const SITE_NAME = "AYO LLC";

/** Picture shown when a page is shared on WhatsApp, Facebook, LinkedIn, etc. */
export const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "AYO LLC",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Path of the page, starting with a slash */
  path: string;
}

/** Title, description, canonical URL and link-preview tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export const reviewSlug = (name: string) =>
  encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"));
