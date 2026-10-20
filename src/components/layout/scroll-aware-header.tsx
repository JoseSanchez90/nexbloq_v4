"use client";

import { useEffect, useState, type ReactNode } from "react";

export function ScrollAwareHeader({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let distance = 0;

    const onScroll = () => {
      const scrollY = Math.max(window.scrollY, 0);
      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;

      if (scrollY <= 80) {
        distance = 0;
        setVisible(true);
        return;
      }

      if (Math.abs(delta) < 1) return;

      if (Math.sign(delta) !== Math.sign(distance)) distance = 0;
      distance += delta;

      if (Math.abs(distance) >= 12) {
        setVisible(distance < 0);
        distance = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-transform duration-300 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0" : "-translate-y-full pointer-events-none focus-within:translate-y-0 focus-within:pointer-events-auto"
      }`}
    >
      {children}
    </div>
  );
}
