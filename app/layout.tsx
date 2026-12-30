import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import { AOSInit } from "@/components/common/aos-init";
import { Toaster } from "@/components/ui/sonner";
import { GoogleAnalytics } from "@next/third-parties/google";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AYO LLC - Your Creative Solutions Partner",
    template: "%s | AYO LLC",
  },
  description:
    "Welcome to AYO LLC - Your Creative Solutions Partner. We offer social media management, website design, graphic design, book publishing, illustration, animation, and video production services.",
  keywords: [
    "AYO LLC",
    "creative solutions",
    "social media management",
    "website design",
    "website management",
    "graphic design",
    "book publishing",
    "self publishing",
    "illustration services",
    "animation services",
    "video production",
    "digital marketing",
    "branding services",
    "content creation",
    "creative agency",
  ],
  authors: [{ name: "AYO LLC" }],
  creator: "AYO LLC",
  publisher: "AYO LLC",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "975145788968471";

  return (
    <html
      lang="en"
      className={cn(
        "h-full overflow-x-hidden",
        "antialiased",
        plusJakartaSans.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="overflow-x-hidden overflow-y-auto">
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-ZQBJDXHCJ2"} />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <AOSInit />
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}

