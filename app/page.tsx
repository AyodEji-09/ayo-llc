import { GridWrapper } from "@/components/common/grid-wrapper";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { partners, socials } from "@/data";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import { PartnersMarquee } from "@/components/common/partners-marquee";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import { BookPublishingSection } from "@/components/sections/book-publishing-section";
import { ReviewsSection } from "@/components/sections/reviews-section";

const title = "AYO LLC - Your Creative Solutions Partner";
const description =
  "Welcome to AYO LLC - Your Creative Solutions Partner. We offer social media management, website design, graphic design, book publishing, illustration, animation, and video production services.";

export const metadata: Metadata = {
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    images: [OG_IMAGE],
  },
};

// Tells search engines who the business is
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/favicon.png`,
  email: "info@ayo-llc.com",
  telephone: "+18586211597",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riverside",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: socials
    .map((social) => social.href)
    .filter((href) => href.startsWith("https://")),
};

export default function Home() {
  return (
    <div className="flex min-h-full w-full flex-col overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <AnnouncementBar />
      <main className="w-full grow overflow-x-hidden">
        {/* hero */}
        <section className="relative min-h-screen overflow-hidden">
        <Image
          src="/images/bg.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          className="-z-10 object-cover"
        />
        <Navbar home />

        <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="800"
            className="bg-[linear-gradient(176.64deg,#FFFFFF_15.1%,#CEC9FF_88%)] bg-clip-text text-4xl leading-[1.1] font-bold tracking-tight text-transparent sm:text-5xl sm:leading-[1.08] md:text-6xl md:leading-[1.06]"
          >
            Welcome to AYO LLC, Where Innovation Meets Excellence
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="800"
            className="max-w-xl text-lg leading-relaxed font-normal text-white sm:text-xl"
          >
            Your one-stop creative powerhouse.
            <br />
            Design, digital excellence, and publishing for modern brands.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-24 px-4 pt-14 pb-28 sm:space-y-28 sm:px-6 lg:space-y-32">
        {/* partners */}
        <div data-aos="fade-up">
          <PartnersMarquee partners={partners} />
        </div>

        {/* about */}
        <section>
          <GridWrapper
            subtitle="ABOUT US"
            header="About AYO LLC"
            description="AYO LLC is a USA-based creative solutions agency headquartered in Riverside, California. For over five years, we have partnered with businesses and creators to transform ideas into impactful brands through innovative design, strategic content, and digital excellence."
            link={{ text: "Know more", url: "/about" }}
          />
        </section>

        {/* what we offer */}
        <ServicesSection />

        {/* why choose ayo llc */}
        <WhyChooseSection />

        {/* book publishing */}
        <BookPublishingSection />

        {/* reviews */}
        <ReviewsSection />
      </section>
      </main>
      <Footer />
    </div>
  );
}

