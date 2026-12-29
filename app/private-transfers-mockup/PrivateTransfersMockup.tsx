"use client";

import type { MouseEvent } from "react";
import { useSiteLang } from "../siteLang";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { UiArrow } from "../UiGlyph";
import { TRANSFER_COPY } from "../private-transfers/copy";
import { TransferBooking } from "../private-transfers/TransferBooking";
import { TransferFaq } from "../private-transfers/TransferFaq";

const HERO = "/transfers/opening.webp";

function scrollToPlanner(event: MouseEvent<HTMLButtonElement>) {
  const target = document.getElementById("booking");
  if (!target) return;
  event.preventDefault();
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo?: (node: Element, smooth: boolean, position: string) => void } } }).ScrollSmoother?.get?.();
  if (smoother?.scrollTo) smoother.scrollTo(target, true, "top 128px");
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    target.querySelector<HTMLInputElement>(".pt-ac input")?.focus();
  }, 420);
}

export function PrivateTransfersMockup() {
  const it = useSiteLang() === "it";
  const t = TRANSFER_COPY[it ? "it" : "en"];
  const facts = [
    { icon: "pin", label: t.facts[0].label, value: t.facts[0].value },
    { icon: "car", label: t.facts[1].label, value: t.facts[1].value },
    { icon: "wallet", label: t.facts[2].label, value: t.facts[2].value },
    { icon: "plane", label: t.facts[3].label, value: t.facts[3].value },
  ];
  const steps = it
    ? [
        { icon: "pin", title: t.steps[0].title, text: t.steps[0].text },
        { icon: "mail", title: t.steps[1].title, text: t.steps[1].text },
        { icon: "checkCircle", title: t.steps[2].title, text: t.steps[2].text },
      ]
    : [
        { icon: "pin", title: t.steps[0].title, text: t.steps[0].text },
        { icon: "mail", title: t.steps[1].title, text: t.steps[1].text },
        { icon: "checkCircle", title: t.steps[2].title, text: t.steps[2].text },
      ];

  return (
    <main className="pt-page pt-mock ht-page ht-stay-page">
      <section className="ht-hero ht-stay-hero" aria-labelledby="pt-mock-hero-title">
        <div className="ht-hero-media">
          <img src={HERO} alt={it ? "Strada costiera sopra il mare in Sardegna" : "Coastal road above the sea in Sardinia"} decoding="async" fetchPriority="high" />
          <StockMark src={HERO} corner="right" />
          <div className="ht-hero-shade" />
        </div>
        <div className="ht-stay-hero-copy">
          <p className="ht-stay-badge">{it ? "Transfer privati" : "Private transfers"}</p>
          <h1 id="pt-mock-hero-title">{it ? "Transfer privati in Sardegna" : "Private Sardinia transfers"}</h1>
          <p className="ht-stay-lead">
            {it
              ? "Aeroporti, porti, hotel e ville nel nord Sardegna, con una tariffa fissa concordata prima di partire."
              : "Airports, ferry ports, hotels and villas across northern Sardinia, with one fixed fare agreed before you travel."}
          </p>
          <button type="button" className="ht-stay-bar" onClick={scrollToPlanner}>
            <span className="ht-stay-bar-icon" aria-hidden="true"><HIcon name="car" size={20} /></span>
            <span className="ht-stay-bar-copy">
              <strong>{it ? "Pianifica un transfer" : "Plan a transfer"}</strong>
              <small>{it ? "Partenza, destinazione, data" : "Pickup, destination, date"}</small>
            </span>
            <span className="ht-stay-bar-go" aria-hidden="true"><HIcon name="arrowRight" size={18} /></span>
          </button>
        </div>
      </section>

      <section className="ht-section pt-mock-facts" aria-label={it ? "Dettagli del transfer" : "Transfer details"}>
        <div className="ht-inner">
          <ol className="ht-steps pt-mock-fact-grid">
            {facts.map((fact) => (
              <li className="ht-step" key={fact.label}>
                <span className="ht-step-top">
                  <span className="ht-step-badge"><HIcon name={fact.icon} size={26} /></span>
                </span>
                <h3 className="ht-step-title">{fact.value}</h3>
                <p className="ht-step-text">{fact.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TransferBooking mockupHeader />

      <section className="ht-section ht-stay-how" id="how-booking-works" aria-labelledby="pt-mock-how-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <p className="ht-kicker">{it ? "Prenotazione" : "Booking"}</p>
              <h2 id="pt-mock-how-title" className="ht-title">{it ? "Come funziona la prenotazione" : "How booking works"}</h2>
            </div>
            <p className="ht-lead">{it ? "Tre passaggi, dalla richiesta al ritiro con l'autista." : "Three steps, from the request to meeting your driver."}</p>
          </div>
          <ol className="ht-steps">
            {steps.map((step) => (
              <li className="ht-step" key={step.title}>
                <span className="ht-step-top">
                  <span className="ht-step-badge"><HIcon name={step.icon} size={26} /></span>
                </span>
                <h3 className="ht-step-title">{step.title}</h3>
                <p className="ht-step-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TransferFaq mockupHeader />

      <section className="ht-section pt-mock-custom" aria-labelledby="pt-custom-title">
        <div className="ht-inner">
          <div className="pt-custom-banner">
            <img src="/destinations/west-sardinia.webp" alt="" />
            <div className="pt-custom-copy">
              <h2 id="pt-custom-title">{t.customTitle}</h2>
              <p>{t.customLead}</p>
              <a className="pt-cream" href="/plan-your-trip">
                {t.customCta} <UiArrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
