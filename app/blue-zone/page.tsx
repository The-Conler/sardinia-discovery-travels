import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BlueZoneView } from "./BlueZoneView";
import "./blue-zone.css";

export const metadata: Metadata = pageMeta({
  title: "The Blue Zone | Sardinia Discovery Travels",
  description: "Discover the people, places and everyday habits behind Sardinia's remarkable culture of longevity.",
  path: "/blue-zone",
});

export default function BlueZonePage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <BlueZoneView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
