import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "../components/testimonial-card";
import { testimonials } from "../data/testimonials";
import { TbMessage } from "react-icons/tb";

export function Testimonials() {
  return (
    <Section id="opiniones">
      <SectionHeading
        tag="Opiniones"
        icon={<TbMessage className="size-5" aria-hidden="true" />}
        title="La experiencia en sus palabras"
        text="Relaciones construidas con claridad, comunicación y atención a cada detalle."
      />
      <div className="grid gap-4 sm:grid-cols-3 sm:gap-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial[0]} testimonial={testimonial} className="h-full min-w-0" />
        ))}
      </div>
    </Section>
  );
}
