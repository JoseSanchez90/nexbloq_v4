import { Globe } from "@/components/ui/globe";
import DotGrid from "@/components/DotGrid";
import TextLoop from "@/components/TextLoop";
import type { COBEOptions } from "cobe";
import { processSteps } from "../data/process";
import { PiPathBold } from "react-icons/pi";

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
  dark: 6,
  diffuse: 1.2,
  mapBrightness: 8,
  baseColor: [0.3, 0.3, 0.3],
  markerColor: [0, 1, 0],
  glowColor: [1, 1, 1],
  markers: [{ location: [-12.0464, -77.0428], size: 0.14, color: [0, 1, 0] }],
};

export function Highlights() {
  return (
    <section
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Sobre Nexbloq"
    >
      <article className="min-h-52 overflow-hidden rounded-[14px] border border-neutral-200/70 p-4 shadow-card sm:min-h-55 xl:min-h-61.25 xl:p-6 2xl:min-h-70">
        <div className="relative -mx-4 my-2 mb-4 h-20 overflow-hidden min-[400px]:max-sm:h-28 sm:my-3 sm:mb-6 xl:-mx-6">
          <TextLoop
            text="Nexbloq Studio"
            shape="line"
            speed={120}
            direction="forward"
            fontSize={100}
            fontWeight={800}
            letterSpacing={-2}
            ribbonColor="#b8a6ff"
            ribbonWidth={130}
            color="#120f17"
            cross
            crossColor="#5227ff"
            crossAngle={16}
            edgeFade={0}
            pauseOnHover={false}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "max(320px, 100%)",
              transform: "translate(-50%, -50%)",
            }}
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
        <svg aria-hidden="true" className="absolute size-0">
          <filter id="lima-globe-colors" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="3.39 -2.5 0 0 0.11  0 0.69 0 0 0.31  0 -3 3.15 0 0.85  0 0 0 1 0"
            />
          </filter>
        </svg>
        <Globe
          className="top-auto bottom-0 w-44 after:pointer-events-none after:absolute after:inset-[10%] after:rounded-full after:bg-[radial-gradient(circle_at_35%_30%,#93c5fd_0%,#2563eb_55%,#1e3a8a_100%)] after:mix-blend-soft-light after:content-[''] sm:w-40 lg:-bottom-26 lg:w-52 2xl:-bottom-28 2xl:w-62"
          config={limaGlobeConfig}
          canvasFilter="lima-globe-colors"
        />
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
