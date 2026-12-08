"use client";

import { useSiteLang } from "../siteLang";

/** Temporary marker on a downloaded stand-in photo. Remove this component when the real picture is in place. */
export function StockLabel() {
  const lang = useSiteLang();
  return <span className="stock-label">{lang === "it" ? "Foto stock, da sostituire" : "Stock photo, to be replaced"}</span>;
}
