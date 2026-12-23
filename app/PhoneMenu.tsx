"use client";

import { useState, type MouseEvent } from "react";
import { menuThumb } from "./menuThumbs";
import { writeSiteLang } from "./siteLang";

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

const WHATSAPP_HREF = "https://wa.me/393000000000";

function label(row: Row, it: boolean) {
  return it ? row.it : row.en;
}

export function PhoneMenu({
  lang,
  onNavigate,
  onClose,
}: {
  lang: "en" | "it";
  onNavigate: (event: NavEvent, href: string) => void;
  onClose: () => void;
}) {
  const it = lang === "it";
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const home = it ? "/?lang=it" : "/";
  const packages = it ? "/pacchetti" : "/packages/";
  const carnival = it ? "/pacchetti/pacchetto-carnevale" : "/packages/pacchetto-carnevale";
  const plan = it ? "/plan-your-trip?lang=it" : "/plan-your-trip";
  const partner = `/partner?lang=${it ? "it" : "en"}`;
  const groups = [
    { id: "experiences", en: "Experiences", it: "Esperienze", rows: EXPERIENCES },
    { id: "services", en: "Services", it: "Servizi", rows: SERVICES },
    { id: "destinations", en: "Destinations", it: "Destinazioni", rows: DESTINATIONS },
    { id: "explore", en: "Explore", it: "Esplora", rows: EXPLORE },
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
          <span className="phone-menu-plus" aria-hidden="true">
            <i className="acc-icon is-plus" />
          </span>
        </button>
        <div className="acc-a">
          <div className="acc-in">
            {group.rows.every((row) => row.image) ? (
              <div className={`phone-menu-strip acc-body${group.rows.length > 3 ? " is-scroll" : ""}`}>
                {group.rows.map((row) => (
                  <a className="phone-menu-card" href={row.href} key={row.href} onClick={go(row.href)}>
                    <img src={menuThumb(row.image)} alt="" />
                    <span>{label(row, it)}</span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="phone-menu-fallback acc-body">
                {group.rows.map((row) => (
                  <a href={row.href} key={row.href} onClick={go(row.href)}>{label(row, it)}</a>
                ))}
              </div>
            )}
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

        <a className="phone-menu-featured" href={carnival} onClick={go(carnival)}>
          <img src="/pacchetti/carnevale-mamoiada.webp" alt="" />
          <span>
            <em>{it ? "In evidenza" : "Featured"}</em>
            <strong>{it ? "Pacchetto Carnevale" : "Carnival Package"}</strong>
            <small>{it ? "3–10 Feb 2027, 8 giorni" : "3–10 Feb 2027, 8 days"}</small>
          </span>
        </a>

        <div className="phone-menu-utility">
          <a href="/about" onClick={go("/about")}>{it ? "Chi siamo" : "About"}</a>
          <a href="/contact" onClick={go("/contact")}>{it ? "Contatti" : "Contact"}</a>
          <a href={partner} onClick={go(partner)}>Partner</a>
        </div>
      </div>

      <div className="phone-menu-footer">
        <a className="phone-menu-cta" href={plan} onClick={go(plan)}>
          {it ? "Pianifica il viaggio" : "Plan your trip"}
        </a>
        <div className="phone-menu-meta">
          <p>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">WhatsApp</a>
            <span aria-hidden="true"> / </span>
            <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a>
          </p>
          <div className="phone-menu-lang" role="group" aria-label={it ? "Lingua" : "Language"}>
            <button type="button" className={it ? "is-active" : ""} aria-pressed={it} onClick={() => writeSiteLang("it")}>IT</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={!it ? "is-active" : ""} aria-pressed={!it} onClick={() => writeSiteLang("en")}>EN</button>
          </div>
        </div>
      </div>
    </div>
  );
}
