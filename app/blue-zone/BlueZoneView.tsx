"use client";

import { useEffect, type MouseEvent } from "react";
import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import "../close-cta.css";

/** Island outline from the Openpolis geojson-italy regional boundaries (ISTAT limits, Sardegna). */
const ISLAND = "M40.5 151.3L36.6 150.6L31.0 133.6L19.1 138.0L21.2 132.2L18.1 129.0L14.1 139.6L12.2 135.0L11.4 128.0L16.9 125.2L19.3 117.6L10.0 108.3L21.1 83.0L15.6 71.0L18.9 64.1L23.4 68.4L23.7 76.9L31.9 86.4L57.1 92.0L69.5 87.9L83.5 74.7L95.3 73.3L107.2 54.0L113.3 51.2L124.0 36.5L143.1 29.7L144.2 17.2L141.2 13.9L153.0 11.9L158.8 17.2L158.4 23.8L159.9 19.0L160.1 23.7L164.1 21.9L165.6 25.2L169.6 21.1L170.5 25.6L177.4 26.7L175.1 30.4L180.0 34.4L179.7 40.0L183.1 32.9L190.2 30.4L192.6 38.2L196.1 37.9L188.1 57.5L195.3 52.2L194.6 58.4L199.6 55.1L208.7 60.1L201.8 58.5L198.4 61.6L197.1 72.3L187.7 75.0L195.3 73.6L198.9 77.5L206.1 73.8L202.7 79.4L216.9 87.8L211.5 89.3L209.6 98.5L215.6 104.8L215.4 112.4L219.9 118.1L220.1 132.2L230.0 145.5L221.7 170.6L211.0 180.5L203.5 196.0L207.7 216.1L218.0 228.0L211.7 245.1L211.7 251.7L215.4 255.1L211.0 260.4L212.9 269.0L206.5 306.0L206.3 340.9L200.1 360.8L204.8 370.5L198.0 376.8L195.6 388.9L197.6 393.1L190.1 403.7L190.5 407.9L187.7 401.3L179.3 402.9L164.2 387.9L150.1 383.7L143.4 392.0L136.9 386.2L127.6 393.5L123.6 402.7L124.7 409.4L129.5 409.7L125.8 410.4L128.4 415.0L126.0 425.1L103.7 448.0L86.2 436.9L78.9 441.3L75.8 450.0L76.6 444.6L71.6 444.8L73.1 434.7L68.9 433.4L66.2 425.8L67.3 419.4L61.6 414.4L53.5 415.2L50.1 431.1L45.2 432.4L38.2 407.4L48.0 405.3L53.3 414.8L56.1 409.8L53.3 403.5L49.8 404.2L49.4 396.6L46.5 393.8L46.1 397.9L40.6 385.7L49.4 372.2L41.2 356.8L46.3 346.9L42.3 341.7L53.8 315.6L50.3 286.5L52.4 284.6L58.0 294.5L63.5 279.7L63.6 267.8L66.6 267.1L56.6 258.7L49.2 268.2L48.8 262.9L44.5 259.8L43.8 245.9L46.5 239.1L41.7 235.7L51.6 232.9L56.7 226.4L51.9 209.8L55.5 192.0L52.3 183.9L42.4 180.1L44.8 167.3L40.5 151.3ZM34.1 37.0L37.9 42.7L36.7 48.0L29.2 47.2L23.2 54.7L26.2 61.2L20.0 61.4L21.3 51.6L34.1 37.0ZM183.6 14.2L183.5 28.2L179.0 24.8L183.6 14.2ZM32.9 390.9L32.5 406.4L24.9 405.4L22.1 395.8L32.9 390.9ZM177.1 10.0L179.5 19.6L172.2 20.6L171.5 16.3L177.1 10.0Z";
/** Central-eastern mountain belt (Barbagia and Ogliastra), placed with the same projection as the island outline. */
const ZONE = "M148.5 198.3L143.3 227.6L145.9 256.8L161.4 282.5L182.2 275.2L200.4 249.5L195.2 216.6L174.4 201.9Z";

/** Drop a photo in later by setting a path. Null keeps the empty placeholder. */
const PHOTOS: {
  hero: string | null;
  intro: string | null;
  habits: [string | null, string | null, string | null, string | null];
  village: string | null;
} = {
  hero: null,
  intro: null,
  habits: [null, null, null, null],
  village: null,
};

