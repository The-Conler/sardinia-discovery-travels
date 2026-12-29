import type { ReactNode } from "react";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BookingSteps } from "./north-sardinia/BookingSteps";
import { RegionHighlights } from "./RegionHighlights";
import "./north-sardinia/north-sardinia.css";

export function RegionPage({
  image,
  region,
  titleId,
  after,
}: {
  title?: string;
  description?: string;
  image: string;
  region: string;
  titleId: string;
  after?: ReactNode;
}) {
  return (
    <>
      <link rel="preload" as="image" href={image} />
      <SiteHeader />
        <div id="smooth-wrapper"><div id="smooth-content">
        <main className="north-page">
          <section className="north-discovery north-discovery--hero" aria-labelledby={titleId}>
            <div className="north-hero-bg" aria-hidden="true">
              <img src={image} alt="Sardinia travel photo" fetchPriority="high" decoding="async" />
            </div>
            <div className="north-discovery-content">
              <RegionHighlights region={region} titleId={titleId} photo={image} photoAlt="Sardinia travel photo" />
            </div>
          </section>
          {after}
          <BookingSteps />
        </main>
        <SiteFooter />
      </div></div>
    </>
  );
}
