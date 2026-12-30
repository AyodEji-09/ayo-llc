import type { Metadata } from "next";

export const SITE_URL = "https://www.ayo-llc.com";
export const SITE_NAME = "AYO LLC";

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
    },
  };
}

export const reviewSlug = (name: string) =>
  encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"));
