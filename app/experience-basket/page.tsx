import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BasketPopupPage } from "./BasketPopupPage";
import "../basket/basket.css";

export const metadata: Metadata = {
  title: "Your trip selection | Sardinia Discovery Travels",
  description: "Review your selected experiences, add your details and send us your request.",
};

export default function ExperienceBasketPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <BasketPopupPage />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
