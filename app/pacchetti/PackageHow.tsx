"use client";

import { BookingIco, BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingIcon, BookingStep } from "../destinations/north-sardinia/BookingSteps";
import type { SiteLang } from "../siteLang";
import { PK } from "./copy";
import { THEMES, packageBySlug, packagePrice } from "./packages";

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
  const chosen = pkg.example ? `${copy.title} (${t.example})` : copy.title;
  const [choose, request, plan] = t.whyItems;
  const tones = ["teal", "cyan", "sand"] as const;

  const steps: BookingStep[] = [
    {
      n: "1",
      title: choose.title,
      line: choose.line,
      peek: "compass",
      text: choose.text,
      checks: [
        { icon: "calendar", tone: "teal", label: `${t.duration}: ${duration}` },
        { icon: "tag", tone: "cyan", label: `${t.theme}: ${theme}` },
        { icon: "file", tone: "sand", label: `${t.factPrice}: ${price}` },
      ],
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar is-brand">{copy.title.slice(0, 1)}</span><div><strong>{copy.title}</strong><span>{theme}</span></div></div>
          <div className="north-mock-rows">
            <span><BookingIco kind="calendar" /> {duration}</span>
            <span><BookingIco kind="tag" /> {price}</span>
          </div>
        </div>
      ),
    },
    {
      n: "2",
      title: request.title,
      line: request.line,
      peek: "send",
      text: request.text,
      checks: [
        { icon: "file", tone: "teal", label: `${t.chosen}: ${chosen}` },
        { icon: "users", tone: "cyan", label: `First name: Emma (${t.example})` },
        { icon: "calendar", tone: "sand", label: `Rough dates: ${dates}` },
      ],
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar">E</span><div><strong>Emma ({t.example})</strong><span>First name</span></div></div>
          <div className="north-mock-rows">
            <span><BookingIco kind="file" /> {t.chosen}: {chosen}</span>
            <span><BookingIco kind="calendar" /> Rough dates: {dates}</span>
          </div>
        </div>
      ),
    },
    {
      n: "3",
      title: plan.title,
      line: plan.line,
      peek: "check",
      text: plan.text,
      checks: plan.checks.map((label, i) => ({ icon: (["file", "tag", "check"] as BookingIcon[])[i], tone: tones[i], label })),
      mock: (
        <div className="north-mock">
          <div className="north-mock-head"><span className="north-mock-avatar is-brand">S</span><div><strong>Sardinia Discovery Travels</strong><span>to Emma</span></div></div>
          <p className="north-mock-text">{plan.reply}</p>
        </div>
      ),
    },
  ];

  return <BookingSteps steps={steps} label={t.nav} title={t.why} subtitle="" titleId="pk-works-title" />;
}
