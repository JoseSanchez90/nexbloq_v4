"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { navigation } from "@/config/site";
import { scrollToSection } from "@/lib/scroll-to-section";

export function InitialSectionScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || !window.location.hash) return;

    const id = decodeURIComponent(window.location.hash.slice(1));
    if (
      !(navigation.some(([, sectionId]) => sectionId === id) || id === "contacto") ||
      !document.getElementById(id)
    ) return;

    const frame = requestAnimationFrame(() => scrollToSection(id, lenis, true));
    return () => cancelAnimationFrame(frame);
  }, [lenis]);

  return null;
}
