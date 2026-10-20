import type { Metadata } from "next";

export const siteUrl = "https://nexbloq.com";
export const siteName = "Nexbloq";
export const socialImage = "/images/nexbloq-social.png";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
  const url = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "es_PE",
      siteName,
      url,
      title,
      description,
      images: [{ url: socialImage, width: 1200, height: 630, alt: "Nexbloq: diseño y desarrollo web" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export function structuredData(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
