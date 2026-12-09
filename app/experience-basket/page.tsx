import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { BasketCheckout } from "../basket/BasketCheckout";
import "../basket/basket.css";

export const metadata: Metadata = {
  title: "Your experience basket | Sardinia Discovery Travels",
  description: "Review your selected experiences, add your details and send us your request.",
};

export default function ExperienceBasketPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <BasketCheckout />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
