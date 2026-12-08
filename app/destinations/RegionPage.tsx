import type { ReactNode } from "react";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { BookingSteps } from "./north-sardinia/BookingSteps";
import { RegionHighlights } from "./RegionHighlights";
import { StockMark } from "../stock/StockLabel";
import "./north-sardinia/north-sardinia.css";

export function RegionPage({
  title,
  description,
  image,
  region,
  titleId,
  after,
}: {
  title: string;
  description: string;
  image: string;
  region: string;
  titleId: string;
  after?: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <FloatingActions />
      <div id="smooth-wrapper"><div id="smooth-content">
        <main className="north-page">
          <section className="north-discovery north-discovery--hero" aria-labelledby={titleId}>
            <div className="north-hero-bg" aria-hidden="true">
              <img src={image} alt="" fetchPriority="high" decoding="async" />
              <StockMark src={image} corner="right" />
            </div>
            <div className="north-discovery-content">
              <RegionHighlights
                region={region}
                heading={<div className="north-discovery-heading"><h1 id={titleId}>{title}</h1><p>{description}</p></div>}
              />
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
