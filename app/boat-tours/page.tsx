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
import { BoatSearchForm, BOAT_DESTINATIONS, BOAT_MONTHS, BOAT_PORTS } from "./BoatSearchForm";
import { HeroSearchMobile, guestSummary } from "../HeroSearchMobile";

function scrollToCatalogue() {
  const el = document.getElementById("catalogue");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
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
              <div className="boat-desk-search">
                <HeroSearchMobile
                  desktopBar
                  it={it}
                  title={it ? "Trova esperienze" : "Find experiences"}
                  summary={[
                    port === "all" ? (it ? "Tutti i porti" : "All ports") : port,
                    month ? (BOAT_MONTHS.find((item) => item.id === month)?.[it ? "it" : "en"] || month) : (it ? "Qualsiasi data" : "Any dates"),
                    guestSummary(guests, it),
                  ].join(" · ")}
                  onSearch={() => {
                    setSearch({ id: Date.now(), port, destination });
                    scrollToCatalogue();
                  }}
                  fields={[
                    { id: "location", label: it ? "Partenza da" : "Departure from", valueLabel: port === "all" ? (it ? "Tutti i porti" : "All ports") : port, icon: "pin", value: port, onChange: setPort, options: [{ value: "all", label: it ? "Tutti i porti" : "All ports" }, ...BOAT_PORTS.map((name) => ({ value: name, label: name }))] },
                    { id: "experience", label: it ? "Destinazione" : "Destination", valueLabel: destination === "all" ? (it ? "Tutte le destinazioni" : "All destinations") : (BOAT_DESTINATIONS.find((item) => item.id === destination)?.[it ? "it" : "en"] || destination), icon: "binoculars", value: destination, onChange: setDestination, options: [{ value: "all", label: it ? "Tutte le destinazioni" : "All destinations" }, ...BOAT_DESTINATIONS.map((item) => ({ value: item.id, label: it ? item.it : item.en }))] },
                    { id: "dates", label: it ? "Date" : "Dates", valueLabel: month ? (BOAT_MONTHS.find((item) => item.id === month)?.[it ? "it" : "en"] || month) : (it ? "Scegli date" : "Select dates"), icon: "calendar", value: month, onChange: setMonth, options: [{ value: "", label: it ? "Scegli date" : "Select dates" }, ...BOAT_MONTHS.map((item) => ({ value: item.id, label: it ? item.it : item.en }))] },
                    { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: guestSummary(guests, it), icon: "people", stepper: { value: guests === "12+" ? 12 : Number(guests), min: 1, max: 12, display: guestSummary(guests, it), onChange: (value) => setGuests(value >= 12 ? "12+" : String(value)) } },
                  ]}
                />
              </div>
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
