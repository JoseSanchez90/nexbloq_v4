import { TextReveal } from "@/components/ui/text-reveal";

export function About() {
  return (
    <section
      className="py-28 sm:py-44 xl:py-56 2xl:py-64"
      id="nosotros"
    >
      <h2 className="text-[8.1vw] leading-[1.03] font-semibold tracking-[-.04em] sm:text-[5vw] lg:text-[4.2vw] xl:text-[3.35vw] 2xl:text-[56px]">
        <TextReveal>
          Tu página web debe explicar qué ofreces, mostrar por qué elegirte y
          facilitar el contacto. En Nexbloq la diseñamos y desarrollamos para
          que funcione rápido, se vea bien en cualquier pantalla y represente a
          tu negocio.
        </TextReveal>
      </h2>
    </section>
  );
}
