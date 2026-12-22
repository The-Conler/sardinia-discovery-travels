import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { CategoryListing } from "../styled-experiences/CategoryListing";
import { ESCURSIONI } from "../styled-experiences/data";
import { KAYAK } from "../styled-experiences/kayak";

export const metadata: Metadata = pageMeta({
  title: "Adventure | Sardinia Discovery Travels",
  description: "Trekking of 4 or 8 hours, in the morning or the afternoon.",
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
      <FloatingActions />
    </>
  );
}
