"use client";

import { Fragment } from "react";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";

export function TransferHowItWorks() {
  const t = TRANSFER_COPY[useSiteLang()];
  return (
    <section className="north-steps pt-how" aria-labelledby="pt-how-title">
      <div className="north-steps-head">
        <p className="north-steps-label">{t.howLabel}</p>
        <h2 id="pt-how-title">{t.howTitle}</h2>
      </div>
      <ol className="north-steps-row">
        {t.steps.map((step, i) => (
          <Fragment key={step.title}>
            <li className={`north-step${i === 0 ? " is-active" : ""}`}>
              <div className="north-step-hit">
                <span className="north-step-n">{i + 1}</span>
                <span className="north-step-title">{step.title}</span>
              </div>
              <div className="north-step-body">
                <div className="north-step-more">
                  <div className="north-step-more-inner">
                    <p className="north-step-text">{step.text}</p>
                    <ul className="north-step-checks">
                      {step.checks.map((label) => (
                        <li key={label}>{label}</li>
                      ))}
                    </ul>
                    <div className="north-step-mock">
                      <div className="north-mock">
                        <div className="north-mock-head">
                          <span className="north-mock-avatar is-brand">S</span>
                          <div>
                            <strong>{step.mockTitle}</strong>
                            <span>{step.mockMeta}</span>
                          </div>
                        </div>
                        {i === 2 ? (
                          <p className="north-mock-bubble">{step.mockLines[0]}</p>
                        ) : (
                          <ul className="north-mock-list">
                            {step.mockLines.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
