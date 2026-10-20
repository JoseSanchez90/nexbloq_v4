import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
export function ButtonLink({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-5 rounded-xl bg-[#111] px-4 py-2.5 text-base leading-tight text-white shadow-md hover:bg-white hover:text-black hover:shadow-xl transition-all duration-300",
        className,
      )}
      {...props}
    />
  );
}
