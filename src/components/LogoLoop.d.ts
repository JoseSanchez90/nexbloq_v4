import type { ComponentType, CSSProperties, ReactNode } from "react";

type Logo =
  | { node: ReactNode; title?: string; href?: string; hoverColor?: string }
  | { src: string; alt: string; title?: string; href?: string; hoverColor?: string };

type LogoLoopProps = {
  logos: Logo[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  scaleOnHover?: boolean;
  labels?: "none" | "inline" | "below" | "hover";
  fadeOut?: boolean;
  fadeOutWidth?: number;
  intro?: boolean;
  ariaLabel?: string;
  renderItem?: ((item: Logo, key: string) => ReactNode) | undefined;
  className?: string;
  itemClassName?: string;
  labelClassName?: string;
  tipClassName?: string;
  style?: CSSProperties;
};

declare const LogoLoop: ComponentType<LogoLoopProps>;

export default LogoLoop;
