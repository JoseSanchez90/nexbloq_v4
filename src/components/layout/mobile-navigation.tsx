"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navigation } from "@/config/site";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useActiveSection } from "./use-active-section";

export function MobileNavigation() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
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
        className="relative grid size-10 place-items-center rounded-xl border border-neutral-100 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.07)] transition-colors duration-200 hover:bg-black/10"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen(current => !current)}
      >
        <motion.span
          className="absolute inset-0 grid place-items-center"
          aria-hidden="true"
          initial={false}
          animate={{ opacity: open ? 0 : 1, rotate: open ? 90 : 0, scale: open ? 0.7 : 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
        >
          <Menu size={18} />
        </motion.span>
        <motion.span
          className="absolute inset-0 grid place-items-center"
          aria-hidden="true"
          initial={false}
          animate={{ opacity: open ? 1 : 0, rotate: open ? 0 : -90, scale: open ? 1 : 0.7 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
        >
          <X size={18} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-movil"
            className="absolute right-0 top-full z-30 mt-3 w-56 origin-top-right rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_10px_28px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.07)]"
            aria-label="Navegación móvil"
            initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition-colors duration-200 ${activeSection === id ? "bg-[#111] text-white" : "text-neutral-900 hover:bg-black/10 focus-visible:bg-black/10"}`}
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
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
