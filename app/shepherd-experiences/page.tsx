import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { Catalogue } from "../styled-experiences/Catalogue";
import { SHEPHERD } from "../styled-experiences/shepherd";
import { ShepherdIntro } from "./Intro";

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
            <ShepherdIntro />
            <Catalogue title={{ en: "Shepherd experiences", it: "Esperienze del pastore" }} cards={SHEPHERD} showTitle={false} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
