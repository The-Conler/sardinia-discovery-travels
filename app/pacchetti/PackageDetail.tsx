"use client";

import { useState } from "react";
import { HIcon } from "../hotels/icons";
import { PK } from "./copy";
import { COMING_SOON, THEMES, ZONES, packagePrice } from "./packages";
import type { SamplePackage } from "./packages";
import { useSiteLang } from "../siteLang";

export function PackageDetail({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang();
  const t = PK[lang];
  const copy = pkg[lang];
  const [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState(0);
  const theme = THEMES.find((th) => th.id === pkg.theme)?.[lang] ?? "";
  const zone = ZONES.find((z) => z.id === pkg.zone)?.[lang] ?? "";
  const contact = `/contact?package=${pkg.slug}&lang=${lang}`;
  const length = t.nights(pkg.days, pkg.nights);
  const price = packagePrice(pkg.priceFrom);
  const fare = pkg.priceFrom == null;
  const stats = [
    { icon: "clock", label: t.duration, value: length },
    zone ? { icon: "pin", label: t.zone, value: zone } : null,
    { icon: "compass", label: t.theme, value: theme },
    { icon: "wallet", label: fare ? t.per : t.from, value: price },
  ].filter((x): x is { icon: string; label: string; value: string } => !!x);

  return (
    <div className="ht-page or-page or-tour pk-tour">
      <section className="ort-hero" aria-labelledby="pk-title">
        <div className="ort-hero-media" aria-hidden="true">
          <img className="ort-hero-img" src={pkg.images[photo]} alt="" decoding="async" fetchPriority="high" />
          <div className="ort-hero-shade" />
        </div>
        <div className="ort-hero-inner">
          <a className="ort-back" href="/pacchetti">
            <HIcon name="arrowLeft" size={16} />
            {t.nav}
          </a>
          {pkg.example ? <p className="or-card-type">{t.example}</p> : null}
          <h1 id="pk-title" className="ort-title">{copy.title}</h1>
          <p className="ort-lead">{copy.intro}</p>
          {copy.notes?.length ? <ul className="or-chips">{copy.notes.map((note) => <li key={note}>{note}</li>)}</ul> : null}
          <ul className="or-chips">
            <li><HIcon name="clock" size={16} />{length}</li>
            {zone ? <li><HIcon name="pin" size={16} />{zone}</li> : null}
            <li><HIcon name="compass" size={16} />{theme}</li>
          </ul>
          <div className="ort-actions">
            <a className="or-ty-home" href={contact}>
              {t.request}
              <HIcon name="arrowRight" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="ht-section ort-info">
        <div className="ht-inner">
          <div className="ort-overview">
            <div>
              <p className="ort-info-lead">{copy.intro}</p>
              {copy.notes?.length ? <ul className="ort-list">{copy.notes.map((note) => <li key={note}><span><strong>{note}</strong></span></li>)}</ul> : null}
            </div>
            <aside className="ort-tile">
              {pkg.example ? <p className="or-card-type">{t.example}</p> : null}
              <p className="or-bar-value">
                <span>{t.per}</span>
                <strong>{fare ? price : `${t.from} ${price}`}</strong>
              </p>
              <p className="ort-info-sub">{[length, zone].filter(Boolean).join(" · ")}</p>
              {pkg.example ? <p className="ort-info-sub">{t.priceNote}</p> : null}
              <a className="or-ty-home" href={contact}>
                {t.request}
                <HIcon name="arrowRight" size={16} />
              </a>
            </aside>
          </div>

          <ul className="ort-stats" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
            {stats.map((x) => (
              <li key={x.label} className="ort-stat">
                <span className="ort-stat-icon"><HIcon name={x.icon} size={20} /></span>
                <span className="ort-stat-text">
                  <strong>{x.value}</strong>
                  <span>{x.label}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="ort-rule" />

          <ol className="ort-rows">
            {copy.days.map((day, i) => {
              const on = open === i;
              const id = `pk-day-${i}`;
              return (
                <li key={day.title} className={`ort-row${on ? " is-open" : ""}`}>
                  <button type="button" className="ort-row-btn" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                    <span className="ort-row-icon"><HIcon name="calendar" size={20} /></span>
                    <span className="ort-row-title">{t.day(i + 1)} · {day.title}</span>
                    <span className="ort-row-chev"><HIcon name="arrowRight" size={18} /></span>
                  </button>
                  <div className="ort-row-more" id={id}>
                    <div><p>{day.text}</p></div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="ort-rule" />

          <div className="ort-cols">
            <div className="ort-col">
              <h2 className="ort-col-title">{t.included}</h2>
              <ul className="ort-list">
                {copy.included.map((item) => (
                  <li key={item}>
                    <span className="ort-row-icon is-accent"><HIcon name="check" size={18} /></span>
                    <span><strong>{item}</strong></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ort-col">
              <h2 className="ort-col-title">{t.excluded}</h2>
              <ul className="ort-list">
                {copy.excluded.map((item) => (
                  <li key={item}>
                    <span className="ort-row-icon"><HIcon name="minus" size={18} /></span>
                    <span><strong>{item}</strong></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ort-rule" />

          <section aria-labelledby="pk-dates">
            <h2 id="pk-dates" className="ht-title ort-h2 ort-h2--sm">{pkg.example ? t.dates : pkg.dates.map((d) => d[lang]).join(", ")}</h2>
            {pkg.example ? <ul className="ort-list">
              {pkg.dates.map((d) => (
                <li key={d.en}>
                  <span className="ort-row-icon"><HIcon name="calendar" size={18} /></span>
                  <span><strong>{d[lang]}</strong></span>
                </li>
              ))}
            </ul> : null}
            <p className="ort-info-lead">{fare ? `${price} ${t.per}` : `${t.from} ${price} ${t.per}`}</p>
            {pkg.example ? <p className="ort-info-sub">{t.priceNote}</p> : null}
          </section>
        </div>
      </section>

      <section className="ht-section ort-section" aria-labelledby="pk-gallery">
        <div className="ht-inner">
          <div className="ort-head">
            <h2 id="pk-gallery" className="ht-title ort-h2">{t.gallery}</h2>
          </div>
          <div className={`ort-gallery n${pkg.images.length}`}>
            {pkg.images.map((src, i) => (
              <button key={src} type="button" className="ort-shot" aria-pressed={i === photo} onClick={() => setPhoto(i)}>
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
