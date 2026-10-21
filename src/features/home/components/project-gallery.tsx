"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";
import type { Project } from "../data/projects";

type ProjectGalleryProps = {
  project: Project;
  className?: string;
};

export function ProjectGallery({ project, className }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const previewRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const images = project.gallery;
  const image = images[index];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((current) => (current + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) => (current - 1 + images.length) % images.length);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLButtonElement>("button"),
        ).filter((button) => button.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      previewRef.current?.focus();
    };
  }, [open, images.length, lenis]);

  const move = (direction: number) =>
    setIndex((current) => (current + direction + images.length) % images.length);

  return (
    <>
      <div className={cn("relative overflow-hidden rounded-xl bg-neutral-100", className)}>
        <button
          ref={previewRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Ampliar imagen ${index + 1} de ${images.length} de ${project.title}`}
          className="absolute inset-0 size-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.img
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              className="absolute inset-0 size-full object-cover object-top"
            />
          </AnimatePresence>
          <span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-white/95 text-[#111] shadow-sm" aria-hidden="true">
            <FiMaximize2 className="size-3.5" />
          </span>
        </button>
        <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-[#111] shadow-sm" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <div className="absolute right-2 bottom-2 flex gap-1.5">
          <button type="button" onClick={() => move(-1)} aria-label={`Imagen anterior de ${project.title}`} className="grid size-8 place-items-center rounded-full bg-white/95 text-[#111] shadow-sm transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-black">
            <FiArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label={`Imagen siguiente de ${project.title}`} className="grid size-8 place-items-center rounded-full bg-white/95 text-[#111] shadow-sm transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-black">
            <FiArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mounted && createPortal(
        <AnimatePresence onExitComplete={() => previewRef.current?.focus()}>
          {open && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
            >
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={`Galería de ${project.title}`}
                className="flex max-h-[calc(100dvh-24px)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#111] text-white shadow-2xl sm:max-h-[calc(100dvh-48px)]"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-semibold sm:text-lg">{project.title}</h2>
                    <p className="text-xs text-neutral-400">{image.label} · {index + 1} de {images.length}</p>
                  </div>
                  <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Cerrar galería" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white">
                    <FiX className="size-5" aria-hidden="true" />
                  </button>
                </div>
                <div
                  className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-neutral-950 px-2 sm:px-14"
                  onTouchStart={(event) => {
                    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
                  }}
                  onTouchEnd={(event) => {
                    if (!touchStart.current) return;
                    const dx = event.changedTouches[0].clientX - touchStart.current.x;
                    const dy = event.changedTouches[0].clientY - touchStart.current.y;
                    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
                    touchStart.current = null;
                  }}
                >
                  <AnimatePresence initial={false} mode="wait">
                    <motion.img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="max-h-[calc(100dvh-180px)] max-w-full object-contain"
                    />
                  </AnimatePresence>
                  <button type="button" onClick={() => move(-1)} aria-label="Imagen anterior" className="absolute left-2 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#111] shadow-md transition-colors hover:bg-neutral-200 sm:grid">
                    <FiArrowLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => move(1)} aria-label="Imagen siguiente" className="absolute right-2 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#111] shadow-md transition-colors hover:bg-neutral-200 sm:grid">
                    <FiArrowRight className="size-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-5">
                  <button type="button" onClick={() => move(-1)} aria-label="Imagen anterior" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 sm:hidden">
                    <FiArrowLeft className="size-4" aria-hidden="true" />
                  </button>
                  <div className="flex min-w-0 flex-1 justify-center gap-2 overflow-x-auto py-1">
                    {images.map((item, thumbnailIndex) => (
                      <button key={item.src} type="button" onClick={() => setIndex(thumbnailIndex)} aria-label={`Ver imagen ${thumbnailIndex + 1}: ${item.label}`} aria-current={thumbnailIndex === index ? "true" : undefined} className={cn("size-12 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:size-14", thumbnailIndex === index ? "border-white" : "border-transparent opacity-55 hover:opacity-100")}>
                        <img src={item.src} alt="" width={item.width} height={item.height} loading="lazy" className="size-full object-cover object-top" />
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => move(1)} aria-label="Imagen siguiente" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 sm:hidden">
                    <FiArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
