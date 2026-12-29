"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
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
    img: "/about/perda-e-liana.webp",
    headline: "The island, known firsthand",
    itHeadline: "L'isola, conosciuta di persona",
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
    img: "/about/gruppo-folk.webp",
    headline: "People who live here",
    itHeadline: "Persone che vivono qui",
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
    img: "/transfers/opening.webp",
    headline: "Every detail, already considered",
    itHeadline: "Ogni dettaglio, già pensato",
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
    img: "/menu/cliffs-dusk.webp",
    headline: "Support that stays with you",
    itHeadline: "Un supporto che resta con te",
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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const readScroll = () => {
      const smoother = (window as unknown as { ScrollSmoother?: { get: () => { scrollTop?: () => number } | undefined } }).ScrollSmoother?.get();
      return smoother?.scrollTop?.() ?? window.scrollY;
    };
    const update = () => {
      frame = 0;
      if (!portrait || reduceMotion || window.innerWidth < 801 || window.innerWidth >= 768) {
        if (portrait) portrait.style.transform = "";
        return;
      }
      const progress = Math.max(0, Math.min(1, readScroll() / 450));
      portrait.style.transform = `translateY(calc(-50% - ${progress * 48}px))`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ticker = (window as unknown as { gsap?: { ticker?: { add: (fn: () => void) => void; remove: (fn: () => void) => void } } }).gsap?.ticker;
    ticker?.add(update);
    const reduce = reduceMotion;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-ab-reveal]"));
    const show = (node: HTMLElement) => node.classList.add("is-in");
    let observer: IntersectionObserver | undefined;
    if (reduce) reveals.forEach(show);
    else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        });
      }, { threshold: 0.05 });
      reveals.forEach((node) => observer?.observe(node));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ticker?.remove(update);
      if (frame) cancelAnimationFrame(frame);
      if (portrait) portrait.style.transform = "";
      observer?.disconnect();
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
            <picture>
              <source media="(max-width: 700px)" srcSet="/about/hero-m.webp" />
              <img src="/about/hero.webp" alt="Hero" decoding="async" fetchPriority="high" />
            </picture>
            <div className="ab-open-shade" />
          </div>
          <div className="ab-open-copy">
            <p className="ab-open-mark"><span>+</span> {say("Mission", "Missione", lang)}</p>
            <p className="ab-open-badge">{say("Our mission", "La nostra missione", lang)}</p>
            <p className="ab-open-badge ab-open-badge--desk">{say("About us", "Chi siamo", lang)}</p>
            <h1 id="ab-hero-title" className="ab-open-title">
              {it ? <>Ti aiutiamo a scoprire l&apos;isola<br className="ab-open-break" /> <em>in tutta la sua bellezza</em>.</> : <>We help you discover the island<br className="ab-open-break" /> <em>in all its beauty</em>.</>}
            </h1>
          </div>
        </div>
        <figure className="ab-open-portrait">
          <img
            src="/about/claudio-alias.webp"
            alt={say("Claudio Alias, founder of Sardinia Discovery Travels", "Claudio Alias, fondatore di Sardinia Discovery Travels", lang)}
            width={1000}
            height={1000}
            decoding="async"
          />
        </figure>
        <div className="ab-open-story" id="who-we-are">
          <div className="ab-open-copycol">
          <div className="ab-open-col">
            <p className="ab-open-mark"><span>+</span> {say("Our approach", "Il nostro approccio", lang)}</p>
            <h2>{say("See the island clearly", "Vedere l'isola con chiarezza", lang)}</h2>
            <p>
              {say(
                "We organize Sardinia vacation packages and custom itineraries for people who want to see the island clearly, from the coast to inland villages.",
                "Organizziamo pacchetti vacanza e itinerari su misura per chi vuole vedere l'isola con chiarezza, dalla costa ai paesi dell'interno.",
                lang,
              )}
            </p>
            <ul className="ab-open-pills ab-open-pills--desk">
              {pills.map((pill) => <li key={pill}>{pill}</li>)}
            </ul>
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
          <aside className="ab-profile">
            <img
              src="/about/claudio-alias.webp"
              alt={say("Claudio Alias, founder of Sardinia Discovery Travels", "Claudio Alias, fondatore di Sardinia Discovery Travels", lang)}
              width={1000}
              height={1000}
              decoding="async"
            />
            <div className="ab-profile-copy">
              <p className="ab-open-mark">{say("Local expertise", "Conoscenza locale", lang)}</p>
              <h2>{say("Designed firsthand by Claudio", "Pensati di persona da Claudio", lang)}</h2>
              <p>
                {say(
                  "Born and raised on this island, Claudio designs each trip from deep knowledge of the territory, with selected local partners and attention to every detail.",
                  "Nato e cresciuto su quest'isola, Claudio costruisce ogni viaggio sulla conoscenza profonda del territorio, con partner locali selezionati e attenzione a ogni dettaglio.",
                  lang,
                )}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="ab-section ab-section--stories" aria-labelledby="ab-plan-title">
        <TravelStories />
      </section>

      <section className="ab-section ab-work" id="how-we-work" aria-labelledby="ab-work-title">
        <div className="ab-work-head" data-ab-reveal>
          <h2 id="ab-work-title">
            {it ? <>Piani chiari, partner locali e un <em>supporto costante</em></> : <>Clear plans, local partners, and <em>steady support</em></>}
          </h2>
          <p>
            {say(
              "Local knowledge, selected partners, and steady support from the first plan to the last day.",
              "Conoscenza locale, partner selezionati e un supporto costante dal primo piano all'ultimo giorno.",
              lang,
            )}
          </p>
        </div>
        <div className="ab-work-grid">
          {work.map((item, index) => (
            <article className="ab-work-card" data-ab-reveal key={item.title} style={{ ["--ab-delay" as string]: `${index * 0.2}s` }}>
              <span className="ab-work-badge">{item.icon}</span>
              <div className="ab-work-media">
                <img src={item.img} alt="Sardinia travel photo" loading="lazy" decoding="async" />
              </div>
              <div className="ab-work-copy">
                <p>{it ? item.itTitle : item.title}</p>
                <h3>{it ? item.itHeadline : item.headline}</h3>
                <span>{it ? item.itText : item.text}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
