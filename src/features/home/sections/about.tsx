import { TextReveal } from "@/components/ui/text-reveal";

export function About() {
  return (
    <section
      className="py-28 sm:py-44 xl:py-56 2xl:py-64"
      id="nosotros"
    >
      <h2 className="text-[8.1vw] leading-[1.03] font-semibold tracking-[-.04em] sm:text-[5vw] lg:text-[4.2vw] xl:text-[3.35vw] 2xl:text-[56px]">
        <TextReveal>
          Tu web tiene segundos para captar la atención. Hagamos que cuente bien
          lo que haces, muestre lo mejor de tu negocio y convierta el interés
          en consultas. En Nexbloq la diseñamos a tu medida: rápida, clara y
          lista para destacar en cualquier pantalla.
        </TextReveal>
      </h2>
    </section>
  );
}
