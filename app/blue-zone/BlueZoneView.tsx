"use client";

import { useMemo, useState } from "react";
import { useSiteLang } from "../siteLang";
import { StockLabel, StockMark } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { MannaOpening } from "../MannaOpening";
import { BLUE_ZONE_EXPERIENCES } from "./experiences";
import { packageBySlug, packageFare, packageStay } from "../pacchetti/packages";
import { toggleBasket, useBasket } from "../basket/store";
import { CardExploreLink } from "../CardExplore";

/** Swap these files in public/images/blue-zone/stock/. See CREDITS.txt there. */
const PHOTOS = {
  hero: "/images/blue-zone/stock/territory.webp",
  territory: "/images/blue-zone/stock/territory.webp",
  food: "/images/blue-zone/stock/close.webp",
  movement: "/images/blue-zone/stock/movement.webp",
  community: "/images/stock/experiences/ardia.webp",
  pace: "/images/stock/experiences/barbagia.webp",
  longevity: "/images/blue-zone/stock/longevity.webp",
  close: "/images/blue-zone/stock/close.webp",
  womanMural: "/images/blue-zone/sardinia-blue-zone-elder-woman-mural.webp",
  manMural: "/images/blue-zone/sardinia-blue-zone-elder-man-mural.webp",
};

const COPY = {
  en: {
    eyebrow: "The Blue Zone",
    title: "Discover the Blue Zone",
    description: "In the heart of Sardinia, one of the world's Blue Zones reveals the secrets of a longer, healthier life.",
    cta: "Plan your trip",
    explore: "Explore experiences",
    line1: "Discover the",
    line2: "Blue Zone",
    experiencesTitle: "Experiences in the Blue Zone, and close by.",
    experiencesLead: "These are the experiences we have in Sardinia's Blue Zone, and nearby.",
    aboutLead: "A Blue Zone is a geographical region where an unusually high proportion of people live to an advanced age, often reaching 100 years or more. This exceptional longevity is associated with traditional diets, daily physical activity, strong family and community ties, and environmental and genetic factors.",
    aboutOrigin: "The concept originated in Sardinia, Italy, where researchers Michel Poulain and Gianni Pes marked areas of exceptional longevity with blue circles on a map. It was later popularized worldwide by author Dan Buettner.",
    aboutZonesLead: "The five original Blue Zones are:",
    aboutZones: [
      { name: "Sardinia, Italy", home: true },
      { name: "Okinawa, Japan", home: false },
      { name: "Ikaria, Greece", home: false },
      { name: "Nicoya Peninsula, Costa Rica", home: false },
      { name: "Loma Linda, California, USA", home: false },
    ],
    aboutSeulo: "Seulo, a small mountain village in the heart of Sardinia, is particularly renowned for its remarkable number of centenarians relative to its population. Its traditional way of life, close-knit community and deep connection to nature make it a symbol of Sardinian longevity.",
    lifeTitle: "A way of life.",
    life: "Simple, authentic habits that contribute to a longer and healthier life.",
    habits: [
      { id: "food", label: "Food", line: "Local, seasonal and genuine food." },
      { id: "move", label: "Movement", line: "Daily activity in harmony with nature." },
      { id: "people", label: "Community", line: "Strong bonds, shared traditions." },
      { id: "pace", label: "A slower pace", line: "More time for what really matters." },
    ],
    villages: "The villages",
    villagesText: "Nuoro, Ogliastra and Barbagia, where the mountain towns still set the pace of daily life.",
    longevityCard: "Longevity",
    longevityText: "A longer, healthier life shaped by this place and its habits.",
    territory: "The territory",
    zone: "The Sardinian Blue Zone.",
    zoneText: "A unique area between Nuoro, Ogliastra and Barbagia, where nature, isolation and age-old traditions have created exceptional conditions for longevity.",
    about: "About Sardinia",
    closeLine: "Discover a different",
    closeAccent: "way to live.",
    close: "Immersive experiences to discover the people, traditions and lifestyle of longevity.",
    plan: "Plan your trip",
  },
  it: {
    eyebrow: "La Blue Zone",
    title: "Scopri la Blue Zone",
    description: "Nel cuore della Sardegna, una delle Blue Zone del mondo rivela i segreti di una vita più lunga e più sana.",
    cta: "Pianifica il viaggio",
    explore: "Esplora le esperienze",
    line1: "Scopri la",
    line2: "Blue Zone",
    experiencesTitle: "Esperienze nella Blue Zone, e nelle vicinanze.",
    experiencesLead: "Queste sono le esperienze che abbiamo nella Blue Zone della Sardegna, e poco lontano.",
    aboutLead: "Una Blue Zone è una regione geografica in cui una percentuale insolitamente alta di persone raggiunge un'età molto avanzata, arrivando spesso a 100 anni o più. Questa longevità eccezionale è legata all'alimentazione tradizionale, all'attività fisica quotidiana, ai forti legami familiari e comunitari e a fattori ambientali e genetici.",
    aboutOrigin: "Il concetto è nato in Sardegna, in Italia, dove i ricercatori Michel Poulain e Gianni Pes hanno tracciato dei cerchi blu su una mappa per indicare le aree di longevità eccezionale. In seguito è stato reso celebre in tutto il mondo dallo scrittore Dan Buettner.",
    aboutZonesLead: "Le cinque Blue Zone originali sono:",
    aboutZones: [
      { name: "Sardegna, Italia", home: true },
      { name: "Okinawa, Giappone", home: false },
      { name: "Ikaria, Grecia", home: false },
      { name: "Penisola di Nicoya, Costa Rica", home: false },
      { name: "Loma Linda, California, Stati Uniti", home: false },
    ],
    aboutSeulo: "Seulo, un piccolo paese di montagna nel cuore della Sardegna, è particolarmente noto per lo straordinario numero di centenari in rapporto alla sua popolazione. Il suo stile di vita tradizionale, la comunità molto unita e il profondo legame con la natura lo rendono un simbolo della longevità sarda.",
    lifeTitle: "Uno stile di vita.",
    life: "Abitudini semplici e autentiche, che contribuiscono a una vita più lunga e più sana.",
    habits: [
      { id: "food", label: "Cibo", line: "Cibo locale, di stagione e genuino." },
      { id: "move", label: "Movimento", line: "Attività quotidiana in armonia con la natura." },
      { id: "people", label: "Comunità", line: "Legami forti, tradizioni condivise." },
      { id: "pace", label: "Un ritmo più lento", line: "Più tempo per ciò che conta davvero." },
    ],
    villages: "I paesi",
    villagesText: "Nuoro, l'Ogliastra e la Barbagia, dove i paesi di montagna segnano ancora il ritmo della vita.",
    longevityCard: "Longevità",
    longevityText: "Una vita più lunga e più sana, legata a questo luogo e alle sue abitudini.",
    territory: "Il territorio",
    zone: "La Blue Zone sarda.",
    zoneText: "Un'area unica tra Nuoro, l'Ogliastra e la Barbagia, dove la natura, l'isolamento e tradizioni secolari hanno creato condizioni eccezionali per la longevità.",
    about: "Scopri la Sardegna",
    closeLine: "Scopri un modo diverso",
    closeAccent: "di vivere.",
    close: "Esperienze immersive per scoprire le persone, le tradizioni e lo stile di vita della longevità.",
    plan: "Pianifica il viaggio",
  },
} as const;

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

