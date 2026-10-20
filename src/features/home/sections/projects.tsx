"use client";

import { useState } from "react";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PiProjectorScreenChart } from "react-icons/pi";

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <Section id="proyectos">
      <SectionHeading
        tag="Proyectos"
        icon={<PiProjectorScreenChart className="size-5" aria-hidden="true" />}
        title="Ideas hechas realidad"
        text="Sitios y sistemas creados para comunicar mejor y organizar procesos."
      />
      <div id="project-list" className="grid gap-3 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
      {projects.length > 3 && (
        <div className="mt-7 text-center">
          <button
            type="button"
            aria-controls="project-list"
            aria-expanded={showAll}
            onClick={() => setShowAll((current) => !current)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#111] px-4 py-2.5 text-base leading-tight text-white shadow-md transition-colors duration-300 hover:bg-gray-800"
          >
            {showAll ? "Ver menos" : "Ver más"}
          </button>
        </div>
      )}
    </Section>
  );
}
