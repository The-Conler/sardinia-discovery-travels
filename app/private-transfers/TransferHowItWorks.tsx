"use client";

import { Fragment } from "react";
import { BookingIco, type BookingIcon } from "../destinations/north-sardinia/BookingSteps";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";

export function TransferHowItWorks() {
  const t = TRANSFER_COPY[useSiteLang()];
  return (
    <section className="north-steps pt-how" aria-labelledby="pt-how-title">
      <div className="north-steps-head">
        <h2 id="pt-how-title">
          {t.howTitleBefore} <em>{t.howTitleAccent}</em>
          {t.howTitleAfter}
        </h2>
      </div>
      <ol className="north-steps-row">
        {t.steps.map((step, i) => (
          <Fragment key={step.title}>
            <li className={`north-step${i === 1 ? " is-active is-featured" : ""}`}>
              <div className="north-step-hit">
                <span className="north-step-n">{i + 1}</span>
                <span className="north-step-title">{step.title}</span>
              </div>
              <div className="north-step-body">
                <div className="north-step-more">
                  <div className="north-step-more-inner">
                    <p className="north-step-text">{step.text}</p>
                    <ul className="north-step-checks">
                      {step.checks.map((row) => (
                        <li key={row.label}>
                          <span className={`north-step-ico is-${row.tone}`}>
                            <BookingIco kind={row.icon as BookingIcon} />
                          </span>
                          {row.label}
                        </li>
                      ))}
                    </ul>
                    {i === 0 ? (
                      <div className="north-step-mock">
                        <div className="pt-step-pack">
                          <span className="pt-step-shot">
                            <img src="/transfers/opening.webp" alt="Opening" />
                          </span>
                          <span className="pt-step-pack-copy">
                            <strong>{t.previewTitle}</strong>
                            <span className="pt-step-pack-sub">{t.previewMeta}</span>
                          </span>
                          <span className="pt-step-pack-go" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                          </span>
                        </div>
                      </div>
                    ) : null}
                    {i === 2 ? (
                      <div className="north-step-mock">
                        <div className="north-mock">
                          <div className="north-mock-head">
                            <span className="north-mock-avatar is-brand">S</span>
                            <div>
                              <strong>Sardinia Discovery Travels</strong>
                              <span>{t.replyTo}</span>
                            </div>
                          </div>
                          <p className="north-mock-text">{t.reply}</p>
                        </div>
                      </div>
                    ) : null}
                    {i === 1 ? <div className="north-step-mock" /> : null}
                  </div>
                </div>
              </div>
              {i === 1 ? <span className="north-step-glow" aria-hidden="true" /> : null}
            </li>
            {i < t.steps.length - 1 ? (
              <li className="north-step-bridge" aria-hidden="true">
                <span className="north-step-neck is-a" />
                <span className="north-step-neck is-b" />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
    </section>
  );
}
