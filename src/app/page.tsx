import { Home } from "@/features/home/home";
import { homeDescription, homeTitle, siteUrl, structuredData } from "@/config/seo";
import { services } from "@/features/home/data/services";

export default function Page() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Nexbloq",
        description: homeDescription,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon.png`,
        email: "nexbloq@gmail.com",
        sameAs: ["https://www.facebook.com/nexbloqstudio/"],
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "Nexbloq", inLanguage: "es-PE", publisher: { "@id": `${siteUrl}/#organization` } },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: homeTitle,
        description: homeDescription,
        inLanguage: "es-PE",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: services.map((service, index) => ({
          "@type": "Service",
          "@id": `${siteUrl}/#servicio-${index + 1}`,
          name: service.title,
          description: service.text,
          provider: { "@id": `${siteUrl}/#organization` },
          url: `${siteUrl}/#servicios`,
        })),
      },
    ],
  };

  return <><script type="application/ld+json" dangerouslySetInnerHTML={structuredData(graph)} /><Home /></>;
}
