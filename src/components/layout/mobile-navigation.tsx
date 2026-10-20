"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { navigation } from "@/config/site";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useActiveSection } from "./use-active-section";

export function MobileNavigation() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const { activeSection, setActiveSection } = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const closeOnScroll = () => setOpen(false);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="grid size-10 place-items-center rounded-xl border border-neutral-100 bg-white shadow-card"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen(current => !current)}
      >
        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>
      {open && (
        <nav
          id="menu-movil"
          className="absolute right-0 top-full z-30 mt-3 w-56 rounded-2xl border border-neutral-100 bg-white p-2 shadow-card"
          aria-label="Navegación móvil"
        >
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`/#${id}`}
              className={`block w-full rounded-xl px-4 py-3 text-left text-sm hover:bg-neutral-100 focus-visible:bg-neutral-100 ${activeSection === id ? "bg-[#111] text-white hover:bg-[#111]" : "text-neutral-900"}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setOpen(false);
                setActiveSection(id);
                scrollToSection(id, lenis);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
