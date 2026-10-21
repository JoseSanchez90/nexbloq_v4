import { Globe } from "@/components/ui/globe";
import DotGrid from "@/components/DotGrid";
import LogoLoop from "@/components/LogoLoop";
import type { COBEOptions } from "cobe";
import { processSteps } from "../data/process";
import { PiPathBold } from "react-icons/pi";

const purposeLogos = [
  { src: "/tools/react.svg", title: "React" },
  { src: "/tools/nextjs.svg", title: "Next.js" },
  { src: "/tools/typescript.svg", title: "TypeScript" },
  { src: "/tools/tailwind.svg", title: "Tailwind CSS" },
  { src: "/tools/flutter.svg", title: "Flutter" },
].map(({ src, title }) => ({
  node: (
    <span className="grid size-14 place-items-center rounded-full bg-[#111] xl:size-17.5">
      <img
        src={src}
        alt=""
        className="h-8! w-8! object-contain brightness-0 invert xl:h-9! xl:w-9!"
      />
    </span>
  ),
  title,
}));

function DarkHighlightBackground() {
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <DotGrid
          dotSize={3}
          gap={20}
          baseColor="#ffffff"
          activeColor="#a3ff57"
          proximity={100}
          glow={0.3}
          opacity={0.65}
          fade={0.15}
          dpr={1.5}
          style={{}}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#101010] via-[#101010]/55 to-transparent"
        aria-hidden="true"
      />
    </>
  );
}

const limaGlobeConfig: Partial<COBEOptions> = {
  phi: -0.23,
  theta: -0.48,
  scale: 1,
  offset: [0, 0],
  dark: 1,
  diffuse: 1.2,
  mapBrightness: 8,
  baseColor: [0.3, 0.3, 0.3],
  markerColor: [0.55, 1, 0.15],
  glowColor: [1, 1, 1],
  markers: [{ location: [-12.0464, -77.0428], size: 0.08 }],
};

export function Highlights() {
  return (
    <section
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Sobre Nexbloq"
    >
      <article className="min-h-52 overflow-hidden rounded-[14px] border border-neutral-200/70 p-4 shadow-card sm:min-h-55 xl:min-h-61.25 xl:p-6 2xl:min-h-70">
        <div className="my-2 mb-4 overflow-hidden sm:my-3 sm:mb-6">
          <LogoLoop
            logos={purposeLogos}
            speed={36}
            direction="left"
            logoHeight={56}
            gap={12}
            hoverSpeed={0}
            fadeOut
            fadeOutWidth={0.08}
            ariaLabel="Tecnologías: React, Next.js, TypeScript, Tailwind CSS y Flutter"
          />
        </div>
        <h3 className="mb-3 text-xl leading-tight font-semibold tracking-tighter sm:text-2xl">
          Tecnología con propósito
        </h3>
        <p className="text-sm leading-snug xl:text-base">
          Herramientas modernas para construir soluciones útiles hoy y
          sostenibles mañana.
        </p>
      </article>
      <article className="relative isolate flex min-h-48 flex-col justify-end overflow-hidden rounded-[14px] border border-neutral-200/70 bg-[#101010] p-4 text-white shadow-card sm:min-h-55 xl:min-h-61.25 xl:p-6 2xl:min-h-70">
        <DarkHighlightBackground />
        <div className="pointer-events-none relative z-10">
          <strong className="mb-4 block text-[40px] leading-none tracking-[-.06em] xl:text-[50px]">
            100%
          </strong>
          <h3 className="mb-3 text-lg leading-tight font-semibold tracking-tighter xl:text-2xl">
            Diseño personalizado
          </h3>
          <p className="text-sm leading-snug xl:text-base">
            Cada interfaz responde a los objetivos y necesidades reales de tu
            negocio.
          </p>
        </div>
      </article>
      <article className="relative min-h-72 overflow-hidden rounded-[14px] border border-neutral-200/70 p-4 shadow-card sm:min-h-64 lg:min-h-61.25 xl:p-6 2xl:min-h-70">
        <h3 className="relative z-10 mb-3 text-lg leading-tight font-semibold tracking-tighter xl:text-2xl">
          Lima, Perú
        </h3>
        <p className="relative z-10 text-sm leading-snug xl:text-base">
          Desarrollo web desde Lima.
          <br />
          Trabajando con clientes de todo el mundo.
        </p>
        <Globe className="top-auto bottom-0 w-44 sm:w-40 lg:bottom-[-12px] 2xl:bottom-0 2xl:w-48" config={limaGlobeConfig} />
      </article>
      <article className="relative isolate flex min-h-48 flex-col justify-end overflow-hidden rounded-[14px] border border-neutral-200/70 bg-[#101010] p-4 text-white shadow-card sm:min-h-55 xl:min-h-61.25 xl:p-6 2xl:min-h-70">
        <DarkHighlightBackground />
        <div className="pointer-events-none relative z-10">
          <strong className="mb-4 block text-[40px] leading-none tracking-[-.06em] xl:text-[50px]">
            99%
          </strong>
          <h3 className="mb-3 text-lg leading-tight font-semibold tracking-tighter xl:text-2xl">
            Tasa de satisfacción
          </h3>
          <p className="text-sm leading-snug xl:text-base">
            Proyectos realizados con precisión y propósito para ofrecer
            resultados de calidad que dejan a nuestros clientes realmente
            satisfechos.
          </p>
        </div>
      </article>
      <article
        className="min-h-55 overflow-hidden rounded-[14px] border border-neutral-200/70 p-4 shadow-card xl:min-h-61.25 xl:p-6 2xl:min-h-70"
        id="proceso"
      >
        <h3 className="mb-3 flex items-center gap-2 text-lg leading-tight font-semibold tracking-tighter xl:text-2xl">
          <PiPathBold className="rounded-full bg-neutral-200 w-8 h-8 p-1.5 grid place-items-center" />
          Un proceso claro
        </h3>
        <ol className="mt-6 grid gap-2">
          {processSteps.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-2 text-sm xl:text-lg"
            >
              <span className="rounded-full bg-neutral-200 grid place-items-center w-6 h-6 text-sm">
                0{i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </article>
      <article className="relative isolate flex min-h-48 flex-col justify-end overflow-hidden rounded-[14px] border border-neutral-200/70 bg-[#101010] p-4 text-white shadow-card sm:min-h-55 xl:min-h-61.25 xl:p-6 2xl:min-h-70">
        <DarkHighlightBackground />
        <div className="pointer-events-none relative z-10">
          <strong className="mb-4 block text-[40px] leading-none tracking-[-.06em] xl:text-[50px]">
            Multi
          </strong>
          <h3 className="mb-3 text-lg leading-tight font-semibold tracking-tighter xl:text-2xl">
            Dispositivo
          </h3>
          <p className="text-sm leading-snug xl:text-base">
            Experiencias optimizadas para celulares, tablets, laptops y
            computadoras.
          </p>
        </div>
      </article>
    </section>
  );
}
