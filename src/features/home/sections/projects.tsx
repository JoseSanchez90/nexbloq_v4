"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import {
  PiMinusCircle,
  PiPlusCircle,
  PiProjectorScreenChart,
} from "react-icons/pi";

export function Projects() {
  const initiallyVisible = 2;
  const [showAll, setShowAll] = useState(false);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  return (
    <Section id="proyectos">
      <SectionHeading
        tag="Proyectos"
        icon={<PiProjectorScreenChart className="size-5" aria-hidden="true" />}
        title="Ideas hechas realidad"
        text="Sitios y sistemas creados para comunicar mejor y organizar procesos."
      />
      <div id="project-list" className="grid gap-3">
        {projects.slice(0, initiallyVisible).map((project, index) => (
          <Reveal key={project.title} delay={index * 0.08} className="min-w-0">
            <ProjectCard project={project} />
          </Reveal>
        ))}
        <div
          id="additional-projects"
          className="contents"
          aria-hidden={!showAll}
          inert={!showAll}
        >
          <AnimatePresence
            initial={false}
            onExitComplete={() => lenis?.resize()}
          >
            {showAll &&
              projects.slice(initiallyVisible).map((project) => (
                <motion.div
                  key={project.title}
                  data-extra-project
                  className="min-w-0 overflow-hidden"
                  initial={
                    reduceMotion ? false : { height: 0, opacity: 0, y: 12 }
                  }
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: 12 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                  }
                  onAnimationComplete={() => lenis?.resize()}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
      {projects.length > initiallyVisible && (
        <Reveal className="mt-7 text-center">
          <button
            type="button"
            aria-controls="additional-projects"
            aria-expanded={showAll}
            onClick={(event) => {
              if (showAll) {
                const extraCards = Array.from(
                  document.querySelectorAll<HTMLElement>(
                    "[data-extra-project]",
                  ),
                );
                const extraHeight = extraCards.reduce(
                  (height, card) =>
                    height + card.getBoundingClientRect().height + 12,
                  0,
                );
                const buttonTop =
                  event.currentTarget.getBoundingClientRect().top;
                const targetY = Math.max(
                  0,
                  window.scrollY +
                    buttonTop -
                    extraHeight -
                    window.innerHeight * 0.65,
                );

                if (lenis) {
                  lenis.scrollTo(targetY, {
                    lerp: 0,
                    duration: 0.42,
                    immediate: Boolean(reduceMotion),
                  });
                } else {
                  window.scrollTo({
                    top: targetY,
                    behavior: reduceMotion ? "auto" : "smooth",
                  });
                }
              }
              setShowAll((current) => !current);
            }}
            className="group inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#111] px-4 py-2.5 text-base leading-tight text-white shadow-md transition-colors duration-300 hover:bg-gray-800"
          >
            {showAll ? (
              <div className="flex items-center gap-2 transition-all duration-300">
                Ver menos
                <PiMinusCircle className="size-5 transition-all duration-300 group-hover:rotate-180" />
              </div>
            ) : (
              <div className="flex items-center gap-2 transition-all duration-300">
                Ver más
                <PiPlusCircle className="size-5 transition-all duration-300 group-hover:rotate-180" />
              </div>
            )}
          </button>
        </Reveal>
      )}
    </Section>
  );
}
