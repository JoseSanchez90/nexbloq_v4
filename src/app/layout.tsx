import type { Metadata } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { pageMetadata, siteUrl } from "@/config/seo";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: "Diseño y desarrollo de páginas web en Lima | Nexbloq",
    description: "Diseño y desarrollo web desde Lima, Perú. Creamos landing pages, sitios corporativos y sistemas web para comunicar mejor y facilitar el contacto con tus clientes.",
    path: "/",
  }),
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-PE"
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
