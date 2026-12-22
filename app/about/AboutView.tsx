"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang, type SiteLang } from "../siteLang";
import { TravelStories } from "./TravelStories";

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
  useEffect(() => {
    const portrait = document.querySelector<HTMLElement>(".ab-open-portrait");
    if (!portrait || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const shift = Math.max(-18, Math.min(18, window.scrollY * -0.04));
      portrait.style.transform = `translateY(calc(-58% + ${shift}px))`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      portrait.style.transform = "";
    };
  }, []);
  const pills = it
    ? ["Itinerari su misura", "Host locali", "Transfer privati", "Giornate in barca", "Sardegna autentica"]
    : ["Tailor-made itineraries", "Local hosts", "Private transfers", "Boat & sea days", "Authentic Sardinia"];
  return (
    <div className="ab-page">
      <section className="ab-open" aria-labelledby="ab-hero-title">
        <div className="ab-open-hero">
          <div className="ab-open-media" aria-hidden="true">
            <img src="/about/hero.webp" alt="" decoding="async" fetchPriority="high" />
            <StockMark src="/about/hero.webp" corner="right" />
            <div className="ab-open-shade" />
          </div>
          <p className="ab-open-mark"><span>+</span> {say("Mission", "Missione", lang)}</p>
          <h1 id="ab-hero-title" className="ab-open-title">
            {it ? <>Ti aiutiamo a scoprire l&apos;isola <em>in tutta la sua bellezza</em>.</> : <>We help you discover the island <em>in all its beauty</em>.</>}
          </h1>
        </div>
        <div className="ab-open-story" id="who-we-are">
          <figure className="ab-open-portrait">
            <img
              src="/about/claudio-alias.webp"
              alt={say("Claudio Alias, founder of Sardinia Discovery Travels", "Claudio Alias, fondatore di Sardinia Discovery Travels", lang)}
              width={1000}
              height={1000}
              decoding="async"
            />
          </figure>
          <div className="ab-open-col">
            <p className="ab-open-mark"><span>+</span> {say("Our approach", "Il nostro approccio", lang)}</p>
            <h2>{say("Trips shaped around how you like to travel", "Viaggi costruiti intorno a come ti piace viaggiare", lang)}</h2>
            <p>
              {say(
                "We organize Sardinia vacation packages and custom itineraries for people who want to see the island clearly, from the coast to inland villages.",
                "Organizziamo pacchetti vacanza e itinerari su misura per chi vuole vedere l'isola con chiarezza, dalla costa ai paesi dell'interno.",
                lang,
              )}
            </p>
          </div>
          <div className="ab-open-col ab-open-col--local">
            <p className="ab-open-mark"><span>+</span> {say("Local expertise", "Conoscenza locale", lang)}</p>
            <h2>{say("Designed firsthand by Claudio", "Pensati di persona da Claudio", lang)}</h2>
            <p>
              {say(
                "Born and raised on this island, Claudio designs each trip from deep knowledge of the territory, with selected local partners and attention to every detail.",
                "Nato e cresciuto su quest'isola, Claudio costruisce ogni viaggio sulla conoscenza profonda del territorio, con partner locali selezionati e attenzione a ogni dettaglio.",
                lang,
              )}
            </p>
            <ul className="ab-open-pills">
              {pills.map((pill) => <li key={pill}>{pill}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="ab-section ab-section--stories" aria-labelledby="ab-plan-title">
        <TravelStories />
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
