"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import FlexCarousel from "@/components/FlexCarousel";
import { cn } from "@/lib/utils";
import type { Project } from "../data/projects";

type ProjectGalleryProps = {
  project: Project;
  className?: string;
};

const gallerySlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 28,
    scale: direction === 0 ? 1 : 0.985,
  }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -28,
    scale: direction === 0 ? 1 : 0.985,
  }),
};

function TouchProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [visible, setVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const images = project.gallery;
  const current = images[index];

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    if (!window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || lightboxOpen || reduceMotion || images.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setDirection(1);
        setIndex((currentIndex) => (currentIndex + 1) % images.length);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [visible, lightboxOpen, reduceMotion, images.length, index]);

  const select = (nextIndex: number) => {
    setDirection(nextIndex < index ? -1 : 1);
    setIndex((nextIndex + images.length) % images.length);
    setZoomed(false);
  };

  const openLightbox = () => {
    setZoomed(false);
    dialogRef.current?.showModal();
    setLightboxOpen(true);
  };

  return (
    <div ref={rootRef} className="xl:hidden">
      <button
        type="button"
        onClick={openLightbox}
        aria-label={`Ampliar ${current.label} de ${project.title}`}
        className="relative block aspect-3/2 w-full cursor-zoom-in overflow-hidden bg-zinc-100/80 sm:aspect-16/10"
        style={{ touchAction: "pan-y pinch-zoom" }}
      >
        <AnimatePresence initial={false} custom={reduceMotion ? 0 : direction}>
          <motion.span
            key={current.src}
            custom={reduceMotion ? 0 : direction}
            variants={gallerySlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0 block"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1279px) 85vw, 50vw"
              className="object-contain"
              draggable={false}
            />
          </motion.span>
        </AnimatePresence>
      </button>

      <div className="flex min-h-15 items-center justify-between bg-zinc-100/80 gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => select(index - 1)}
          aria-label={`Imagen anterior de ${project.title}`}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-black"
        >
          <ChevronLeft size={19} aria-hidden="true" />
        </button>
        <div className="min-w-0 text-center">
          <p className="truncate text-sm font-medium">{current.label}</p>
          <div
            className="mt-1 flex justify-center gap-1.5"
            aria-label={`Imagen ${index + 1} de ${images.length}`}
          >
            {images.map((image, imageIndex) => (
              <button
                type="button"
                key={image.src}
                onClick={() => select(imageIndex)}
                aria-label={`Ver imagen ${imageIndex + 1}: ${image.label}`}
                aria-current={imageIndex === index ? "true" : undefined}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  imageIndex === index ? "w-5 bg-black" : "w-2 bg-neutral-300",
                )}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => select(index + 1)}
          aria-label={`Imagen siguiente de ${project.title}`}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-black"
        >
          <ChevronRight size={19} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          setLightboxOpen(false);
          setZoomed(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            select(index - 1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            select(index + 1);
          }
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none flex-col border-0 bg-[#101010] p-0 text-white open:flex backdrop:bg-black/85 sm:h-[min(92dvh,900px)] sm:w-[min(94vw,1200px)] sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <h4 id={titleId} className="truncate text-base font-semibold">
              {project.title}
            </h4>
            <p className="text-xs text-white/65">
              {current.label} · {index + 1} / {images.length}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setZoomed((value) => !value)}
              aria-label={
                zoomed
                  ? "Ajustar imagen a la pantalla"
                  : "Ampliar imagen para ver detalles"
              }
              className="grid size-11 place-items-center rounded-full bg-white/10"
            >
              {zoomed ? (
                <ZoomOut size={19} aria-hidden="true" />
              ) : (
                <ZoomIn size={19} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar imagen"
              className="grid size-11 place-items-center rounded-full bg-white/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          className="project-lightbox-scroll min-h-0 flex-1 overflow-auto overscroll-contain"
          data-lenis-prevent
        >
          <div
            className={
              zoomed ? "min-w-full" : "grid h-full w-full place-items-center"
            }
          >
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes={
                zoomed && project.fullResolution
                  ? `${current.width}px`
                  : zoomed
                    ? "1100px"
                    : "100vw"
              }
              unoptimized={project.fullResolution}
              className={
                zoomed
                  ? "block h-auto max-w-none"
                  : "block max-h-full w-auto max-w-full object-contain"
              }
              style={
                zoomed
                  ? {
                      width: project.fullResolution
                        ? `${current.width}px`
                        : "min(1100px, 200vw)",
                      imageRendering: project.fullResolution
                        ? "crisp-edges"
                        : undefined,
                    }
                  : undefined
              }
              draggable={false}
            />
          </div>
        </div>
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => select(index - 1)}
            aria-label="Imagen anterior"
            className="grid size-11 place-items-center rounded-full bg-white/10"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p className="min-w-0 truncate text-sm text-white/80">
            {current.label}
          </p>
          <button
            type="button"
            onClick={() => select(index + 1)}
            aria-label="Imagen siguiente"
            className="grid size-11 place-items-center rounded-full bg-white/10"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </div>
  );
}

export function ProjectGallery({ project, className }: ProjectGalleryProps) {
  const items = project.gallery.map(({ src, alt, label }) => ({
    src,
    alt,
    title: label,
  }));

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-zinc-50 xl:bg-transparent",
        className,
      )}
    >
      <TouchProjectGallery project={project} />
      <div className="hidden h-full xl:block">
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
    </div>
  );
}
