import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  tag: string;
  icon?: ReactNode;
  title: string;
  text: string;
  className?: string;
  tagClassName?: string;
  titleClassName?: string;
  textClassName?: string;
};

export function SectionHeading({
  tag,
  icon,
  title,
  text,
  className,
  tagClassName,
  titleClassName,
  textClassName,
}: SectionHeadingProps) {
  return (
    <header className={cn("mb-8 text-center sm:mb-12", className)}>
      <span
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full bg-[#3a37ff] px-3 py-1 text-base font-medium tracking-tight text-white shadow-card",
          tagClassName,
        )}
      >
        {icon}
        {tag}
      </span>
      <h2
        className={cn(
          "text-[34px] leading-[1.05] font-semibold tracking-[-.06em] sm:text-[42px] xl:text-[3.35vw] 2xl:text-[52px]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mx-auto mt-3 max-w-[90%] text-xs leading-relaxed sm:text-lg",
          textClassName,
        )}
      >
        {text}
      </p>
    </header>
  );
}
