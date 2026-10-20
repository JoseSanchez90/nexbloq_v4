import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getServicePage, servicePages } from "@/features/services/service-pages";
import { pageMetadata, siteUrl, structuredData } from "@/config/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} | Nexbloq`,
    description: service.description,
    path: `/servicios/${slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  const url = `${siteUrl}/servicios/${slug}`;
  const related = service.related.map(getServicePage).filter((item) => item !== undefined);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: service.title, description: service.description, inLanguage: "es-PE", isPartOf: { "@id": `${siteUrl}/#website` } },
      { "@type": "Service", "@id": `${url}#service`, name: service.label, description: service.description, serviceType: service.label, provider: { "@id": `${siteUrl}/#organization` }, areaServed: { "@type": "Country", name: "Perú" }, url },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Servicios", item: `${siteUrl}/#servicios` },
        { "@type": "ListItem", position: 3, name: service.label, item: url },
      ] },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={structuredData(graph)} />
      <main className="mx-auto w-[calc(100%-36px)] max-w-[1000px] pb-20 sm:w-[86%] sm:pb-28">
        <div className="pt-5 sm:pt-7">
          <Link href="/#servicios" className="inline-flex items-center gap-2 rounded-xl bg-[#101010] px-4 py-3 text-sm font-medium text-white shadow-card transition-colors hover:bg-neutral-800 sm:text-base">
            <ArrowLeft className="size-4" aria-hidden="true" /> Volver a servicios
          </Link>
        </div>
        <header className="mx-auto max-w-3xl py-14 text-center sm:py-20">
          <span className="inline-flex rounded-full bg-[#101010] px-3 py-1 text-sm font-medium text-white shadow-card">{service.label}</span>
          <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.04] font-semibold tracking-[-.065em]">{service.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed tracking-normal text-neutral-600 sm:text-lg">{service.description}</p>
        </header>
        <Image src={service.image} alt={service.imageAlt} width={1600} height={900} sizes="(max-width: 1000px) 100vw, 1000px" className="aspect-video w-full rounded-[14px] object-cover shadow-card" priority />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <section className="rounded-[14px] border border-neutral-200/70 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Qué resolvemos</h2>
            <p className="mt-4 leading-relaxed tracking-normal text-neutral-600">{service.lead}</p>
          </section>
          <section className="rounded-[14px] border border-neutral-200/70 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Cuándo puede ayudarte</h2>
            <p className="mt-4 leading-relaxed tracking-normal text-neutral-600">{service.usefulFor}</p>
          </section>
        </div>
        <section className="mt-4 rounded-[14px] border border-neutral-200/70 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Qué podemos trabajar</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{service.scope.map((item) => <li key={item} className="flex gap-3 leading-relaxed tracking-normal text-neutral-600"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#101010]" />{item}</li>)}</ul>
        </section>
        <section className="mt-4 rounded-[14px] border border-neutral-200/70 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Cómo trabajamos</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">{service.process.map((item, index) => <li key={item} className="leading-relaxed tracking-normal text-neutral-600"><span className="mb-2 block text-sm font-semibold text-[#111]">0{index + 1}</span>{item}</li>)}</ol>
        </section>
        <section className="mt-4 rounded-[14px] bg-[#101010] p-6 text-white shadow-card sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Conversemos sobre tu proyecto</h2>
          <p className="mt-3 max-w-2xl leading-relaxed tracking-normal text-neutral-300">Cuéntanos qué necesitas y revisaremos contigo el alcance más adecuado para tu idea o negocio.</p>
          <Link href="/#contacto" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-[#111] transition-colors hover:bg-neutral-200">Ir a contacto <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </section>
        <nav aria-label="Servicios relacionados" className="mt-10">
          <h2 className="text-xl font-semibold">También puede interesarte</h2>
          <div className="mt-4 flex flex-wrap gap-3">{related.map((item) => <Link key={item.slug} href={`/servicios/${item.slug}`} className="rounded-full border border-neutral-200 bg-white px-4 py-2 shadow-card transition-colors hover:bg-neutral-100">{item.label}</Link>)}</div>
        </nav>
      </main>
    </>
  );
}