function scrollToExperiences() {
  const el = document.getElementById("bz-experiences");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function BlueZoneView() {
  const lang = useSiteLang();
  const it = lang === "it";
  const t = COPY[lang];
  const basket = useBasket();
  const tour = packageBySlug("longevity-in-sardinia");
  const tourSaved = basket.some((line) => line.id === "pkg:longevity-in-sardinia");
  const [place, setPlace] = useState("all");
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2");
  const places = useMemo(() => {
    const names = BLUE_ZONE_EXPERIENCES.map((card) => (card.place ? (it ? card.place.it : card.place.en) : "")).filter(Boolean);
    return [...new Set(names)];
  }, [it]);
  const shown = place === "all" ? BLUE_ZONE_EXPERIENCES : BLUE_ZONE_EXPERIENCES.filter((card) => card.place && (it ? card.place.it : card.place.en) === place);
  const strip = [
    {
      image: PHOTOS.womanMural,
      pill: it ? "Longevità" : "Longevity",
      title: it ? "Donna centenaria" : "Centenarian woman",
      place: it ? "Murale della Blue Zone" : "Blue Zone mural",
      alt: it
        ? "Murale della Blue Zone in Sardegna con ritratto di donna anziana con fazzoletto tradizionale e motivi floreali blu"
        : "Sardinian Blue Zone mural portrait of a centenarian woman in traditional headscarf with blue floral motifs",
      width: 1254,
      height: 1254,
    },
    {
      image: PHOTOS.manMural,
      pill: it ? "Longevità" : "Longevity",
      title: it ? "Uomo anziano" : "Elderly man",
      place: it ? "Murale della Blue Zone" : "Blue Zone mural",
      alt: it
        ? "Murale della Blue Zone in Sardegna con ritratto di uomo anziano con coppola tradizionale e motivi geometrici sardi"
        : "Sardinian Blue Zone mural portrait of an elderly man in traditional flat cap against warm mountain patterns",
      width: 1254,
      height: 1254,
    },
    { image: PHOTOS.territory, pill: t.villages, title: t.villages, place: it ? "Nuoro, Ogliastra, Barbagia" : "Nuoro, Ogliastra, Barbagia" },
    { image: PHOTOS.food, pill: t.habits[0].label, title: t.habits[0].label, place: t.habits[0].line },
    { image: PHOTOS.movement, pill: t.habits[1].label, title: t.habits[1].label, place: t.habits[1].line },
    { image: PHOTOS.community, pill: t.habits[2].label, title: t.habits[2].label, place: t.habits[2].line },
    { image: PHOTOS.pace, pill: t.habits[3].label, title: t.habits[3].label, place: t.habits[3].line },
    { image: PHOTOS.longevity, pill: t.longevityCard, title: t.longevityCard, place: t.longevityText },
    ...BLUE_ZONE_EXPERIENCES.slice(0, 2).map((card) => ({
      image: card.image,
      pill: it ? card.badge.it : card.badge.en,
      title: it ? card.title.it : card.title.en,
      place: card.place ? (it ? card.place.it : card.place.en) : "",
    })),
  ];

  return (
    <div className="bz-page">
      <MannaOpening
        hero={PHOTOS.hero}
        heroAlt=""
        pill="Blue Zone"
        line1={t.line1}
        line2={t.line2}
        explore={t.explore}
        plan={t.plan}
        onExplore={scrollToExperiences}
        stripLabel={it ? "Foto della Blue Zone" : "Blue Zone photographs"}
        pauseLabel={it ? "Metti in pausa la striscia" : "Pause the photo strip"}
        playLabel={it ? "Riprendi la striscia" : "Play the photo strip"}
        cards={strip}
        search={(
          <form className="boat-book" aria-label={it ? "Cerca nella Blue Zone" : "Search the Blue Zone"} onSubmit={(event) => { event.preventDefault(); scrollToExperiences(); }}>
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
                <select className="boat-book-value" defaultValue="blue-zone" aria-label={it ? "Esperienza" : "Experience"}>
                  <option value="blue-zone">Blue Zone</option>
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
        )}
      />

      <section className="bz-about" aria-label={it ? "Che cos'è una Blue Zone" : "What a Blue Zone is"}>
        <div className="bz-about-grid">
          <div className="bz-about-copy">
            <p className="bz-about-lead">{t.aboutLead}</p>
            <p>{t.aboutOrigin}</p>
          </div>
          <div className="bz-about-zones">
            <p className="bz-about-zones-label">{t.aboutZonesLead}</p>
            <ul className="bz-about-list">
              {t.aboutZones.map((zone) => (
                <li key={zone.name} className={zone.home ? "is-home" : undefined}>{zone.name}</li>
              ))}
            </ul>
            <p className="bz-about-seulo">{t.aboutSeulo}</p>
          </div>
        </div>
      </section>

      <section className="bz-experiences" id="bz-experiences" aria-labelledby="bz-experiences-title">
        <h2 id="bz-experiences-title">{t.experiencesTitle}</h2>
        <p>{t.experiencesLead}</p>
        <Catalogue
          title={{ en: "Experiences", it: "Esperienze" }}
          cards={shown}
          showTitle={false}
          emptyLabel={it ? "Nessuna esperienza in questa località." : "No experiences in this location."}
          lead={tour ? (
            <article className="sx-card xp-card bz-tour-card">
              <a className="sx-open xp-card-open" href={`${it ? "/pacchetti" : "/packages"}/${tour.slug}`} aria-label={it ? tour.it.title : tour.en.title} />
              <div className="sx-photo xp-card-photo">
                <img src={tour.images[0]} alt={it ? tour.it.title : tour.en.title} />
                <StockMark src={tour.images[0]} />
              </div>
              <div className="xp-card-blur" aria-hidden="true" />
              <div className="xp-card-shade" aria-hidden="true" />
              <div className="sx-top xp-card-top">
                <span className="sx-badge xp-card-badge">{packageStay(tour, lang)}</span>
              </div>
              <div className="sx-content xp-card-body">
                <h2>{it ? tour.it.title : tour.en.title}</h2>
                <p className="sx-desc xp-card-desc">{it ? tour.it.intro : tour.en.intro}</p>
                <div className="sx-meta xp-card-meta">
                  <span>{tour.place ? (it ? tour.place.it : tour.place.en) : ""}</span>
                  <span>{packageFare(tour, lang)}</span>
                </div>
                <div className="xp-card-cta">
                  <CardExploreLink className="sx-go" href={`${it ? "/pacchetti" : "/packages"}/${tour.slug}`}>{it ? "Scopri" : "Discover"}</CardExploreLink>
                  <button type="button" className={`xp-card-basket${tourSaved ? " is-on" : ""}`} aria-pressed={tourSaved} aria-label={tourSaved ? (it ? "Rimuovi dal viaggio" : "Remove from your trip") : (it ? "Aggiungi al viaggio" : "Add to your trip")} onClick={() => toggleBasket("pkg:longevity-in-sardinia")}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                  </button>
                </div>
              </div>
            </article>
          ) : null}
        />
      </section>

      <section className="bz-close" aria-labelledby="bz-close-title">
        <div className="bz-close-media" aria-hidden="true">
          <img src={PHOTOS.close} alt="" />
        </div>
        <StockLabel />
        <div className="bz-close-shade" aria-hidden="true" />
        <div className="bz-close-copy">
          <h2 id="bz-close-title">
            {t.closeLine}{" "}
            <span className="bz-accent">{t.closeAccent}</span>
          </h2>
          <p>{t.close}</p>
        </div>
      </section>
    </div>
  );
}
