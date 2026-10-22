import { StatusDot } from "@/components/ui/status-dot";
import MetallicPaint from "@/components/MetallicPaint";
import { ContactModalTrigger } from "../components/contact-modal-trigger";
import { Reveal } from "@/components/ui/reveal";

export function Contact() {
  return (
    <section
      className="relative mt-28 grid items-center gap-8 overflow-hidden rounded-[14px] border border-neutral-200/70 bg-[#101010] p-7 text-white shadow-card sm:mt-44 sm:grid-cols-[2fr_1fr] sm:p-10 xl:mt-60 xl:p-10"
      id="contacto"
    >
      <Reveal className="relative z-10">
        <h2 className="flex items-center gap-3 text-2xl leading-tight font-semibold">
          <StatusDot className="contact-pulse-dot" /> Hablemos de tu proyecto
        </h2>
        <p className="my-5 text-lg leading-tight">
          Tu negocio merece una web a su altura.
          <br />
          Construyamos algo útil, claro y hecho para ti.
        </p>
        <ContactModalTrigger />
      </Reveal>
      <div
        className="pointer-events-none absolute -top-4 -right-8 h-44 w-36 opacity-35 sm:relative sm:top-auto sm:right-auto sm:mx-auto sm:h-52 sm:w-44 sm:opacity-100 xl:h-60 xl:w-52"
        aria-hidden="true"
      >
        <MetallicPaint
          imageSrc="/images/nexbloq-metallic-logo.png"
          color="#e8e8e8"
          backgroundColor="transparent"
          scale={0.9}
          speed={0.7}
          mouseTilt={0.3}
          className="relative"
        />
      </div>
    </section>
  );
}
