import type { Metadata } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Nexbloq — Diseño y desarrollo web en Lima, Perú",
  description:
    "Tu negocio merece una web a su altura. Landing pages, sitios corporativos, rediseño UX/UI y sistemas web a medida. Diseño y desarrollo con José, desde Lima, Perú.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={cn(
        "scroll-pt-8",
        "font-sans",
        geist.variable,
      )}
      suppressHydrationWarning
    >
      <body className="bg-white font-sans tracking-[-.04em] text-[#111] antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
