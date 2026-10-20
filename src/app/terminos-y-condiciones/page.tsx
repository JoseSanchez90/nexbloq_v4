import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/legal-page";
import { termsSections } from "@/features/legal/content";

export const metadata: Metadata = {
  title: "Términos y condiciones | Nexbloq",
  description: "Consulta los términos y condiciones de los servicios digitales y de desarrollo web de Nexbloq.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Términos y condiciones"
      description="Reglas claras para trabajar mejor. Aquí detallamos las condiciones que regulan nuestros servicios y la relación con cada cliente."
      sections={termsSections}
    />
  );
}
