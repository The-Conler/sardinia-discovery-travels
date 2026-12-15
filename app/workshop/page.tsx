import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { Catalogue } from "../styled-experiences/Catalogue";
import { WORKSHOP } from "../styled-experiences/workshop";
import { WorkshopIntro } from "./Intro";

export const metadata: Metadata = pageMeta({
  title: "Workshop | Sardinia Discovery Travels",
  description: "Discover traditional Sardinian weaving in Seulo, in a workshop active for more than 40 years.",
  path: "/workshop",
});

export default function WorkshopPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <WorkshopIntro />
            <Catalogue title={{ en: "Workshop", it: "Laboratorio" }} cards={WORKSHOP} showTitle={false} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
