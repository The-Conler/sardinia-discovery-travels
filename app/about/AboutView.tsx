"use client";

import type { MouseEvent, ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang, type SiteLang } from "../siteLang";

function say(en: string, it: string, lang: SiteLang) {
  return lang === "it" ? it : en;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

// Smooth scroll to an in-page section through ScrollSmoother when it runs
// (the page is moved by a transform, so a plain hash jump would not scroll).
function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.getAttribute("href")?.slice(1);
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  event.preventDefault();
  const smoother = (window as unknown as { ScrollSmoother?: { get: () => { scrollTo: (t: Element, smooth: boolean, pos: string) => void } | undefined } }).ScrollSmoother?.get();
  if (smoother) smoother.scrollTo(target, true, "top top");
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const travelers = [
  {
    title: "Sea lovers",
    itTitle: "Amanti del mare",
    href: "/boat-tours",
    img: "/about/tile-sea-lovers.webp",
    text: "Clear water days, quiet coves, and coast routes planned around how you like to swim and sail.",
    itText: "Giornate di acqua limpida, cale tranquille e percorsi di costa organizzati intorno a come ti piace nuotare e navigare.",
    icon: (
      <Icon>
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </Icon>
    ),
  },
  {
    title: "Inland explorers",
    itTitle: "Esploratori dell'interno",
    href: "/contact",
    img: "/about/tile-inland-explorers.webp",
    text: "Mountain villages, quiet roads, and inland places that show another side of the island.",
    itText: "Paesi di montagna, strade tranquille e luoghi dell'interno che mostrano un altro lato dell'isola.",
    icon: (
      <Icon>
        <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      </Icon>
    ),
  },
  {
    title: "Food lovers",
    itTitle: "Amanti del cibo",
    href: "/contact",
    img: "/about/tile-food-lovers.webp",
    pos: "50% 78%",
    text: "Sardinian gastronomy at shared tables, local kitchens, and food stops chosen with care.",
    itText: "Gastronomia sarda a tavole condivise, cucine locali e soste gastronomiche scelte con cura.",
    icon: (
      <Icon>
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </Icon>
    ),
  },
  {
    title: "Outdoor adventure",
    itTitle: "Avventura all'aperto",
    href: "/contact",
    img: "/about/tile-outdoor-adventure.webp",
    text: "Hikes, off-road routes, and active days shaped around your pace and fitness.",
    itText: "Escursioni, percorsi fuoristrada e giornate attive organizzate intorno al tuo ritmo e alla tua forma fisica.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </Icon>
    ),
  },
  {
    title: "Family holidays",
    itTitle: "Vacanze in famiglia",
    href: "/contact",
    img: "/about/tile-family-holidays.webp",
    pos: "50% 22%",
    text: "Trips that work for mixed ages, with room to rest, play, and explore without rush.",
    itText: "Viaggi adatti a età diverse, con spazio per riposare, giocare ed esplorare senza fretta.",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    title: "Culture and traditions",
    itTitle: "Cultura e tradizioni",
    href: "/contact",
    img: "/about/tile-culture-traditions.webp",
    text: "Experiential tours that open local festivals, crafts, and centuries-old island traditions.",
    itText: "Tour esperienziali che aprono feste locali, artigianato e tradizioni isolane secolari.",
    icon: (
      <Icon>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </Icon>
    ),
  },
];

