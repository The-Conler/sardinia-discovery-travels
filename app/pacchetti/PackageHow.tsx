"use client";

import { BookingIco, BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingIcon, BookingStep } from "../destinations/north-sardinia/BookingSteps";
import type { SiteLang } from "../siteLang";
import { PK } from "./copy";
import { THEMES, packageBySlug, packagePrice } from "./packages";
import { StockMark } from "../stock/StockLabel";
import { longevityAltForSrc } from "./longevityPhotos";

/** An example trip that has a published from-price, shown on the cards as "from … per person". */
const SAMPLE = "esempio-supramonte";

export function PackageHow({ lang }: { lang: SiteLang }) {
  const t = PK[lang];
  const pkg = packageBySlug(SAMPLE);
  if (!pkg) return null;
  const copy = pkg[lang];
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? "";
  const duration = t.nights(pkg.days, pkg.nights);
  const dates = pkg.dates[0]?.[lang] ?? "";
  const price = `${t.from} ${packagePrice(pkg.priceFrom)} ${t.per}`;
  const priceShort = `${t.from} ${packagePrice(pkg.priceFrom)}`;
  const chosen = pkg.example ? `${copy.title} (${t.example})` : copy.title;
  const [choose, request, plan] = t.whyItems;
  const tones = ["teal", "teal", "sand"] as const;

  const steps: BookingStep[] = [
    {
      n: "1",
      title: choose.title,
      line: choose.line,
      text: choose.text,
      checks: [
        { icon: "calendar", tone: "teal", label: `${t.duration}: ${duration}` },
        { icon: "tag", tone: "teal", label: `${t.theme}: ${theme}` },
        { icon: "coins", tone: "sand", label: `${t.factPrice}: ${price}` },
      ],
      mock: (
        <a className="pk-step-pack" href={`/pacchetti/${pkg.slug}`}>
          <span className="pk-step-shot">
            <img src={pkg.images[0]} alt={longevityAltForSrc(pkg.images[0], lang === "it") || "Sardinia travel photo"} />
            <StockMark src={pkg.images[0]} />
          </span>
          <span className="pk-step-pack-copy">
            <strong>{copy.title}</strong>
            <span className="pk-step-pack-sub">{theme}</span>
            <span className="pk-step-pack-meta">
              <span><BookingIco kind="calendar" /> {duration}</span>
              <span><BookingIco kind="tag" /> {priceShort}</span>
            </span>
          </span>
          <span className="pk-step-pack-go" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </span>
        </a>
      ),
    },
    {
      n: "2",
      title: request.title,
      line: request.line,
      text: request.text,
      checks: [
        { icon: "file", tone: "teal", label: `${t.chosen}: ${chosen}` },
        { icon: "users", tone: "teal", label: lang === "it" ? `Nome: Emma (${t.example})` : `First name: Emma (${t.example})` },
        { icon: "calendar", tone: "sand", label: lang === "it" ? `Date indicative: ${dates}` : `Rough dates: ${dates}` },
      ],
      mock: null,
    },
    {
      n: "3",
      title: plan.title,
      line: plan.line,
      text: plan.text,
      checks: plan.checks.map((label, i) => ({ icon: (["file", "tag", "check"] as BookingIcon[])[i], tone: tones[i], label })),
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar is-brand">S</span><div><strong>Sardinia Discovery Travels</strong><span>{lang === "it" ? "a Emma" : "to Emma"}</span></div></div>
          <p className="north-mock-text">{plan.reply}</p>
        </div>
      ),
    },
  ];

  return <BookingSteps steps={steps} label={t.nav} title={t.why} subtitle="" titleId="pk-works-title" />;
}
