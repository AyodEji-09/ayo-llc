import { PortfolioView } from "@/components/portfolio/portfolio-view";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Explore our creative work across web design, book publishing, social media management, and more.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioView />;
}
