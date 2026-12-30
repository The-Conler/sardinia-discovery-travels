"use client";

import { UiCross } from "./UiGlyph";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type TouchEvent } from "react";
import { menuThumb } from "./menuThumbs";
import { MAIL_HREF, TEL_HREF, WHATSAPP_URL } from "./contactInfo";

const INSTAGRAM = "https://www.instagram.com/";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.892-11.893A11.821 11.821 0 0 0 20.463 3.488" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="2" />
      <path d="m4.2 7.2 7.8 5.4 7.8-5.4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.2 3.8h2.4l1.2 3.2-1.6 1.2a12.4 12.4 0 0 0 6.6 6.6l1.2-1.6 3.2 1.2v2.4c0 .8-.6 1.6-1.5 1.7A15.6 15.6 0 0 1 3.5 5.3c.1-.9.9-1.5 1.7-1.5Z" />
    </svg>
  );
}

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
  { en: "About Sardinia", it: "Scopri la Sardegna", href: "/about-sardinia", image: "/about/hero.webp" },
  { en: "The Blue Zone", it: "La Blue Zone", href: "/blue-zone", image: "/explore/blue-zone.webp" },
  { en: "Top Events", it: "Top Eventi", href: "/events", image: "/about/gruppo-folk.webp" },
  { en: "Food & Wine", it: "Cibo e vino", href: "/food-and-wine", image: "/explore/food-expierences.webp" },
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
          <img src="/sardinia-logo.webp" alt="Sardinia Discovery Travels" />
        </a>
        <button className="site-menu-close phone-menu-close" type="button" aria-label={it ? "Chiudi" : "Close"} onClick={onClose}>
          <UiCross />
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
          <img src="/pacchetti/carnevale-barbaricino.webp" alt="" />
          <span>
            <em>{it ? "In evidenza" : "Featured"}</em>
            <strong>{it ? "Pacchetto Carnevale" : "Carnival Package"}</strong>
            <small>{it ? "3–10 Feb 2027, 8 giorni" : "3–10 Feb 2027, 8 days"}</small>
          </span>
        </a>
      </div>

      <div className="phone-menu-dock">
        <div className="phone-menu-utility">
          <div className="phone-menu-links">
            <a href={contact} onClick={go(contact)}>{it ? "Contatti" : "Contact"}</a>
            <a href={partner} onClick={go(partner)}>{it ? "Partner" : "Partners"}</a>
          </div>
          <div className="phone-menu-icons">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer noopener" aria-label={it ? "Seguici su Instagram" : "Follow us on Instagram"}>
              <InstagramIcon />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={it ? "Scrivici su WhatsApp" : "Message us on WhatsApp"}
              onClick={() => { void import("./analytics").then((mod) => mod.trackWhatsAppClick()); }}
            >
              <WhatsAppIcon />
            </a>
            <a
              href={MAIL_HREF}
              aria-label={it ? "Scrivici via email" : "Email us"}
              onClick={() => { void import("./analytics").then((mod) => mod.trackEmailClick()); }}
            >
              <MailIcon />
            </a>
            <a
              href={TEL_HREF}
              aria-label={it ? "Chiamaci" : "Call us"}
              onClick={() => { void import("./analytics").then((mod) => mod.trackPhoneClick()); }}
            >
              <PhoneIcon />
            </a>
          </div>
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
