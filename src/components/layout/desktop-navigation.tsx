"use client";

import { LayoutGroup, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { StatusDot } from "@/components/ui/status-dot";
import { navigation } from "@/config/site";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useActiveSection } from "./use-active-section";

const indicatorTransition = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
};

function ActiveIndicator({ inset = false }: { inset?: boolean }) {
  return (
    <motion.span
      layoutId="header-active-indicator"
      transition={indicatorTransition}
      className={`pointer-events-none absolute rounded-[11px] bg-[#111] ${inset ? "inset-1.25" : "inset-0.5"}`}
      aria-hidden="true"
    />
  );
}

export function DesktopNavigation({
  initialSection = "inicio",
}: {
  initialSection?: string;
}) {
  const lenis = useLenis();
  const { activeSection, setActiveSection } = useActiveSection(initialSection);

  const selectSection = (id: string) => {
    setActiveSection(id);
    scrollToSection(id, lenis);
  };

  return (
    <LayoutGroup id="header-navigation">
      <nav
        className="hidden h-11.5 items-center rounded-2xl border border-neutral-100 bg-white p-0.5 shadow-[0_10px_28px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.07)] lg:absolute lg:left-1/2 lg:top-7 lg:flex lg:-translate-x-1/2 xl:shadow-[0_10px_28px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)]"
        aria-label="Navegación principal"
      >
        {navigation.map(([label, id]) => (
          <a
            key={id}
            href={`/#${id}`}
            className={`relative isolate flex h-10 items-center justify-center whitespace-nowrap rounded-[11px] px-2.5 text-[17px] cursor-pointer transition-colors duration-200 ${activeSection === id ? "" : "hover:bg-black/10"}`}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              selectSection(id);
            }}
          >
            {activeSection === id && <ActiveIndicator />}
            <span
              className={`relative z-10 ${activeSection === id ? "text-white" : "text-[#111]"}`}
            >
              {label}
            </span>
          </a>
        ))}
      </nav>
      <a
        href="/#contacto"
        className={`relative isolate hidden h-11.5 items-center gap-2 whitespace-nowrap rounded-2xl border border-neutral-100 bg-white px-3 text-base shadow-[0_10px_28px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.07)] lg:flex xl:shadow-[0_10px_28px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] cursor-pointer transition-colors duration-200 ${activeSection === "contacto" ? "" : "hover:bg-black/10"}`}
        aria-current={activeSection === "contacto" ? "location" : undefined}
        onClick={(event) => {
          event.preventDefault();
          selectSection("contacto");
        }}
      >
        {activeSection === "contacto" && <ActiveIndicator inset />}
        <span className="relative z-10 flex items-center gap-2">
          <StatusDot />
          <span
            className={
              activeSection === "contacto" ? "text-white" : "text-[#111]"
            }
          >
            Hablemos
          </span>
        </span>
      </a>
    </LayoutGroup>
  );
}
