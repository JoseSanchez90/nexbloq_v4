import { Container } from "@/components/ui/container";
import { contact } from "@/config/site";
import { museomoderno } from "@/lib/fonts";
import { clsx } from "cn";
import { FooterMarquee } from "./footer-marquee";
import { FooterNavigation } from "./footer-navigation";
import { CiFacebook } from "react-icons/ci";
import { PiTiktokLogo } from "react-icons/pi";
import { IoLogoInstagram } from "react-icons/io";
export function SiteFooter() {
  return (
    <Container
      as="footer"
      className="mt-28 overflow-hidden rounded-[14px] rounded-b-none border border-neutral-200/70 bg-[#101010] p-5 text-white shadow-card sm:mt-44 sm:p-6 xl:mt-60"
    >
      <a
        href="/"
        className={clsx(
          "mb-6 block text-[40px] leading-none font-bold tracking-[-.07em]",
          museomoderno.className,
        )}
        aria-label="Nexbloq, volver al inicio"
      >
        Nexbloq
        <span className="mt-1.5 ml-1 inline-block align-top text-sm">®</span>
      </a>
      <span className="sr-only">NEXBLOQ STUDIO</span>
      <FooterMarquee />
      <FooterNavigation />
      <div className="mt-7 flex items-end justify-between gap-4">
        <p className="text-[10px] leading-relaxed text-neutral-400 sm:text-sm">
          © 2021 - Nexbloq. Diseño y desarrollo web.
          <br />
          <a href={contact}>nexbloq@gmail.com</a>
          <br />
          <a href={contact}>Lima, Perú</a>
        </p>
        <div className="flex gap-1.5">
          <a
            className="grid size-8 place-items-center rounded-full border border-neutral-700 hover:bg-white hover:text-black transition-all duration-300 text-[10px] text-neutral-400"
            href="https://www.instagram.com/josesanchezt90/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <IoLogoInstagram className="w-5 h-5" />
          </a>
          <a
            className="grid size-8 place-items-center rounded-full border border-neutral-700 hover:bg-white hover:text-black transition-all duration-300 text-[10px] text-neutral-400"
            href="https://www.facebook.com/nexbloqstudio/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <CiFacebook className="w-5 h-5" />
          </a>
          <a
            className="grid size-8 place-items-center rounded-full border border-neutral-700 hover:bg-white hover:text-black transition-all duration-300 text-[10px] text-neutral-400"
            href="https://www.tiktok.com/@angelt906"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <PiTiktokLogo className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="mt-3 flex gap-4 text-sm tracking-normal text-neutral-400">
        <a href="/politicas-de-privacidad" className="transition-colors hover:text-white">Privacidad</a>
        <a href="/terminos-y-condiciones" className="transition-colors hover:text-white">
          Términos y condiciones
        </a>
      </div>
    </Container>
  );
}
