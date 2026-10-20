import Image from "next/image";
import { Container } from "@/components/ui/container";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import { ContactButton } from "./contact-button";

export function SiteHeader({ initialSection = "inicio" }: { initialSection?: string }) {
  return (
    <Container
      as="header"
      className="relative flex w-[calc(100%-32px)] max-w-7xl items-center justify-between gap-3 pt-5 sm:pt-7"
    >
      <a
        className="flex h-11.5 items-center justify-center rounded-xl bg-black px-4 py-1"
        href="/"
        aria-label="Nexbloq, inicio"
      >
        <Image
          src="/images/nexbloq-nav-logo-white.png"
          alt=""
          width={470}
          height={659}
          sizes="26px"
          priority
          className="h-9 w-auto"
        />
      </a>
      <DesktopNavigation initialSection={initialSection} />
      <div className="flex items-center gap-2 lg:hidden">
        <ContactButton />
        <MobileNavigation />
      </div>
    </Container>
  );
}
