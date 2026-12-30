import { Card } from "@/components/common/card";
import { GridWrapper } from "@/components/common/grid-wrapper";
import { services } from "@/data";

interface ServicesSectionProps {
  subtitle?: string;
  header?: string;
  description?: string;
  headingLevel?: "h1" | "h2";
}

export const ServicesSection = ({
  subtitle = "What We Offer",
  header = "Creative Solutions That Drive Results",
  description = "Empowering businesses and creators with creative excellence, strategic design, and impactful digital solutions that bring ideas to life and drive real growth.",
  headingLevel,
}: ServicesSectionProps) => {
  return (
    <section>
      <GridWrapper
        subtitle={subtitle}
        header={header}
        description={description}
        headingLevel={headingLevel}
      />

      <div className="mt-16 grid justify-items-center gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-12">
        {services.map((benefit, idx) => (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            className="flex w-full justify-center"
          >
            <Card {...benefit} />
          </div>
        ))}
      </div>
    </section>
  );
};
