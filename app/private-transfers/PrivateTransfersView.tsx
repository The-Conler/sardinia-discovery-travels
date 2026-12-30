"use client";

import { UiArrow } from "../UiGlyph";

import type { MouseEvent } from "react";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";
import { TransferBooking } from "./TransferBooking";
import { TransferFaq } from "./TransferFaq";
import { TransferHowItWorks } from "./TransferHowItWorks";

function scrollToBooking(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById("booking");
  if (!target) return;
  event.preventDefault();
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo?: (node: Element, smooth: boolean, position: string) => void } } }).ScrollSmoother?.get?.();
  if (smoother?.scrollTo) smoother.scrollTo(target, true, "top 128px");
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function FactIcon({ kind }: { kind: number }) {
  const p = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === 0) return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
  if (kind === 1) return <svg {...p}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></svg>;
  if (kind === 2) return <svg {...p}><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" /><circle cx="7.5" cy="7.5" r=".5" /></svg>;
  return <svg {...p}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /></svg>;
}

export function PrivateTransfersView() {
  const t = TRANSFER_COPY[useSiteLang()];
  return (
    <main className="pt-page">
      <section className="pt-hero" aria-label={t.pill}>
        <img className="pt-hero-photo" src="/transfers/opening.webp" alt={useSiteLang() === "it" ? "Trasferimento privato sulla costa sarda" : "Private transfer along the Sardinian coast"} decoding="async" fetchPriority="high" />
        <div className="pt-hero-inner">
          <span className="pt-pill is-solid">{t.pill}</span>
          <h1>
            {t.titleBefore} <em>{t.titleAccent}</em>
            {t.titleAfter}
          </h1>
          <p className="pt-hero-lead">{t.lead}</p>
          <a className="pt-cream" href="#booking" onClick={scrollToBooking}>
            {t.heroCta} <UiArrow />
          </a>
        </div>
      </section>

      <section className="pt-benefits" aria-label={t.pill}>
        <ul className="pt-facts">
          {t.facts.map((fact, i) => (
            <li key={fact.label}>
              <span className="pt-fact-label"><FactIcon kind={i} />{fact.label}</span>
              <strong>{fact.value}</strong>
            </li>
          ))}
        </ul>
      </section>

      <TransferBooking />
      <TransferHowItWorks />
      <TransferFaq />

      <section className="pt-custom" aria-labelledby="pt-custom-title">
        <div className="pt-custom-banner">
          <img src="/destinations/west-sardinia.webp" alt="" aria-hidden="true" />
          <div className="pt-custom-copy">
            <h2 id="pt-custom-title">{t.customTitle}</h2>
            <p>{t.customLead}</p>
            <a className="pt-cream" href="/plan-your-trip">
              {t.customCta} <UiArrow />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
