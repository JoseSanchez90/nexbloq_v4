import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PricingCard } from "../components/pricing-card";
import { plans } from "../data/plans";
import { IoMdPricetag } from "react-icons/io";

export function Pricing() {
  return (
    <Section id="planes">
      <SectionHeading
        tag="Planes"
        icon={<IoMdPricetag className="size-5" aria-hidden="true" />}
        title="Tu proyecto, a tu medida"
        text="Una propuesta personalizada según lo que tu negocio necesita."
      />
      <div className="grid gap-4 sm:grid-cols-3 sm:gap-3">
        {plans.map((plan, i) => (
          <PricingCard key={plan.name} plan={plan} featured={i === 1} />
        ))}
      </div>
    </Section>
  );
}
