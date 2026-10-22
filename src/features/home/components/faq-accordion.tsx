"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TbPointFilled } from "react-icons/tb";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { faqs } from "../data/faqs";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const questionButtons = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <Card as="div">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <div
            key={question}
            className={cn(
              "border-t border-neutral-100 transition-colors duration-300 first:border-t-0 motion-reduce:transition-none",
              isOpen ? "bg-[#101010] text-white" : "bg-white text-[#111]",
            )}
          >
            <h3>
              <button
                type="button"
                ref={(button) => {
                  questionButtons.current[index] = button;
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-5 p-4 text-left text-base sm:text-2xl"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="flex items-center gap-2">
                  <TbPointFilled
                    className="size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{question}</span>
                </span>
                <IoArrowDownCircleOutline
                  className={cn(
                    "size-6 shrink-0 transition-transform duration-300 motion-reduce:transition-none",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <motion.div
              id={answerId}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
              aria-hidden={!isOpen}
            >
              <button
                type="button"
                className="block w-full cursor-pointer px-7 pb-5 text-left text-base leading-relaxed text-white/80 sm:text-lg"
                tabIndex={isOpen ? 0 : -1}
                aria-label={`Cerrar respuesta: ${question}`}
                onClick={() => {
                  questionButtons.current[index]?.focus();
                  setOpenIndex(null);
                }}
              >
                {answer}
              </button>
            </motion.div>
          </div>
        );
      })}
    </Card>
  );
}
