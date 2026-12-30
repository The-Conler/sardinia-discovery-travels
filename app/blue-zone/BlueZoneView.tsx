"use client";

import { UiArrow } from "../UiGlyph";

import { useState } from "react";
import { useSiteLang } from "../siteLang";
import { StockLabel, StockMark } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { MannaOpening } from "../MannaOpening";
import { BLUE_ZONE_EXPERIENCES } from "./experiences";
import { packageBySlug, packageFare, packageStay } from "../pacchetti/packages";
import { toggleBasket, useBasket } from "../basket/store";
import { CardExploreLink } from "../CardExplore";
import { longevityAltForSrc } from "../pacchetti/longevityPhotos";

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
    experiencesLine1: "Experiences in the Blue Zone,",
    experiencesAccent: "and close by.",
    experiencesLead: "These are the experiences we have in Sardinia's Blue Zone, and nearby.",
    experiencesCta: "Plan your trip",
    aboutEyebrow: "The Blue Zone",
    aboutTitle: "Where longevity is a way of life.",
    aboutWhat: "What is a Blue Zone",
    aboutWhatTitle: "A place where people live longer.",
    aboutLead: "A Blue Zone is a geographical region where an unusually high proportion of people live to an advanced age, often reaching 100 years or more. This exceptional longevity is associated with traditional diets, daily physical activity, strong family and community ties, and environmental and genetic factors.",
    aboutPills: ["Traditional diet", "Daily movement", "Community ties", "Nature & genetics"],
    aboutBegan: "How it began",
    aboutBeganTitle: "Where it all started.",
    aboutOrigin: "The concept originated in Sardinia, Italy, where researchers Michel Poulain and Gianni Pes marked areas of exceptional longevity with blue circles on a map. It was later popularized worldwide by author Dan Buettner.",
    aboutWorld: "Around the world",
    aboutZonesLead: "The five original Blue Zones are:",
    aboutOriginTag: "Origin",
    aboutZones: [
      { name: "Sardinia, Italy", home: true, flag: "it" },
      { name: "Okinawa, Japan", home: false, flag: "jp" },
      { name: "Ikaria, Greece", home: false, flag: "gr" },
      { name: "Nicoya Peninsula, Costa Rica", home: false, flag: "cr" },
      { name: "Loma Linda, California, USA", home: false, flag: "us" },
    ],
    aboutSeuloKicker: "Seulo spotlight",
    aboutSeuloTitle: "A symbol of Sardinian longevity.",
    aboutSeulo: "Seulo, a small mountain village in the heart of Sardinia, is particularly renowned for its remarkable number of centenarians relative to its population. Its traditional way of life, close-knit community and deep connection to nature make it a symbol of Sardinian longevity.",
    aboutSeuloFoot: "Seulo · Sardinia",
    aboutMuralAlt: "Sardinian Blue Zone mural portrait of a centenarian woman in traditional headscarf with blue floral motifs",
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
    experiencesLine1: "Esperienze nella Blue Zone,",
    experiencesAccent: "e nelle vicinanze.",
    experiencesLead: "Queste sono le esperienze che abbiamo nella Blue Zone della Sardegna, e poco lontano.",
    experiencesCta: "Pianifica il tuo viaggio",
    aboutEyebrow: "La Blue Zone",
    aboutTitle: "Dove la longevità è uno stile di vita.",
    aboutWhat: "Che cos'è una Blue Zone",
    aboutWhatTitle: "Un luogo dove si vive più a lungo.",
    aboutLead: "Una Blue Zone è una regione geografica in cui una percentuale insolitamente alta di persone raggiunge un'età molto avanzata, arrivando spesso a 100 anni o più. Questa longevità eccezionale è legata all'alimentazione tradizionale, all'attività fisica quotidiana, ai forti legami familiari e comunitari e a fattori ambientali e genetici.",
    aboutPills: ["Alimentazione tradizionale", "Movimento quotidiano", "Legami di comunità", "Natura e genetica"],
    aboutBegan: "Come è iniziato",
    aboutBeganTitle: "Dove tutto è iniziato.",
    aboutOrigin: "Il concetto è nato in Sardegna, in Italia, dove i ricercatori Michel Poulain e Gianni Pes hanno tracciato dei cerchi blu su una mappa per indicare le aree di longevità eccezionale. In seguito è stato reso celebre in tutto il mondo dallo scrittore Dan Buettner.",
    aboutWorld: "Nel mondo",
    aboutZonesLead: "Le cinque Blue Zone originali sono:",
    aboutOriginTag: "Origine",
    aboutZones: [
      { name: "Sardegna, Italia", home: true, flag: "it" },
      { name: "Okinawa, Giappone", home: false, flag: "jp" },
      { name: "Ikaria, Grecia", home: false, flag: "gr" },
      { name: "Penisola di Nicoya, Costa Rica", home: false, flag: "cr" },
      { name: "Loma Linda, California, Stati Uniti", home: false, flag: "us" },
    ],
    aboutSeuloKicker: "In primo piano: Seulo",
    aboutSeuloTitle: "Un simbolo della longevità sarda.",
    aboutSeulo: "Seulo, un piccolo paese di montagna nel cuore della Sardegna, è particolarmente noto per lo straordinario numero di centenari in rapporto alla sua popolazione. Il suo stile di vita tradizionale, la comunità molto unita e il profondo legame con la natura lo rendono un simbolo della longevità sarda.",
    aboutSeuloFoot: "Seulo · Sardegna",
    aboutMuralAlt: "Murale della Blue Zone in Sardegna con ritratto di donna anziana con fazzoletto tradizionale e motivi floreali blu",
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

