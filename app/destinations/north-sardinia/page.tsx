import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import "./north-sardinia.css";
import { NorthDestinations } from "./NorthDestinations";
import { BookingSteps } from "./BookingSteps";
import { RegionHighlights } from "../RegionHighlights";

export const metadata: Metadata = pageMeta({
  title: "North Sardinia | Sardinia Discovery Travels",
  description:
    "Explore Costa Smeralda, the La Maddalena Archipelago, Gallura, Alghero, Castelsardo and Stintino. Find stays, boat trips and local experiences in the north of the island.",
  path: "/destinations/north-sardinia",
});

// "What you'll find in the north" cards. Photos: Pexels, credits in /workspace/north/source.md.
// TODO(links): there are no pages for these places yet, so each card links to "#".
const destinations = [
  { name: "Costa Smeralda", line: "Beaches and harbours", image: "/destinations/north/nd-costa-smeralda.webp", href: "#" },
  { name: "La Maddalena Archipelago", line: "Islands and boat days", image: "/destinations/north/nd-la-maddalena.webp", href: "#" },
  { name: "Gallura", line: "Granite, vineyards and villages", image: "/destinations/north/nd-gallura.webp", href: "#" },
  { name: "Alghero", line: "Old town and sea walls", image: "/destinations/north/nd-alghero.webp", href: "#" },
  { name: "Stintino", line: "Beaches and shallow water", image: "/destinations/north/nd-stintino.webp", href: "#" },
];
export default function NorthSardiniaPage() {
  return <>
    <link rel="preload" as="image" href="/destinations/north/ns-hero.webp" media="(min-width: 641px)" />
    <link rel="preload" as="image" href="/destinations/north/ns-hero-phone.webp" media="(max-width: 640px)" />
    <SiteHeader />
    {/* WhatsApp, Instagram and Contact bar, same as the other pages (outside the smooth scroller so it stays fixed). */}
    <div id="smooth-wrapper"><div id="smooth-content">
      <main className="north-page">
        <section className="north-discovery north-discovery--hero" aria-labelledby="north-title">
          <div className="north-hero-bg" aria-hidden="true">
            <picture>
              <source media="(max-width: 640px)" srcSet="/destinations/north/ns-hero-phone.webp" />
              <img src="/destinations/north/ns-hero.webp" alt="Ns hero" fetchPriority="high" decoding="async" />
            </picture>
          </div>
          <div className="north-discovery-content">
            <RegionHighlights region="north" titleId="north-title" photo="/destinations/north/ns-hero-phone.webp" photoAlt="North Sardinia coast" />
          </div>
        </section>
        <NorthDestinations items={destinations} />
        <BookingSteps />
      </main>
      <SiteFooter />
    </div></div>
  </>;
}
