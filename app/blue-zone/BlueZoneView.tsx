"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useSiteLang } from "../siteLang";
import { LifeRow } from "../LifeRow";
import { StockLabel } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { BLUE_ZONE_EXPERIENCES } from "./experiences";

/** Swap these files in public/images/blue-zone/stock/. See CREDITS.txt there. */
const PHOTOS = {
  hero: "/images/blue-zone/stock/hero.webp",
  longevity: "/images/blue-zone/stock/longevity.webp",
  territory: "/images/blue-zone/stock/territory.webp",
  close: "/images/blue-zone/stock/close.webp",
};

const COPY = {
  en: {
    eyebrow: "The Blue Zone",
    title: "Where life is lived differently.",
    description: "In the heart of Sardinia, one of the world's Blue Zones reveals the secrets of a longer, healthier life.",
    cta: "Discover the Blue Zone",
    culture: "The culture of longevity",
    valueLine: "The value of a",
    valueAccent: "longer life.",
    value: "A Blue Zone is a region where people live longer, healthier lives. That longer life is tied to everyday habits: food, movement and community. There are five original Blue Zones in the world.",
    zones: [
      "Sardinia, Italy",
      "Okinawa, Japan",
      "Ikaria, Greece",
      "Nicoya Peninsula, Costa Rica",
      "Loma Linda, California",
    ],
    sardinia: "In the heart of Sardinia, among mountains and small villages, longevity tells a story of traditions, strong social bonds and everyday habits.",
    experiencesTitle: "Experiences in the Blue Zone, and close by.",
    experiencesLead: "These are the experiences we have in Sardinia's Blue Zone, and nearby.",
    lifeTitle: "A way of life.",
    life: "Simple, authentic habits that contribute to a longer and healthier life.",
    habits: [
      { id: "food", icon: "fork" as const, label: "Food", line: "Local, seasonal and genuine food.", text: "" },
      { id: "move", icon: "walk" as const, label: "Movement", line: "Daily activity in harmony with nature.", text: "" },
      { id: "people", icon: "people" as const, label: "Community", line: "Strong bonds, shared traditions.", text: "" },
      { id: "pace", icon: "leaf" as const, label: "A slower pace", line: "More time for what really matters.", text: "" },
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
    title: "Dove la vita si vive diversamente.",
    description: "Nel cuore della Sardegna, una delle Blue Zone del mondo rivela i segreti di una vita più lunga e più sana.",
    cta: "Scopri la Blue Zone",
    culture: "La cultura della longevità",
    valueLine: "Il valore di una",
    valueAccent: "vita più lunga.",
    value: "Una Blue Zone è una regione in cui le persone vivono più a lungo e in salute. La vita più lunga è legata alle abitudini di ogni giorno: il cibo, il movimento e la comunità. Nel mondo ce ne sono cinque, quelle originali.",
    zones: [
      "Sardegna, Italia",
      "Okinawa, Giappone",
      "Ikaria, Grecia",
      "Penisola di Nicoya, Costa Rica",
      "Loma Linda, California",
    ],
    sardinia: "Nel cuore della Sardegna, tra montagne e piccoli borghi, la longevità racconta una storia di tradizioni, legami sociali forti e abitudini quotidiane.",
    experiencesTitle: "Esperienze nella Blue Zone, e nelle vicinanze.",
    experiencesLead: "Queste sono le esperienze che abbiamo nella Blue Zone della Sardegna, e poco lontano.",
    lifeTitle: "Uno stile di vita.",
    life: "Abitudini semplici e autentiche, che contribuiscono a una vita più lunga e più sana.",
    habits: [
      { id: "food", icon: "fork" as const, label: "Cibo", line: "Cibo locale, di stagione e genuino.", text: "" },
      { id: "move", icon: "walk" as const, label: "Movimento", line: "Attività quotidiana in armonia con la natura.", text: "" },
      { id: "people", icon: "people" as const, label: "Comunità", line: "Legami forti, tradizioni condivise.", text: "" },
      { id: "pace", icon: "leaf" as const, label: "Un ritmo più lento", line: "Più tempo per ciò che conta davvero.", text: "" },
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

function Icon({ name }: { name: "fork" | "walk" | "people" | "leaf" | "arrow" }) {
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
  if (name === "leaf") {
    return (
      <svg {...common}>
        <path d="M5 19C8 8 14 5 20 4c0 8-3 14-11 15-1.2.1-2.4 0-4 0 0-1.2.2-2.4 0-4Z" />
        <path d="M9 15c2-2 4-3.5 7-5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CircleLink({ href, label, large, onClick }: { href: string; label: string; large?: boolean; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a className={`bz-circle${large ? " is-lg" : ""}`} href={href} aria-label={label} onClick={onClick}>
      <Icon name="arrow" />
    </a>
  );
}

const FILM = [PHOTOS.hero, PHOTOS.longevity, PHOTOS.territory, PHOTOS.close];

export function BlueZoneView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const storyRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    const track = trackRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)");
    let cancel = () => {};
    let frame = 0;

    const build = () => {
      cancel();
      const gsap = (window as unknown as { gsap?: { to: (...args: unknown[]) => { scrollTrigger?: { kill: () => void }; kill: () => void }; set: (...args: unknown[]) => void } }).gsap;
      const ScrollTrigger = (window as unknown as { ScrollTrigger?: { refresh: () => void } }).ScrollTrigger;
      if (!story || !track || reduced || !desktop.matches || !gsap || !ScrollTrigger) {
        if (story) {
          story.style.height = "";
          story.style.width = "";
          story.style.maxWidth = "";
        }
        track?.querySelectorAll<HTMLElement>(".bz-panel").forEach((panel) => {
          panel.style.width = "";
          panel.style.flex = "";
        });
        if (gsap && track) gsap.set(track, { clearProps: "transform" });
        return;
      }
      const panels = () => track.querySelectorAll<HTMLElement>(".bz-panel");
      const fit = () => {
        story.style.maxWidth = "none";
        story.style.width = `${window.innerWidth}px`;
        story.style.height = `${window.innerHeight}px`;
        const box = story.getBoundingClientRect();
        const scaleX = box.width / window.innerWidth || 1;
        const scaleY = box.height / window.innerHeight || 1;
        const width = window.innerWidth / scaleX;
        const viewH = window.innerHeight / scaleY;
        story.style.width = `${width}px`;
        const list = [...panels()];
        list.forEach((panel) => {
          panel.style.width = `${width}px`;
          panel.style.flex = "none";
          panel.style.height = "auto";
          panel.style.boxSizing = "border-box";
          panel.style.overflow = "visible";
        });
        const tall = Math.max(viewH, ...list.map((panel) => panel.scrollHeight));
        story.style.height = `${tall}px`;
        list.forEach((panel) => {
          panel.style.height = `${tall}px`;
        });
      };
      fit();
      const distance = () => {
        fit();
        const count = panels().length;
        return Math.max(0, (count - 1) * story.clientWidth);
      };
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: story,
          start: "top 120px",
          end: () => "+=" + distance(),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 0,
        },
      });
      ScrollTrigger.refresh();
      cancel = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    };

    const boot = () => {
      if ((window as unknown as { gsap?: unknown; ScrollTrigger?: unknown }).gsap) build();
      else frame = window.requestAnimationFrame(boot);
    };
    boot();
    desktop.addEventListener("change", build);
    return () => {
      cancel();
      desktop.removeEventListener("change", build);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollNext = (event: MouseEvent<HTMLAnchorElement>) => {
    const story = storyRef.current;
    const target = document.getElementById("bz-longevity");
    if (!story || !target) return;
    event.preventDefault();
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTop: () => number; scrollTo: (value: number | Element, smooth?: boolean, pos?: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (window.matchMedia("(max-width: 1023px)").matches) {
      if (smoother) smoother.scrollTo(target, true, "top 24px");
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const top = story.getBoundingClientRect().top + (smoother ? smoother.scrollTop() : window.scrollY);
    const next = top + story.clientHeight;
    if (smoother) smoother.scrollTo(next, true);
    else window.scrollTo({ top: next, behavior: "smooth" });
  };

  return (
    <div className="bz-page">
      <section className="bz-panel bz-panel-open" aria-label={t.title}>
            <div className="bz-film">
              <div className="bz-film-track">
                {FILM.map((src) => (
                  <figure className="bz-film-card" key={src}>
                    <img src={src} alt="" />
                    <StockLabel />
                  </figure>
                ))}
              </div>
            </div>
            <div className="bz-open-copy">
              <p className="bz-kicker">{t.eyebrow}</p>
              <h1>{t.title}</h1>
              <p className="bz-lead">{t.description}</p>
              <a className="button-02 bz-scroll" href="#bz-longevity" onClick={scrollNext}>
                <span className="inner">{t.cta}</span>
                <span className="circle" aria-hidden="true"><span>→</span></span>
              </a>
            </div>
      </section>

      <section className="bz-panel bz-panel-long" id="bz-longevity" aria-labelledby="bz-value-title">
            <figure className="bz-long-photo">
              <img src={PHOTOS.longevity} alt="" />
              <StockLabel />
            </figure>
            <div className="bz-long-copy">
              <p className="bz-kicker">{t.culture}</p>
              <h2 id="bz-value-title">
                {t.valueLine}
                <br />
                <span className="bz-accent">{t.valueAccent}</span>
              </h2>
              <p>{t.value}</p>
              <ul className="bz-zones">
                {t.zones.map((zone) => <li key={zone}>{zone}</li>)}
              </ul>
              <p>{t.sardinia}</p>
            </div>
      </section>

      <section className="bz-story" ref={storyRef} aria-label={t.lifeTitle}>
        <div className="bz-story-track" ref={trackRef}>
          <article className="bz-panel bz-panel-life" aria-labelledby="bz-life-title">
            <div className="bz-life-intro">
              <h2 id="bz-life-title">{t.lifeTitle}</h2>
              <p>{t.life}</p>
              <div className="bz-life-tiles">
                {t.habits.map((habit) => (
                  <span className="bz-life-tile" key={habit.id}><Icon name={habit.icon} /></span>
                ))}
              </div>
            </div>
            <div className="bz-life-cards">
              {t.habits.map((habit) => (
                <div key={habit.id} className="bz-life-card">
                  <div className="bz-life-static">
                    <LifeRow icon={<Icon name={habit.icon} />} title={habit.label} line={habit.line} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="bz-panel bz-panel-territory" aria-labelledby="bz-zone-title">
            <div className="bz-territory-media" aria-hidden="true">
              <img src={PHOTOS.territory} alt="" />
            </div>
            <div className="bz-territory-shade" aria-hidden="true" />
            <StockLabel />
            <div className="bz-territory-copy">
              <p className="bz-kicker">{t.territory}</p>
              <h2 id="bz-zone-title">{t.zone}</h2>
              <p>{t.zoneText}</p>
            </div>
            <CircleLink href="/about-sardinia" label={t.about} />
          </article>
        </div>
      </section>

      <section className="bz-experiences" aria-labelledby="bz-experiences-title">
        <h2 id="bz-experiences-title">{t.experiencesTitle}</h2>
        <p>{t.experiencesLead}</p>
        <Catalogue title={{ en: "Experiences", it: "Esperienze" }} cards={BLUE_ZONE_EXPERIENCES} showTitle={false} />
      </section>

      <section className="bz-close" aria-labelledby="bz-close-title">
        <div className="bz-close-media" aria-hidden="true">
          <img src={PHOTOS.close} alt="" />
        </div>
        <StockLabel />
        <div className="bz-close-copy">
          <h2 id="bz-close-title">
            {t.closeLine}
            <br />
            <span className="bz-accent">{t.closeAccent}</span>
          </h2>
          <p>{t.close}</p>
        </div>
        <CircleLink href="/plan-your-trip" label={t.plan} large />
      </section>
    </div>
  );
}
