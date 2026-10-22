"use client";
import { useState } from "react";
import Image from "next/image";
import TextLoop from "@/components/TextLoop";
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
            aria-controls={`service-detail-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            className={cn(
              "flex min-h-17 flex-1 cursor-pointer items-center gap-3 bg-white px-3 py-4 text-left text-sm tracking-tight transition-all duration-500 ease-out hover:bg-neutral-50 aria-selected:bg-[#101010] aria-selected:text-white sm:min-h-20 sm:px-5 sm:text-base xl:text-3xl",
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
      {services.map((service, i) => (
        <div
          key={service.title}
          id={`service-detail-${i}`}
          className={cn(
            "flex-col bg-[#101010] p-3 pb-5 text-white transition-all duration-500 ease-out",
            active === i ? "flex" : "hidden",
          )}
          role="tabpanel"
          aria-labelledby={`service-tab-${i}`}
          tabIndex={active === i ? 0 : -1}
        >
          <Image
            className="aspect-video w-full rounded-xl object-cover transition-all duration-500 ease-out sm:aspect-4/3 2xl:aspect-video"
            src={service.image}
            alt={service.imageAlt}
            width={1200}
            height={675}
            sizes="(max-width: 640px) 100vw, 50vw"
          />
          <h3 className={cn("mt-5 text-2xl font-medium", titleClassName)}>
            {service.title}
          </h3>
          <p
            className={cn(
              "mt-auto pt-3 text-lg leading-snug",
              descriptionClassName,
            )}
          >
            {service.text}
          </p>
          {active === i && (
            <div className="relative -mx-3 mt-2 h-20 w-[calc(100%+24px)] shrink-0 overflow-hidden">
              <TextLoop
                text={service.loopText}
                shape="wave"
                curviness={34}
                speed={90}
                direction="reverse"
                fontSize={72}
                fontWeight={800}
                letterSpacing={1}
                ribbon
                ribbonColor="#5227ff"
                ribbonWidth={110}
                color="#ffffff"
                edgeFade={0}
                pauseOnHover={false}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: "max(100%, 470px)",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
