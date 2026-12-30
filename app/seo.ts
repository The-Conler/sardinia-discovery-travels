import type { Metadata } from "next";

// Shared SEO helpers: one place for the base URL, the share image and the
// Open Graph / Twitter tags, so every page gets the same complete set.
export const SITE_URL = "https://sardiniadiscoverytravels.com";
export const SITE_NAME = "Sardinia Discovery Travels";
export const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "A motor yacht crossing clear turquoise water off the coast of Sardinia",
};

export function pageMeta({
  title,
  description,
  path,
  images,
  canonical: canonicalOverride,
}: {
  title: string;
  description: string;
  path: string;
  images?: { url: string; width: number; height: number; alt: string }[];
  canonical?: string;
}): Metadata {
  const canonical = canonicalOverride ?? (path === "/pacchetti" || path.startsWith("/pacchetti/")
    ? path.replace(/^\/pacchetti/, "/packages")
    : path);
  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: canonical,
      title,
      description,
      images: images?.length ? images : [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.length ? images.map((image) => image.url) : [SHARE_IMAGE.url],
    },
  };
}
