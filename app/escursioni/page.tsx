import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { CategoryListing } from "../styled-experiences/CategoryListing";
import { ESCURSIONI } from "../styled-experiences/data";
import { KAYAK } from "../styled-experiences/kayak";

export const metadata: Metadata = pageMeta({
  title: "Adventure | Sardinia Discovery Travels",
  description: "Book adventure days in Sardinia, from morning and afternoon treks to kayak trips, with local guides and clear plans for your dates.",
  path: "/escursioni",
});

export default function EscursioniPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <CategoryListing title={{ en: "Adventure", it: "Adventure" }} photo="/experiences/escursioni.webp" cards={[...ESCURSIONI, ...KAYAK]} />
          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
