"use client";

import { StatusDot } from "@/components/ui/status-dot";
import { useLenis } from "lenis/react";
import { scrollToSection } from "@/lib/scroll-to-section";

export function ContactButton() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      className="flex h-11.5 items-center gap-2 whitespace-nowrap rounded-2xl border border-neutral-100 bg-white px-3 text-base shadow-card transition-colors hover:bg-neutral-50"
      onClick={() => scrollToSection("contacto", lenis)}
    >
      <StatusDot /> Hablemos
    </button>
  );
}
