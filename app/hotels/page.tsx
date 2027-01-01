import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { HotelsView } from "./HotelsView";
import "../contact/contact.css";
import "./hotels.css";

export const metadata: Metadata = pageMeta({
  title: "Hotels and stays in Sardinia | Sardinia Discovery Travels",
  description:
    "Request a hotel, villa, apartment, resort or agriturismo in Sardinia. Tell us the area, dates and type of stay, and we send suitable options.",
  path: "/hotels",
});

export default function HotelsPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HotelsView />
          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
