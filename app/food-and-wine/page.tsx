import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FoodWineView } from "./FoodWineView";
import "./food-and-wine.css";

export const metadata: Metadata = pageMeta({
  title: "Food & Wine | Sardinia Discovery Travels",
  description: "Plan a culinary journey through Sardinia, from the table to the places behind it.",
  path: "/food-and-wine",
});

export default function FoodAndWinePage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="fw-page">
            <FoodWineView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
