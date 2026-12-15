import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { Catalogue } from "../styled-experiences/Catalogue";
import { ESCURSIONI } from "../styled-experiences/data";
import { EscursioniIntro } from "./Intro";

export const metadata: Metadata = pageMeta({
  title: "Escursioni | Sardinia Discovery Travels",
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
            <EscursioniIntro />
            <Catalogue title={{ en: "Escursioni", it: "Escursioni" }} cards={ESCURSIONI} showTitle={false} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
