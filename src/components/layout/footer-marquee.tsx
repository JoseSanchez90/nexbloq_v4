"use client";

import { motion } from "motion/react";

export function FooterMarquee() {
  return (
    <div
      className="overflow-hidden border-y border-white text-4xl leading-tight font-semibold tracking-[-.04em] whitespace-nowrap sm:text-6xl"
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <div className="flex shrink-0 items-center gap-8 pr-8" key={copy}>
            <span>DISEÑO DESARROLLO NEXBLOQ STUDIO</span>
            <span>DISEÑO DESARROLLO NEXBLOQ STUDIO</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
