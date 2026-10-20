import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
export function Section({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      className={cn("pt-28 sm:pt-40 xl:pt-52 2xl:pt-60", className)}
      {...props}
    />
  );
}
