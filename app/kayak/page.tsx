import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { CategoryListing } from "../styled-experiences/CategoryListing";
import { KAYAK } from "../styled-experiences/kayak";

export const metadata: Metadata = pageMeta({
  title: "Kayak | Sardinia Discovery Travels",
  description: "Kayak in Sardinia, naturally spectacular.",
  path: "/kayak",
});

export default function KayakPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <CategoryListing title={{ en: "Kayak", it: "Kayak" }} photo="/kayak/tepilora-1.webp" cards={KAYAK} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
