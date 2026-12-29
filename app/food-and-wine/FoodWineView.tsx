"use client";

import { useMemo, useState } from "react";
import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import { Catalogue } from "../styled-experiences/Catalogue";
import { COOKING } from "../styled-experiences/data";
import { SHEPHERD } from "../styled-experiences/shepherd";
import { nadirWine } from "../styled-experiences/nadir";
import { slowFood } from "../styled-experiences/slow";
import { cheeseTastings } from "../styled-experiences/cheeseTastings";
import { MannaOpening } from "../MannaOpening";
import { DishModal } from "./DishModal";
import { SPECIALTIES } from "./specialties";
import "../styled-experiences/styled.css";
import "../close-cta.css";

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

function BinocularsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="7" cy="14.2" r="3.6" />
      <circle cx="17" cy="14.2" r="3.6" />
      <path d="M10.6 14.2h2.8" />
      <path d="M4.2 11.2 6.1 5.6h3.1L10.4 11" />
      <path d="M19.8 11.2 17.9 5.6h-3.1L13.6 11" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.2" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function scrollToList() {
  const el = document.getElementById("fw-list");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const HERO = "/images/stock/experiences/wine.webp";

const COPY = {
  en: {
    classes: "Food & Wine experiences",
    line1: "Taste Sardinia,",
    line2: "like a local",
    explore: "Explore experiences",
    plan: "Plan your trip",
    end1: "Don't just taste Sardinia.",
    end2: "Experience it.",
    cta: "Plan your culinary journey",
  },
  it: {
    classes: "Esperienze di cibo e vino",
    line1: "Assapora la Sardegna,",
    line2: "come un locale",
    explore: "Esplora le esperienze",
    plan: "Organizza il viaggio",
    end1: "Non limitarti ad assaggiare la Sardegna.",
    end2: "Vivila.",
    cta: "Pianifica il tuo viaggio gastronomico",
  },
};

export function FoodWineView() {
  const lang = useSiteLang();
  const it = lang === "it";
  const t = COPY[it ? "it" : "en"];
  const label = it ? "Cibo e vino" : "Food & Wine";
  const [place, setPlace] = useState("all");
  const [month, setMonth] = useState("");
  const [pickedDate, setPickedDate] = useState("");
  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  });
  const [guests, setGuests] = useState("2");
  const dateLabel = pickedDate
    ? new Date(`${pickedDate}T00:00:00`).toLocaleDateString(it ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric" })
    : month
      ? (it ? MONTHS.find((item) => item.id === month)?.it : MONTHS.find((item) => item.id === month)?.en) || (it ? "Qualsiasi data" : "Any dates")
      : (it ? "Qualsiasi data" : "Any dates");
  const [dish, setDish] = useState<number | null>(null);
  const foodCards = useMemo(
    () => [...nadirWine ? [nadirWine] : [], ...slowFood, ...cheeseTastings, ...COOKING, ...SHEPHERD].filter((card) => card.slug !== "cowbell-making-tonara" && card.slug !== "shared"),
    [],
  );
  const places = useMemo(() => {
    const names = foodCards.map((card) => (card.place ? (it ? card.place.it : card.place.en) : "")).filter(Boolean);
    return [...new Set(names)];
  }, [foodCards, it]);
  const shown = place === "all" ? foodCards : foodCards.filter((card) => card.place && (it ? card.place.it : card.place.en) === place);
  return (
    <>
      <MannaOpening
        hero={HERO}
        heroAlt="Sardinia travel photo"
        pill={label}
        line1={t.line1}
        line2={t.line2}
        explore={t.explore}
        plan={t.plan}
        onExplore={scrollToList}
        stripLabel={it ? "Icone della tavola sarda" : "Icons of the Sardinian table"}
        pauseLabel={it ? "Metti in pausa la striscia" : "Pause the photo strip"}
        playLabel={it ? "Riprendi la striscia" : "Play the photo strip"}
        holdStrip={dish !== null}
        onCardActivate={setDish}
        openLabel={(title) => (it ? `Apri ${title}` : `Open ${title}`)}
        compactMobile={{
          kicker: it ? "Esplora" : "Explore",
          title: label,
          prompt: it ? "Dove vuoi andare?" : "Where do you want to go?",
        }}
        mobileSearch={{
          it,
          summary: [
            place === "all" ? (it ? "Tutte le località" : "All locations") : place,
            dateLabel,
            guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`),
          ].join(" · "),
          onSearch: scrollToList,
          fields: [
            { id: "location", label: it ? "Località" : "Location", valueLabel: place === "all" ? (it ? "Tutte le località" : "All locations") : place, icon: "pin", value: place, onChange: setPlace, options: [{ value: "all", label: it ? "Tutte le località" : "All locations" }, ...places.map((name) => ({ value: name, label: name }))] },
            { id: "experience", label: it ? "Esperienza" : "Experience", valueLabel: label, icon: "binoculars", locked: true },
            { id: "dates", label: it ? "Date" : "Dates", valueLabel: pickedDate ? dateLabel : (it ? "Scegli date" : "Select dates"), icon: "calendar", date: { value: pickedDate, min: today || undefined, onChange: (value) => { setPickedDate(value); setMonth(value ? String(Number(value.slice(5, 7))) : ""); } } },
            { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), icon: "people", stepper: { value: guests === "12+" ? 12 : Number(guests), min: 1, max: 12, display: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), onChange: (value) => setGuests(value >= 12 ? "12+" : String(value)) } },
          ],
        }}
        cards={SPECIALTIES.map((spec) => ({
          image: spec.image,
          pill: it ? spec.type.it : spec.type.en,
          title: spec.title,
          place: it ? spec.origin.it : spec.origin.en,
        }))}
        search={(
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
              <BinocularsIcon />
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
            <button className="boat-book-search" type="submit"><SearchIcon />{it ? "Cerca" : "Search"}</button>
          </form>
        )}
      />

      <section className="fw-block" id="fw-list" aria-labelledby="fw-classes">
        <h2 id="fw-classes">{t.classes}</h2>
        <Catalogue title={{ en: "Food & Wine experiences", it: "Esperienze di cibo e vino" }} cards={shown} showTitle={false} emptyLabel={it ? "Nessuna esperienza in questa località." : "No experiences in this location."} />
      </section>

      {dish !== null ? (
        <DishModal
          dishes={SPECIALTIES}
          index={dish}
          it={it}
          onClose={() => setDish(null)}
          onIndex={setDish}
        />
      ) : null}

      <div className="fw-end">
        <CloseCta
          id="fw-end-title"
          line1={t.end1}
          line2={t.end2}
          cta={t.cta}
          href="/contact"
        />
      </div>
    </>
  );
}
