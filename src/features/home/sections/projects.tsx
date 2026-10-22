"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  PiMinusCircle,
  PiPlusCircle,
  PiProjectorScreenChart,
} from "react-icons/pi";

export function Projects() {
  const initiallyVisible = 2;
  const [showAll, setShowAll] = useState(false);
  const [extraGalleriesMounted, setExtraGalleriesMounted] = useState(false);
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
        {projects.slice(0, initiallyVisible).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
        <div
          id="additional-projects"
          className="contents"
          aria-hidden={!showAll}
          inert={!showAll}
        >
          {projects.slice(initiallyVisible).map((project, index, extraProjects) => (
            <motion.div
              key={project.title}
              data-extra-project
              className="min-w-0 overflow-hidden"
              initial={false}
              animate={
                showAll
                  ? { height: "auto", opacity: 1, y: 0 }
                  : { height: 0, opacity: 0, y: 12 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={() => {
                lenis?.resize();
                if (!showAll && index === extraProjects.length - 1) {
                  setExtraGalleriesMounted(false);
                }
              }}
            >
              <ProjectCard project={project} showGallery={extraGalleriesMounted} />
            </motion.div>
          ))}
        </div>
      </div>
      {projects.length > initiallyVisible && (
        <div className="mt-7 text-center">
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
              if (!showAll) setExtraGalleriesMounted(true);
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
        </div>
      )}
    </Section>
  );
}
