"use client";

import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { BLUE_ZONE_EXPERIENCES } from "./experiences";

/** Swap these files in public/images/blue-zone/stock/. See CREDITS.txt there. */
const PHOTOS = {
  hero: "/images/blue-zone/stock/territory.webp",
  territory: "/images/blue-zone/stock/territory.webp",
  close: "/images/blue-zone/stock/close.webp",
};

const COPY = {
  en: {
    eyebrow: "The Blue Zone",
    title: "Discover the Blue Zone",
    description: "In the heart of Sardinia, one of the world's Blue Zones reveals the secrets of a longer, healthier life.",
    cta: "Plan your trip",
    experiencesTitle: "Experiences in the Blue Zone, and close by.",
    experiencesLead: "These are the experiences we have in Sardinia's Blue Zone, and nearby.",
    lifeTitle: "A way of life.",
    life: "Simple, authentic habits that contribute to a longer and healthier life.",
    habits: [
      { id: "food", icon: "fork" as const, label: "Food", line: "Local, seasonal and genuine food." },
      { id: "move", icon: "walk" as const, label: "Movement", line: "Daily activity in harmony with nature." },
      { id: "people", icon: "people" as const, label: "Community", line: "Strong bonds, shared traditions." },
      { id: "pace", icon: "leaf" as const, label: "A slower pace", line: "More time for what really matters." },
    ],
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
    experiencesTitle: "Esperienze nella Blue Zone, e nelle vicinanze.",
    experiencesLead: "Queste sono le esperienze che abbiamo nella Blue Zone della Sardegna, e poco lontano.",
    lifeTitle: "Uno stile di vita.",
    life: "Abitudini semplici e autentiche, che contribuiscono a una vita più lunga e più sana.",
    habits: [
      { id: "food", icon: "fork" as const, label: "Cibo", line: "Cibo locale, di stagione e genuino." },
      { id: "move", icon: "walk" as const, label: "Movimento", line: "Attività quotidiana in armonia con la natura." },
      { id: "people", icon: "people" as const, label: "Comunità", line: "Legami forti, tradizioni condivise." },
      { id: "pace", icon: "leaf" as const, label: "Un ritmo più lento", line: "Più tempo per ciò che conta davvero." },
    ],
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

function Icon({ name }: { name: "fork" | "walk" | "people" | "leaf" }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "fork") {
    return (
      <svg {...common}>
        <path d="M8 3v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3" />
        <path d="M10 12v9M16 3c1.2 2.2 1.6 4.2 1.2 6.2-.4 2-1.6 3.2-3.2 3.6" />
      </svg>
    );
  }
  if (name === "walk") {
    return (
      <svg {...common}>
        <circle cx="14" cy="5" r="1.4" />
        <path d="M8 21l2.2-6.2L13 17l2 4M11 10.5 9.2 14M13.2 9.2 16 12l2.2 1.2" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="2" />
        <circle cx="16" cy="9" r="1.6" />
        <path d="M4.5 19c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4M14 15.2c1.2-.6 2.4-.7 3.6-.2 1.4.6 2.2 1.8 2.6 4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 19C8 8 14 5 20 4c0 8-3 14-11 15-1.2.1-2.4 0-4 0 0-1.2.2-2.4 0-4Z" />
      <path d="M9 15c2-2 4-3.5 7-5" />
    </svg>
  );
}

function PillLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="button-02 bz-pill" href={href}>
      <span className="inner">{label}</span>
      <span className="circle" aria-hidden="true"><span>→</span></span>
    </a>
  );
}

export function BlueZoneView() {
  const lang = useSiteLang();
  const t = COPY[lang];

  return (
    <div className="bz-page">
      <section className="bz-hero" aria-labelledby="bz-hero-title">
        <div className="bz-hero-media" aria-hidden="true">
          <img src={PHOTOS.hero} alt="" fetchPriority="high" decoding="async" />
        </div>
        <StockLabel />
        <div className="bz-hero-shade" aria-hidden="true" />
        <div className="bz-hero-copy">
          <p className="bz-kicker">{t.eyebrow}</p>
          <h1 id="bz-hero-title">{t.title}</h1>
          <p>{t.description}</p>
          <PillLink href="/plan-your-trip" label={t.cta} />
        </div>
      </section>

      <div className="bz-combo">
        <div className="sp-card">
          <figure className="sp-photo">
            <img src={PHOTOS.territory} alt="" />
          </figure>
          <section className="bz-place" id="bz-place" aria-labelledby="bz-zone-title">
            <div className="bz-place-copy">
              <p className="bz-kicker">{t.territory}</p>
              <h2 id="bz-zone-title">{t.zone}</h2>
              <p>{t.zoneText}</p>
              <PillLink href="/about-sardinia" label={t.about} />
            </div>
          </section>
        </div>

        <div className="sp-card sp-card--life">
          <section className="bz-life" aria-labelledby="bz-life-title">
            <div className="bz-life-intro">
              <h2 id="bz-life-title">{t.lifeTitle}</h2>
              <p>{t.life}</p>
            </div>
            <ul className="bz-life-habits">
              {t.habits.map((habit) => (
                <li key={habit.id}>
                  <span className="bz-life-icon" aria-hidden="true"><Icon name={habit.icon} /></span>
                  <strong>{habit.label}</strong>
                  <span>{habit.line}</span>
                </li>
              ))}
            </ul>
          </section>
          <figure className="sp-photo">
            <img src={PHOTOS.close} alt="" />
          </figure>
        </div>
      </div>

      <section className="bz-experiences" id="bz-experiences" aria-labelledby="bz-experiences-title">
        <h2 id="bz-experiences-title">{t.experiencesTitle}</h2>
        <p>{t.experiencesLead}</p>
        <Catalogue title={{ en: "Experiences", it: "Esperienze" }} cards={BLUE_ZONE_EXPERIENCES} showTitle={false} />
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
          <PillLink href="/plan-your-trip" label={t.plan} />
        </div>
      </section>
    </div>
  );
}
