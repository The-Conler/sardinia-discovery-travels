"use client";

import { useState, type MouseEvent } from "react";
import { menuThumb } from "./menuThumbs";

type NavEvent = {
  preventDefault: () => void;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
};

type Row = { en: string; it: string; href: string; image: string };

const EXPERIENCES: Row[] = [
  { en: "Off-Road", it: "Fuoristrada", href: "/off-road", image: "/experiences/off-road.webp" },
  { en: "Adventure", it: "Adventure", href: "/escursioni", image: "/experiences/escursioni.webp" },
  { en: "Food & Wine", it: "Cibo e vino", href: "/food-and-wine", image: "/explore/food-expierences.webp" },
  { en: "Workshop", it: "Laboratorio", href: "/workshop", image: "/workshop/loom.webp" },
  { en: "Boat Tours", it: "Tour in barca", href: "/boat-tours", image: "/experiences/boat-tour.webp" },
];

const SERVICES: Row[] = [
  { en: "Hotel", it: "Hotel", href: "/hotels", image: "/experiences/hotel.webp" },
  { en: "Private transfer", it: "Trasferimento privato", href: "/private-transfers", image: "/explore/private-transfer.webp" },
  { en: "Rent a car", it: "Noleggio", href: "/rent-a-car", image: "/explore/car-rental.webp" },
];

const EXPLORE: Row[] = [
  { en: "About Sardinia", it: "Scopri la Sardegna", href: "/about-sardinia", image: "/about/hero.webp" },
  { en: "The Blue Zone", it: "La Blue Zone", href: "/blue-zone", image: "/explore/blue-zone.webp" },
  { en: "Top Events", it: "Top Eventi", href: "/events", image: "/about/gruppo-folk.webp" },
];

const DESTINATIONS: Row[] = [
  { en: "North", it: "Nord della Sardegna", href: "/destinations/north-sardinia", image: "/destinations/north-sardinia.webp" },
  { en: "South", it: "Sud della Sardegna", href: "/destinations/south-sardinia", image: "/destinations/south-sardinia.webp" },
  { en: "West", it: "Ovest della Sardegna", href: "/destinations/west-sardinia", image: "/destinations/west-sardinia.webp" },
  { en: "East", it: "Est della Sardegna", href: "/destinations/east-sardinia", image: "/destinations/east-sardinia.webp" },
  { en: "Interlands", it: "Entroterra", href: "/destinations/interlands", image: "/destinations/interlands.webp" },
  { en: "Islands", it: "Isole", href: "/destinations/islands", image: "/destinations/islands.webp" },
];

function label(row: Row, it: boolean) {
  return it ? row.it : row.en;
}

export function PhoneMenu({
  lang,
  onNavigate,
}: {
  lang: "en" | "it";
  onNavigate: (event: NavEvent, href: string) => void;
}) {
  const it = lang === "it";
  const [open, setOpen] = useState<Record<string, boolean>>({ experiences: true });
  const partner = `/partner?lang=${it ? "it" : "en"}`;
  const tail = [
    { en: "About", it: "Chi siamo", href: "/about" },
    { en: "Contact", it: "Contatti", href: "/contact" },
    { en: "Partner", it: "Partner", href: partner },
    { en: "Plan your trip", it: "Pianifica il viaggio", href: "/plan-your-trip" },
  ];
  const groups = [
    { id: "experiences", en: "Experiences", it: "Esperienze", rows: EXPERIENCES },
    { id: "services", en: "Services", it: "Servizi", rows: SERVICES },
    { id: "explore", en: "Explore", it: "Esplora", rows: EXPLORE },
    { id: "destinations", en: "Destinations", it: "Destinazioni", rows: DESTINATIONS },
  ];

  const go = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => onNavigate(event, href);

  const section = (group: (typeof groups)[number]) => {
    const isOpen = Boolean(open[group.id]);
    return (
      <section className={`phone-menu-group acc${isOpen ? " is-open" : ""}`} key={group.id}>
        <button
          className="phone-menu-title acc-q"
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpen((current) => ({ ...current, [group.id]: !current[group.id] }))}
        >
          <span>{it ? group.it : group.en}</span>
          <i className="acc-icon is-plus" aria-hidden="true" />
        </button>
        <div className="acc-a">
          <div className="acc-in">
            <div className="phone-menu-rows acc-body">
              {group.rows.map((row) => (
                <a className="phone-menu-row" href={row.href} key={row.href} onClick={go(row.href)}>
                  <img src={menuThumb(row.image)} alt="" />
                  <span>{label(row, it)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="phone-menu">
      <p className="phone-menu-kicker">{it ? "Navigazione" : "Navigation"}</p>
      <a className="phone-menu-title" href="/" onClick={go("/")}>Home</a>
      {section(groups[0])}
      {section(groups[1])}
      <a className="phone-menu-title" href="/pacchetti" onClick={go("/pacchetti")}>{it ? "Pacchetti" : "Packages"}</a>
      {section(groups[2])}
      {section(groups[3])}
      {tail.map((item) => (
        <a className="phone-menu-title" href={item.href} key={item.href} onClick={go(item.href)}>
          {it ? item.it : item.en}
        </a>
      ))}
    </div>
  );
}
