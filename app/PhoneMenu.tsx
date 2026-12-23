"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type TouchEvent } from "react";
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
  { en: "Boat Tours", it: "Tour in barca", href: "/boat-tours", image: "/experiences/boat-tour.webp" },
  { en: "Off-Road", it: "Off-Road", href: "/off-road", image: "/experiences/off-road.webp" },
  { en: "Food & Wine", it: "Enogastronomia", href: "/food-and-wine", image: "/explore/food-expierences.webp" },
  { en: "Excursions", it: "Escursioni", href: "/escursioni", image: "/experiences/escursioni.webp" },
  { en: "Kayak", it: "Kayak", href: "/kayak", image: "/kayak/tepilora-1.webp" },
  { en: "Shepherd experiences", it: "Esperienze dai pastori", href: "/shepherd-experiences", image: "/shepherd-experiences/goats.webp" },
  { en: "Workshop", it: "Laboratorio", href: "/workshop", image: "/workshop/loom.webp" },
  { en: "Cooking classes", it: "Corsi di cucina", href: "/cooking-class", image: "/experiences/cooking-class.webp" },
];

const SERVICES: Row[] = [
  { en: "Private transfers", it: "Transfer privati", href: "/private-transfers", image: "/explore/private-transfer.webp" },
  { en: "Rent a car", it: "Noleggio auto", href: "/rent-a-car", image: "/explore/car-rental.webp" },
  { en: "Hotels & stays", it: "Hotel & soggiorni", href: "/hotels", image: "/experiences/hotel.webp" },
];

const EXPLORE: Row[] = [
  { en: "About Sardinia", it: "La Sardegna", href: "/about-sardinia", image: "/about/hero.webp" },
  { en: "Events", it: "Eventi", href: "/events", image: "/about/gruppo-folk.webp" },
  { en: "Guides", it: "Guide", href: "/blue-zone", image: "/explore/blue-zone.webp" },
];

const DESTINATIONS: Row[] = [
  { en: "North", it: "Nord", href: "/destinations/north-sardinia", image: "/destinations/north-sardinia.webp" },
  { en: "East", it: "Est", href: "/destinations/east-sardinia", image: "/destinations/east-sardinia.webp" },
  { en: "South", it: "Sud", href: "/destinations/south-sardinia", image: "/destinations/south-sardinia.webp" },
  { en: "West", it: "Ovest", href: "/destinations/west-sardinia", image: "/destinations/west-sardinia.webp" },
  { en: "Inland", it: "Centro", href: "/destinations/interlands", image: "/destinations/interlands.webp" },
  { en: "Islands", it: "Isole", href: "/destinations/islands", image: "/destinations/islands.webp" },
];

function label(row: Row, it: boolean) {
  return it ? row.it : row.en;
}

export function PhoneMenu({
  lang,
  menuOpen,
  onNavigate,
  onClose,
}: {
  lang: "en" | "it";
  menuOpen: boolean;
  onNavigate: (event: NavEvent, href: string) => void;
  onClose: () => void;
}) {
  const it = lang === "it";
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const drag = useRef({ x: 0, y: 0, dragged: false, active: false });
  const home = it ? "/?lang=it" : "/";
  const packages = it ? "/pacchetti" : "/packages/";
  const carnival = it ? "/pacchetti/pacchetto-carnevale" : "/packages/pacchetto-carnevale";
  const plan = it ? "/plan-your-trip?lang=it" : "/plan-your-trip";
  const about = it ? "/about?lang=it" : "/about";
  const contact = it ? "/contact?lang=it" : "/contact";
  const partner = `/partner?lang=${it ? "it" : "en"}`;
  const groups = [
    { id: "experiences", en: "Experiences", it: "Esperienze", rows: EXPERIENCES },
    { id: "services", en: "Services", it: "Servizi", rows: SERVICES },
    { id: "destinations", en: "Destinations", it: "Destinazioni", rows: DESTINATIONS },
    { id: "explore", en: "Explore", it: "Esplora", rows: EXPLORE },
  ];

  useEffect(() => {
    setOpen({});
    if (!menuOpen) return;
    const scroller = document.querySelector<HTMLElement>(".phone-menu-scroll");
    if (scroller) scroller.scrollTop = 0;
  }, [menuOpen]);

  const markStart = (x: number, y: number) => {
    drag.current = { x, y, dragged: false, active: true };
  };
  const markMove = (x: number, y: number) => {
    if (!drag.current.active) return;
    if (Math.abs(x - drag.current.x) > 8 || Math.abs(y - drag.current.y) > 8) drag.current.dragged = true;
  };
  const markEnd = () => {
    drag.current.active = false;
  };
  const stripPointer = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => markStart(event.clientX, event.clientY),
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => markMove(event.clientX, event.clientY),
    onPointerUp: markEnd,
    onPointerCancel: markEnd,
    onTouchStart: (event: TouchEvent<HTMLDivElement>) => {
      const touch = event.touches[0];
      if (touch) markStart(touch.clientX, touch.clientY);
    },
    onTouchMove: (event: TouchEvent<HTMLDivElement>) => {
      const touch = event.touches[0];
      if (touch) markMove(touch.clientX, touch.clientY);
    },
    onTouchEnd: markEnd,
  };

  const go = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (drag.current.dragged) {
      event.preventDefault();
      drag.current.dragged = false;
      return;
    }
    onNavigate(event, href);
  };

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
          <span className="phone-menu-plus" aria-hidden="true">
            <i className="acc-icon is-plus" />
          </span>
        </button>
        <div className="acc-a">
          <div className="acc-in">
            <div className={`phone-menu-strip acc-body${group.rows.length > 3 ? " is-scroll" : ""}`} {...stripPointer}>
              {group.rows.map((row) => (
                <a className="phone-menu-card" href={row.href} key={row.href} onClick={go(row.href)}>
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
      <div className="phone-menu-top">
        <a className="phone-menu-logo" href={home} onClick={go(home)} aria-label="Sardinia Discovery Travels home">
          <img src="/sardinia-logo.png" alt="Sardinia Discovery Travels" />
        </a>
        <button className="site-menu-close phone-menu-close" type="button" aria-label={it ? "Chiudi" : "Close"} onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <div className="phone-menu-scroll">
        {section(groups[0])}
        {section(groups[1])}
        <a className="phone-menu-title phone-menu-direct" href={packages} onClick={go(packages)}>
          {it ? "Pacchetti" : "Packages"}
        </a>
        {section(groups[2])}
        {section(groups[3])}
        <a className="phone-menu-title phone-menu-direct" href={about} onClick={go(about)}>
          {it ? "Chi siamo" : "About us"}
        </a>

        <a className="phone-menu-featured" href={carnival} onClick={go(carnival)}>
          <img src="/pacchetti/carnevale-mamoiada.webp" alt="" />
          <span>
            <em>{it ? "In evidenza" : "Featured"}</em>
            <strong>{it ? "Pacchetto Carnevale" : "Carnival Package"}</strong>
            <small>{it ? "3–10 Feb 2027, 8 giorni" : "3–10 Feb 2027, 8 days"}</small>
          </span>
        </a>

        <div className="phone-menu-utility">
          <a href={contact} onClick={go(contact)}>{it ? "Contatti" : "Contact"}</a>
          <a href={partner} onClick={go(partner)}>{it ? "Partner" : "Partners"}</a>
        </div>

        <div className="phone-menu-footer">
          <a className="phone-menu-cta" href={plan} onClick={go(plan)}>
            {it ? "Pianifica il viaggio" : "Plan your trip"}
          </a>
        </div>
      </div>
    </div>
  );
}
