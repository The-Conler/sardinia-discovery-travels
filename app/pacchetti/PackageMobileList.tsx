"use client";

import { useMemo, useState } from "react";
import { PACKAGES, THEMES, ZONES, packageStay } from "./packages";
import type { SamplePackage, ThemeId } from "./packages";
import { isStockPhoto, packageStock } from "../stock/slots";
import { StockLabel } from "../stock/StockLabel";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import { CardExploreLink } from "../CardExplore";
import { longevityAltForSrc } from "./longevityPhotos";
import { packagePhotoAlt, packagePhotoSrcSet } from "./packagePhoto";

type Lang = "it" | "en";

const ORDER = [
  ...PACKAGES.filter((pkg) => pkg.slug === "pacchetto-carnevale"),
  ...PACKAGES.filter((pkg) => pkg.slug !== "pacchetto-carnevale"),
];

function photoOf(pkg: SamplePackage) {
  return pkg.images[0] || packageStock(pkg.slug) || "";
}

function durationLabel(pkg: SamplePackage, lang: Lang) {
  if (pkg.stay) return packageStay(pkg, lang);
  return lang === "it" ? `${pkg.days} giorni · ${pkg.nights} notti` : `${pkg.days} Days · ${pkg.nights} Nights`;
}

function priceLabel(amount: number, lang: Lang) {
  const whole = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",");
  return lang === "it" ? `€${whole} / persona` : `€${whole} / person`;
}

function shortIntro(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function tagsOf(pkg: SamplePackage, lang: Lang) {
  const zone = pkg.place?.[lang] || (pkg.zone ? ZONES.find((item) => item.id === pkg.zone)?.[lang] : null);
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? "";
  const groupNote = pkg[lang].notes?.find((note) => /grupp|group|person|people|persone/i.test(note));
  const tags = [
    { icon: "pin", text: zone || (lang === "it" ? "Sardegna" : "Sardinia") },
    { icon: pkg.theme, text: theme },
    groupNote
      ? { icon: "users", text: lang === "it" ? "Gruppo" : "Group" }
      : { icon: "sliders", text: lang === "it" ? "Su misura" : "Tailor-made" },
  ];
  return tags;
}

function Icon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", width: 12, height: 12, fill: "none", stroke: "#11b6bb", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "pin") return <svg {...common}><path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
  if (name === "users") return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.6-3 2.6-4.6 5.5-4.6S14 16 14.5 19" /><circle cx="17" cy="9" r="2.2" /><path d="M16 14.6c2 .3 3.4 1.6 4 4.4" /></svg>;
  if (name === "sliders") return <svg {...common}><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>;
  if (name === "mare") return <svg {...common}><path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" /><path d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" /></svg>;
  if (name === "natura") return <svg {...common}><path d="M12 21V11" /><path d="M12 13c-4 0-6-2.4-6-6 4 0 6 2.2 6 6Z" /><path d="M12 11c4 0 6-2.4 6-6-4 0-6 2.2-6 6Z" /></svg>;
  if (name === "enogastronomia") return <svg {...common}><path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3Z" /><path d="M12 13v6M9 21h6" /></svg>;
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="M12 8v4.5l3 1.5" /></svg>;
  return <svg {...common}><path d="M4 19 12 5l8 14" /><path d="M8 19h8" /></svg>;
}

function PackageBasket({ slug, title, it }: { slug: string; title: string; it: boolean }) {
  const basket = useBasket();
  const id = `pkg:${slug}`;
  const on = basket.some((line) => line.id === id);
  const tip = basketCopy(it ? "it" : "en");
  return (
    <button type="button" className={`xp-card-basket${on ? " is-on" : ""}`} aria-pressed={on} aria-label={on ? `${tip.addedTip}: ${title}` : `${tip.addTip}: ${title}`} onClick={() => toggleBasket(id)}>
      {on ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
      )}
    </button>
  );
}

