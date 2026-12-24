import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { PackagesView } from "../pacchetti/PackagesView";
import "../pacchetti/pacchetti.css";

export const metadata: Metadata = pageMeta({
  title: "Packages | Sardinia Discovery Travels",
  description: "Browse ready made Sardinia packages with sample plans, daily rhythm and prices, then ask the local team to shape the trip around you.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <PackagesView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
