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
  const [showAll, setShowAll] = useState(false);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const groups = Array.from(
    { length: Math.ceil(projects.length / 3) },
    (_, index) => projects.slice(index * 3, index * 3 + 3),
  );
  const renderGroup = (group: typeof projects, groupIndex: number) => (
    <div key={group[0].title} className="grid gap-3 sm:grid-cols-2">
      {group.map((project, index) => (
        <ProjectCard
          key={project.title}
          project={project}
          featured={index === 0}
          className={
            index === 0
              ? [
                  group.length < 3 ? "sm:row-span-1" : "",
                  group.length === 1 ? "sm:col-span-2" : "",
                  group.length > 1 && groupIndex % 2 === 1
                    ? "sm:col-start-2 sm:row-start-1"
                    : "",
                ].join(" ")
              : undefined
          }
        />
      ))}
    </div>
  );

  return (
    <Section id="proyectos">
      <SectionHeading
        tag="Proyectos"
        icon={<PiProjectorScreenChart className="size-5" aria-hidden="true" />}
        title="Ideas hechas realidad"
        text="Sitios y sistemas creados para comunicar mejor y organizar procesos."
      />
      <div id="project-list">
        {groups[0] && renderGroup(groups[0], 0)}
        {groups.length > 1 && (
          <motion.div
            id="additional-projects"
            initial={false}
            animate={{
              height: showAll ? "auto" : 0,
              opacity: showAll ? 1 : 0,
              y: showAll ? 0 : 12,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
            }
            onAnimationComplete={() => lenis?.resize()}
            className="overflow-hidden"
            aria-hidden={!showAll}
            inert={!showAll}
          >
            <div className="space-y-3 pt-3 pb-1">
              {groups
                .slice(1)
                .map((group, index) => renderGroup(group, index + 1))}
            </div>
          </motion.div>
        )}
      </div>
      {projects.length > 3 && (
        <div className="mt-7 text-center">
          <button
            type="button"
            aria-controls="additional-projects"
            aria-expanded={showAll}
            onClick={(event) => {
              if (showAll) {
                const extraHeight =
                  document
                    .getElementById("additional-projects")
                    ?.getBoundingClientRect().height ?? 0;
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
        </div>
      )}
    </Section>
  );
}
