"use client";

import { useLenis } from "lenis/react";
import { footerNavigation } from "@/config/site";
import { scrollToSection } from "@/lib/scroll-to-section";

export function FooterNavigation() {
  const lenis = useLenis();

  return (
    <nav className="mt-3 flex gap-1.5 sm:gap-3" aria-label="Navegación al pie">
      {footerNavigation.map(([label, id]) => (
        <a
          href={`/#${id}`}
          className="flex-1 rounded-full bg-white p-1 text-center text-[10px] text-[#111] shadow-[0_0_10px_#ffffff30] hover:bg-neutral-200 sm:text-base"
          key={id}
          onClick={(event) => { event.preventDefault(); scrollToSection(id, lenis); }}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
