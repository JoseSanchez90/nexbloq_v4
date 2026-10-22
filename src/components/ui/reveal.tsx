"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealTiming = "load" | "visible";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  from?: "top" | "bottom";
  when?: RevealTiming;
};

// Start the fade when the element reaches roughly the middle of the viewport.
export function useCenterReveal<T extends HTMLElement>(when: RevealTiming = "visible") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (when === "load") return;

    const element = ref.current;
    if (!element || !window.IntersectionObserver) {
      setInView(true);
      return;
    }

    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          setInView(true);
          observer?.disconnect();
          window.removeEventListener("resize", observe);
        },
        {
          rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.48)}px 0px`,
          threshold: 0,
        },
      );
      observer.observe(element);
    };

    observe();
    window.addEventListener("resize", observe);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [when]);

  return { ref, visible: when === "load" || inView };
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.48,
  distance = 0,
  from = "bottom",
  when = "visible",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const { ref, visible } = useCenterReveal<HTMLDivElement>(when);
  const hidden = { opacity: 0, y: from === "top" ? -distance : distance };
  const shown = { opacity: 1, y: 0 };

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={reduceMotion || visible ? shown : hidden}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
