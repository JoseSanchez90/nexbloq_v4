"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  children: string;
  className?: string;
  mutedClassName?: string;
  revealedClassName?: string;
};

function Word({
  children,
  progress,
  start,
  end,
  reduceMotion,
  mutedClassName,
  revealedClassName,
}: {
  children: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduceMotion: boolean | null;
  mutedClassName?: string;
  revealedClassName?: string;
}) {
  const maskImage = useTransform(progress, (value) => {
    const position = Math.max(0, Math.min(1, (value - start) / (end - start)));
    const edge = position * 135;
    return `linear-gradient(90deg, #000 ${edge - 35}%, transparent ${edge}%)`;
  });

  return (
    <span className={cn("relative inline-block text-[#e4e4e4]", mutedClassName)}>
      {children}
      <motion.span
        aria-hidden="true"
        className={cn("absolute inset-0 text-[#111]", revealedClassName)}
        style={reduceMotion ? undefined : { maskImage, WebkitMaskImage: maskImage }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function TextReveal({ children, className, mutedClassName, revealedClassName }: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.2"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.6,
  });
  const words = children.trim().split(/\s+/);
  const totalLength = words.reduce((length, word) => length + word.length + 1, -1);
  let characterOffset = 0;

  return (
    <span ref={ref} className={className}>
      {words.map((word, index) => {
        const start = characterOffset / totalLength;
        characterOffset += word.length + 1;
        const end = Math.min(characterOffset / totalLength, 1);

        return (
          <Fragment key={`${word}-${index}`}>
            <Word
              progress={smoothProgress}
              start={start}
              end={end}
              reduceMotion={reduceMotion}
              mutedClassName={mutedClassName}
              revealedClassName={revealedClassName}
            >
              {word}
            </Word>{" "}
          </Fragment>
        );
      })}
    </span>
  );
}
