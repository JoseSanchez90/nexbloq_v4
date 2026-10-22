"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { useCenterReveal } from "@/components/ui/reveal";

const itemReveal = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
  },
};

type SectionHeadingProps = {
  tag: string;
  icon?: ReactNode;
  title: string;
  text: string;
  className?: string;
  tagClassName?: string;
  titleClassName?: string;
  textClassName?: string;
};

export function SectionHeading({
  tag,
  icon,
  title,
  text,
  className,
  tagClassName,
  titleClassName,
  textClassName,
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const { ref, visible } = useCenterReveal<HTMLElement>();

  return (
    <motion.header
      ref={ref}
      className={cn("mb-8 text-center sm:mb-12", className)}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion || visible ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
    >
      <motion.span
        data-reveal-item
        variants={reduceMotion ? undefined : itemReveal}
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full bg-[#3a37ff] px-3 py-1 text-base font-medium tracking-tight text-white shadow-card",
          tagClassName,
        )}
      >
        {icon}
        {tag}
      </motion.span>
      <motion.h2
        data-reveal-item
        variants={reduceMotion ? undefined : itemReveal}
        className={cn(
          "text-[34px] leading-[1.05] font-semibold tracking-[-.06em] sm:text-[42px] xl:text-[3.35vw] 2xl:text-[52px]",
          titleClassName,
        )}
      >
        {title}
      </motion.h2>
      <motion.p
        data-reveal-item
        variants={reduceMotion ? undefined : itemReveal}
        className={cn(
          "mx-auto mt-3 max-w-[90%] text-xs leading-relaxed sm:text-lg",
          textClassName,
        )}
      >
        {text}
      </motion.p>
    </motion.header>
  );
}
