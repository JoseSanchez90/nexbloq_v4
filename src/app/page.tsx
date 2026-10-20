import { Home } from "@/features/home/home";
import { siteUrl, structuredData } from "@/config/seo";

export default function Page() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Nexbloq",
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon.png`,
        email: "nexbloq@gmail.com",
        sameAs: ["https://www.facebook.com/nexbloqstudio/"],
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "Nexbloq", inLanguage: "es-PE", publisher: { "@id": `${siteUrl}/#organization` } },
      { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: `${siteUrl}/`, name: "Diseño y desarrollo de páginas web en Lima | Nexbloq", inLanguage: "es-PE", isPartOf: { "@id": `${siteUrl}/#website` } },
    ],
  };

  return <><script type="application/ld+json" dangerouslySetInnerHTML={structuredData(graph)} /><Home /></>;
}
