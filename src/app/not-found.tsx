import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-[calc(100%-36px)] max-w-[1000px] flex-col items-center justify-center text-center">
      <span className="rounded-full bg-[#101010] px-3 py-1 text-sm text-white shadow-card">Error 404</span>
      <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] leading-tight font-semibold tracking-[-.06em]">Página no encontrada</h1>
      <p className="mt-4 max-w-lg text-neutral-600">La dirección que buscas no existe. Vuelve al inicio para explorar los servicios y proyectos de Nexbloq.</p>
      <Link href="/" className="mt-7 rounded-xl bg-[#101010] px-5 py-3 text-white shadow-card transition-colors hover:bg-neutral-800">Volver a inicio</Link>
    </main>
  );
}
