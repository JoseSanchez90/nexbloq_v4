import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "../components/faq-accordion";
import { BsPatchQuestion } from "react-icons/bs";

export function Faq() {
  return (
    <Section id="preguntas">
      <SectionHeading
        tag="FAQs"
        icon={<BsPatchQuestion className="size-5" aria-hidden="true" />}
        title="Preguntas frecuentes"
        text="Respuestas claras para dar el primer paso con confianza."
      />
      <Reveal>
        <FaqAccordion />
      </Reveal>
    </Section>
  );
}
