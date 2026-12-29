"use client";

import { useEffect } from "react";
import { LONGEVITY_HERO, LONGEVITY_LIVE_BASE, LONGEVITY_PAGE_SEO, LONGEVITY_PHOTOS } from "./longevityPhotos";

function setMeta(selector: string, attr: string, value: string) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement("meta");
    const [, key, name] = selector.match(/\[(name|property)="([^"]+)"\]/) ?? [];
    if (key && name) node.setAttribute(key, name);
    document.head.appendChild(node);
  }
  node.setAttribute(attr, value);
}

export function LongevitySeo({ it }: { it: boolean }) {
  useEffect(() => {
    const seo = it ? LONGEVITY_PAGE_SEO.it : LONGEVITY_PAGE_SEO.en;
    const image = `${LONGEVITY_LIVE_BASE}/${LONGEVITY_HERO.filename}`;
    document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.meta_description);
    setMeta('meta[property="og:title"]', "content", seo.og_title);
    setMeta('meta[property="og:description"]', "content", seo.og_description);
    setMeta('meta[property="og:image"]', "content", image);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", seo.og_title);
    setMeta('meta[name="twitter:description"]', "content", seo.og_description);
    setMeta('meta[name="twitter:image"]', "content", image);
  }, [it]);

  const seo = it ? LONGEVITY_PAGE_SEO.it : LONGEVITY_PAGE_SEO.en;
  const data = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: seo.og_title,
    description: seo.meta_description,
    url: "https://the-conler.github.io/sardinia-discovery-travels/packages/longevity-in-sardinia",
    image: LONGEVITY_PHOTOS.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: `${LONGEVITY_LIVE_BASE}/${photo.filename}`,
      name: it ? photo.alt_it : photo.alt_en,
      caption: it ? photo.alt_it : photo.alt_en,
      description: it ? photo.description_it : photo.description_en,
      width: photo.width,
      height: photo.height,
    })),
    provider: {
      "@type": "TravelAgency",
      name: "Sardinia Discovery Travels",
      url: "https://sardiniadiscoverytravels.com",
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
