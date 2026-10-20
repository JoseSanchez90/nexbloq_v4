"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/config/site";

const sectionIds = [...navigation.map(([, id]) => id), "contacto"];

export function useActiveSection(initialSection = "inicio") {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const referenceY = window.innerHeight * 0.5;
      let currentSection = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const heading = section.querySelector(":scope > header") ?? section;
        if (heading.getBoundingClientRect().top <= referenceY) {
          currentSection = id;
        }
      }

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return { activeSection, setActiveSection };
}
