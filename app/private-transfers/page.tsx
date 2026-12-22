import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { PrivateTransfersView } from "./PrivateTransfersView";
import "../destinations/north-sardinia/north-sardinia.css";
import "./private-transfers.css";

export const metadata: Metadata = pageMeta({
  title: "Private transfers in North Sardinia | Sardinia Discovery Travels",
  description:
    "Door to door private transfers in North Sardinia between airports, ferry ports and your stay, with professional drivers, fixed prices and a meet and greet on arrival.",
  path: "/private-transfers",
});

export default function PrivateTransfersPage() {
  return (
    <>
      <link rel="preload" as="image" href="/transfers/opening.webp" />
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <PrivateTransfersView />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
