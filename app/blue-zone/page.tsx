import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { JsonLd } from "../JsonLd";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BlueZoneView } from "./BlueZoneView";
import "./blue-zone.css";

const WOMAN_MURAL = {
  url: "/images/blue-zone/sardinia-blue-zone-elder-woman-mural.webp",
  width: 1254,
  height: 1254,
  alt: "Sardinian Blue Zone mural portrait of a centenarian woman in traditional headscarf with blue floral motifs",
};
const MAN_MURAL = {
  url: "/images/blue-zone/sardinia-blue-zone-elder-man-mural.webp",
  width: 1254,
  height: 1254,
  alt: "Sardinian Blue Zone mural portrait of an elderly man in traditional flat cap against warm mountain patterns",
};

export const metadata: Metadata = pageMeta({
  title: "The Blue Zone | Sardinia Discovery Travels",
  description: "A Blue Zone is a region where people live longer, healthier lives. There are five original Blue Zones in the world, and Sardinia is one of them.",
  path: "/blue-zone",
  images: [WOMAN_MURAL, MAN_MURAL],
});

export default function BlueZonePage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "The Blue Zone",
        description: "A Blue Zone is a region where people live longer, healthier lives. There are five original Blue Zones in the world, and Sardinia is one of them.",
        url: "https://sardiniadiscoverytravels.com/blue-zone",
        image: [WOMAN_MURAL, MAN_MURAL].map((image) => ({
          "@type": "ImageObject",
          url: `https://sardiniadiscoverytravels.com${image.url}`,
          width: image.width,
          height: image.height,
          caption: image.alt,
        })),
      }} />
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="bz-page">
            <BlueZoneView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
