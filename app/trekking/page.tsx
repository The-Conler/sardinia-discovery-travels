import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { Catalogue } from "../styled-experiences/Catalogue";
import { TREKKING } from "../styled-experiences/edera";
import { TrekkingIntro } from "./Intro";

export const metadata: Metadata = pageMeta({
  title: "Trekking | Sardinia Discovery Travels",
  description: "A light walk along the old Mandas–Arbatax railway, among bridges, tunnels and wild landscapes.",
  path: "/trekking",
});

export default function TrekkingPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <TrekkingIntro />
            <Catalogue title={{ en: "Trekking", it: "Trekking" }} cards={TREKKING} showTitle={false} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
