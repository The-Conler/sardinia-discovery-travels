import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { Catalogue } from "../styled-experiences/Catalogue";
import { KAYAK } from "../styled-experiences/kayak";
import { KayakIntro } from "./Intro";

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
            <KayakIntro />
            <Catalogue title={{ en: "Kayak", it: "Kayak" }} cards={KAYAK} showTitle={false} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