export function PackageMobileList({ lang, query = "" }: { lang: Lang; query?: string }) {
  const [theme, setTheme] = useState<ThemeId | "all">("all");
  const themes = useMemo(() => THEMES.filter((item) => PACKAGES.some((pkg) => pkg.theme === item.id)), []);
  const needle = query.trim().toLowerCase();
  const list = (theme === "all" ? ORDER : ORDER.filter((pkg) => pkg.theme === theme)).filter((pkg) => {
    if (!needle) return true;
    const copy = pkg[lang];
    return `${copy.title} ${copy.intro} ${pkg.en.title} ${pkg.it.title}`.toLowerCase().includes(needle);
  });
  const it = lang === "it";

  return (
    <div className="pk-mobile" id="pk-packages">
      <header className="pk-mobile-hero">
        <p className="pk-mobile-eyebrow">{it ? "Sardegna, a modo tuo" : "Sardinia, your way"}</p>
        <h2>{it ? "Viaggi pensati intorno all'isola." : "Journeys shaped around the island."}</h2>
        <p className="pk-mobile-lead">
          {it
            ? "Scegli un itinerario e aprilo giorno per giorno. Date, ritmo e dettagli si definiscono nella richiesta."
            : "Choose a journey and open it day by day. Dates, pace, and details are set in the request."}
        </p>
      </header>

      <div className="pk-mobile-filters" role="tablist" aria-label={it ? "Categorie" : "Categories"}>
        <button type="button" role="tab" aria-selected={theme === "all"} className={theme === "all" ? "is-on" : ""} onClick={() => setTheme("all")}>
          {it ? "Tutti i viaggi" : "All journeys"}
        </button>
        {themes.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={theme === item.id} className={theme === item.id ? "is-on" : ""} onClick={() => setTheme(item.id)}>
            {item[lang]}
          </button>
        ))}
      </div>

      <div className="pk-mobile-list">
        {list.map((pkg) => {
          const copy = pkg[lang];
          const photo = photoOf(pkg);
          const href = `${it ? "/pacchetti" : "/packages"}/${pkg.slug}`;
          const discover = pkg.slug === "longevity-in-sardinia" ? (it ? "Scopri" : "Discover") : (it ? "Esplora l'itinerario" : "Explore itinerary");
          return (
            <article className="pk-mobile-card xp-card" key={pkg.slug}>
              <a className="xp-card-open" href={href} aria-label={copy.title} />
              <div className="pk-mobile-photo xp-card-photo">
                {photo ? <img src={photo} srcSet={packagePhotoSrcSet(photo)} sizes={packagePhotoSrcSet(photo) ? "92vw" : undefined} alt={longevityAltForSrc(photo, it) || packagePhotoAlt(photo, lang) || "Sardinia travel photo"} width={longevityAltForSrc(photo, it) ? 1920 : undefined} height={longevityAltForSrc(photo, it) ? 1281 : undefined} loading="lazy" decoding="async" /> : null}
                {photo && isStockPhoto(photo) ? <StockLabel /> : null}
              </div>
              <div className="xp-card-blur" aria-hidden="true" />
              <div className="xp-card-shade" aria-hidden="true" />
              <div className="xp-card-top">
                <span className="xp-card-badge">{durationLabel(pkg, lang)}</span>
                {pkg.fare ? <span className="xp-card-badge">{pkg.fare[lang]}</span> : pkg.priceFrom != null ? <span className="xp-card-badge">{priceLabel(pkg.priceFrom, lang)}</span> : null}
              </div>
              <div className="xp-card-body">
                <h2>{copy.title}</h2>
                <p className="xp-card-desc">{shortIntro(copy.intro)}</p>
                <div className="xp-card-meta">
                  {tagsOf(pkg, lang).map((tag) => (
                    <span key={tag.text}><Icon name={tag.icon} />{tag.text}</span>
                  ))}
                </div>
                <div className="xp-card-cta">
                  <CardExploreLink href={href}>{discover}</CardExploreLink>
                  <PackageBasket slug={pkg.slug} title={copy.title} it={it} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
