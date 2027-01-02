import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { CapoCacciaRedesign } from "./CapoCacciaRedesign";
import "./redesign.css";

export const dynamic = "force-static";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Capo Caccia catamaran, half day | Test version | Sardinia Discovery Travels",
    description: "Preview of the cinematic boat tour page for Capo Caccia catamaran, half day.",
    path: "/boat-tours/redesign-test",
  }),
  robots: { index: false, follow: false },
};

export default function CapoCacciaRedesignTestPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <CapoCacciaRedesign />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
