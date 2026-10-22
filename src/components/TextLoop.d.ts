import type { ComponentType, CSSProperties } from "react";

type TextLoopProps = {
  text?: string;
  shape?: "wave" | "line" | "arch" | "circle" | "infinity";
  speed?: number;
  direction?: "forward" | "reverse";
  curviness?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  ribbon?: boolean;
  ribbonColor?: string;
  ribbonWidth?: number;
  cross?: boolean;
  crossColor?: string;
  crossAngle?: number;
  color?: string;
  edgeFade?: number;
  pauseOnHover?: boolean;
  className?: string;
  style?: CSSProperties;
};

declare const TextLoop: ComponentType<TextLoopProps>;

export default TextLoop;
