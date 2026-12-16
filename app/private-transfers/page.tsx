import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import "./private-transfers.css";
import { TransferBooking } from "./TransferBooking";
import { TransferOpening } from "./TransferOpening";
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
          <section className="pt-open" aria-label="Private transfers">
            <img className="pt-open-photo" src="/transfers/opening.webp" alt="A van on a coastal road above turquoise water" />
            <p className="pt-open-note">illustrative image</p>
            <div className="pt-open-copy">
              <h1>Private transfers</h1>
              <p>Airports, ferry ports and stays in northern Sardinia.</p>
            </div>
            <TransferOpening />
          </section>

          <section className="pt-schedule" aria-label="Ways to travel">
            <div className="pt-schedule-copy">
              <h2>Private transfers on your schedule.</h2>
              <p>From airport arrivals to evenings out. Arrange one ride, a return journey or a driver throughout your holiday.</p>
              <ul>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.2" /></svg>
                  <div><strong>Single transfers</strong><span>Airports, ports, hotels and any destination.</span></div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" /></svg>
                  <div><strong>Days &amp; evenings out</strong><span>Beaches, restaurants and clubs, with a return pickup.</span></div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>
                  <div><strong>A driver for your stay</strong><span>Selected dates or your entire holiday.</span></div>
                </li>
              </ul>
              <a className="pt-schedule-go" href="#pt-booking">Plan your transfer <span aria-hidden="true">→</span></a>
            </div>
            <figure>
              <img src="/transfers/schedule.webp" alt="A couple walking to a black van with a suitcase" />
              <figcaption>illustrative image</figcaption>
            </figure>
          </section>

          <section className="pt-booking-section" id="pt-booking" aria-label="Book a transfer">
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
