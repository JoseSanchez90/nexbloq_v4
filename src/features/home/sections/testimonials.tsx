import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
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
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial[0]} delay={index * 0.09} className="h-full min-w-0">
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
