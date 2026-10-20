import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button-link";
import { contact } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Plan } from "../data/plans";
import { TiStarFullOutline } from "react-icons/ti";
import { FaRegCircleCheck } from "react-icons/fa6";

type PricingCardProps = {
  plan: Plan;
  featured?: boolean;
  className?: string;
  nameClassName?: string;
  priceClassName?: string;
  subtitleClassName?: string;
  featuresClassName?: string;
  buttonClassName?: string;
};
export function PricingCard({
  plan,
  featured = false,
  className,
  nameClassName,
  priceClassName,
  subtitleClassName,
  featuresClassName,
  buttonClassName,
}: PricingCardProps) {
  return (
    <Card as="article" className={className}>
      <div
        className={cn(
          "border-b border-neutral-100 p-6 sm:p-4 xl:p-6",
          featured && "bg-neutral-100",
        )}
      >
        <div
          className={cn(
            "flex min-h-6 items-center justify-between gap-2 text-base",
            nameClassName,
          )}
        >
          {plan.name}
          {featured && (
            <span className="flex items-center gap-1 rounded-sm text-xs bg-black px-2 py-1 text-white">
              <TiStarFullOutline />
              Popular
            </span>
          )}
        </div>
        <h3
          className={cn(
            "my-4 text-[34px] leading-none font-semibold",
            priceClassName,
          )}
        >
          A medida
        </h3>
        <ButtonLink
          className={cn(
            "w-full px-2 py-3 text-sm font-semibold shadow-[0_0_16px_2px_rgba(0,0,0,0.16)] hover:shadow-[0_0_22px_4px_rgba(0,0,0,0.18)]",
            buttonClassName,
          )}
          href={`${contact}?subject=${encodeURIComponent(`Cotización: ${plan.name}`)}`}
        >
          Solicitar propuesta
        </ButtonLink>
      </div>
      <div className="p-6 sm:p-4 xl:p-6">
        <h4 className="text-sm font-semibold">QUÉ INCLUYE</h4>
        <p
          className={cn(
            "mt-1 mb-4 text-sm text-neutral-500",
            subtitleClassName,
          )}
        >
          {plan.subtitle}
        </p>
        <ul
          className={cn(
            "text-sm leading-relaxed sm:text-xs xl:text-base",
            featuresClassName,
          )}
        >
          {plan.features.map((feature) => (
            <li className="flex items-center gap-2" key={feature}>
              <FaRegCircleCheck className="size-4" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
