"use client";

import { UiCheck, UiCross, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { StockMark } from "../stock/StockLabel";
import { openBasketDrawer, useBasket } from "../basket/store";
import { detailCopy } from "./copy";
import { itineraryStopView } from "../itineraryTime";
import type { DetailModel } from "./model";
import "./experience-detail.css";
import "./hero-fade.css";
import { JsonLd } from "../JsonLd";
import { trackViewExperience } from "../analytics";

function fact(model: DetailModel, test: RegExp) {
  return [...model.about, ...model.meta].find((item) => test.test(item.label))?.value || "";
}

function FeatIcon({ kind }: { kind: string }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "#2F7F88", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === "cancel") {
    return <svg {...common}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></svg>;
  }
  if (kind === "pay") {
    return <svg {...common}><rect width="20" height="14" x="2" y="5" rx="2" /><path d="M2 10h20" /></svg>;
  }
  if (kind === "duration") {
    return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
  }
  if (kind === "lang") {
    return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>;
  }
  return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}

function MetaIcon({ kind }: { kind: "clock" | "users" | "pin" }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === "clock") return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
  if (kind === "users") return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  return <svg {...common}><path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><circle cx="12" cy="5" r="3" /></svg>;
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function HeroFadeDetailView({
  model,
  booking,
  basketOn = false,
  onBasket,
  onCheck,
}: {
  model: DetailModel;
  booking: ReactNode;
  basketOn?: boolean;
  onBasket?: () => void;
  onCheck?: () => void;
}) {
  const copy = detailCopy(model.it);
  const photos = model.photos.filter((photo) => photo.src);
  const basket = useBasket();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [light, setLight] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [ctaAway, setCtaAway] = useState(false);
  const duration = fact(model, /durat|hour|ore/i);
  const group = fact(model, /group|guest|people|partecip|ospit|grupp/i);
  const place = fact(model, /depart|partenz|place|luogo|location|meet|incontro|zona|area/i) || model.departure || "";
  const languages = fact(model, /lang|lingu/i);
  const description = model.overview.join("\n\n") || model.lead;
  const long = description.length > 280;
  const shownDesc = !long || more ? description : `${description.slice(0, 260).trim()}…`;
  const badge = model.cancelBoat ? (model.it ? "Tour in barca" : "Boat Tour") : (model.badges.filter(Boolean)[0] || (model.it ? "Esperienza" : "Experience"));
  const price = model.priceLine || (model.it ? "Prezzo su richiesta" : "Price on request");
  const meta = [
    duration ? { kind: "clock" as const, value: duration } : null,
    group ? { kind: "users" as const, value: group } : null,
    place ? { kind: "pin" as const, value: place } : null,
  ].filter((item): item is { kind: "clock" | "users" | "pin"; value: string } => !!item).slice(0, 3);
  const rows = [
    { key: "cancel", title: copy.flexCancel, text: model.cancelBoat ? copy.cancelShared : copy.cancelStandard },
    { key: "pay", title: copy.requestNow, text: copy.requestNowLead },
    duration && (model.departure || model.returning) && (model.departure || model.returning) !== duration ? { key: "duration", title: model.it ? `Durata ${duration}` : `Duration ${duration}`, text: model.departure || model.returning || duration } : null,
    languages || model.cancelBoat ? { key: "lang", title: model.cancelBoat ? "Skipper" : (model.it ? "Guida" : "Guide"), text: languages || (model.it ? "Accompagnati da un professionista locale" : "Hosted by a local professional") } : null,
    group ? { key: "group", title: model.it ? "Gruppo" : "Group size", text: group } : null,
  ].filter((row): row is { key: string; title: string; text: string } => !!row);
  const faqs = [
    model.departure ? { id: "meeting", title: copy.meeting, body: [model.departure, model.returning].filter(Boolean).join(" · ") } : null,
    model.bring.length ? { id: "bring", title: copy.bring, body: model.bring.join(" · ") } : null,
    model.know.length ? { id: "know", title: copy.know, body: model.know.join(" · ") } : null,
  ].filter((item): item is { id: string; title: string; body: string } => !!item);

  useEffect(() => {
    if (light == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLight(null);
      if (event.key === "ArrowRight") setLight((index) => index == null ? index : (index + 1) % photos.length);
      if (event.key === "ArrowLeft") setLight((index) => index == null ? index : (index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light, photos.length]);

  useEffect(() => {
    trackViewExperience(model.title, typeof window === "undefined" ? "" : window.location.pathname);
  }, [model.title]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const book = document.getElementById("hf-book");
    const footer = document.querySelector("[data-footer-2]");
    if (!book && !footer) return;
    const seen = new Set<Element>();
    const sync = () => setCtaAway(seen.size > 0);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      sync();
    }, { threshold: 0.08, rootMargin: "0px 0px -12% 0px" });
    if (book) observer.observe(book);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToBook = () => {
    const el = document.getElementById("hf-book");
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (node: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (el && smoother) smoother.scrollTo(el, true, "top 80px");
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ed hf">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: model.title,
        description: model.lead || model.overview[0] || model.title,
        touristType: model.badges.filter(Boolean)[0] || "Traveler",
        provider: { "@type": "TravelAgency", name: "Sardinia Discovery Travels", url: "https://sardiniadiscoverytravels.com" },
      }} />
      <div className="hf-hero">
        {photos[0] ? (
          <button type="button" onClick={() => setLight(0)} style={{ display: "block", width: "100%", height: "100%", padding: 0, border: 0, background: "transparent", cursor: "pointer" }}>
            <img src={photos[0].src} srcSet={photos[0].srcSet} sizes={photos[0].srcSet ? "(max-width: 767px) 200vw, 100vw" : undefined} alt={photos[0].alt} />
            <StockMark src={photos[0].src} />
          </button>
        ) : null}
        <div className="hf-hero-top" aria-hidden="true" />
        <div className="hf-hero-fade" aria-hidden="true" />
        <div className="hf-bar">
          <a className="hf-back" href={model.backHref}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            {model.it ? "Indietro" : "Back"}
          </a>
          <div className="hf-actions">
            {onBasket ? (
              <button type="button" className="hf-iconbtn" aria-pressed={basketOn} aria-label={basketOn ? copy.basketOn : copy.basket} onClick={onBasket}>
                <BagIcon />
              </button>
            ) : null}
            <a className="hf-iconbtn" href={model.backHref} aria-label={copy.close}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </a>
          </div>
        </div>
      </div>

      <header className="hf-intro">
        <p className="hf-badge">{badge}</p>
        <h1>{model.title}</h1>
        {meta.length ? (
          <p className="hf-meta">
            {meta.map((item, index) => (
              <span key={`${item.kind}-${item.value}`}>
                {index > 0 ? <i aria-hidden="true" /> : null}
                <MetaIcon kind={item.kind} />
                {item.value}
              </span>
            ))}
          </p>
        ) : null}
        {model.lead ? <p className="hf-lead">{model.lead}</p> : null}
      </header>

      <div className="hf-body">
        <div className="hf-feats">
          {rows.map((row) => (
            <div className="hf-feat" key={row.key}>
              <span className="hf-ico" aria-hidden="true"><FeatIcon kind={row.key} /></span>
              <div>
                <b>{row.title}</b>
                <p>{row.text}</p>
              </div>
            </div>
          ))}
        </div>

        {model.highlights.filter((item) => {
          const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
          if (!needle) return false;
          const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
          return !hay.includes(needle);
        }).length ? (
          <section className="hf-sec">
            <h2>{copy.highlights}</h2>
            <ul className="hf-bullets">{model.highlights.filter((item) => {
              const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
              const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
              return needle && !hay.includes(needle);
            }).map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ) : null}

        {model.steps.length ? (
          <section className="hf-sec">
            <h2>{copy.itinerary}</h2>
            {model.stepNote ? <p>{model.stepNote}</p> : null}
            <ol className="hf-time">
              {model.steps.map((step, index) => {
                const stop = itineraryStopView(step, index, model.it ? "it" : "en");
                return (
                  <li key={`${step.title}-${index}`}>
                    {stop.mobile ? <small>{stop.mobile}</small> : null}
                    <span aria-hidden="true" />
                    <div>
                      <b>{stop.text}</b>
                      {stop.detail ? <p>{stop.detail}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ) : null}

        {description ? (
          <section className="hf-sec">
            <h2>{model.overviewTitle || copy.fullDesc}</h2>
            <p>{shownDesc}</p>
            {long ? <button type="button" className="hf-more" onClick={() => setMore(!more)}>{more ? copy.seeLess : copy.seeMore}</button> : null}
          </section>
        ) : null}

        {photos.length > 1 ? (
          <section className="hf-sec">
            <h2>{model.it ? "Galleria" : "Gallery"}</h2>
            <div className="hf-gallery">
              {photos.slice(1, 5).map((photo, index) => {
                const photoIndex = index + 1;
                const extra = photos.length - 5;
                const showMore = index === 3 && extra > 0;
                return (
                  <button type="button" key={photo.src} onClick={() => setLight(photoIndex)} aria-label={showMore ? (model.it ? `Apri la galleria, altre ${extra} foto` : `Open gallery, ${extra} more photos`) : photo.alt}>
                    <img src={photo.src} srcSet={photo.srcSet} alt={photo.alt} />
                    {showMore ? <span className="hf-gallery-more">+{extra}</span> : null}
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}

        {model.included.length || model.excluded.length ? (
          <section className="hf-sec">
            <h2>{copy.includes}</h2>
            <ul className="hf-inc">
              {model.included.map((item) => <li key={item}><UiCheck />{item}</li>)}
              {model.excluded.map((item) => <li key={item} className="is-out"><UiCross />{item}</li>)}
            </ul>
          </section>
        ) : null}

        {model.extras.map((extra) => (
          <section className="hf-sec" key={extra.title}>
            <h2>{extra.title}</h2>
            <ul className="hf-plain">{extra.lines.map((line) => <li key={line}>{line}</li>)}</ul>
          </section>
        ))}

        {faqs.map((item) => (
          <div className="hf-acc" key={item.id}>
            <button type="button" aria-expanded={openFaq === item.id} onClick={() => setOpenFaq(openFaq === item.id ? null : item.id)}>
              {item.title}
              <span aria-hidden="true">{openFaq === item.id ? "–" : "+"}</span>
            </button>
            {openFaq === item.id ? <p>{item.body}</p> : null}
          </div>
        ))}

        <section className="hf-sec">
          <h2>{copy.cancel}</h2>
          <dl className="hf-cancel">
            {(model.cancelBoat ? copy.cancelBoatRows : copy.cancelRows).map(([when, refund]) => (
              <div key={when}><dt>{when}</dt><dd>{refund}</dd></div>
            ))}
          </dl>
        </section>

        <div className="hf-book" id="hf-book">
          {booking}
        </div>
      </div>

      {mounted ? createPortal(
        <div className={`hf-cta${ctaAway ? " is-away" : ""}`}>
          <div>
            {duration ? <b>{duration}</b> : null}
            <small>{price}</small>
          </div>
          <div className="hf-cta-actions">
            <button type="button" className="hf-cta-go" onClick={onCheck || scrollToBook}>{copy.request}</button>
            <button type="button" className="hf-cta-bag" aria-label={model.it ? "Apri la selezione" : "Open your trip selection"} onClick={() => openBasketDrawer()}>
              <BagIcon />
              {basket.length > 0 ? <i>{basket.length}</i> : null}
            </button>
          </div>
        </div>,
        document.body,
      ) : null}

      {light != null && photos[light] && typeof document !== "undefined" ? createPortal(
        <div className="hf-light" role="dialog" aria-modal="true" aria-label={copy.photos}>
          <button type="button" className="hf-light-back" aria-label={copy.close} onClick={() => setLight(null)} />
          <button type="button" className="hf-light-x" aria-label={copy.close} onClick={() => setLight(null)}><UiCross /></button>
          {photos.length > 1 ? (
            <button type="button" className="hf-light-side is-prev" aria-label={copy.prev} onClick={() => setLight((index) => index == null ? index : (index - 1 + photos.length) % photos.length)}><UiChevronLeft /></button>
          ) : null}
          <img src={photos[light].src} srcSet={photos[light].srcSet} alt={photos[light].alt} />
          {photos.length > 1 ? (
            <button type="button" className="hf-light-side is-next" aria-label={copy.next} onClick={() => setLight((index) => index == null ? index : (index + 1) % photos.length)}><UiChevronRight /></button>
          ) : null}
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