const work = [
  {
    title: "Local knowledge",
    itTitle: "Conoscenza locale",
    text: "Deep knowledge of the territory, built on years of living and working on the island.",
    itText: "Conoscenza profonda del territorio, costruita su anni di vita e di lavoro sull'isola.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </Icon>
    ),
  },
  {
    title: "Selected local partners",
    itTitle: "Partner locali selezionati",
    text: "A network of selected local partners for stays, boats, guides, and on-the-ground help.",
    itText: "Una rete di partner locali selezionati per soggiorni, barche, guide e assistenza sul posto.",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    title: "Stress-free planning",
    itTitle: "Pianificazione senza stress",
    text: "Attention to every detail, clear plans, and services chosen around what you actually need.",
    itText: "Attenzione a ogni dettaglio, piani chiari e servizi scelti intorno a ciò di cui hai davvero bisogno.",
    icon: (
      <Icon>
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
  {
    title: "With you on the trip",
    itTitle: "Con te durante il viaggio",
    text: "Our team stays by your side during the journey, with constant attention to your needs.",
    itText: "Il nostro team resta al tuo fianco durante il viaggio, con attenzione costante alle tue esigenze.",
    icon: (
      <Icon>
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </Icon>
    ),
  },
];

export function AboutView() {
  const lang = useSiteLang();
  const it = lang === "it";
  return (
    <div className="ab-page">
      <section className="ab-hero" aria-labelledby="ab-hero-title">
        <div className="ab-hero-media" aria-hidden="true">
          <img
            src="/about/hero.webp"
            alt=""
            decoding="async"
            fetchPriority="high"
          />
          <StockMark src="/about/hero.webp" corner="right" />
          <div className="ab-hero-shade" />
        </div>
        <div className="ab-hero-copy">
          <p className="ab-kicker">{say("About us", "Chi siamo", lang)}</p>
          <h1 id="ab-hero-title" className="ab-title ab-title--xl">
            {say("An island team that plans your Sardinia trip with you", "Un team dell'isola che pianifica con te il viaggio in Sardegna", lang)}
          </h1>
          <p className="ab-lead">
            {say(
              "Sardinia Discovery Travels is an online travel agency for Sardinia vacation packages, built around how you like to travel.",
              "Sardinia Discovery Travels è un'agenzia di viaggi online per pacchetti vacanza in Sardegna, costruita intorno a come ti piace viaggiare.",
              lang,
            )}
          </p>
          <a className="ab-story-btn" href="#who-we-are" onClick={scrollToSection}>
            {say("Our story", "La nostra storia", lang)}
            <ArrowIcon />
          </a>
        </div>
        <p className="ab-hero-note">
          {say("Sardinia,", "Sardegna,", lang)}
          <br />
          {say("beyond the ordinary.", "oltre l'ordinario.", lang)}
        </p>
      </section>

      <section className="ab-section" id="who-we-are" aria-labelledby="ab-who-title">
        <div className="ab-inner">
          <div className="ab-mission">
            <div>
              <p className="ab-kicker">{say("Who we are", "Chi siamo", lang)}</p>
              <h2 id="ab-who-title" className="ab-title ab-who-title">
                <span>{say("We help you", "Ti aiutiamo a", lang)}</span> <span>{say("discover the island", "scoprire l'isola", lang)}</span>{" "}
                <span className="ab-who-muted">{say("in all its beauty.", "in tutta la sua bellezza.", lang)}</span>
              </h2>
            </div>
            <div className="ab-mission-side">
              <p className="ab-body">
                {say(
                  "We organize Sardinia vacation packages and custom itineraries for people who want to see the island clearly, from the coast to inland villages.",
                  "Organizziamo pacchetti vacanza e itinerari su misura per chi vuole vedere l'isola con chiarezza, dalla costa ai paesi dell'interno.",
                  lang,
                )}
              </p>
              <a className="ab-more-link" href="#how-we-work" onClick={scrollToSection}>
                {say("Learn more about us", "Scopri di più su di noi", lang)}
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-section ab-section--tight ab-founder-section" aria-labelledby="ab-founder-title">
        <div className="ab-inner ab-founder-row">
          <div className="ab-founder">
            <figure className="ab-founder-photo">
              <img
                src="/about/claudio-alias.webp"
                alt={say("Claudio Alias, founder of Sardinia Discovery Travels", "Claudio Alias, fondatore di Sardinia Discovery Travels", lang)}
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="ab-founder-copy">
              <p className="ab-kicker">{say("Founder", "Fondatore", lang)}</p>
              <h2 id="ab-founder-title" className="ab-founder-name">Claudio Alias</h2>
              <p className="ab-founder-role">{say("Founder of Sardinia Discovery Travels", "Fondatore di Sardinia Discovery Travels", lang)}</p>
              <span className="ab-founder-rule" aria-hidden="true" />
              <p className="ab-body" style={{ marginTop: 0 }}>
                {say(
                  "Born and raised on this island, I have always been passionate about tourism. After earning my degree in Tourism from the University of Cagliari, I dedicated years to the industry, working closely with travelers and learning what makes a journey work.",
                  "Nato e cresciuto su quest'isola, ho sempre avuto la passione per il turismo. Dopo la laurea in Turismo all'Università di Cagliari, ho dedicato anni al settore, lavorando a stretto contatto con i viaggiatori e imparando che cosa fa funzionare un viaggio.",
                  lang,
                )}
              </p>
              <p className="ab-body">
                {say(
                  "With Sardinia Discovery Travels, I turn my deep knowledge of the territory and that experience into itineraries designed to show authentic and carefully chosen sides of Sardinia.",
                  "Con Sardinia Discovery Travels trasformo la conoscenza profonda del territorio e quell'esperienza in itinerari pensati per mostrare lati autentici e scelti con cura della Sardegna.",
                  lang,
                )}
              </p>
            </div>
          </div>
          <figure className="ab-founder-side" aria-hidden="true">
            <img src="/experiences/mosaic/tl-goloritze-cove.webp" alt="" loading="lazy" decoding="async" />
            <StockMark src="/experiences/mosaic/tl-goloritze-cove.webp" />
          </figure>
        </div>
        <div className="ab-inner ab-who-more">
              <p className="ab-body">
                {say(
                  "Our goal is to turn every trip into a unique experience of places, centuries-old traditions, and strong island moments. Thanks to deep knowledge of the territory and a network of selected local partners, we build routes for every kind of traveler.",
                  "Il nostro obiettivo è trasformare ogni viaggio in un'esperienza unica di luoghi, tradizioni secolari e momenti forti dell'isola. Grazie alla conoscenza profonda del territorio e a una rete di partner locali selezionati, costruiamo percorsi per ogni tipo di viaggiatore.",
                  lang,
                )}
              </p>
              <p className="ab-body">
                {say(
                  "We aim for a stress-free trip, with attention to every detail, carefully chosen services, and constant attention to your needs.",
                  "Puntiamo a un viaggio senza stress, con attenzione a ogni dettaglio, servizi scelti con cura e attenzione costante alle tue esigenze.",
                  lang,
                )}
              </p>
            </div>
      </section>

      <section className="ab-section" aria-labelledby="ab-plan-title">
        <div className="ab-inner ab-inner--wide">
          <div className="ab-section-head">
            <p className="ab-kicker">{say("What we plan", "Cosa organizziamo", lang)}</p>
            <h2 id="ab-plan-title" className="ab-title">
              {say("Trips shaped around how you like to travel", "Viaggi costruiti intorno a come ti piace viaggiare", lang)}
            </h2>
            <p className="ab-lead">
              {say(
                "From lovers of the sea to inland explorers, from Sardinian gastronomy to outdoor adventure, we build the days around you.",
                "Dagli amanti del mare agli esploratori dell'interno, dalla gastronomia sarda all'avventura all'aperto, costruiamo le giornate intorno a te.",
                lang,
              )}
            </p>
          </div>
          <div className="ab-grid ab-grid--trips">
            {travelers.map((item) => (
              <a className="ab-trip" href={item.href} key={item.title}>
                <span className="ab-trip-media" aria-hidden="true"><img className="ab-trip-img" src={item.img} alt="" loading="lazy" decoding="async" style={"pos" in item && item.pos ? { objectPosition: item.pos } : undefined} /><StockMark src={item.img} /></span>
                <span className="ab-trip-icon">{item.icon}</span>
                <span className="ab-trip-copy">
                  <h3>{it ? item.itTitle : item.title}</h3>
                  <p>{it ? item.itText : item.text}</p>
                </span>
                <span className="ab-trip-arrow"><ArrowIcon /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-section ab-section--tight" id="how-we-work" aria-labelledby="ab-work-title">
        <div className="ab-inner ab-inner--wide">
          <div className="ab-section-head">
            <p className="ab-kicker">{say("How we work", "Come lavoriamo", lang)}</p>
            <h2 id="ab-work-title" className="ab-title">
              {say("Clear plans, local partners, and steady support", "Piani chiari, partner locali e un supporto costante", lang)}
            </h2>
          </div>
          <div className="ab-grid ab-grid--work">
            {work.map((item) => (
              <article className="ab-tile" key={item.title}>
                <span className="ab-tile-icon">{item.icon}</span>
                <h3>{it ? item.itTitle : item.title}</h3>
                <p>{it ? item.itText : item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-section ab-section--tight" aria-labelledby="ab-cta-title">
        <div className="ab-inner">
          <div className="ab-cta">
            <div className="ab-cta-media" aria-hidden="true">
              <img src="/menu/cliffs-dusk.webp" alt="" loading="lazy" decoding="async" />
              <StockMark src="/menu/cliffs-dusk.webp" corner="right" />
            </div>
            <p className="ab-kicker">{say("Plan with Claudio", "Pianifica con Claudio", lang)}</p>
            <h2 id="ab-cta-title" className="ab-title">
              {say("Ready to experience Sardinia with us?", "Pronto a vivere la Sardegna con noi?", lang)}
            </h2>
            <p className="ab-lead">
              {say(
                "Tell us when you are coming and what you want to do. Claudio and the team will help you shape a journey that fits.",
                "Dicci quando arrivi e che cosa vuoi fare. Claudio e il team ti aiutano a costruire un viaggio adatto a te.",
                lang,
              )}
            </p>
            <a className="ab-cta-btn" href="/contact">
              <span className="ab-cta-btn-text" aria-hidden="true">
                <span className="ab-cta-btn-roller">
                  <span className="ab-cta-btn-line">{say("Book an appointment", "Prenota un appuntamento", lang)}</span>
                  <span className="ab-cta-btn-line">{say("Book an appointment", "Prenota un appuntamento", lang)}</span>
                </span>
                <span className="ab-cta-btn-ico"><ArrowIcon /></span>
              </span>
              <span className="sr-only">{say("Book an appointment", "Prenota un appuntamento", lang)}</span>
              <span className="ab-cta-btn-arrow" aria-hidden="true"><ArrowIcon /></span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
