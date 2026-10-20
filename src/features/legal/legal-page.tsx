import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type LegalPageProps = {
  title: string;
  description: string;
  sections: readonly { title: string; content: string }[];
};

function SectionContent({ content }: { content: string }) {
  return (
    <div className="space-y-4 text-sm leading-7 tracking-normal text-neutral-600 sm:text-base sm:leading-8">
      {content.split("\n\n").map((block, index) => {
        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("• "))) {
          return (
            <ul key={index} className="space-y-1.5 pl-5">
              {lines.map((line) => (
                <li key={line} className="list-disc pl-1 marker:text-[#111]">
                  {line.slice(2)}
                </li>
              ))}
            </ul>
          );
        }
        return <p key={index} className="whitespace-pre-line">{block}</p>;
      })}
    </div>
  );
}

export function LegalPage({ title, description, sections }: LegalPageProps) {
  return (
    <main className="mx-auto w-[calc(100%-36px)] max-w-[1000px] pb-20 sm:w-[86%] sm:pb-28">
      <div className="pt-5 sm:pt-7">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#101010] px-4 py-3 text-sm font-medium text-white shadow-card transition-colors hover:bg-neutral-800 sm:text-base"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver a inicio
        </Link>
      </div>

      <header className="mx-auto max-w-3xl py-16 text-center sm:py-24">
        <span className="inline-flex rounded-full bg-[#101010] px-3 py-1 text-sm font-medium text-white shadow-card">
          Información legal
        </span>
        <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.04] font-semibold tracking-[-.065em] text-[#111]">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed tracking-normal text-neutral-600 sm:text-lg">
          {description}
        </p>
        <p className="mt-5 text-sm tracking-normal text-neutral-500">
          Última actualización: 25/05/2026
        </p>
      </header>

      <div className="space-y-4 sm:space-y-5">
        {sections.map((section, index) => (
          <section
            key={section.title}
            className="rounded-[14px] border border-neutral-200/70 bg-white p-5 shadow-card sm:p-8"
            aria-labelledby={`legal-section-${index + 1}`}
          >
            <div className="mb-5 flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#101010] text-sm font-semibold text-white sm:size-11">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2
                id={`legal-section-${index + 1}`}
                className="pt-1 text-xl leading-tight font-semibold tracking-[-.045em] text-[#111] sm:text-2xl"
              >
                {section.title.replace(/^\d+\.\s*/, "")}
              </h2>
            </div>
            <SectionContent content={section.content} />
          </section>
        ))}
      </div>
    </main>
  );
}
