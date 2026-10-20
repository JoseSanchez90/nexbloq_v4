import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Services } from "../components/services";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import Link from "next/link";
import { servicePages } from "@/features/services/service-pages";

export function ServicesSection() {
  return (
    <Section id="servicios">
      <SectionHeading
        tag="Servicios"
        icon={
          <HiOutlineDesktopComputer className="size-5" aria-hidden="true" />
        }
        title="Lo que podemos crear"
        text="Diseño, desarrollo y acompañamiento para hacer realidad tu próxima idea."
      />
      <Services />
      <nav aria-label="Conoce cada servicio" className="mt-5 flex flex-wrap gap-2">
        {servicePages.map((service) => (
          <Link
            key={service.slug}
            href={`/servicios/${service.slug}`}
            className="rounded-full border border-neutral-200 bg-white px-3 py-2 text-sm text-[#111] shadow-card transition-colors hover:bg-neutral-100"
          >
            {service.label} <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </Section>
  );
}
