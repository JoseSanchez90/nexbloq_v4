"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { services } from "../data/services";

type ServicesProps = {
  className?: string;
  tabClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function Services({
  className,
  tabClassName,
  titleClassName,
  descriptionClassName,
}: ServicesProps) {
  const [active, setActive] = useState(0);
  const service = services[active];
  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-[14px] border border-neutral-200/70 shadow-card sm:grid-cols-2",
        className,
      )}
    >
      <div
        className="grid grid-cols-2 sm:flex sm:flex-col"
        role="tablist"
        aria-label="Servicios"
        aria-orientation="vertical"
      >
        {services.map((item, i) => (
          <button
            type="button"
            role="tab"
            id={`service-tab-${i}`}
            aria-controls="service-detail"
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            className={cn(
              "flex min-h-17 flex-1 cursor-pointer items-center gap-3 bg-white px-3 py-4 text-left text-sm tracking-tight transition-colors hover:bg-neutral-50 aria-selected:bg-[#101010] aria-selected:text-white sm:min-h-20 sm:px-5 sm:text-base xl:text-3xl",
              tabClassName,
            )}
            key={item.title}
            onClick={() => setActive(i)}
            onKeyDown={(event) => {
              let next = i;
              if (event.key === "ArrowDown") next = (i + 1) % services.length;
              else if (event.key === "ArrowUp")
                next = (i + services.length - 1) % services.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = services.length - 1;
              else return;
              event.preventDefault();
              setActive(next);
              document.getElementById(`service-tab-${next}`)?.focus();
            }}
          >
            <item.icon
              className={cn("shrink-0", item.iconClassName)}
              aria-hidden="true"
            />
            {item.title}
          </button>
        ))}
      </div>
      <div
        id="service-detail"
        className="flex flex-col bg-[#101010] p-3 pb-5 text-white"
        role="tabpanel"
        aria-labelledby={`service-tab-${active}`}
        tabIndex={0}
      >
        <img
          className="aspect-[1.4] w-full rounded-xl object-cover grayscale sm:aspect-square"
          src={`/images/${service.image}`}
          alt="Imagen ilustrativa del servicio"
          width="900"
          height="800"
          loading="lazy"
        />
        <h3 className={cn("mt-5 text-2xl font-medium", titleClassName)}>
          {service.title}
        </h3>
        <p
          className={cn(
            "mt-auto pt-6 text-lg leading-snug",
            descriptionClassName,
          )}
        >
          {service.text}
        </p>
      </div>
    </div>
  );
}
