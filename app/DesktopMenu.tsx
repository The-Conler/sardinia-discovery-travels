"use client";

import "./desktop-menu.css";

type NavEvent = {
  preventDefault: () => void;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
};

const INSTAGRAM = "https://www.instagram.com/";
const WHATSAPP = "https://wa.me/393758474768";
const EMAIL = "info@sardiniadiscoverytravels.com";

export function DesktopMenu({
  lang,
  onNavigate,
}: {
  lang: string;
  onNavigate: (event: NavEvent, href: string) => void;
}) {
  const it = lang === "it";
  const partner = `/partner?lang=${it ? "it" : "en"}`;
  const plan = it ? "/plan-your-trip?lang=it" : "/plan-your-trip";
  const pages = [
    { href: "/about", label: it ? "Chi siamo" : "About us" },
    { href: "/contact", label: it ? "Contatti" : "Contact" },
    { href: partner, label: it ? "Diventa partner" : "Partner with us" },
  ];

  return (
    <div className="desktop-menu">
      <p className="desktop-menu-kicker">{it ? "Altro" : "More"}</p>
      <nav className="desktop-menu-links" aria-label={it ? "Pagine" : "Pages"}>
        {pages.map((item) => (
          <a href={item.href} key={item.href} onClick={(event) => onNavigate(event, item.href)}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="desktop-menu-divider" aria-hidden="true" />

      <div className="desktop-menu-contact">
        <p className="desktop-menu-kicker">{it ? "Contatto diretto" : "Direct contact"}</p>
        <a className="desktop-menu-email" href={`mailto:${EMAIL}`} onClick={() => { void import("./analytics").then((mod) => mod.trackEmailClick()); }}>
          {EMAIL}
        </a>
        <a className="desktop-menu-email" href="tel:+393758474768" onClick={() => { void import("./analytics").then((mod) => mod.trackPhoneClick()); }}>
          +39 375 847 4768
        </a>
        <div className="desktop-menu-social">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer noopener">
            Instagram
          </a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer noopener" onClick={() => { void import("./analytics").then((mod) => mod.trackWhatsAppClick()); }}>
            WhatsApp
          </a>
        </div>
      </div>

      <a className="desktop-menu-cta" href={plan} onClick={(event) => { void import("./analytics").then((mod) => mod.trackBeginTripPlan("menu")); onNavigate(event, plan); }}>
        {it ? "Pianifica viaggio" : "Plan your trip"}
      </a>
    </div>
  );
}
