import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "main" | "header" | "footer";
};
export function Container({
  as: Tag = "div",
  className = "",
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-[calc(100%-36px)] max-w-[1000px] sm:w-[86%] lg:w-[68%] xl:w-[52.4%]", className)}
      {...props}
    />
  );
}
