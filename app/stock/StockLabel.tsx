"use client";

import { useSiteLang } from "../siteLang";
import { isStockPhoto } from "./slots";

/** Temporary marker on a downloaded stand-in photo. Remove this component when the real picture is in place. */
export function StockLabel({ corner = "left" }: { corner?: "left" | "right" }) {
  const lang = useSiteLang();
  return <span className={`stock-label${corner === "right" ? " is-right" : ""}`}>{lang === "it" ? "Foto stock, da sostituire" : "Stock photo, to be replaced"}</span>;
}

/** One pill, only when this picture is not a client photo. */
export function StockMark({ src, corner = "left" }: { src?: string | null; corner?: "left" | "right" }) {
  if (!isStockPhoto(src)) return null;
  return <StockLabel corner={corner} />;
}
