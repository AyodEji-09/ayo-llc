import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/site";
import { WEBINARS, getWebinarBySlug } from "@/config/webinar";
import { WebinarDetailView } from "@/components/webinar/webinar-detail-view";

export function generateStaticParams() {
  return WEBINARS.map((webinar) => ({
    slug: webinar.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const webinar = getWebinarBySlug(slug);

  if (!webinar) {
    return { title: "Webinar Not Found" };
  }

  return pageMetadata({
    title: `${webinar.theme} — ${webinar.headline}`,
    description: `${webinar.subtitle}: ${webinar.tagline}`.trim(),
    path: `/webinar/${webinar.slug}`,
  });
}

export default async function WebinarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const webinar = getWebinarBySlug(slug);

  if (!webinar) {
    notFound();
  }

  return <WebinarDetailView webinar={webinar} />;
}
