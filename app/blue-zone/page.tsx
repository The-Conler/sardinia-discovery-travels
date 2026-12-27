import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BlueZoneView } from "./BlueZoneView";
import "./blue-zone.css";

export const metadata: Metadata = pageMeta({
  title: "The Blue Zone | Sardinia Discovery Travels",
  description: "A Blue Zone is a region where people live longer, healthier lives. There are five original Blue Zones in the world, and Sardinia is one of them.",
  path: "/blue-zone",
});

export default function BlueZonePage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="bz-page">
            <BlueZoneView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
