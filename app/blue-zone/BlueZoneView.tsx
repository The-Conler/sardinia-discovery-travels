"use client";

import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { BlueZoneGrid } from "./BlueZoneGrid";
import { BLUE_ZONE_EXPERIENCES } from "./experiences";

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
    experiencesTitle: "Esperienze nella Blue Zone, e nelle vicinanze.",
    experiencesLead: "Queste sono le esperienze che abbiamo nella Blue Zone della Sardegna, e poco lontano.",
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

      <section className="bz-life-section" id="bz-place" aria-labelledby="bz-zone-title">
        <div className="bz-life-intro">
          <p className="bz-kicker">{t.territory}</p>
          <h2 id="bz-zone-title">{t.zone}</h2>
          <p>{t.zoneText}</p>
          <p className="bz-life-lead">{t.lifeTitle} {t.life}</p>
          <PillLink href="/about-sardinia" label={t.about} />
        </div>
        <BlueZoneGrid
          cards={[
            { id: "villages", title: t.villages, text: t.villagesText, badge: t.villages, image: PHOTOS.territory, href: "/about-sardinia" },
            { id: "food", title: t.habits[0].label, text: t.habits[0].line, badge: t.habits[0].label, image: PHOTOS.food },
            { id: "move", title: t.habits[1].label, text: t.habits[1].line, badge: t.habits[1].label, image: PHOTOS.movement },
            { id: "people", title: t.habits[2].label, text: t.habits[2].line, badge: t.habits[2].label, image: PHOTOS.community },
            { id: "pace", title: t.habits[3].label, text: t.habits[3].line, badge: t.habits[3].label, image: PHOTOS.pace },
            { id: "longevity", title: t.longevityCard, text: t.longevityText, badge: t.longevityCard, image: PHOTOS.longevity },
          ]}
        />
      </section>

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
