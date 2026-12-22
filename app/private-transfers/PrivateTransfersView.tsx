"use client";

import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";
import { TransferBooking } from "./TransferBooking";
import { TransferFaq } from "./TransferFaq";
import { TransferHowItWorks } from "./TransferHowItWorks";

export function PrivateTransfersView() {
  const t = TRANSFER_COPY[useSiteLang()];
  return (
    <main className="pt-page">
      <section className="pt-hero" aria-label={t.eyebrow}>
        <img className="pt-hero-photo" src="/transfers/opening.webp" alt="" />
        <div className="pt-hero-lockup">
          <div>
            <p className="pt-kicker">{t.eyebrow}</p>
            <h1>{t.title}</h1>
          </div>
          <div className="pt-hero-aside">
            <p>{t.lead}</p>
            <a className="pt-cream" href="#booking">
              {t.heroCta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <TransferBooking />
      <TransferHowItWorks />
      <TransferFaq />
    </main>
  );
}
