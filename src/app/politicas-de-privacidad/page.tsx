import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/legal-page";
import { privacySections } from "@/features/legal/content";

export const metadata: Metadata = {
  title: "Política de privacidad | Nexbloq",
  description: "Conoce cómo Nexbloq recopila, utiliza, almacena y protege tus datos personales.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Políticas de privacidad"
      description="Tu información merece claridad. Aquí explicamos qué datos recopilamos, para qué los utilizamos y cómo protegemos tus derechos."
      sections={privacySections}
    />
  );
}