function ZoneFlag({ id }: { id: "it" | "jp" | "gr" | "cr" | "us" }) {
  return (
    <svg className="bz-flag" viewBox="0 0 22 15" width="22" height="15" aria-hidden="true">
      {id === "it" ? (
        <>
          <rect width="22" height="15" fill="#fff" />
          <rect width="7.34" height="15" fill="#009246" />
          <rect x="14.66" width="7.34" height="15" fill="#ce2b37" />
        </>
      ) : null}
      {id === "jp" ? (
        <>
          <rect width="22" height="15" fill="#fff" />
          <circle cx="11" cy="7.5" r="4.2" fill="#bc002d" />
        </>
      ) : null}
      {id === "gr" ? (
        <>
          <rect width="22" height="15" fill="#0d5eaf" />
          <rect y="1.67" width="22" height="1.67" fill="#fff" />
          <rect y="5" width="22" height="1.67" fill="#fff" />
          <rect y="8.33" width="22" height="1.67" fill="#fff" />
          <rect y="11.67" width="22" height="1.67" fill="#fff" />
          <rect width="8.4" height="8.35" fill="#0d5eaf" />
          <rect x="3.45" width="1.5" height="8.35" fill="#fff" />
          <rect y="3.42" width="8.4" height="1.5" fill="#fff" />
        </>
      ) : null}
      {id === "cr" ? (
        <>
          <rect width="22" height="15" fill="#002b7f" />
          <rect y="2.5" width="22" height="2.5" fill="#fff" />
          <rect y="5" width="22" height="5" fill="#ce1126" />
          <rect y="10" width="22" height="2.5" fill="#fff" />
        </>
      ) : null}
      {id === "us" ? (
        <>
          <rect width="22" height="15" fill="#fff" />
          <rect width="22" height="1.15" fill="#b22234" />
          <rect y="2.3" width="22" height="1.15" fill="#b22234" />
          <rect y="4.6" width="22" height="1.15" fill="#b22234" />
          <rect y="6.9" width="22" height="1.15" fill="#b22234" />
          <rect y="9.2" width="22" height="1.15" fill="#b22234" />
          <rect y="11.5" width="22" height="1.15" fill="#b22234" />
          <rect y="13.8" width="22" height="1.2" fill="#b22234" />
          <rect width="9.2" height="8.05" fill="#3c3b6e" />
          <circle cx="1.8" cy="1.6" r="0.45" fill="#fff" />
          <circle cx="3.6" cy="1.6" r="0.45" fill="#fff" />
          <circle cx="5.4" cy="1.6" r="0.45" fill="#fff" />
          <circle cx="7.2" cy="1.6" r="0.45" fill="#fff" />
          <circle cx="2.7" cy="3.2" r="0.45" fill="#fff" />
          <circle cx="4.5" cy="3.2" r="0.45" fill="#fff" />
          <circle cx="6.3" cy="3.2" r="0.45" fill="#fff" />
          <circle cx="1.8" cy="4.8" r="0.45" fill="#fff" />
          <circle cx="3.6" cy="4.8" r="0.45" fill="#fff" />
          <circle cx="5.4" cy="4.8" r="0.45" fill="#fff" />
          <circle cx="7.2" cy="4.8" r="0.45" fill="#fff" />
          <circle cx="2.7" cy="6.4" r="0.45" fill="#fff" />
          <circle cx="4.5" cy="6.4" r="0.45" fill="#fff" />
          <circle cx="6.3" cy="6.4" r="0.45" fill="#fff" />
        </>
      ) : null}
    </svg>
  );
}

