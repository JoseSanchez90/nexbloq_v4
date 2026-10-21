import { Card } from "@/components/ui/card";
import PixelCard from "@/components/PixelCard";
import { cn } from "@/lib/utils";
import type { Plan } from "../data/plans";
import { ContactModalTrigger } from "./contact-modal-trigger";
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
    <div className={cn("relative h-full", className)}>
      <Card as="article" className="h-full">
        <PixelCard
          theme="light"
          radius={14}
          gap={8}
          opacity={0.28}
          className="pricing-pixel-card"
        >
          <div
            className={cn(
              "border-b border-neutral-100 p-6 sm:p-4 xl:p-6",
              featured && "bg-gray-800/20",
            )}
          >
            <div
              className={cn(
                "flex min-h-6 items-center justify-between gap-2 text-base",
                nameClassName,
              )}
            >
              {plan.name}
            </div>
            <h3
              className={cn(
                "my-4 text-[34px] leading-none font-semibold",
                priceClassName,
              )}
            >
              A medida
            </h3>
            <ContactModalTrigger
              plan={plan}
              className={cn(
                "w-full px-2 py-3 text-sm font-semibold shadow-[0_0_16px_2px_rgba(0,0,0,0.16)] hover:bg-white hover:text-black hover:shadow-[0_0_22px_4px_rgba(0,0,0,0.18)] transition-all duration-300",
                buttonClassName,
              )}
            />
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
        </PixelCard>
      </Card>
      {featured && (
        <span className="absolute -top-3 right-4 z-10 flex items-center gap-1 rounded-sm bg-black px-2 py-1 text-xs text-yellow-500 shadow-sm">
          <TiStarFullOutline aria-hidden="true" />
          Popular
        </span>
      )}
    </div>
  );
}
