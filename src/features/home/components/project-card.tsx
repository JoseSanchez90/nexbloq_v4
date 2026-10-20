import type { Project } from "../data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "listing";
  className?: string;
  titleClassName?: string;
  detailsClassName?: string;
  detailIconClassName?: string;
};

export function ProjectCard({
  project,
  variant = "featured",
  className,
  titleClassName,
  detailsClassName,
  detailIconClassName,
}: ProjectCardProps) {
  const isFeatured = variant === "featured" && project.featured;
  const content = (
    <>
      <h3
        className={cn(
          "mb-5 text-2xl leading-tight font-medium tracking-[-.06em] xl:text-[27px]",
          titleClassName,
        )}
      >
        {project.title}
      </h3>
      <ul
        className={cn(
          "text-sm leading-relaxed text-neutral-500",
          detailsClassName,
        )}
      >
        {project.details.map(({ label, icon: Icon }) => (
          <li className="flex items-center gap-2" key={label}>
            <Icon
              aria-hidden="true"
              className={cn("size-3.5 shrink-0", detailIconClassName)}
            />
            <span className="font-semibold">{label}</span>
          </li>
        ))}
      </ul>
    </>
  );
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-[14px] border border-neutral-200/70 p-3 shadow-card transition-all duration-300",
        variant === "listing"
          ? "flex h-full flex-col"
          : isFeatured
            ? "flex flex-col hover:border-neutral-200 hover:bg-neutral-200 sm:row-span-2"
            : "grid min-h-45 grid-cols-2 gap-3 hover:border-neutral-200 hover:bg-neutral-200 xl:min-h-51.25",
        className,
      )}
    >
      {isFeatured || variant === "listing" ? (
        content
      ) : (
        <div className="flex flex-col justify-between pb-1">{content}</div>
      )}
      <img
        className={cn(
          "w-full rounded-xl bg-neutral-100 object-cover",
          variant === "listing"
            ? "mt-4 aspect-[1.32] h-auto shrink-0"
            : isFeatured
              ? "mt-4 h-65 flex-1 grayscale sm:min-h-65"
              : "h-full min-h-40",
        )}
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
      />
    </article>
  );
}
