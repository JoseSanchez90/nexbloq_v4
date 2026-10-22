import Orb from "@/components/Orb";
import { Reveal } from "@/components/ui/reveal";
import { Sculpture } from "../components/sculpture";

export function Hero() {
  return (
    <section
      className="relative isolate mx-auto flex min-h-svh w-full flex-col items-center justify-center gap-20 sm:flex-row sm:justify-between sm:gap-6 lg:w-[80vw] lg:max-w-325"
      id="inicio"
      aria-label="Nexbloq, diseño y desarrollo web"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[min(182vw,1170px)] w-[min(182vw,1170px)] -translate-x-1/2 -translate-y-1/2 sm:h-[min(117vw,1170px)] sm:w-[min(117vw,1170px)]"
      >
        <Orb
          colors={["#101499", "#3b82f6", "#6366f1"]}
          backgroundColor="#000000"
          opacity={1}
          size={8 / 14}
          dpr={undefined}
          style={undefined}
        />
      </div>
      <Reveal when="load" from="top" delay={0.08} duration={0.55} distance={10} className="relative z-10">
        <h1 className="text-center text-[12vw] leading-[.94] font-bold tracking-[-.075em] text-black sm:text-left sm:text-[10.5vw] lg:text-[8.4vw] xl:text-[6.5vw] 2xl:text-[112px]">
          DISEÑO
          <br />
          DESARROLLO
          <br />
          WEB & MÓVIL
        </h1>
      </Reveal>
      <Reveal when="load" from="top" delay={0.16} duration={0.55} distance={10} className="relative z-10 grid h-52 w-[70%] shrink-0 place-items-center sm:h-125 sm:w-[48%] xl:h-150 2xl:h-180">
        <Sculpture />
      </Reveal>
    </section>
  );
}
