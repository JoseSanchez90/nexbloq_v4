import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Services } from "../components/services";
import { HiOutlineDesktopComputer } from "react-icons/hi";

export function ServicesSection() {
  return (
    <Section id="servicios">
      <SectionHeading
        tag="Servicios"
        icon={
          <HiOutlineDesktopComputer className="size-5" aria-hidden="true" />
        }
        title="Lo que podemos crear"
        text="Diseño y desarrollo web desde Lima, Perú, para hacer realidad tu próxima idea."
      />
      <Reveal>
        <Services />
      </Reveal>
    </Section>
  );
}
