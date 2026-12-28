"use client";

import { useState } from "react";
import { StockMark } from "../stock/StockLabel";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { useSiteLang } from "../siteLang";
import { BoatCatalogue, type BoatSearch } from "./BoatCatalogue";
import { importedCatalogueCards } from "./importedTours";
import { BoatTypes } from "./BoatTypes";
import { BoatMosaic } from "./BoatMosaic";
import { BoatReviews } from "./BoatReviews";
import { MobileOpening, OpeningStatusBar, openingMatches } from "../MobileOpening";
import { OpeningIcon } from "../openingIcons";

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

function BoatSearchForm({
  it, port, destination, month, guests, setPort, setDestination, setMonth, setGuests, onSubmit,
}: {
  it: boolean;
  port: string;
  destination: string;
  month: string;
  guests: string;
  setPort: (value: string) => void;
  setDestination: (value: string) => void;
  setMonth: (value: string) => void;
  setGuests: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <form className="boat-book" id="book" aria-label={it ? "Cerca esperienze in barca" : "Search boat experiences"} onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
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
  const [sheetOpen, setSheetOpen] = useState(false);
  const [typeChip, setTypeChip] = useState("all");
  const [query, setQuery] = useState("");
  const boatResults = importedCatalogueCards(it ? "it" : "en").map((card) => ({
    id: card.id,
    title: card.title,
    detail: [card.departure, card.duration].filter(Boolean).join(" · "),
    href: card.href,
    haystack: `${card.description} ${card.locations.join(" ")} ${card.boats.join(" ")}`,
  }));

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
              <MobileOpening
                photo="/experiences/boat-hero-m.webp"
                photoAlt="Aerial view of a motor yacht crossing clear turquoise water"
                kicker={it ? "Esplora" : "Explore"}
                title={it ? "Tour in barca" : "Boat Tours"}
                prompt={it ? "Dove vuoi navigare?" : "Where do you want to sail?"}
                searchLabel={it ? "Cerca esperienze in barca" : "Search boat experiences"}
                chipsHeading={it ? "Tipo" : "Type"}
                chips={[
                  { id: "Catamaran", label: it ? "Catamarano" : "Catamaran", icon: <OpeningIcon id="Catamaran" /> },
                  { id: "Sailboat", label: it ? "Barca a vela" : "Sailboat", icon: <OpeningIcon id="Sailboat" /> },
                  { id: "Monomaran", label: it ? "Monomarano" : "Monomaran", icon: <OpeningIcon id="Monomaran" /> },
                  { id: "RIB", label: it ? "Gommone" : "RIB", icon: <OpeningIcon id="RIB" /> },
                  { id: "Yacht", label: "Yacht", icon: <OpeningIcon id="Yacht" /> },
                ]}
                activeChip={typeChip}
                onChip={(id) => {
                  setTypeChip(id);
                  window.dispatchEvent(new CustomEvent("sdt-boat-type", { detail: id === "Yacht" ? "Motorboat" : id }));
                  scrollToCatalogue();
                }}
                destinationsHeading={it ? "Destinazioni" : "Destinations"}
                destinations={[
                  { id: "La Maddalena", name: "La Maddalena", img: "/destinations/north/nd-la-maddalena.webp" },
                  { id: "Stintino", name: "Stintino", img: "/destinations/north/nd-stintino.webp" },
                  { id: "Alghero", name: "Alghero", img: "/destinations/north/nd-alghero.webp" },
                  { id: "Palau", name: "Palau", img: "/experiences/boat-maddalena-1.webp" },
                  { id: "Olbia", name: "Olbia", img: "/destinations/north/nd-costa-smeralda.webp" },
                  { id: "Cagliari", name: "Cagliari", img: "/experiences/boat-mosaic/cagliari.webp" },
                ]}
                onDestination={(id) => {
                  setPort(id);
                  setSearch({ id: Date.now(), port: id, destination: "all" });
                  scrollToCatalogue();
                }}
                open={sheetOpen}
                onOpen={() => setSheetOpen(true)}
                onClose={() => setSheetOpen(false)}
                sheetLabel={it ? "Cerca" : "Search"}
                closeLabel={it ? "Chiudi" : "Close"}
                results={boatResults}
                resultsTarget="catalogue"
                query={query}
                onQuery={setQuery}
                it={it}
                heroSearch={{
                  summary: [
                    port === "all" ? (it ? "Tutti i porti" : "All ports") : port,
                    month ? (it ? MONTHS.find((item) => item.id === month)?.it : MONTHS.find((item) => item.id === month)?.en) || (it ? "Qualsiasi data" : "Any dates") : (it ? "Qualsiasi data" : "Any dates"),
                    guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`),
                  ].join(" · "),
                  onSearch: () => {
                    setSearch({ id: Date.now(), port, destination });
                    scrollToCatalogue();
                  },
                  fields: [
                    { id: "location", label: it ? "Partenza da" : "Departure from", valueLabel: port === "all" ? (it ? "Tutti i porti" : "All ports") : port, icon: "pin", value: port, onChange: setPort, options: [{ value: "all", label: it ? "Tutti i porti" : "All ports" }, ...PORTS.map((name) => ({ value: name, label: name }))] },
                    { id: "experience", label: it ? "Destinazione" : "Destination", valueLabel: destination === "all" ? (it ? "Tutte le destinazioni" : "All destinations") : (DESTINATIONS.find((item) => item.id === destination)?.[it ? "it" : "en"] || destination), icon: "binoculars", value: destination, onChange: setDestination, options: [{ value: "all", label: it ? "Tutte le destinazioni" : "All destinations" }, ...DESTINATIONS.map((item) => ({ value: item.id, label: it ? item.it : item.en }))] },
                    { id: "dates", label: it ? "Date" : "Dates", valueLabel: month ? (it ? MONTHS.find((item) => item.id === month)?.it : MONTHS.find((item) => item.id === month)?.en) || "" : (it ? "Scegli date" : "Select dates"), icon: "calendar", value: month, onChange: setMonth, options: [{ value: "", label: it ? "Scegli date" : "Select dates" }, ...MONTHS.map((item) => ({ value: item.id, label: it ? item.it : item.en }))] },
                    { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), icon: "people", stepper: { value: guests === "12+" ? 12 : Number(guests), min: 1, max: 12, display: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), onChange: (value) => setGuests(value >= 12 ? "12+" : String(value)) } },
                  ],
                }}
                status={{
                  count: boatResults.filter((item) => openingMatches(`${item.title} ${item.detail ?? ""} ${item.haystack ?? ""}`, query)).length,
                  active: Boolean(query.trim()) || typeChip !== "all",
                  onReset: () => {
                    setQuery("");
                    setTypeChip("all");
                    setSearch(null);
                    window.dispatchEvent(new CustomEvent("sdt-boat-type", { detail: "all" }));
                    window.dispatchEvent(new CustomEvent("sdt-boat-place", { detail: "all" }));
                  },
                }}
              >
                <BoatSearchForm
                  it={it}
                  port={port}
                  destination={destination}
                  month={month}
                  guests={guests}
                  setPort={setPort}
                  setDestination={setDestination}
                  setMonth={setMonth}
                  setGuests={setGuests}
                  onSubmit={() => {
                    setSearch({ id: Date.now(), port, destination });
                    setSheetOpen(false);
                    scrollToCatalogue();
                  }}
                />
              </MobileOpening>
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

              <BoatSearchForm
                it={it}
                port={port}
                destination={destination}
                month={month}
                guests={guests}
                setPort={setPort}
                setDestination={setDestination}
                setMonth={setMonth}
                setGuests={setGuests}
                onSubmit={() => {
                  setSearch({ id: Date.now(), port, destination });
                  scrollToCatalogue();
                }}
              />
            </section>

            <BoatTypes />

            <OpeningStatusBar
              it={it}
              count={boatResults.filter((item) => openingMatches(`${item.title} ${item.detail ?? ""} ${item.haystack ?? ""}`, query)).length}
              active={Boolean(query.trim()) || typeChip !== "all"}
              onReset={() => {
                setQuery("");
                setTypeChip("all");
                setSearch(null);
                window.dispatchEvent(new CustomEvent("sdt-boat-type", { detail: "all" }));
                window.dispatchEvent(new CustomEvent("sdt-boat-place", { detail: "all" }));
              }}
            />
            <BoatCatalogue search={search} query={query} />

            <BoatMosaic />

            <BoatReviews />

          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
