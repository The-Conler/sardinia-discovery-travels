"use client";

import { useState } from "react";
import { FloatingActions } from "../FloatingActions";
import { StockMark } from "../stock/StockLabel";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { useSiteLang } from "../siteLang";
import { BoatCatalogue, type BoatSearch } from "./BoatCatalogue";
import { BoatTypes } from "./BoatTypes";
import { BoatMosaic } from "./BoatMosaic";
import { BoatReviews } from "./BoatReviews";

const PORTS = ["Palau", "Cannigione", "Olbia", "Santa Teresa", "Golfo Aranci", "San Teodoro", "La Maddalena", "Porto Rafael", "Poltu Quatu"];
const DESTINATIONS = [
  { id: "maddalena", en: "Maddalena Archipelago", it: "Arcipelago di La Maddalena" },
  { id: "tavolara", en: "Tavolara & Molara", it: "Tavolara e Molara" },
  { id: "corsica", en: "Corsica", it: "Corsica" },
];
const MONTHS = [
  { id: "4", en: "April", it: "Aprile" },
  { id: "5", en: "May", it: "Maggio" },
  { id: "6", en: "June", it: "Giugno" },
  { id: "7", en: "July", it: "Luglio" },
  { id: "8", en: "August", it: "Agosto" },
  { id: "9", en: "September", it: "Settembre" },
  { id: "10", en: "October", it: "Ottobre" },
];

function scrollToCatalogue() {
  const el = document.getElementById("catalogue");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" />
    </svg>
  );
}

function GuestsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8" r="2.4" />
      <circle cx="16" cy="9" r="2" />
      <path d="M4.8 18.5c.6-2.6 2.5-4 4.2-4s3.6 1.4 4.2 4" />
      <path d="M13.2 14.6c1.5-.3 3.2.5 4 2.9" />
    </svg>
  );
}

export default function BoatToursPage() {
  const it = useSiteLang() === "it";
  const [port, setPort] = useState("Palau");
  const [destination, setDestination] = useState("maddalena");
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2");
  const [search, setSearch] = useState<BoatSearch | null>(null);

  return (
    <>
      <link rel="preload" as="image" href="/experiences/boat-hero.webp" media="(min-width: 701px)" />
      <link rel="preload" as="image" href="/experiences/boat-hero-m.webp" media="(max-width: 700px)" />
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="boat-page">
            <section className="boat-hero-wrap" aria-label={it ? "Tour in barca" : "Boat tours"}>
              <h1 className="sr-only">{it ? "Tour in barca" : "Boat tours"}</h1>
              <div className="boat-hero">
                <picture>
                  <source media="(max-width: 700px)" srcSet="/experiences/boat-hero-m.webp" />
                  <img
                    src="/experiences/boat-hero.webp"
                    alt="Aerial view of a motor yacht crossing clear turquoise water"
                    decoding="async"
                    fetchPriority="high"
                  />
                </picture>
                <StockMark src="/experiences/boat-hero.webp" corner="right" />
                <div className="boat-hero-shade" />
              </div>

              <form className="boat-book" id="book" aria-label={it ? "Cerca esperienze in barca" : "Search boat experiences"} onSubmit={(event) => { event.preventDefault(); setSearch({ id: Date.now(), port, destination }); scrollToCatalogue(); }}>
                <label className="boat-book-field">
                  <PinIcon />
                  <span>
                    <small>{it ? "Partenza da" : "Departure from"}</small>
                    <select className="boat-book-value" value={port} onChange={(event) => setPort(event.target.value)} aria-label={it ? "Partenza da" : "Departure from"}>
                      <option value="all">{it ? "Tutti i porti" : "All ports"}</option>
                      {PORTS.map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                  </span>
                </label>
                <label className="boat-book-field">
                  <PinIcon />
                  <span>
                    <small>{it ? "Destinazione" : "Destination"}</small>
                    <select className="boat-book-value" value={destination} onChange={(event) => setDestination(event.target.value)} aria-label={it ? "Destinazione" : "Destination"}>
                      <option value="all">{it ? "Tutte le destinazioni" : "All destinations"}</option>
                      {DESTINATIONS.map((item) => <option key={item.id} value={item.id}>{it ? item.it : item.en}</option>)}
                    </select>
                  </span>
                </label>
                <label className="boat-book-field">
                  <CalendarIcon />
                  <span>
                    <small>{it ? "Date" : "Dates"}</small>
                    <select className="boat-book-value" value={month} onChange={(event) => setMonth(event.target.value)} aria-label={it ? "Date" : "Dates"}>
                      <option value="">{it ? "Scegli date" : "Select dates"}</option>
                      {MONTHS.map((item) => <option key={item.id} value={item.id}>{it ? item.it : item.en}</option>)}
                    </select>
                  </span>
                </label>
                <label className="boat-book-field">
                  <GuestsIcon />
                  <span>
                    <small>{it ? "Ospiti" : "Guests"}</small>
                    <select className="boat-book-value" value={guests} onChange={(event) => setGuests(event.target.value)} aria-label={it ? "Ospiti" : "Guests"}>
                      {Array.from({ length: 11 }, (_, index) => String(index + 1)).concat("12+").map((value) => (
                        <option key={value} value={value}>{value === "12+" ? (it ? "12+ ospiti" : "12+ guests") : value === "1" ? (it ? "1 ospite" : "1 guest") : (it ? `${value} ospiti` : `${value} guests`)}</option>
                      ))}
                    </select>
                  </span>
                </label>
                <button className="boat-book-search" type="submit">
                  {it ? "Cerca" : "Search"}
                </button>
              </form>
            </section>

            <BoatTypes />

            <BoatCatalogue search={search} />

            <BoatMosaic />

            <BoatReviews />

          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