function PillIcon({ id }: { id: 0 | 1 | 2 | 3 }) {
  if (id === 0) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14Z" /><path d="M5 19c3-4 6-7 10-9" /></svg>;
  }
  if (id === 1) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8" /><path d="M9 21l2.2-5.2-2-2.3.8-4.6 3.2 1.6 2 2.6 2.3.6" /><path d="M10 8.9 7.2 11l-.7 2.6" /><path d="m13.4 15.8 2 5.2" /></svg>;
  }
  if (id === 2) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3.5 19.5c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5" /><circle cx="16.8" cy="9" r="2.3" /><path d="M16 14.6c2.4.1 4 1.8 4.5 4.4" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 19 6.5-11 3.6 5.8 2-3 5.9 8.2Z" /><path d="m7.6 11.3 1.9 1.6 1.6-1.4" /></svg>;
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
  const [kind, setKind] = useState("all");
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
  const kindOf = (slug: string) => {
    if (slug === "longevity-in-sardinia") return "longevity";
    if (slug === "seulo-farm-tour") return "farm";
    if (slug === "nelca-picnic" || slug === "nelca-lunch") return "food";
    if (slug === "cowbell-making-tonara") return "crafts";
    return "nature";
  };
  const shown = BLUE_ZONE_EXPERIENCES.filter((card) => kind === "all" || kindOf(card.slug) === kind);
  const showTour = !!tour && (kind === "all" || kind === "longevity");
  const kinds = [
    { id: "all", en: "All experiences", it: "Tutte le esperienze" },
    { id: "food", en: "Food & cooking", it: "Cibo e cucina" },
    { id: "farm", en: "Farm & cheese making", it: "Fattoria e formaggi" },
    { id: "crafts", en: "Local crafts & traditions", it: "Artigianato e tradizioni" },
    { id: "longevity", en: "Longevity tours & culture", it: "Tour longevità e cultura" },
    { id: "nature", en: "Nature & hiking", it: "Natura e cammini" },
  ];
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
        mobileSearch={{
          it,
          summary: ["Blue Zone", dateLabel, guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`)].join(" · "),
          onSearch: scrollToExperiences,
          fields: [
            { id: "location", label: it ? "Località" : "Location", valueLabel: "Blue Zone", icon: "pin", locked: true },
            { id: "experience", label: it ? "Esperienza" : "Experience", valueLabel: kinds.find((item) => item.id === kind)?.[it ? "it" : "en"] || "", icon: "binoculars", value: kind, onChange: setKind, options: kinds.map((item) => ({ value: item.id, label: it ? item.it : item.en })) },
            { id: "dates", label: it ? "Date" : "Dates", valueLabel: pickedDate ? dateLabel : (it ? "Scegli date" : "Select dates"), icon: "calendar", date: { value: pickedDate, min: today || undefined, onChange: (value) => { setPickedDate(value); setMonth(value ? String(Number(value.slice(5, 7))) : ""); } } },
            { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), icon: "people", stepper: { value: guests === "12+" ? 12 : Number(guests), min: 1, max: 12, display: guests === "1" ? (it ? "1 ospite" : "1 guest") : guests === "12+" ? (it ? "12+ ospiti" : "12+ guests") : (it ? `${guests} ospiti` : `${guests} guests`), onChange: (value) => setGuests(value >= 12 ? "12+" : String(value)) } },
          ],
        }}
        search={(
          <form className="boat-book" aria-label={it ? "Cerca nella Blue Zone" : "Search the Blue Zone"} onSubmit={(event) => { event.preventDefault(); scrollToExperiences(); }}>
            <div className="boat-book-field">
              <PinIcon />
              <span>
                <small>{it ? "Località" : "Location"}</small>
                <strong className="boat-book-value bz-location-fixed">Blue Zone</strong>
              </span>
            </div>
            <label className="boat-book-field">
              <BinocularsIcon />
              <span>
                <small>{it ? "Esperienza" : "Experience"}</small>
                <select className="boat-book-value" value={kind} onChange={(event) => setKind(event.target.value)} aria-label={it ? "Esperienza" : "Experience"}>
                  {kinds.map((item) => <option key={item.id} value={item.id}>{it ? item.it : item.en}</option>)}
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

      <section className="bz-about" aria-labelledby="bz-about-title">
        <div className="bz-about-head">
          <p className="bz-about-eyebrow">{t.aboutEyebrow}</p>
          <h2 id="bz-about-title">{t.aboutTitle}</h2>
        </div>
        <div className="bz-bento">
          <div className="bz-bento-row bz-bento-row-1">
            <article className="bz-bento-card bz-bento-what">
              <p className="bz-bento-lbl">{t.aboutWhat}</p>
              <h3>{t.aboutWhatTitle}</h3>
              <p>{t.aboutLead}</p>
              <ul className="bz-bento-pills">
                {t.aboutPills.map((label, index) => (
                  <li key={label}>
                    <PillIcon id={index as 0 | 1 | 2 | 3} />
                    {label}
                  </li>
                ))}
              </ul>
            </article>
            <article className="bz-bento-card bz-bento-began">
              <p className="bz-bento-lbl">{t.aboutBegan}</p>
              <h3>{t.aboutBeganTitle}</h3>
              <p>{t.aboutOrigin}</p>
            </article>
          </div>
          <div className="bz-bento-row bz-bento-row-2">
            <article className="bz-bento-card bz-bento-zones">
              <p className="bz-bento-lbl">{t.aboutWorld}</p>
              <h3>{t.aboutZonesLead}</h3>
              <ul className="bz-bento-zlist">
                {t.aboutZones.map((zone) => (
                  <li key={zone.name} className={zone.home ? "is-home" : undefined}>
                    <ZoneFlag id={zone.flag} />
                    <span>{zone.name}</span>
                    {zone.home ? <em>{t.aboutOriginTag}</em> : null}
                  </li>
                ))}
              </ul>
            </article>
            <article className="bz-bento-card bz-bento-seulo">
              <div className="bz-bento-seulo-copy">
                <p className="bz-bento-lbl">{t.aboutSeuloKicker}</p>
                <h3>{t.aboutSeuloTitle}</h3>
                <p>{t.aboutSeulo}</p>
                <p className="bz-bento-seulo-foot"><i aria-hidden="true" />{t.aboutSeuloFoot}</p>
              </div>
              <div className="bz-bento-seulo-photo">
                <img src={PHOTOS.womanMural} alt={t.aboutMuralAlt} width={1254} height={1254} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bz-experiences" id="bz-experiences" aria-labelledby="bz-experiences-title">
        <div className="bz-xp-banner">
          <div className="bz-xp-banner-copy">
            <h2 id="bz-experiences-title">
              <span>{t.experiencesLine1}</span>{" "}
              <span className="bz-xp-banner-accent">{t.experiencesAccent}</span>
            </h2>
            <p>{t.experiencesLead}</p>
          </div>
          <a className="button-02 bz-xp-banner-cta" href={it ? "/plan-your-trip?lang=it" : "/plan-your-trip"}>
            <span className="inner">{t.experiencesCta}</span>
            <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
          </a>
        </div>
        <Catalogue
          title={{ en: "Experiences", it: "Esperienze" }}
          cards={shown}
          showTitle={false}
          emptyLabel={it ? "Nessuna esperienza in questa località." : "No experiences in this location."}
          lead={showTour && tour ? (
            <article className="sx-card xp-card bz-tour-card">
              <a className="sx-open xp-card-open" href={`${it ? "/pacchetti" : "/packages"}/${tour.slug}`} aria-label={it ? tour.it.title : tour.en.title} />
              <div className="sx-photo xp-card-photo">
                <img src={tour.images[0]} alt={longevityAltForSrc(tour.images[0], it) || (it ? tour.it.title : tour.en.title)} width={1920} height={1281} />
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
