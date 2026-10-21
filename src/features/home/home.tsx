import { Container } from "@/components/ui/container";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollAwareHeader } from "@/components/layout/scroll-aware-header";
import { InitialSectionScroll } from "@/components/layout/initial-section-scroll";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "./sections/hero";
import { Technologies } from "./sections/technologies";
import { About } from "./sections/about";
import { Highlights } from "./sections/highlights";
import { Projects } from "./sections/projects";
import { ServicesSection } from "./sections/services";
import { Pricing } from "./sections/pricing";
import { Testimonials } from "./sections/testimonials";
import { Faq } from "./sections/faq";
import { Contact } from "./sections/contact";

export function Home() {
  return (
    <>
      <InitialSectionScroll />
      <a
        className="fixed -top-20 left-5 z-50 bg-black p-3 text-white focus:top-3"
        href="#contenido"
      >
        Ir al contenido
      </a>
      <div className="relative isolate">
        <div className="relative z-10">
          <ScrollAwareHeader>
            <SiteHeader />
          </ScrollAwareHeader>
          <main className="overflow-x-clip" id="contenido">
            <Hero />
            <Container>
              <Technologies />
              <About />
              <Highlights />
              <Projects />
              <ServicesSection />
              <Pricing />
              <Testimonials />
              <Faq />
              <Contact />
            </Container>
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
