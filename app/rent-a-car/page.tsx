import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { RentView } from "./RentView";
import "../hotels/hotels.css";
import "./rent.css";

export const metadata: Metadata = pageMeta({
  title: "Rent a car in Sardinia | Sardinia Discovery Travels",
  description:
    "Small, medium and big cars for Sardinia. Choose a size and request the car for your trip.",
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
      <FloatingActions />
    </>
  );
}
