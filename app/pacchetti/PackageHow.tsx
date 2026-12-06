"use client";

import { BookingIco, BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingStep } from "../destinations/north-sardinia/BookingSteps";
import type { SiteLang } from "../siteLang";
import { PK } from "./copy";
import { THEMES, packageBySlug, packagePrice } from "./packages";

/** Carnival package, the real trip used as the worked example in How it works. */
const SAMPLE = "pacchetto-carnevale";

export function PackageHow({ lang }: { lang: SiteLang }) {
  const t = PK[lang];
  const pkg = packageBySlug(SAMPLE);
  if (!pkg) return null;
  const copy = pkg[lang];
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? "";
  const duration = t.nights(pkg.days, pkg.nights);
  const dates = pkg.dates[0]?.[lang] ?? "";
  const price = pkg.priceFrom == null
    ? `${packagePrice(pkg.priceFrom)} · ${t.per}`
    : `${t.from} ${packagePrice(pkg.priceFrom)} ${t.per}`;
  const [examples, fromPrice, request] = t.whyItems;

  const steps: BookingStep[] = [
    {
      n: "1",
      title: examples.title,
      line: examples.text,
      text: `${copy.title}. ${duration}. ${theme}.`,
      checks: [
        { icon: "calendar", tone: "teal", label: `${t.duration}: ${duration}` },
        { icon: "tag", tone: "cyan", label: `${t.theme}: ${theme}` },
        { icon: "clock", tone: "sand", label: `${t.factDates}: ${dates}` },
      ],
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar is-brand">{copy.title.slice(0, 1)}</span><div><strong>{copy.title}</strong><span>{theme}</span></div></div>
          <div className="north-mock-rows">
            <span><BookingIco kind="calendar" /> {duration}</span>
            <span><BookingIco kind="clock" /> {dates}</span>
          </div>
        </div>
      ),
    },
    {
      n: "2",
      title: fromPrice.title,
      line: fromPrice.text,
      text: `${copy.title}. ${t.factPrice}: ${price}.`,
      checks: [
        { icon: "tag", tone: "teal", label: `${t.factPrice}: ${price}` },
        { icon: "calendar", tone: "cyan", label: `${t.duration}: ${duration}` },
        { icon: "clock", tone: "sand", label: `${t.factDates}: ${dates}` },
      ],
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar is-brand">{copy.title.slice(0, 1)}</span><div><strong>{copy.title}</strong><span>{t.factPrice}</span></div></div>
          <p className="north-mock-text">{price}</p>
        </div>
      ),
    },
    {
      n: "3",
      title: request.title,
      line: request.text,
      text: `${t.chosen}: ${copy.title}.`,
      checks: [
        { icon: "file", tone: "teal", label: `${t.chosen}: ${copy.title}` },
        { icon: "users", tone: "cyan", label: `First name: Emma (${t.example})` },
        { icon: "calendar", tone: "sand", label: `Rough dates: ${dates}` },
      ],
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar">E</span><div><strong>Emma ({t.example})</strong><span>First name</span></div></div>
          <div className="north-mock-rows">
            <span><BookingIco kind="file" /> {t.chosen}: {copy.title}</span>
            <span><BookingIco kind="calendar" /> Rough dates: {dates}</span>
          </div>
        </div>
      ),
    },
  ];

  return <BookingSteps steps={steps} label={t.nav} title={t.why} subtitle="" titleId="pk-works-title" />;
}
