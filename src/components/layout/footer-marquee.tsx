"use client";

import { motion } from "motion/react";
import { BiSolidGame } from "react-icons/bi";

const edgeFade = "linear-gradient(to right, transparent, black 12%, black 88%, transparent)";

export function FooterMarquee() {
  return (
    <div
      className="overflow-hidden border-y border-white text-4xl leading-tight font-semibold tracking-[-.04em] whitespace-nowrap sm:text-6xl"
      aria-hidden="true"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <div className="flex shrink-0 items-center" key={copy}>
            {[0, 1].map((item) => (
              <div className="flex shrink-0 items-center" key={item}>
                <span>DISEÑO DESARROLLO NEXBLOQ STUDIO</span>
                <BiSolidGame className="mx-4 size-8 shrink-0 sm:mx-7 sm:size-16" style={{ transform: "scaleX(-1)" }} />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
