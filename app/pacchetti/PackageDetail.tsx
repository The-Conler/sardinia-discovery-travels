"use client";

import { useState } from "react";
import { HIcon } from "../hotels/icons";
import { PK } from "./copy";
import { THEMES, ZONES, formatEuro } from "./packages";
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
  const price = formatEuro(pkg.priceFrom);
  const stats = [
    { icon: "clock", label: t.duration, value: length },
    { icon: "pin", label: t.zone, value: zone },
    { icon: "compass", label: t.theme, value: theme },
    { icon: "wallet", label: t.from, value: price },
  ];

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
          <p className="or-card-type">{t.example}</p>
          <h1 id="pk-title" className="ort-title">{copy.title}</h1>
          <p className="ort-lead">{copy.intro}</p>
          <ul className="or-chips">
            <li><HIcon name="clock" size={16} />{length}</li>
            <li><HIcon name="pin" size={16} />{zone}</li>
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
            <p className="ort-info-lead">{copy.intro}</p>
            <aside className="ort-tile">
              <p className="or-card-type">{t.example}</p>
              <p className="or-bar-value">
                <span>{t.per}</span>
                <strong>{t.from} {price}</strong>
              </p>
              <p className="ort-info-sub">{length} · {zone}</p>
              <p className="ort-info-sub">{t.priceNote}</p>
              <a className="or-ty-home" href={contact}>
                {t.request}
                <HIcon name="arrowRight" size={16} />
              </a>
            </aside>
          </div>

          <ul className="ort-stats" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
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
            <h2 id="pk-dates" className="ht-title ort-h2 ort-h2--sm">{t.dates}</h2>
            <ul className="ort-list">
              {pkg.dates.map((d) => (
                <li key={d.en}>
                  <span className="ort-row-icon"><HIcon name="calendar" size={18} /></span>
                  <span><strong>{d[lang]}</strong></span>
                </li>
              ))}
            </ul>
            <p className="ort-info-lead">{t.from} {price} {t.per}</p>
            <p className="ort-info-sub">{t.priceNote}</p>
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
