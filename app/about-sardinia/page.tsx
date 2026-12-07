import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { AboutSardiniaView } from "./AboutSardiniaView";
import "./about-sardinia.css";

export const metadata: Metadata = pageMeta({
  title: "About Sardinia | Sardinia Discovery Travels",
  description: "A practical guide to reaching Sardinia, moving around the island and visiting the smaller islands.",
  path: "/about-sardinia",
});

export default function AboutSardiniaPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <AboutSardiniaView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
