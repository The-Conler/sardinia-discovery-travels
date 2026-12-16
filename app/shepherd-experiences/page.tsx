import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { CategoryListing } from "../styled-experiences/CategoryListing";
import { SHEPHERD } from "../styled-experiences/shepherd";

export const metadata: Metadata = pageMeta({
  title: "Shepherd experiences | Sardinia Discovery Travels",
  description: "Close your eyes and open your mind.",
  path: "/shepherd-experiences",
});

export default function ShepherdPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <CategoryListing title={{ en: "Shepherd experiences", it: "Esperienze del pastore" }} photo="/shepherd-experiences/goats.webp" cards={SHEPHERD} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
