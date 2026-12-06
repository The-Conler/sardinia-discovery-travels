"use client";

import { createElement, useEffect, useId, useRef } from "react";
import type { SiteLang } from "../siteLang";
import { rangeSlider01 } from "./rangeSlider01";

/** Per night. The old boxes ran from under €100 to over €500; 50 divides 0 to 1000. */
export const BUDGET_MIN = 0;
export const BUDGET_MAX = 1000;
export const BUDGET_STEP = 50;
export const BUDGET_DEFAULT = 250;

const euroFormat: Intl.NumberFormatOptions = {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
};

type Flow = HTMLElement & {
  format?: Intl.NumberFormatOptions;
  locales?: Intl.LocalesArgument;
  animated?: boolean;
  update: (value?: number) => void;
};

export function BudgetRange({
  label,
  lang,
  value,
  onChange,
}: {
  label: string;
  lang: SiteLang;
  value: number;
  onChange: (value: number) => void;
}) {
  const labelId = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let dead = false;
    let stop = () => {};
    void import("number-flow").then(() => {
      if (dead || !root.isConnected) return;
      rangeSlider01(root);
      const slider = root.querySelector<HTMLElement & { __rangeCleanup?: () => void }>("[data-range-slider]");
      const display = slider?.querySelector<Flow>("[data-slider-value]");
      if (display) {
        display.format = euroFormat;
        display.locales = lang === "it" ? "it-IT" : "en-IE";
        display.update(value);
      }
      const take = (event: Event) => {
        const next = (event as CustomEvent<{ value?: number }>).detail?.value;
        if (typeof next === "number") onChangeRef.current(next);
      };
      slider?.addEventListener("input", take);
      slider?.addEventListener("change", take);
      stop = () => {
        slider?.removeEventListener("input", take);
        slider?.removeEventListener("change", take);
        slider?.__rangeCleanup?.();
      };
    }).catch((error) => {
      console.error(error);
    });
    return () => {
      dead = true;
      stop();
    };
    // The initializer reads the starting value from the markup. Language updates below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const display = rootRef.current?.querySelector<Flow>("[data-slider-value]");
    if (!display?.update) return;
    display.locales = lang === "it" ? "it-IT" : "en-IE";
    display.format = euroFormat;
    display.update(value);
  }, [lang, value]);

  return (
    <div ref={rootRef}>
    <div
      className="range-slider"
      data-range-slider
      data-min={BUDGET_MIN}
      data-max={BUDGET_MAX}
      data-step={BUDGET_STEP}
      data-value={BUDGET_DEFAULT}
    >
      <div className="meta">
        <span id={labelId} className="label">{label}</span>
        {createElement("number-flow", { className: "value", "data-slider-value": "", "data-will-change": "" })}
      </div>
      <div className="control" data-slider-control>
        <div className="track" data-slider-track>
          <div className="track-clip">
            <div className="fill" data-slider-fill />
          </div>
          <div className="ticks" data-slider-ticks aria-hidden="true" />
          <div
            className="thumb"
            data-slider-thumb
            role="slider"
            tabIndex={0}
            aria-labelledby={labelId}
            aria-valuemin={BUDGET_MIN}
            aria-valuemax={BUDGET_MAX}
            aria-valuenow={value}
          >
            <span className="thumb-mark" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
