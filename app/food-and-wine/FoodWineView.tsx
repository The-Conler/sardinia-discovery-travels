"use client";

import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import "../close-cta.css";

const COPY = {
  en: {
    line1: "Don't just taste Sardinia.",
    line2: "Experience it.",
    cta: "Plan your culinary journey",
  },
  it: {
    line1: "Non limitarti ad assaggiare la Sardegna.",
    line2: "Vivila.",
    cta: "Pianifica il tuo viaggio gastronomico",
  },
};

export function FoodWineView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  return (
    <div className="fw-end">
      <CloseCta
        id="fw-end-title"
        line1={t.line1}
        line2={t.line2}
        cta={t.cta}
        href="/contact"
      />
    </div>
  );
}
