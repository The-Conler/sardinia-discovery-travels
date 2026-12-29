import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { PrivateTransfersMockup } from "./PrivateTransfersMockup";
import "../contact/contact.css";
import "../hotels/hotels.css";
import "../private-transfers/private-transfers.css";
import "./mockup.css";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Private transfers mockup | Sardinia Discovery Travels",
    description: "Local mockup of the Private transfers page. Not published.",
    path: "/private-transfers-mockup",
  }),
  robots: { index: false, follow: false },
};

export default function PrivateTransfersMockupPage() {
  return (
    <>
      <link rel="preload" as="image" href="/transfers/opening.webp" />
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <PrivateTransfersMockup />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
