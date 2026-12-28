"use client";

import { useMemo, useState } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import type { StyledCard } from "./data";
import { Catalogue } from "./Catalogue";
import { KIND_LABEL, KindIcon, TREK_KINDS, type TrekKind, kindsFor } from "./kinds";
import { MobileOpening, OpeningStatusBar, openingMatches } from "../MobileOpening";
import { OpeningIcon } from "../openingIcons";
import "./styled.css";

const MONTHS = [
  { id: "4", en: "April", it: "Aprile" },
  { id: "5", en: "May", it: "Maggio" },
  { id: "6", en: "June", it: "Giugno" },
  { id: "7", en: "July", it: "Luglio" },
  { id: "8", en: "August", it: "Agosto" },
  { id: "9", en: "September", it: "Settembre" },
  { id: "10", en: "October", it: "Ottobre" },
];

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

function scrollToList() {
  const el = document.getElementById("category-list");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function CategoryListing({ title, photo, cards }: { title: { en: string; it: string }; photo: string; cards: StyledCard[] }) {
  const it = useSiteLang() === "it";
  const [place, setPlace] = useState("all");
  const [kind, setKind] = useState<"all" | TrekKind>("all");
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const label = it ? title.it : title.en;
  const places = useMemo(() => {
    const names = cards.map((card) => (card.place ? (it ? card.place.it : card.place.en) : "")).filter(Boolean);
    return [...new Set(names)];
  }, [cards, it]);
  const cardKinds = (card: StyledCard) => card.group === "escursioni" ? kindsFor(card.slug) : [];
  const hasKinds = cards.some((card) => cardKinds(card).length > 0);
  const usedKinds = TREK_KINDS.filter((item) => cards.some((card) => cardKinds(card).includes(item)));
  const shown = cards.filter((card) => {
    const placeOk = place === "all" || Boolean(card.place && (it ? card.place.it : card.place.en) === place);
    const kindOk = kind === "all" || cardKinds(card).includes(kind);
    const blob = `${it ? card.title.it : card.title.en} ${it ? card.text.it : card.text.en} ${card.place ? (it ? card.place.it : card.place.en) : ""} ${card.badge ? (it ? card.badge.it : card.badge.en) : ""}`;
    return placeOk && kindOk && openingMatches(blob, query);
  });
  const emptyLabel = kind !== "all"
    ? (it ? "Nessuna esperienza in questa categoria." : "No experiences in this category.")
    : (it ? "Nessuna esperienza in questa località." : "No experiences in this location.");

  return (
    <>
      <section className="sx-hero sx-hero-open" aria-label={label}>
        <h1 className="sr-only">{label}</h1>
        <MobileOpening
          photo={photo}
          photoAlt=""
          kicker={it ? "Esplora" : "Explore"}
          title={label}
          prompt={it ? "Dove vuoi andare?" : "Where do you want to go?"}
          searchLabel={it ? `Cerca ${label}` : `Search ${label}`}
          chipsHeading={hasKinds ? (it ? "Tipo" : "Type") : (places.length ? (it ? "Località" : "Location") : undefined)}
          chips={hasKinds
            ? usedKinds.map((item) => ({ id: item, label: it ? KIND_LABEL[item].it : KIND_LABEL[item].en, icon: <KindIcon kind={item} /> }))
            : places.map((name) => ({ id: name, label: name, icon: <OpeningIcon id="pin" /> }))}
          activeChip={hasKinds ? kind : place}
          onChip={(id) => {
            if (hasKinds) setKind(id as TrekKind);
            else setPlace(id);
            scrollToList();
          }}
          open={sheetOpen}
          onOpen={() => setSheetOpen(true)}
          onClose={() => setSheetOpen(false)}
          sheetLabel={it ? "Cerca" : "Search"}
          closeLabel={it ? "Chiudi" : "Close"}
          results={cards.map((card) => ({
            id: card.slug,
            title: it ? card.title.it : card.title.en,
            detail: card.place ? (it ? card.place.it : card.place.en) : undefined,
            href: card.href || `/${card.group}/${card.slug}`,
            haystack: `${it ? card.text.it : card.text.en} ${card.badge ? (it ? card.badge.it : card.badge.en) : ""}`,
          }))}
          resultsTarget="category-list"
          query={query}
          onQuery={setQuery}
          it={it}
          heroSearch={{
            summary: [
              place === "all" ? (it ? "Tutte le località" : "All locations") : place,
              month ? (it ? MONTHS.find((item) => item.id === month)?.it : MONTHS.find((item) => item.id === month)?.en) || (it ? "Qualsiasi data" : "Any dates") : (it ? "Qualsiasi data" : "Any dates"),
              guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`),
            ].join(" · "),
            onSearch: scrollToList,
            fields: [
              { id: "location", label: it ? "Località" : "Location", valueLabel: place === "all" ? (it ? "Tutte le località" : "All locations") : place, icon: "pin", value: place, onChange: setPlace, options: [{ value: "all", label: it ? "Tutte le località" : "All locations" }, ...places.map((name) => ({ value: name, label: name }))] },
              { id: "experience", label: it ? "Esperienza" : "Experience", valueLabel: hasKinds ? (kind === "all" ? (it ? "Tutte le esperienze" : "All experiences") : (it ? KIND_LABEL[kind].it : KIND_LABEL[kind].en)) : label, icon: "binoculars", locked: !hasKinds, value: kind, onChange: (value) => setKind(value as "all" | TrekKind), options: hasKinds ? [{ value: "all", label: it ? "Tutte le esperienze" : "All experiences" }, ...usedKinds.map((item) => ({ value: item, label: it ? KIND_LABEL[item].it : KIND_LABEL[item].en }))] : undefined },
              { id: "dates", label: it ? "Date" : "Dates", valueLabel: month ? (it ? MONTHS.find((item) => item.id === month)?.it : MONTHS.find((item) => item.id === month)?.en) || "" : (it ? "Scegli date" : "Select dates"), icon: "calendar", value: month, onChange: setMonth, options: [{ value: "", label: it ? "Scegli date" : "Select dates" }, ...MONTHS.map((item) => ({ value: item.id, label: it ? item.it : item.en }))] },
              { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), icon: "people", stepper: { value: guests === "12+" ? 12 : Number(guests), min: 1, max: 12, display: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), onChange: (value) => setGuests(value >= 12 ? "12+" : String(value)) } },
            ],
          }}
          status={{
            count: shown.length,
            active: Boolean(query.trim()) || place !== "all" || kind !== "all",
            onReset: () => { setQuery(""); setPlace("all"); setKind("all"); },
          }}
        >
          <form className="boat-book" aria-label={it ? `Cerca ${label}` : `Search ${label}`} onSubmit={(event) => { event.preventDefault(); setSheetOpen(false); scrollToList(); }}>
            <label className="boat-book-field">
              <PinIcon />
              <span>
                <small>{it ? "Località" : "Location"}</small>
                <select className="boat-book-value" value={place} onChange={(event) => setPlace(event.target.value)} aria-label={it ? "Località" : "Location"}>
                  <option value="all">{it ? "Tutte le località" : "All locations"}</option>
                  {places.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </span>
            </label>
            <label className="boat-book-field">
              <PinIcon />
              <span>
                <small>{it ? "Esperienza" : "Experience"}</small>
                <select className="boat-book-value" value={label} aria-label={it ? "Esperienza" : "Experience"} onChange={() => {}}>
                  <option value={label}>{label}</option>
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
            <button className="boat-book-search" type="submit">{it ? "Cerca" : "Search"}</button>
          </form>
        </MobileOpening>
        <div className="sx-hero-media">
          <img src={photo} alt="Sardinia travel photo" decoding="async" fetchPriority="high" />
          <StockMark src={photo} corner="right" />
          <div className="sx-hero-shade" />
        </div>
        <form className="boat-book" aria-label={it ? `Cerca ${label}` : `Search ${label}`} onSubmit={(event) => { event.preventDefault(); scrollToList(); }}>
          <label className="boat-book-field">
            <PinIcon />
            <span>
              <small>{it ? "Località" : "Location"}</small>
              <select className="boat-book-value" value={place} onChange={(event) => setPlace(event.target.value)} aria-label={it ? "Località" : "Location"}>
                <option value="all">{it ? "Tutte le località" : "All locations"}</option>
                {places.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </span>
          </label>
          <label className="boat-book-field">
            <PinIcon />
            <span>
              <small>{it ? "Esperienza" : "Experience"}</small>
              <select className="boat-book-value" value={label} aria-label={it ? "Esperienza" : "Experience"} onChange={() => {}}>
                <option value={label}>{label}</option>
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
          <button className="boat-book-search" type="submit">{it ? "Cerca" : "Search"}</button>
        </form>
      </section>
      <OpeningStatusBar it={it} count={shown.length} active={Boolean(query.trim()) || place !== "all" || kind !== "all"} onReset={() => { setQuery(""); setPlace("all"); setKind("all"); }} />
      <div id="category-list">
        {hasKinds || shown.length ? (
          <Catalogue
            title={title}
            cards={shown}
            showTitle={false}
            showKinds={hasKinds}
            emptyLabel={emptyLabel}
            toolbar={hasKinds ? (
              <div className="sx-kindbar" role="group" aria-label={it ? "Categorie" : "Categories"}>
                <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")}>{it ? "Tutte" : "All"}</button>
                {usedKinds.map((item) => (
                  <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)}>
                    <KindIcon kind={item} />
                    {it ? KIND_LABEL[item].it : KIND_LABEL[item].en}
                  </button>
                ))}
              </div>
            ) : undefined}
          />
        ) : <p className="sx-none">{emptyLabel}</p>}
      </div>
    </>
  );
}
