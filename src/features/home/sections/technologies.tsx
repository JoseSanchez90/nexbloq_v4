import LogoLoop from "@/components/LogoLoop";

const logos = [
  { src: "/tools/nextjs.svg", alt: "Next.js", title: "Next.js" },
  { src: "/tools/react.svg", alt: "React", title: "React" },
  { src: "/tools/flutter.svg", alt: "Flutter", title: "Flutter" },
  { src: "/tools/prisma.svg", alt: "Prisma", title: "Prisma" },
  { src: "/tools/github.svg", alt: "GitHub", title: "GitHub" },
  { src: "/tools/typescript.svg", alt: "TypeScript", title: "TypeScript" },
  { src: "/tools/supabase.svg", alt: "Supabase", title: "Supabase" },
  { src: "/tools/vercel.svg", alt: "Vercel", title: "Vercel" },
  { src: "/tools/postgresql.svg", alt: "PostgreSQL", title: "PostgreSQL" },
];

export function Technologies() {
  return (
    <div className="relative flex h-28 items-center overflow-hidden sm:h-32">
      <LogoLoop
        logos={logos}
        speed={80}
        direction="left"
        logoHeight={60}
        gap={56}
        hoverSpeed={0}
        scaleOnHover
        labels="inline"
        fadeOut
        fadeOutWidth={0.12}
        intro
        ariaLabel="Tecnologías utilizadas"
        className="text-neutral-400 [&_img]:opacity-45"
      />
    </div>
  );
}
