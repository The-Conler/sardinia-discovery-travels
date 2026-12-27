import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { OffRoadView } from "./OffRoadView";
import "../contact/contact.css";
import "../hotels/hotels.css";
import "./offroad.css";

export const metadata: Metadata = pageMeta({
  title: "4x4 off road tours in Sardinia | Sardinia Discovery Travels",
  description:
    "Book half day and full day quad, buggy and 4x4 tours in Sardinia. Choose a date and we check availability with the local guide first.",
  path: "/off-road",
});

export default function OffRoadPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <OffRoadView />
          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
