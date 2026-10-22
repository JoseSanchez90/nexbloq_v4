import type { ComponentType, CSSProperties } from "react";

export type FlexCarouselItem = {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
};

type FlexCarouselProps = {
  items: FlexCarouselItem[];
  preset?: "liquid" | "ribbon" | "vortex" | "arch";
  intro?: "rise" | "bloom" | "spin" | "deal" | "fade" | "none";
  cardHeight?: number;
  gap?: number;
  radius?: number;
  fit?: "natural" | "portrait" | "square" | "landscape";
  lensWidth?: number;
  lensHeight?: number;
  tilt?: number;
  roundness?: number;
  bend?: number;
  reach?: number;
  curl?: "twist" | "rise" | "fall";
  dispersion?: number;
  liquid?: number;
  followCursor?: boolean;
  squeeze?: number;
  focusOnClick?: boolean;
  focusScaleMax?: number;
  autoplay?: boolean;
  interval?: number;
  captions?: boolean;
  captureWheel?: boolean;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

declare const FlexCarousel: ComponentType<FlexCarouselProps>;

export default FlexCarousel;
