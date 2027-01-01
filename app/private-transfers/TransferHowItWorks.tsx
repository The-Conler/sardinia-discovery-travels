"use client";

import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";

function StepIcon({ kind }: { kind: number }) {
  const p = { viewBox: "0 0 24 24", width: 28, height: 28, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === 0) return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
  if (kind === 1) return <svg {...p}><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></svg>;
  return <svg {...p}><path d="M20 7 10 17l-5-5" /></svg>;
}

export function TransferHowItWorks() {
  const t = TRANSFER_COPY[useSiteLang()];
  return (
    <section className="pt-how" aria-labelledby="pt-how-title">
      <div className="pt-how-head">
        <h2 id="pt-how-title">
          {t.howTitleBefore} <em>{t.howTitleAccent}</em>
          {t.howTitleAfter}
        </h2>
      </div>
      <ol className="pt-how-grid">
        {t.steps.map((step, i) => (
          <li key={step.title}>
            <span className="pt-how-icon"><StepIcon kind={i} /></span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
