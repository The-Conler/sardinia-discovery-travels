import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import "./private-transfers.css";
import { TransferBooking } from "./TransferBooking";
import { TransferFaq } from "./TransferFaq";
import { TransferHowItWorks } from "./TransferHowItWorks";

export const metadata: Metadata = pageMeta({
  title: "Private transfers in North Sardinia | Sardinia Discovery Travels",
  description:
    "Door to door private transfers in North Sardinia between airports, ferry ports and your stay, with professional drivers, fixed prices and a meet and greet on arrival.",
  path: "/private-transfers",
});

export default function PrivateTransfersPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper"><div id="smooth-content">
        <main className="pt-page">
          <section className="pt-hero">
            <p className="pt-eyebrow">Travel your way</p>
            <h1>Private transfers{" "}<br />across the north.</h1>
            <p className="pt-hero-sub">Door-to-door rides between airports, ferry ports and your stay — professional drivers, fixed prices and a meet &amp; greet on arrival.</p>
          </section>

          <section className="pt-booking-section" aria-label="Book a transfer">
            <TransferBooking />
          </section>

          <section className="pt-block pt-faq">
            <div className="pt-block-head pt-head-center">
              <p className="pt-eyebrow">Good to know</p>
              <h2>Frequently asked questions</h2>
            </div>
            <TransferFaq />
          </section>

          <section className="pt-block pt-hiw">
            <div className="pt-block-head pt-head-center">
              <p className="pt-eyebrow">How It Works</p>
              <h2>From Booking to Arrival — Simplified</h2>
              <p className="pt-block-sub">Your private transfer, arranged in a few simple steps — from your first search to your destination.</p>
            </div>
            <TransferHowItWorks />
          </section>

        </main>
        <SiteFooter />
      </div></div>
    </>
  );
}