const COPY = {
  en: {
    eyebrow: "The Blue Zone · Sardinia",
    title: "Where life is lived differently.",
    description: "Discover the people, places and everyday habits behind Sardinia's remarkable culture of longevity.",
    cta: "Explore the Blue Zone",
    introTitle: "A remarkable place to grow old.",
    intro: "In the mountains of central-eastern Sardinia, researchers identified communities with exceptional longevity. The region's environment, everyday habits, traditions and strong social connections offer a fascinating insight into its culture of ageing.",
    lifeTitle: "A way of life.",
    habits: [
      { title: "Traditional food", line: "Simple, local and seasonal ingredients." },
      { title: "Everyday movement", line: "An active life, naturally built into the day." },
      { title: "Family and community", line: "Strong social bonds across generations." },
      { title: "A slower rhythm", line: "Time for what really matters." },
    ],
    territoryTitle: "In the heart of Sardinia.",
    territory: "Discover the island's central-eastern interior, particularly the areas of Ogliastra and Barbagia, where mountain landscapes, traditional villages and generations of local culture come together.",
    barbagia: "Barbagia",
    ogliastra: "Ogliastra",
    mapLabel: "Sardinia, with the Barbagia and Ogliastra mountain area marked",
    experienceTitle: "Experience the Blue Zone.",
    experiences: [
      { title: "Cooking Class", line: "A cooking class, private or shared.", image: "/about/tile-food-lovers.webp", href: "/destinations/interlands#north-experiences" },
      { title: "Shepherd Life", line: "A few hours with a shepherd, morning or afternoon.", image: "/off-road/area-supramonte.webp", href: "/destinations/east-sardinia#north-experiences" },
      { title: "Wine Tour", line: "A winery tour, also offered as a private experience.", image: "/destinations/north/ns-wine.webp", href: "/destinations/north-sardinia#north-experiences" },
      { title: "Trekking / Hiking", line: "Trekking of 4 or 8 hours.", image: "/about/perda-e-liana.webp", href: "/destinations/interlands#north-experiences" },
    ],
    closeBefore: "Discover a ",
    closeAccent: "different way to live.",
    plan: "Plan your Blue Zone journey",
  },
  it: {
    eyebrow: "La Blue Zone · Sardegna",
    title: "Dove la vita si vive diversamente.",
    description: "Scopri le persone, i luoghi e le abitudini quotidiane dietro la straordinaria cultura della longevità in Sardegna.",
    cta: "Esplora la Blue Zone",
    introTitle: "Un posto straordinario in cui invecchiare.",
    intro: "Tra le montagne della Sardegna centro-orientale, i ricercatori hanno individuato comunità con una longevità eccezionale. L'ambiente della regione, le abitudini di ogni giorno, le tradizioni e i forti legami sociali offrono uno sguardo affascinante sulla sua cultura dell'invecchiare.",
    lifeTitle: "Uno stile di vita.",
    habits: [
      { title: "Cibo tradizionale", line: "Ingredienti semplici, locali e di stagione." },
      { title: "Movimento quotidiano", line: "Una vita attiva, naturalmente intessuta nella giornata." },
      { title: "Famiglia e comunità", line: "Legami sociali forti tra le generazioni." },
      { title: "Un ritmo più lento", line: "Tempo per ciò che conta davvero." },
    ],
    territoryTitle: "Nel cuore della Sardegna.",
    territory: "Scopri l'interno centro-orientale dell'isola, in particolare le aree dell'Ogliastra e della Barbagia, dove paesaggi di montagna, paesi tradizionali e generazioni di cultura locale si incontrano.",
    barbagia: "Barbagia",
    ogliastra: "Ogliastra",
    mapLabel: "La Sardegna, con segnata l'area montana di Barbagia e Ogliastra",
    experienceTitle: "Vivi la Blue Zone.",
    experiences: [
      { title: "Lezione di cucina", line: "Una lezione di cucina, privata o condivisa.", image: "/about/tile-food-lovers.webp", href: "/destinations/interlands#north-experiences" },
      { title: "Vita da pastore", line: "Alcune ore con un pastore, al mattino o al pomeriggio.", image: "/off-road/area-supramonte.webp", href: "/destinations/east-sardinia#north-experiences" },
      { title: "Tour in cantina", line: "Un tour in cantina, disponibile anche come esperienza privata.", image: "/destinations/north/ns-wine.webp", href: "/destinations/north-sardinia#north-experiences" },
      { title: "Trekking", line: "Trekking di 4 o 8 ore.", image: "/about/perda-e-liana.webp", href: "/destinations/interlands#north-experiences" },
    ],
    closeBefore: "Scopri un ",
    closeAccent: "modo diverso di vivere.",
    plan: "Pianifica il tuo viaggio nella Blue Zone",
  },
} as const;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function BlueZoneView() {
  const lang = useSiteLang();
  const t = COPY[lang];

  useEffect(() => {
    const root = document.querySelector(".bz-page");
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>(".bz-reveal")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    nodes.forEach((node) => io.observe(node));
    root.classList.add("is-ready");
    return () => io.disconnect();
  }, []);

  const scrollNext = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("bz-intro")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bz-page">
      <section className="bz-hero" aria-label={t.title}>
        <div className={`bz-hero-media${PHOTOS.hero ? "" : " is-empty"}`} aria-hidden="true">
          {PHOTOS.hero ? <img src={PHOTOS.hero} alt="" /> : null}
        </div>
        <div className="bz-hero-shade" aria-hidden="true" />
        <div className="bz-hero-copy">
          <p className="bz-eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="bz-lead">{t.description}</p>
          <a className="bz-pill" href="#bz-intro" onClick={scrollNext}>{t.cta} <Arrow /></a>
        </div>
      </section>

      <section className="bz-intro bz-reveal" id="bz-intro">
        <figure className={PHOTOS.intro ? undefined : "is-empty"}>
          {PHOTOS.intro ? <img src={PHOTOS.intro} alt="" /> : null}
        </figure>
        <div>
          <h2>{t.introTitle}</h2>
          <p>{t.intro}</p>
        </div>
      </section>

      <section className="bz-life bz-reveal" aria-labelledby="bz-life-title">
        <h2 id="bz-life-title">{t.lifeTitle}</h2>
        <div className="bz-habits">
          {t.habits.map((item, index) => (
            <article className={`bz-card${PHOTOS.habits[index] ? "" : " is-empty"}`} key={item.title}>
              {PHOTOS.habits[index] ? <img src={PHOTOS.habits[index]} alt="" /> : null}
              <span className="bz-card-shade" aria-hidden="true" />
              <span className="bz-card-copy">
                <strong>{item.title}</strong>
                <span>{item.line}</span>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="bz-territory bz-reveal" aria-labelledby="bz-territory-title">
        <div>
          <h2 id="bz-territory-title">{t.territoryTitle}</h2>
          <p>{t.territory}</p>
        </div>
        <figure className="bz-map">
          <svg viewBox="0 0 240 460" role="img" aria-label={t.mapLabel}>
            <path d={ISLAND} fill="#8d8882" />
            <path d={ZONE} fill="#11b6bb" />
            <text x="118" y="214">{t.barbagia}</text>
            <text x="168" y="268">{t.ogliastra}</text>
          </svg>
        </figure>
        <figure className={`bz-village${PHOTOS.village ? "" : " is-empty"}`}>
          {PHOTOS.village ? <img src={PHOTOS.village} alt="" /> : null}
        </figure>
      </section>

      <section className="bz-experiences bz-reveal" aria-labelledby="bz-exp-title">
        <h2 id="bz-exp-title">{t.experienceTitle}</h2>
        <div className="bz-exp-grid">
          {t.experiences.map((item) => (
            <a className="bz-card" key={item.href + item.title} href={item.href}>
              <img src={item.image} alt="" />
              <span className="bz-card-shade" aria-hidden="true" />
              <span className="bz-card-copy">
                <strong>{item.title}</strong>
                <span>{item.line}</span>
              </span>
              <span className="bz-go" aria-hidden="true"><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <CloseCta
        className="bz-reveal"
        id="bz-close-title"
        line1={t.closeBefore.trim()}
        line2={t.closeAccent}
        cta={t.plan}
        href="/contact"
      />
    </div>
  );
}
