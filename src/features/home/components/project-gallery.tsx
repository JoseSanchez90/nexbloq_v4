"use client";

import FlexCarousel from "@/components/FlexCarousel";
import { cn } from "@/lib/utils";
import type { Project } from "../data/projects";

type ProjectGalleryProps = {
  project: Project;
  className?: string;
};

export function ProjectGallery({ project, className }: ProjectGalleryProps) {
  const items = project.gallery.map(({ src, alt, label }) => ({
    src,
    alt,
    title: label,
  }));

  return (
    <div className={cn("relative overflow-hidden rounded-xl", className)}>
      <FlexCarousel
        items={items}
        preset="arch"
        intro="rise"
        fit="natural"
        cardHeight={0.55}
        gap={8}
        radius={0}
        bend={0.2}
        squeeze={0.2}
        focusOnClick
        focusScaleMax={1.55}
        captions
        autoplay={true}
        captureWheel={false}
        ariaLabel={`Imágenes de ${project.title}.`}
        className="project-carousel"
      />
    </div>
  );
}
