import { StatusDot } from "@/components/ui/status-dot";
import MetallicPaint from "@/components/MetallicPaint";
import { ContactModalTrigger } from "../components/contact-modal-trigger";

export function Contact() {
  return (
    <section
      className="relative mt-28 grid items-center gap-5 overflow-hidden rounded-[14px] border border-neutral-200/70 bg-[#101010] p-7 text-white shadow-card sm:mt-44 sm:p-10 lg:landscape:grid-cols-[2fr_1fr] lg:landscape:gap-8 xl:mt-60 xl:grid-cols-[2fr_1fr] xl:gap-8 xl:p-10"
      id="contacto"
    >
      <div
        className="pointer-events-none relative mx-auto h-28 w-24 sm:h-36 sm:w-28 lg:landscape:order-2 lg:landscape:h-52 lg:landscape:w-44 xl:order-2 xl:h-60 xl:w-52"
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
      <div className="relative z-10 lg:landscape:order-1 xl:order-1">
        <h2 className="flex items-center gap-3 text-xl xl:text-2xl leading-tight font-semibold">
          <StatusDot className="contact-pulse-dot" /> Hablemos de tu proyecto
        </h2>
        <p className="my-5 text-base xl:text-lg leading-tight">
          Tu negocio merece una web a su altura.
          <br />
          Construyamos algo útil, claro y hecho para ti.
        </p>
        <ContactModalTrigger />
      </div>
    </section>
  );
}
