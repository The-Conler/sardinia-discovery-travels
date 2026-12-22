import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { CategoryListing } from "../styled-experiences/CategoryListing";
import { COOKING } from "../styled-experiences/data";

export const metadata: Metadata = pageMeta({
  title: "Cooking class | Sardinia Discovery Travels",
  description: "A cooking class, private or shared. The private class is for 2 to 12 people.",
  path: "/cooking-class",
});

export default function CookingClassPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <CategoryListing title={{ en: "Cooking class", it: "Corso di cucina" }} photo="/experiences/cooking-class.webp" cards={COOKING} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
