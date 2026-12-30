import type { MetadataRoute } from "next";
import { testimonials } from "@/data";
import { WEBINARS } from "@/config/webinar";
import { POLICY_LINKS } from "@/config/policies";
import { client } from "@/sanity/lib/client";
import { SITE_URL, reviewSlug } from "@/lib/site";

export const revalidate = 3600;

const POSTS_QUERY = `*[
  _type == "post" &&
  defined(slug.current) &&
  defined(publishedAt)
] | order(publishedAt desc) { "slug": slug.current, _updatedAt }`;

async function getPosts(): Promise<{ slug: string; _updatedAt: string }[]> {
  try {
    return await client.fetch(POSTS_QUERY);
  } catch (error) {
    // Still list the other pages if Sanity can't be reached
    console.error("Sitemap: could not load blog posts", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  const paths = [
    "",
    "/about",
    "/services",
    "/portfolio",
    // Only the portfolio pages that have projects on them
    "/portfolio/social-media-management",
    "/portfolio/web-design-management",
    "/portfolio/book-publishing",
    "/blog",
    "/webinar",
    ...WEBINARS.map((webinar) => `/webinar/${webinar.slug}`),
    ...testimonials.map((t) => `/reviews/${reviewSlug(t.name)}`),
    "/contact",
    ...POLICY_LINKS.map((policy) => policy.href),
  ];

  return [
    ...paths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post._updatedAt,
    })),
  ];
}
