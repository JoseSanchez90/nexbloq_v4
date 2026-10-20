import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/seo";
import { servicePages } from "@/features/services/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...servicePages.map(({ slug }) => ({ url: `${siteUrl}/servicios/${slug}` })),
    { url: `${siteUrl}/politicas-de-privacidad` },
    { url: `${siteUrl}/terminos-y-condiciones` },
  ];
}
