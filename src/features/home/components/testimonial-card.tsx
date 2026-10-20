import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TiStarFullOutline } from "react-icons/ti";
import type { Testimonial } from "../data/testimonials";
type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
  nameClassName?: string;
  projectClassName?: string;
  starsClassName?: string;
  quoteClassName?: string;
};

export function TestimonialCard({
  testimonial,
  className,
  nameClassName,
  projectClassName,
  starsClassName,
  quoteClassName,
}: TestimonialCardProps) {
  const [name, project, quote] = testimonial;
  return (
    <Card as="figure" className={cn("p-6 sm:p-5 xl:p-6", className)}>
      <figcaption>
        <h3 className={cn("text-xl font-semibold", nameClassName)}>{name}</h3>
        <span
          className={cn(
            "mt-1.5 block text-sm text-neutral-500",
            projectClassName,
          )}
        >
          {project}
        </span>
      </figcaption>
      <div
        className={cn("mt-3 flex h-12 items-center gap-1", starsClassName)}
        aria-hidden="true"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <TiStarFullOutline className="size-5" key={index} />
        ))}
      </div>
      <blockquote
        className={cn(
          "text-base leading-snug sm:text-sm xl:text-lg",
          quoteClassName,
        )}
      >
        {quote}
      </blockquote>
    </Card>
  );
}
