import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "figure" | "section";
};
export function Card({ as: Tag = "div", className = "", ...props }: CardProps) {
  return (
    <Tag
      className={cn("overflow-hidden rounded-[14px] border border-neutral-200/70 shadow-card", className)}
      {...props}
    />
  );
}
