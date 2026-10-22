import type { Project } from "../data/projects";
import { FiGlobe } from "react-icons/fi";
import { ProjectGallery } from "./project-gallery";

export function ProjectCard({
  project,
  showGallery = true,
}: {
  project: Project;
  showGallery?: boolean;
}) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-neutral-200/70 p-3 shadow-card transition-colors duration-300 hover:border-neutral-300">
      <header className="mb-2 grid gap-4 border-b border-neutral-200/70 px-1 pt-1 pb-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_auto]">
        <h3 className="text-2xl leading-tight font-medium tracking-[-.06em] xl:text-[27px]">
          {project.title}
        </h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-relaxed text-neutral-500 sm:col-span-2 sm:col-start-1 sm:row-start-2 xl:col-span-1 xl:col-start-2 xl:row-start-1">
          {project.details.map(({ label, icon: Icon }) => (
            <li className="flex items-center gap-2" key={label}>
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="font-semibold">{label}</span>
            </li>
          ))}
        </ul>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demostración de ${project.title} en una pestaña nueva`}
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#111] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:col-start-2 sm:row-start-1 sm:justify-self-end xl:col-start-3"
          >
            <FiGlobe aria-hidden="true" className="size-4" />
            Demostración
          </a>
        )}
      </header>
      {showGallery && (
        <ProjectGallery
          project={project}
          className="-mx-3 mt-2 mb-1 w-[calc(100%+24px)] shrink-0 xl:aspect-[2.1]"
        />
      )}
    </article>
  );
}
