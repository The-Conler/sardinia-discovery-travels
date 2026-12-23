import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { RentView } from "./RentView";
import "../hotels/hotels.css";
import "./rent.css";

export const metadata: Metadata = pageMeta({
  title: "Rent a car in Sardinia | Sardinia Discovery Travels",
  description:
    "Rent a small, medium or large car for your Sardinia trip. Choose the size you need and send a request for your travel dates and pickup.",
  path: "/rent-a-car",
});

export default function RentACarPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <RentView />
          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
