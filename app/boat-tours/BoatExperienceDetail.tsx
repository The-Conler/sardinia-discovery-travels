"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { cardsForRegion, regionIds } from "../destinations/experienceCatalog";
import { canonicalBoatSlug, importedExperienceCard } from "./importedTours";
import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import { toggleBasket, updateBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";

const FAV_KEY = "sdt-experience-favourites";

type Shot = { src: string; srcSet?: string; alt: string; stock?: boolean };
type Rate = { key: string; period: string; start?: string; end?: string; adult: number | null; reduced: number | null; child: number | null; private: number | null };
type Detail = {
  badge?: string;
  title?: string;
  subtitle?: string;
  duration?: string;
  participants?: string;
  departure?: string;
  season?: string;
  fromPrice?: number;
  priceBasis?: "person" | "exclusive";
  priceLine?: string;
  sourceUrl?: string;
  departures?: string[];
  gallery?: Shot[];
  introTitle?: string;
  intro?: string;
  introMore?: string;
  highlights?: (Shot & { caption?: string })[];
  dayTitle?: string;
  dayLead?: string;
  programme?: { time?: string; title?: string; text?: string }[];
  programmeNote?: string;
  tasteTitle?: string;
  tasteText?: string;
  tasteDiet?: string;
  tasteLimit?: string;
  tasteMore?: string;
  tasteImage?: Shot;
  inclusions?: { icon?: string; label?: string }[];
  boatTitle?: string;
  boatName?: string;
  boatText?: string;
  boatImage?: Shot;
  boatSpecs?: { icon?: string; label?: string }[];
  boatMore?: string;
  rates?: Rate[];
  rateNote?: string;
  includedLong?: string;
  excludedLong?: string;
  bring?: string;
  meetingAddress?: string;
  meetingTime?: string;
  meetingQuery?: string;
  useful?: { label?: string; value?: string }[];
  reviewsEmpty?: string;
  confirmNote?: string;
  choices?: (Omit<Detail, "choices"> & { id: string; label: string })[];
};

type IconName = "arrow-left" | "arrow-right" | "heart" | "bookmark" | "clock" | "users" | "map-pin" | "calendar" | "chevron-down" | "x" | "leaf" | "catamaran" | "sailboat" | "ship-wheel" | "fish" | "swimmer" | "utensils" | "pasta" | "wine" | "fruit" | "check" | "trees" | "fuel" | "shield" | "ruler" | "width" | "bed" | "shower" | "bath" | "speaker" | "sun" | "ladder" | "shirt" | "towel" | "hat" | "glasses" | "globe" | "tag" | "list" | "anchor" | "bag" | "info" | "message" | "share" | "boat";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const p = { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "arrow-left") return <svg {...p}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>;
  if (name === "arrow-right") return <svg {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
  if (name === "heart") return <svg {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>;
  if (name === "bookmark") return <svg {...p}><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
  if (name === "clock") return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
  if (name === "users") return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "map-pin") return <svg {...p}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>;
  if (name === "calendar") return <svg {...p}><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>;
  if (name === "chevron-down") return <svg {...p}><path d="m6 9 6 6 6-6" /></svg>;
  if (name === "x") return <svg {...p}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
  if (name === "leaf") return <svg {...p}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6" /></svg>;
  if (name === "catamaran") return <svg {...p}><path d="M4 15h16" /><path d="M6 15c0 2 1.2 3.2 2.6 3.2S11.2 17 11.2 15" /><path d="M12.8 15c0 2 1.2 3.2 2.6 3.2S18 17 18 15" /><path d="M7 15V11h10v4" /><path d="M12 11V7" /></svg>;
  if (name === "sailboat") return <svg {...p}><path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" /><path d="M21 14 10 2 3 14h18Z" /><path d="M10 2v16" /></svg>;
  if (name === "ship-wheel") return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="M12 2v7.5" /><path d="m19 5-5.23 5.23" /><path d="M22 12h-7.5" /><path d="m19 19-5.23-5.23" /><path d="M12 14.5V22" /><path d="M4.77 19 10 13.77" /><path d="M2 12h7.5" /><path d="M4.77 5 10 10.23" /></svg>;
  if (name === "fish") return <svg {...p}><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" /><path d="M18 12v.5" /><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" /><path d="m7 10.67.01.66C7 13.99 5.58 16.03 2.73 16.5c-1-1.5-1-5 .23-6.5-1.24-1.5-1.24-5-.23-6.5C5.58 5.97 7 8 7 10.67" /></svg>;
  if (name === "swimmer") return <svg {...p}><circle cx="16" cy="6" r="2" /><path d="M4 15c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" /><path d="M4 19c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" /><path d="M6 12l3-3 2 2 4-4" /></svg>;
  if (name === "utensils") return <svg {...p}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>;
  if (name === "pasta") return <svg {...p}><path d="M4 10h16" /><path d="M6 10c.4 5 2.4 8 6 8s5.6-3 6-8" /><path d="M8 7c.4-1.2 1.2-1.2 1.6 0" /><path d="M12 6.5c.4-1.2 1.2-1.2 1.6 0" /><path d="M16 7c.4-1.2 1.2-1.2 1.6 0" /></svg>;
  if (name === "wine") return <svg {...p}><path d="M8 22h8" /><path d="M7 10h10" /><path d="M12 15v7" /><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" /></svg>;
  if (name === "fruit") return <svg {...p}><circle cx="12" cy="14" r="6" /><path d="M12 8c.4-2.2 2-3.4 4-3.6" /><path d="M12 8c1.2-1.4 2.6-.8 3.4.2" /></svg>;
  if (name === "check") return <svg {...p}><path d="M5 12.5 9.5 17 19 7" /></svg>;
  if (name === "trees") return <svg {...p}><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 4.7-2.4" /><path d="M7 16v6" /><path d="M13 19v3" /><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.6L13 3l-1.4 1.5" /></svg>;
  if (name === "fuel") return <svg {...p}><line x1="3" x2="15" y1="22" y2="22" /><line x1="4" x2="14" y1="9" y2="9" /><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" /><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5" /></svg>;
  if (name === "shield") return <svg {...p}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>;
  if (name === "ruler") return <svg {...p}><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" /><path d="m14.5 12.5 2-2" /><path d="m11.5 9.5 2-2" /><path d="m8.5 6.5 2-2" /><path d="m17.5 15.5 2-2" /></svg>;
  if (name === "width") return <svg {...p}><path d="M21 12H3" /><path d="m6 9-3 3 3 3" /><path d="m18 9 3 3-3 3" /></svg>;
  if (name === "bed") return <svg {...p}><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></svg>;
  if (name === "shower") return <svg {...p}><path d="M4 4h16" /><path d="M12 4v4" /><path d="M8 12h.01" /><path d="M12 12h.01" /><path d="M16 12h.01" /><path d="M8 16h.01" /><path d="M12 16h.01" /><path d="M16 16h.01" /><path d="M8 20h.01" /><path d="M12 20h.01" /><path d="M16 20h.01" /></svg>;
  if (name === "bath") return <svg {...p}><path d="M4 12h16" /><path d="M6 12V6a2 2 0 0 1 2-2h1" /><path d="M4 12a8 8 0 0 0 16 0" /><path d="M8 20h8" /></svg>;
  if (name === "speaker") return <svg {...p}><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a4 4 0 0 1 0 7" /><path d="M18 6a7.5 7.5 0 0 1 0 12" /></svg>;
  if (name === "sun") return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.9 4.9 1.4 1.4" /><path d="m17.7 17.7 1.4 1.4" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m4.9 19.1 1.4-1.4" /><path d="m17.7 6.3 1.4-1.4" /></svg>;
  if (name === "ladder") return <svg {...p}><path d="M8 3v18" /><path d="M16 3v18" /><path d="M8 8h8" /><path d="M8 13h8" /><path d="M8 18h8" /></svg>;
  if (name === "shirt") return <svg {...p}><path d="M16 4 20 8v2h-3v10H7V10H4V8l4-4" /><path d="M8 4a4 4 0 0 0 8 0" /></svg>;
  if (name === "towel") return <svg {...p}><path d="M4 7h16v11H4z" /><path d="M4 11h16" /><path d="M8 7V5h8v2" /></svg>;
  if (name === "hat") return <svg {...p}><path d="M4 15a8 8 0 0 1 16 0" /><path d="M2 15h20" /><path d="M12 5v2" /></svg>;
  if (name === "glasses") return <svg {...p}><circle cx="6" cy="14" r="3.5" /><circle cx="18" cy="14" r="3.5" /><path d="M9.5 14h5" /><path d="M2.5 14 4 9" /><path d="M21.5 14 20 9" /></svg>;
  if (name === "globe") return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a14 14 0 0 1 0 20" /><path d="M12 2a14 14 0 0 0 0 20" /></svg>;
  if (name === "tag") return <svg {...p}><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r=".5" fill="currentColor" /></svg>;
  if (name === "list") return <svg {...p}><path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" /></svg>;
  if (name === "anchor") return <svg {...p}><path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><circle cx="12" cy="5" r="3" /></svg>;
  if (name === "bag") return <svg {...p}><path d="M6 8h12l-1 13H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;
  if (name === "info") return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
  if (name === "share") return <svg {...p}><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" /></svg>;
  if (name === "boat") return <svg {...p}><path d="M12 2v14H3L12 2Zm2 4 6 10h-6M2 19h20l-3 3H5Z" /></svg>;
  return <svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
}

function isDetail(value: unknown): value is Detail {
  return !!value && typeof value === "object";
}

function findCard(slug: string, lang: "en" | "it"): ExperienceCard | null {
  const imported = importedExperienceCard(slug, lang);
  if (imported) return imported;
  const regions = ["north", ...regionIds().filter((region) => region !== "north")];
  for (const region of regions) {
    const card = cardsForRegion(region, lang).find((item) => item.sourceId === slug);
    if (card) return card;
  }
  return null;
}

function readFavs(): string[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function euro(value: number, lang: "en" | "it") {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function rateFor(iso: string, rates: Rate[]) {
  if (rates.some((rate) => rate.start && rate.end)) {
    const day = iso.slice(5);
    return rates.find((rate) => rate.start && rate.end && day >= rate.start && day <= rate.end);
  }
  const parts = iso.split("-").map(Number);
  const month = parts[1];
  const day = parts[2];
  const key = month === 4 ? "apr" : month === 5 ? "may" : month === 6 ? "jun" : month === 7 ? "jul" : month === 8 ? "aug" : month === 10 ? "oct" : month === 9 ? (day <= 15 ? "sep1" : "sep2") : "";
  return rates.find((rate) => rate.key === key);
}

function Photo({ shot, eager, sizes }: { shot: Shot; eager?: boolean; sizes: string }) {
  return <img src={shot.src} srcSet={shot.srcSet} sizes={shot.srcSet ? sizes : undefined} alt={shot.alt || ""} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />;
}

function factValue(card: ExperienceCard, test: RegExp) {
  return card.body.facts.find((fact) => test.test(fact.label))?.value.trim() || "";
}

function splitMeeting(address: string) {
  const cleaned = address.trim();
  const piped = cleaned.split(/\s*\|\s*/).filter(Boolean);
  if (piped.length > 1) {
    return { place: piped[0], lines: piped.slice(1).join(", ").split(/\s*,\s*/).filter(Boolean) };
  }
  const bits = cleaned.split(/\s*,\s*/).filter(Boolean);
  if (bits.length > 1) return { place: bits[0], lines: bits.slice(1) };
  return { place: cleaned, lines: [] as string[] };
}

function clockText(value: string) {
  return value.replace(/^Meeting time:\s*|^Orario di ritrovo:\s*/i, "").trim();
}

function bringIcon(label: string): IconName {
  const text = label.toLowerCase();
  if (/sunglass|occhiali/.test(text)) return "glasses";
  if (/hat|copricapo|headgear|cappell/.test(text)) return "hat";
  if (/sunscreen|crema|solar|spf|sun\b/.test(text)) return "sun";
  if (/cloth|abbigliament|beachwear|\bwear\b/.test(text)) return "shirt";
  if (/towel|telo|teli/.test(text)) return "towel";
  return "bag";
}

function isWarning(line: string) {
  return /attention|attenzione|not included|non sono inclusi|non è incluso|non inclusi|non è consentito|not permitted|olio solare|tanning oil/i.test(line);
}

function bringParts(text: string) {
  const lines = text.split(/\n+/).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter(Boolean);
  const items: { icon: IconName; label: string }[] = [];
  const notes: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const next = lines[index + 1] || "";
    if (isWarning(line) && !/^[^(]+\([^)]+\)$/.test(line)) {
      notes.push(line.replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, ""));
      continue;
    }
    if (/teli\s+mare|beach towels?/i.test(line) && isWarning(next)) {
      notes.push(`${line}. ${next.replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, "")}`);
      index += 1;
      continue;
    }
    const aside = line.match(/^(.*?)\s*\((.+)\)\s*$/);
    if (aside && isWarning(aside[2])) {
      items.push({ icon: bringIcon(aside[1]), label: aside[1].trim() });
      notes.push(aside[2].replace(/\.$/, ""));
      continue;
    }
    items.push({ icon: bringIcon(line), label: line });
  }
  return { items, notes };
}

function highlightIcon(text: string): IconName {
  const value = text.toLowerCase();
  if (/aperitif|aperitivo|lunch|pranzo|pasta|flavor|flavour|sapori/.test(value)) return "utensils";
  if (/swim|snorkel|bagno|nuot/.test(value)) return "swimmer";
  if (/dolphin|delfin/.test(value)) return "fish";
  if (/sail|catamaran|catamarano|boat|gommone|vela|navig|rib\b/.test(value)) return "sailboat";
  return "anchor";
}

function highlightRow(line: string) {
  const split = line.split(/\s*:\s*/);
  if (split.length > 1 && split[0].length > 0 && split[0].length < 90) {
    return { title: split[0], line: split.slice(1).join(": ") };
  }
  return { title: line, line: "" };
}

function experienceLayout(text: string, it: boolean) {
  const normalized = text.replace(/\r/g, "").trim();
  const parts = normalized.split(/\n\s*(?:Description|Descrizione)\s*\n/i);
  const highlightBlock = parts.length > 1 ? parts[0] : "";
  const descriptionBlock = parts.length > 1 ? parts.slice(1).join("\n\n") : normalized;
  const heading = highlightBlock.match(/^\s*(Highlights|Da non perdere|Cosa faremo)\b/i)?.[1] || "";
  const highlights = highlightBlock
    .replace(/^\s*(Highlights|Da non perdere|Cosa faremo)\s*/i, "")
    .split(/\n+/)
    .map((line) => line.replace(/^[-•]\s*/, "").trim())
    .filter((line) => line && line !== "-")
    .map((line) => ({ ...highlightRow(line), icon: highlightIcon(line) }));
  const paragraphs = descriptionBlock
    .split(/\n\s*\n/)
    .map((part) => part.replace(/\s*\n\s*/g, " ").trim())
    .filter((part) => part && !/^(Highlights|Da non perdere|Cosa faremo)$/i.test(part));
  return {
    leftTitle: heading || (it ? "Da non perdere" : "Highlights"),
    rightTitle: it ? "La giornata a bordo" : "Your day on board",
    highlights,
    paragraphs,
  };
}

function joinAnd(parts: string[], it: boolean) {
  if (!parts.length) return "";
  const line = parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} ${it ? "e" : "and"} ${parts[parts.length - 1]}`;
  return line.charAt(0).toUpperCase() + line.slice(1);
}

function lunchPresentation(meal: string, diet: string, included: string, it: boolean) {
  const source = `${meal}\n${included}`;
  const hasAperitif = /aperitif|aperitivo/i.test(meal);
  const hasPasta = /fish-based pasta|pasta a base di pesce|pasta al pesce/i.test(meal);
  const hasSeafood = /seafood first and second|primo e secondo di mare/i.test(meal);
  const hasLight = /light lunch/i.test(meal);
  const drinks: string[] = [];
  if (/sardinian wines|vini sardi/i.test(source)) drinks.push(it ? "Vini sardi" : "Sardinian wines");
  else if (/vermentino/i.test(source)) drinks.push("Vermentino");
  else if (/\bwine\b|\bvino\b/i.test(source)) drinks.push(it ? "Vino" : "Wine");
  if (/prosecco/i.test(source)) drinks.push("Prosecco DOCG");
  if (/craft beer|birre artigian/i.test(source)) drinks.push(it ? "birre artigianali" : "craft beers");
  else if (/\bbeer\b|\bbeers\b|birra/i.test(source)) drinks.push(it ? "birra" : "beer");
  if (/alcoholic and soft|bibite alcoliche e analcoliche/i.test(source)) drinks.push(it ? "bibite alcoliche e analcoliche" : "alcoholic and soft drinks");
  else if (/soft drink|analcolic|bibite analcoliche/i.test(source)) drinks.push(it ? "bibite analcoliche" : "soft drinks");
  if (/\bwater\b|\bacqua\b/i.test(source)) drinks.push(it ? "acqua" : "water");
  const finish: string[] = [];
  if (/fruit|frutta/i.test(meal)) finish.push(it ? "Frutta" : "Fruit");
  if (/biscuit|dolci|sweet/i.test(meal)) finish.push(it ? "dolci sardi" : "Sardinian biscuits");
  if (/local dessert|dessert locale/i.test(meal)) finish.push(it ? "dessert locale" : "local dessert");
  if (/mirto/i.test(meal)) finish.push("Mirto");
  if (/coffee|caff/i.test(source)) finish.push(it ? "caffè" : "coffee");
  const items: { icon: IconName; title: string; text: string }[] = [];
  if (hasAperitif) items.push({ icon: "utensils", title: it ? "Aperitivo locale" : "Local aperitif", text: it ? "Prodotti tipici locali" : "Traditional local products" });
  else if (/specialt|starter|cured meat|di terra o di mare/i.test(meal)) items.push({ icon: "utensils", title: it ? "Aperitivo" : "Aperitif", text: it ? "Specialità sarde, di terra o di mare" : "Sardinian specialties, seafood starters or cured meats" });
  if (hasPasta) items.push({ icon: "pasta", title: it ? "Piatto principale" : "Main course", text: it ? "Pasta sarda a base di pesce" : "Fish-based Sardinian pasta" });
  if (hasSeafood) items.push({ icon: "pasta", title: it ? "Piatto principale" : "Main course", text: it ? "Primo e secondo di mare" : "Seafood first and second course" });
  if (hasLight) items.push({ icon: "utensils", title: "Light lunch", text: it ? "Light lunch a bordo" : "Onboard light lunch" });
  if (drinks.length) items.push({ icon: "wine", title: it ? "Bevande" : "Drinks", text: joinAnd(drinks, it) });
  if (/\bsnacks?\b/i.test(source)) items.push({ icon: "fruit", title: it ? "Snack" : "Snacks", text: "" });
  if (finish.length) items.push({ icon: "fruit", title: it ? "Per finire" : "To finish", text: joinAnd(finish, it) });
  const lead = hasAperitif && hasPasta
    ? (it ? "Un aperitivo tradizionale sardo, pasta a base di pesce e sapori locali, serviti a bordo." : "A traditional Sardinian aperitif, fish-based pasta and local flavours, served on board.")
    : meal.replace(/\s+/g, " ").trim();
  const options = diet.split(/\n/).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter((line) => /men[uù]/i.test(line)).map((line) => line.charAt(0).toUpperCase() + line.slice(1));
  const notes: string[] = [];
  if (/unable to accommodate|cannot be accommodated|non è possibile|non possono|eccezion/i.test(diet)) {
    notes.push(it ? "Sono disponibili solo queste alternative. Altre richieste alimentari individuali non possono essere gestite a bordo." : "Only these alternatives are available. Other individual dietary requests cannot be accommodated on board.");
  }
  if (/packed lunch|pranzo al sacco/i.test(diet)) {
    notes.push(it ? "Per altre esigenze specifiche, consigliamo di portare un proprio packed lunch fornito dalla struttura ricettiva." : "For other dietary requirements, we recommend bringing a packed lunch provided by your accommodation.");
  }
  return { lead, items, options, notes };
}

function cap(value: string) {
  const text = value.trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function inclusionGroup(label: string): "water" | "food" | "cover" {
  const text = label.toLowerCase();
  if (/park|parco|ticket|biglietto|fuel|carburante|insurance|assicurazione/.test(text)) return "cover";
  if (/aperitif|aperitivo|lunch|pranzo|water|acqua|wine|vino|beer|birra|coffee|caff|drink|bibit|snack|prosecco|tasting|degustazione/.test(text)) return "food";
  return "water";
}

function isShortDrink(label: string) {
  return /^(water|acqua|white wine|vino bianco|wine|vino|beer|birra)$/i.test(label.trim());
}

function drinkLine(parts: string[], it: boolean) {
  const words = parts.map((part, index) => index === 0 ? cap(part) : part.toLowerCase());
  if (words.length < 2) return words[0] || "";
  return `${words.slice(0, -1).join(", ")} ${it ? "e" : "&"} ${words[words.length - 1]}`;
}

function groupInclusions(labels: string[], it: boolean, hasMenu: boolean) {
  const buckets: Record<"water" | "food" | "cover", string[]> = { water: [], food: [], cover: [] };
  const drinks: string[] = [];
  let drinkAt = -1;
  for (const label of labels) {
    const group = inclusionGroup(label);
    if (group === "food" && isShortDrink(label)) {
      if (drinkAt < 0) drinkAt = buckets.food.length;
      drinks.push(label);
      continue;
    }
    const lunch = hasMenu && /lunch|pranzo/i.test(label);
    buckets[group].push(lunch ? (it ? "Pranzo · Vedi il menu" : "Lunch · See menu") : cap(label));
  }
  if (drinks.length) buckets.food.splice(drinkAt, 0, drinkLine(drinks, it));
  return [
    { key: "water", icon: "sailboat" as const, title: it ? "In mare" : "On the water", items: buckets.water },
    { key: "food", icon: "utensils" as const, title: it ? "Cibo e bevande" : "Food & drinks", items: buckets.food },
    { key: "cover", icon: "shield" as const, title: it ? "Coperto per te" : "Covered for you", items: buckets.cover },
  ];
}

function exclusionItems(text: string) {
  return text.split(/\s*·\s*|\n+/).map((line) => line.replace(/^[-•]\s*/, "").replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, "").trim()).filter((line) => line && !/^(it does not include|non include|non incluso|mandatory extras:?|fuel not included:?)$/i.test(line));
}

function knowIcon(label: string): IconName {
  const text = label.toLowerCase();
  if (/stagion|season/.test(text)) return "calendar";
  if (/participant|partecipant|recommended|consigliat|age|et[aà]/.test(text)) return "users";
  return "info";
}

type BoatCell = { icon: IconName; value: string; label: string };

function titleCase(value: string) {
  return value.toLowerCase().replace(/\p{L}+/gu, (word) => word.charAt(0).toUpperCase() + word.slice(1));
}

function metres(raw: string) {
  const match = raw.match(/(\d+(?:[.,]\d+)?)/);
  return match ? `${match[1]} m` : "";
}

function boatModel(header: string) {
  const lagoon = header.match(/lagoon(?:\s+(\d{2,4}))?/i);
  if (lagoon) {
    const after = header.slice((lagoon.index || 0) + lagoon[0].length);
    if (lagoon[1] && /^\s*(?:metr|mt\b|m\b)/i.test(after)) return "Lagoon";
    return lagoon[1] ? `Lagoon ${lagoon[1]}` : "Lagoon";
  }
  const named = header.match(/sun\s+odyssey\s+[\d.]+|bavaria\s+[\d.]+(?:\s+cruiser|\s+geco)?|beneteau\s+cyclades\s+[\d.]+|lomac\s+[\d.]+/i);
  return named ? titleCase(named[0]) : "";
}

function boatSubtitle(header: string, it: boolean) {
  const collectionMatch = header.match(/\b(premium|luxury|comfort|sport)\b/i);
  const collection = collectionMatch ? titleCase(collectionMatch[1]) : "";
  const model = boatModel(header);
  if (model && /catamaran|catamarano/i.test(header)) {
    const type = it ? "catamarano" : "catamaran";
    return collection ? `${model} ${type} · ${collection}` : `${model} ${type}`;
  }
  if (model) return model;
  if (collection && /a vela|sailing/i.test(header)) return it ? `Catamarano a vela · ${collection}` : `Sailing catamaran · ${collection}`;
  return collection;
}

function boatPresentation(text: string, it: boolean, guestMax?: string) {
  const raw = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const header = raw[0] && !/^[-•]/.test(raw[0]) ? raw[0] : "";
  const bullets = raw.filter((line) => /^[-•]/.test(line)).map((line) => line.replace(/^[-•]\s*/, "").trim());
  const prose = raw.filter((line, index) => index > 0 && !/^[-•]/.test(line)).join("\n");
  const cells: BoatCell[] = [];
  let length = "";
  let width = "";
  let guests = "";
  let cabins = "";
  let cabinsClosed = false;
  let bathrooms = "";
  let bathroomNote = "";
    let shower: "" | "outdoor" | "plain" = "";
    let dinghy = false;
  let hifiForMusic = false;
  let hifi = false;
  const extras: BoatCell[] = [];
  for (const line of bullets) {
    const lengthMatch = line.match(/(?:lunghezza|length)\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    const widthMatch = line.match(/(?:larghezza|width|beam)\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    const capacityMatch = line.match(/(?:capienza massima|maximum capacity)\s*:?\s*(\d+)/i);
    const cabinMatch = line.match(/(\d+)\s*(?:cabine|cabins)\b/i);
    const bathMatch = line.match(/(\d+)\s*(?:bagni|bathrooms)\b/i);
    if (lengthMatch) length = metres(lengthMatch[1]);
    else if (widthMatch) width = metres(widthMatch[1]);
    else if (capacityMatch) guests = capacityMatch[1];
    else if (cabinMatch) {
      cabins = cabinMatch[1];
      cabinsClosed = /non disponibil|not available/i.test(line);
    } else if (bathMatch) {
      bathrooms = bathMatch[1];
      const available = line.match(/only\s+(\d+)\s+(?:bathroom\s+)?available|solo\s+(\d+)\s+bagno\s+disponibile/i);
      const count = available?.[1] || available?.[2] || "";
      if (count) {
        bathroomNote = it
          ? `Durante l'escursione, ${count} ${count === "1" ? "bagno è disponibile" : "bagni sono disponibili"} per gli ospiti.`
          : `During the excursion, ${count} bathroom${count === "1" ? " is" : "s are"} available to guests.`;
      }
    } else if (/doccia|shower/i.test(line)) shower = /esterna|outdoor/i.test(line) ? "outdoor" : "plain";
    else if (/tender|dinghy/i.test(line)) dinghy = /fuoribordo|outboard/i.test(line);
    else if (/hi-?\s*fi/i.test(line)) {
      hifi = true;
      hifiForMusic = /musica|music/i.test(line);
    } else {
      const icon: IconName = /prendisole|sunbath|tendalino|sunroof|sole/i.test(line) ? "sun"
        : /scaletta|ladder/i.test(line) ? "ladder"
          : /gavon|storage|bag/i.test(line) ? "bag"
            : "anchor";
      extras.push({ icon, value: line, label: "" });
    }
  }
  if (!guests && guestMax) guests = guestMax;
  if (length) cells.push({ icon: "ruler", value: length, label: it ? "Lunghezza" : "Length" });
  if (width) cells.push({ icon: "width", value: width, label: it ? "Larghezza" : "Width" });
  if (guests) cells.push({ icon: "users", value: guests, label: it ? "Ospiti max." : "Max. guests" });
  if (cabins) cells.push({ icon: "bed", value: cabins, label: it ? "Cabine" : "Cabins" });
  if (bathrooms) cells.push({ icon: "bath", value: bathrooms, label: it ? "Bagni a bordo" : "Bathrooms on board" });
  if (shower === "outdoor") cells.push({ icon: "shower", value: it ? "Doccia esterna" : "Outdoor shower", label: it ? "In coperta" : "On deck" });
  else if (shower) cells.push({ icon: "shower", value: it ? "Doccia" : "Shower", label: "" });
  if (dinghy) cells.push({ icon: "boat", value: it ? "Tender" : "Dinghy", label: it ? "Con motore fuoribordo" : "With outboard motor" });
  else if (bullets.some((line) => /tender|dinghy/i.test(line))) cells.push({ icon: "boat", value: it ? "Tender" : "Dinghy", label: "" });
  if (hifi) {
    cells.push({
      icon: "speaker",
      value: it ? "Impianto Hi-Fi" : "Hi-Fi system",
      label: hifiForMusic ? (it ? "Per la musica" : "For music") : (it ? "Audio di bordo" : "Onboard audio"),
    });
  }
  const notes = [
    cabinsClosed ? (it ? "Le cabine non sono disponibili per i tour giornalieri." : "Cabins are not available for day trips.") : "",
    bathroomNote,
  ].filter(Boolean);
  return { subtitle: header ? boatSubtitle(header, it) : "", cells: [...cells, ...extras], notes, prose };
}

export function BoatExperienceDetail({ slug }: { slug: string }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const router = useRouter();
  const basket = useBasket();
  const card = useMemo(() => findCard(slug, lang), [slug, lang]);
  const source = isDetail(card?.detail) ? card.detail : null;
  const choices = source?.choices || [];
  const [choiceId, setChoiceId] = useState("");
  const choice = choices.find((item) => item.id === choiceId) || choices[0];
  const detail = source && choice ? {
    ...source,
    ...choice,
    // The title, badge and combined gallery describe the merged tour.
    title: source.title,
    badge: source.badge,
    boatName: source.boatName,
    gallery: source.gallery,
  } : source;
  const [favs, setFavs] = useState<string[]>([]);
  const [light, setLight] = useState<number | null>(null);
  const [book, setBook] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [barOn, setBarOn] = useState(true);
  const [copied, setCopied] = useState(false);
  const statsRef = useRef<HTMLUListElement>(null);
  const [date, setDate] = useState("");
  const [departure, setDeparture] = useState(detail?.departures?.[0] || "");
  const [adults, setAdults] = useState(2);
  const [reduced, setReduced] = useState(0);
  const [children, setChildren] = useState(0);
  const [exclusive, setExclusive] = useState(false);

  useEffect(() => { setFavs(readFavs()); setMounted(true); }, []);
  useEffect(() => {
    const next = canonicalBoatSlug(slug);
    if (next) router.replace(`/boat-tours/${next}${window.location.search}`);
  }, [slug, router]);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const update = () => {
      if (!mq.matches) { setBarOn(true); return; }
      const row = statsRef.current;
      if (!row) { setBarOn(true); return; }
      setBarOn(row.getBoundingClientRect().bottom <= window.innerHeight - 110);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mq.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => { setDeparture(detail?.departures?.[0] || ""); }, [detail?.departures]);

  const shots = detail?.gallery?.filter((shot) => shot.src) || (card?.gallery || []).map((src) => ({ src, alt: card?.title || "", stock: false }));
  const lightShots = detail?.boatImage?.src ? [...shots, detail.boatImage] : shots;
  const id = card?.id || "";
  const saved = favs.includes(id);
  const savedBasket = basket.some((line) => line.id === id);
  const rate = date && detail?.rates ? rateFor(date, detail.rates) : undefined;
  const guests = Math.max(0, adults) + Math.max(0, reduced) + Math.max(0, children);
  const perPerson = !!detail?.rates?.some((row) => row.adult != null || row.reduced != null || row.child != null);
  const exclusiveOn = exclusive || !perPerson;
  const estimate = !rate ? null : exclusiveOn ? (rate.private ?? null) : (rate.adult ?? 0) * adults + (rate.reduced ?? 0) * reduced + (rate.child ?? 0) * children;

  useEffect(() => {
    if (!book) return;
    const root = document.documentElement;
    const body = document.body;
    const smoother = (window as unknown as {
      ScrollSmoother?: { get?: () => { paused?: (value?: boolean) => void; scrollTo?: (value: number, smooth?: boolean) => void } | undefined };
    }).ScrollSmoother?.get?.();
    const content = document.getElementById("smooth-content");
    const visualY = () => {
      const transform = content ? getComputedStyle(content).transform : "";
      if (transform && transform !== "none") return Math.round(-new DOMMatrix(transform).m42);
      return window.scrollY;
    };
    const y = visualY();
    if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
    else window.scrollTo(0, y);
    smoother?.paused?.(true);
    const prevRoot = root.style.overflow;
    const prevBody = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const cardOf = (target: EventTarget | null) => {
      const card = document.querySelector(".xd-sheet-card");
      return card && target instanceof Node && card.contains(target) ? card : null;
    };
    const onWheel = (event: WheelEvent) => {
      const card = cardOf(event.target);
      if (card && card.scrollHeight > card.clientHeight + 1) card.scrollTop += event.deltaY;
      event.preventDefault();
    };
    const onTouch = (event: TouchEvent) => {
      if (cardOf(event.target)) return;
      event.preventDefault();
    };
    const pin = () => {
      if (Math.abs(visualY() - y) <= 1) return;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
    };
    const onScroll = () => pin();
    const onKey = (event: KeyboardEvent) => {
      if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) return;
      const el = event.target instanceof HTMLElement ? event.target : null;
      if (el && /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(el.tagName)) return;
      event.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prevRoot;
      body.style.overflow = prevBody;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
      smoother?.paused?.(false);
    };
  }, [book]);
  useEffect(() => {
    if (light == null) return;
    const root = document.documentElement;
    const body = document.body;
    const smoother = (window as unknown as {
      ScrollSmoother?: { get?: () => { paused?: (value?: boolean) => void; scrollTo?: (value: number, smooth?: boolean) => void } | undefined };
    }).ScrollSmoother?.get?.();
    const content = document.getElementById("smooth-content");
    const visualY = () => {
      const transform = content ? getComputedStyle(content).transform : "";
      if (transform && transform !== "none") return Math.round(-new DOMMatrix(transform).m42);
      return window.scrollY;
    };
    const y = visualY();
    if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
    else window.scrollTo(0, y);
    smoother?.paused?.(true);
    const prevRoot = root.style.overflow;
    const prevBody = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const onWheel = (event: WheelEvent) => { event.preventDefault(); };
    const onTouch = (event: TouchEvent) => { event.preventDefault(); };
    const pin = () => {
      if (Math.abs(visualY() - y) <= 1) return;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    window.addEventListener("scroll", pin);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", pin);
      root.style.overflow = prevRoot;
      body.style.overflow = prevBody;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
      smoother?.paused?.(false);
    };
  }, [light]);
  useEffect(() => {
    if (light == null && !book) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setLight(null); setBook(false); }
      if (light == null) return;
      if (event.key === "ArrowRight") setLight((index) => index == null ? index : (index + 1) % lightShots.length);
      if (event.key === "ArrowLeft") setLight((index) => index == null ? index : (index - 1 + lightShots.length) % lightShots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light, book, lightShots.length]);

  if (!card) return null;
  const t = {
    back: it ? "Esperienze in barca" : "Boat experiences",
    share: it ? "Condividi" : "Share",
    copied: it ? "Link copiato" : "Link copied",
    diet: it ? "Opzioni alimentari" : "Dietary options",
    notIncluded: it ? "Non incluso" : "Not included",
    bringTitle: it ? "Cosa portare" : "What to bring",
    languages: it ? "Lingue" : "Languages",
    know: it ? "Da sapere" : "Good to know",
    directionsGo: it ? "Indicazioni ↗" : "Get directions ↗",
    view: it ? "Foto" : "Photographs",
    more: it ? "Leggi tutto" : "Read more",
    less: it ? "Mostra meno" : "Show less",
    included: it ? "Cosa include" : "What's included",
    before: it ? "Prima di partire" : "Before you go",
    duration: it ? "Durata" : "Duration",
    participants: it ? "Partecipanti" : "Participants",
    departure: it ? "Partenza" : "Departure",
    season: it ? "Stagione" : "Season",
    directions: it ? "Indicazioni" : "Directions",
    from: it ? "Da, a persona" : "From, per person",
    check: it ? "Verifica disponibilità" : "Check availability",
    close: it ? "Chiudi" : "Close",
    prev: it ? "Foto precedente" : "Previous photograph",
    next: it ? "Foto successiva" : "Next photograph",
    date: it ? "Data" : "Date",
    adults: it ? "Adulti" : "Adults",
    reduced: it ? "Ridotti" : "Reduced",
    children: it ? "Bambini" : "Children",
    exclusive: it ? "Uscita esclusiva / privata" : "Exclusive / private booking",
    estimate: it ? "Stima" : "Estimate",
    privateBoat: it ? "Barca privata" : "Private boat",
    noRate: detail?.rates?.some((rate) => rate.start) ? (it ? "Per questa data non c'è una tariffa nel listino pubblicato." : "This date has no rate in the published table.") : (it ? "Per questa data non c'è una tariffa in tabella. La stagione indicata è aprile–ottobre." : "This date has no rate in the table. The listed season is April–October."),
    add: it ? "Aggiungi alla richiesta" : "Add to your request",
    basketNote: it ? "La richiesta viene aggiunta al basket delle esperienze. Non è una prenotazione confermata." : "The request is added to your experience basket. It is not a confirmed booking.",
    onboard: it ? "A BORDO" : "ON BOARD",
    lunch: it ? "Pranzo preparato al momento" : "Freshly prepared lunch",
    wine: it ? "Vino e rinfreschi" : "Wine & refreshments",
    full: it ? "Descrizione completa dell'esperienza" : "Full experience description",
    length: it ? "Lunghezza" : "Length",
    cabins: it ? "Cabine" : "Cabins",
    shower: it ? "Doccia" : "Shower",
    guests: it ? "Ospiti max." : "Max. guests",
    favOn: it ? `Rimuovi ${card.title} dai preferiti` : `Remove ${card.title} from favourites`,
    favOff: it ? `Aggiungi ${card.title} ai preferiti` : `Save ${card.title}`,
    markOn: it ? `Rimuovi ${card.title} dal basket` : `Remove ${card.title} from the basket`,
    markOff: it ? `Salva ${card.title} nel basket` : `Save ${card.title} to the basket`,
  };

  const stats = [
    detail?.duration || factValue(card, /^duration$|^durata$/i) ? { icon: "clock" as const, value: detail?.duration || factValue(card, /^duration$|^durata$/i), label: t.duration } : null,
    detail?.participants || factValue(card, /participant|partecipant/i) ? { icon: "users" as const, value: detail?.participants || factValue(card, /participant|partecipant/i), label: t.participants } : null,
    detail?.departure ? { icon: "map-pin" as const, value: detail.departure, label: t.departure } : null,
    detail?.season ? { icon: "calendar" as const, value: detail.season, label: t.season } : null,
  ].filter((item): item is { icon: "clock" | "users" | "map-pin" | "calendar"; value: string; label: string } => !!item?.value);

  const inclusions = detail?.inclusions?.filter((item) => item.label) || card.body.included.map((label) => ({ icon: "anchor", label }));
  const dayPhoto = shots[2] || shots[0];
  const guestMax = detail?.participants?.match(/\d+/g)?.at(-1);
  const boatFacts = boatPresentation(detail?.boatText || "", it, guestMax);
  const lunchStep = detail?.programme?.find((step) => /aperitif|aperitivo|lunch|pranzo|tasting|degustazione/i.test(step.title || ""));
  const lunch = detail?.tasteText ? lunchPresentation(detail.tasteText, detail.tasteDiet || "", detail.includedLong || "", it) : null;
  const languages = detail?.useful?.find((row) => /language|lingue/i.test(row.label || ""))?.value || "";
  const languagePills = languages.split(/[|/·,]/).map((item) => item.trim()).filter(Boolean);
  const goodToKnow = (detail?.useful ?? []).filter((row) => !/language|lingue/i.test(row.label || "") && /difficulty|season|participant|pets|recommended|reduced|difficolt|stagion|partecipant|animal|consigliat|riduz|et[aà]|age/i.test(row.label || ""));
  const meetingRaw = detail?.meetingAddress || factValue(card, /meeting|incontro/i);
  const meeting = meetingRaw ? splitMeeting(meetingRaw) : null;
  const clock = detail?.meetingTime ? clockText(detail.meetingTime) : "";
  const bring = bringParts(detail?.bring || factValue(card, /bring|portare/i));
  const tenderListed = (detail?.inclusions ?? []).some((item) => /tender/i.test(item.label || ""));
  if (!tenderListed && /tender/i.test(detail?.includedLong || "")) inclusions.push({ icon: "boat", label: "Tender" });
  const notIncludedText = detail?.excludedLong || card.body.notIncluded.join(" · ");
  const includedGroups = groupInclusions(inclusions.map((item) => item.label), it, !!detail?.tasteText);
  const excludedLine = exclusionItems(notIncludedText).join(" · ");
  const boatType = (detail?.badge || "").split("·")[0]?.trim() || "";
  const collection = (detail?.boatName || "").replace(/\.$/, "");
  const foodTitle = (lunchStep?.title || (it ? "Aperitivo e pranzo" : "Aperitif and lunch")).replace(/\.$/, "");
  const preview = slug === "la-maddalena-catamarano-santa-teresa-gallura";
  const wideMeeting = slug === "costa-di-baunei-tour" || slug === "gulf-of-orosei-rib-silver";
  const sideBySide = new Set([
    "golfo-aranci-sunset-apericena",
    "alghero-sailing-day",
    "alghero-sailing-sunset-aperitif",
    "cagliari-shared-cruise",
    "evening-aperitif",
    "golfo-aranci-motor-yacht-day",
    "golfo-aranci-private-boat",
    "gulf-of-orosei-catamaran",
    "gulf-of-orosei-rib-gold",
    "pelosa-catamaran",
    "cagliari-private-full-day",
    "cagliari-private-half-day",
    "alghero-catamaran-sunset-aperitif",
    "alghero-gozzo-tour",
    "alghero-motor-catamaran-full-day",
    "alghero-sailing-catamaran-full-day",
    "asinara-catamaran",
    "capo-caccia-catamaran-full-day",
    "capo-caccia-catamaran-half-day",
  ]).has(slug);
  const pair = sideBySide && (includedGroups.some((group) => group.items.length) || !!excludedLine);
  const jumpTo = (target: string) => {
    const el = document.getElementById(target);
    if (!el) return;
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (node: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (smoother) smoother.scrollTo(el, true, "top 120px");
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const descriptionSource = [detail?.intro, detail?.introMore].filter(Boolean).join("\n\n") || card.body.lead || "";
  const experience = experienceLayout(descriptionSource, it);
  const toggleFav = () => {
    if (!id) return;
    setFavs((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try { window.localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };
  const submit = () => {
    if (!id || !date || !estimate || (perPerson && guests < 1)) return;
    if (!basket.some((line) => line.id === id)) toggleBasket(id);
    const labels = it
      ? { departure: "Partenza", adults: "Adulti", reduced: "Ridotti", children: "Bambini", exclusive: "Esclusiva", estimate: "Stima", note: "Nota" }
      : { departure: "Departure", adults: "Adults", reduced: "Reduced", children: "Children", exclusive: "Exclusive", estimate: "Estimate", note: "Note" };
    updateBasket(id, {
      date,
      people: guests,
      answers: {
        ...(choice ? { [it ? "Barca" : "Boat"]: choice.label } : {}),
        [labels.departure]: departure,
        [labels.adults]: String(adults),
        [labels.reduced]: String(reduced),
        [labels.children]: String(children),
        [labels.exclusive]: exclusiveOn ? (it ? "Sì" : "Yes") : (it ? "No" : "No"),
        [labels.estimate]: euro(estimate, lang),
        [labels.note]: detail?.confirmNote || "",
      },
    });
    router.push("/experience-basket");
  };
  const share = async () => {
    const title = detail?.title || card.title;
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, text: title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch { /* clipboard unavailable */ }
    }
  };

  return (
    <div className={preview ? "xd xd-preview" : "xd"}>
      <header id="xd-overview">
        <div className="xd-head">
          {preview ? (
            <a className="button-02 button-02--dark xd-back" href="/boat-tours">
              <span className="inner"><Icon name="arrow-left" size={18} />{t.back}</span>
              <span className="circle" aria-hidden="true"><span>→</span></span>
            </a>
          ) : (
            <a className="xd-back" href="/boat-tours"><Icon name="arrow-left" size={18} />{t.back}</a>
          )}
          <span className="xd-tools">
            {preview ? (
              <button type="button" className="button-02 button-02--dark" aria-pressed={saved} aria-label={saved ? t.favOn : t.favOff} onClick={toggleFav}>
                <span className="inner"><Icon name="heart" />{it ? "Salva" : "Save"}</span>
                <span className="circle" aria-hidden="true"><span>→</span></span>
              </button>
            ) : (
              <button type="button" aria-pressed={saved} aria-label={saved ? t.favOn : t.favOff} onClick={toggleFav}><Icon name="heart" /></button>
            )}
            {preview ? null : <button type="button" aria-pressed={savedBasket} aria-label={savedBasket ? t.markOn : t.markOff} onClick={() => id && toggleBasket(id)}><Icon name="bookmark" /></button>}
            {preview ? (
              <button type="button" className="button-02 button-02--dark" aria-label={copied ? t.copied : t.share} onClick={share}>
                <span className="inner"><Icon name="share" />{copied ? t.copied : (it ? "Condividi" : "Share")}</span>
                <span className="circle" aria-hidden="true"><span>→</span></span>
              </button>
            ) : (
              <button type="button" aria-label={copied ? t.copied : t.share} onClick={share}><Icon name="share" /></button>
            )}
          </span>
        </div>
        {preview && (boatType || collection) ? <p className="xd-kicker">{[boatType, collection].filter(Boolean).join(" · ")}</p> : null}
        <h1>{detail?.title || card.title}</h1>
        {preview ? <p className="xd-sub">{it ? "Naviga tra baie turchesi, nuota lungo le isole e gusta il pranzo a bordo." : "Sail through turquoise bays, swim off island shores and enjoy lunch on board."}</p> : detail?.subtitle ? <p className="xd-sub">{detail.subtitle}</p> : card.body.lead ? <p className="xd-sub">{card.body.lead}</p> : null}
        {preview ? (
          <ul className="xd-facts">
            <li><Icon name="map-pin" />{it ? "Da Santa Teresa" : "From Santa Teresa"}</li>
            <li><Icon name="sailboat" />{it ? "Arcipelago di La Maddalena" : "La Maddalena Archipelago"}</li>
            <li><Icon name="utensils" />{it ? "Pranzo incluso" : "Lunch included"}</li>
          </ul>
        ) : (boatType || collection) ? (
          <p className="xd-meta">
            {boatType ? <span><Icon name={/monomaran/i.test(boatType) ? "sailboat" : "boat"} />{boatType}</span> : null}
            {boatType && collection ? <span className="xd-dot" aria-hidden="true">·</span> : null}
            {collection ? <span>{collection}</span> : null}
          </p>
        ) : null}
        {choices.length > 1 ? (
          <label className="xd-boat-choice">{it ? "Barca" : "Boat"}
            <select value={choice?.id || ""} onChange={(event) => setChoiceId(event.target.value)}>
              {choices.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        ) : null}
      </header>

      {shots.length ? (
        <div className="xd-gallery">
          {shots.slice(0, 3).map((shot, index, shown) => {
            const hidden = lightShots.length - shown.length;
            const more = index === shown.length - 1 && hidden > 0;
            const moreLabel = it ? `Altre ${hidden} foto` : `${hidden} more photos`;
            return (
              <div key={shot.src} className={index === 0 ? "xd-shot xd-shot-main" : "xd-shot"}>
                <button type="button" className="xd-shot-hit" onClick={() => setLight(index)} aria-label={shot.alt || card.title}>
                  <Photo shot={shot} eager={index === 0} sizes={index === 0 ? "(max-width: 700px) 100vw, 70vw" : "(max-width: 700px) 50vw, 24vw"} />
                </button>
                {shot.stock ? <StockLabel /> : null}
                {more ? (
                  <button type="button" className="xd-more" onClick={() => setLight(index)} aria-label={moreLabel}>
                    +{hidden}
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      {preview ? (
        <>
          <div className="xd-tabs" role="tablist">
            {([
              ["xd-overview", it ? "Panoramica" : "Overview"],
              ["xd-itinerary", it ? "Itinerario" : "Itinerary"],
              ["xd-included", it ? "Cosa include" : "What's included"],
              ["xd-your-boat", it ? "La tua barca" : "Your boat"],
              ["xd-practical", it ? "Informazioni pratiche" : "Practical info"],
            ] as const).map(([target, label], index) => (
              <button type="button" key={target} className={index === 0 ? "is-on" : ""} onClick={() => jumpTo(target)}>{label}</button>
            ))}
          </div>
        </>
      ) : null}

      {stats.length ? (
        <ul className="xd-stats" ref={statsRef}>
          {stats.map((item) => (
            <li key={item.label}><Icon name={item.icon} /><strong>{item.value}</strong><span>{item.label}</span></li>
          ))}
        </ul>
      ) : null}

      {detail?.programme?.length ? (
        <section className="xd-section xd-day" id="xd-itinerary">
          <div className="xd-day-grid">
            <div>
              {detail.dayTitle ? <h2>{detail.dayTitle}</h2> : null}
              {detail.dayLead ? <p>{detail.dayLead}</p> : null}
              <div className="xd-timeline">
                {detail.programme.map((step) => (
                  <div className="xd-event" key={`${step.time}-${step.title}`}>
                    {step.time ? <span className="xd-time">{step.time}</span> : null}
                    {step.title ? <strong>{step.title}</strong> : null}
                    {step.text ? <p>{step.text}</p> : null}
                  </div>
                ))}
              </div>
              {detail.programmeNote ? <p className="xd-note"><Icon name="info" />{detail.programmeNote}</p> : null}
            </div>
            {dayPhoto ? (
              <figure className="xd-day-photo">
                <Photo shot={dayPhoto} sizes="(max-width: 700px) 100vw, 40vw" />
                {dayPhoto.stock ? <StockLabel /> : null}
                <figcaption>{detail.title || card.title}</figcaption>
              </figure>
            ) : null}
          </div>
        </section>
      ) : null}

      {lunch ? (
        <section className="xd-section xd-food-section">
          <h2>{foodTitle}.</h2>
          {lunch.lead ? <p className="xd-lunch-lead">{lunch.lead}</p> : null}
          {lunch.items.length ? (
            <div className={`xd-lunch-bar xd-lunch-${Math.min(lunch.items.length, 4)}`}>
              {lunch.items.map((item) => (
                <div className="xd-meal" key={item.title}>
                  <Icon name={item.icon} />
                  <div><strong>{item.title}</strong>{item.text ? <span>{item.text}</span> : null}</div>
                </div>
              ))}
            </div>
          ) : null}
          {lunch.options.length || lunch.notes.length ? (
            <div className="xd-diet">
              <article className="disclosure-item">
                <input className="disclosure-toggle" id={`xd-${slug}-diet`} type="checkbox" defaultChecked />
                <label className="disclosure-question" htmlFor={`xd-${slug}-diet`}><Icon name="info" />{t.diet}<span className="disclosure-icon" aria-hidden="true"><span className="disclosure-mark" /></span></label>
                <div className="disclosure-answer"><div className="disclosure-inner"><div className="xd-diet-grid">
                  {lunch.options.length ? <div>{lunch.options.map((option) => <div className="xd-diet-opt" key={option}><Icon name="check" />{option}</div>)}</div> : null}
                  {lunch.notes.length ? <div>{lunch.notes.map((note) => <p key={note}>{note}</p>)}</div> : null}
                </div></div></div>
              </article>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className={pair ? "xd-pair" : undefined}>
      {(includedGroups.some((group) => group.items.length) || excludedLine) ? (
        <section className="xd-section" id="xd-included">
          {includedGroups.some((group) => group.items.length) ? (
            <>
              <h2>{t.included}.</h2>
              <div className={`xd-include xd-include-${includedGroups.filter((group) => group.items.length).length}`}>
                {includedGroups.filter((group) => group.items.length).map((group) => (
                  <article key={group.key}>
                    <h3><Icon name={group.icon} />{group.title}</h3>
                    {group.items.map((item) => <div className="xd-inc-row" key={item}><Icon name="check" />{item}</div>)}
                  </article>
                ))}
              </div>
            </>
          ) : null}
          {excludedLine ? <p className="xd-out"><span className="xd-minus" aria-hidden="true" /><strong>{t.notIncluded}</strong><span>{excludedLine}</span></p> : null}
        </section>
      ) : null}

      {(detail?.boatText || detail?.boatImage) ? (
        <section className="xd-section xd-boat" id="xd-your-boat">
          <h2>{boatType ? (it ? `Il tuo ${boatType.toLowerCase()}.` : `Your ${boatType.toLowerCase()}.`) : (detail.boatTitle || "")}</h2>
          {boatFacts.subtitle ? <p className="xd-boat-sub">{boatFacts.subtitle}</p> : null}
          {detail.boatImage?.src ? (
            <div className="xd-boat-photo">
              <Photo shot={detail.boatImage} sizes="(max-width: 700px) 100vw, 40vw" />
              {detail.boatImage.stock ? <StockLabel /> : null}
            </div>
          ) : null}
          {boatFacts.cells.length ? (
            <div className="xd-boat-grid">
              {boatFacts.cells.map((spec) => (
                <div key={`${spec.icon}-${spec.value}`}>
                  <Icon name={spec.icon} />
                  <div><strong>{spec.value}</strong>{spec.label ? <span>{spec.label}</span> : null}</div>
                </div>
              ))}
            </div>
          ) : detail.boatText ? <p>{detail.boatText}</p> : null}
          {boatFacts.notes.map((note) => <p className="xd-boat-note" key={note}><Icon name="info" />{note}</p>)}
          {boatFacts.prose ? <p className="xd-boat-prose">{boatFacts.prose}</p> : null}
        </section>
      ) : null}

      <section className="xd-section" id="xd-practical">
        <h2>{t.before}</h2>
        <div className="xd-practical">
          {meeting && wideMeeting ? (
            <div className="xd-card xd-go xd-go-aside">
              <div className="xd-go-copy">
                <div className="xd-go-head">
                  <Icon name="map-pin" />
                  <h3>{it ? "Punto d'incontro" : "Meeting point"}</h3>
                  {clock && clock.length <= 18 ? <span className="xd-go-time"><Icon name="clock" />{clock}</span> : null}
                </div>
                <p className="xd-go-place">{meeting.place}</p>
                {meeting.lines.length ? <p className="xd-go-lines">{meeting.lines.join("\n")}</p> : null}
                {clock && clock.length > 18 ? <p className="xd-go-lines">{clock}</p> : null}
                {detail?.meetingQuery ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.meetingQuery)}`} target="_blank" rel="noreferrer">{t.directionsGo}</a> : null}
              </div>
              {detail?.meetingQuery ? <iframe className="xd-map" title={it ? "Mappa del punto d'incontro" : "Meeting point map"} src={`https://maps.google.com/maps?q=${encodeURIComponent(detail.meetingQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : null}
            </div>
          ) : meeting ? (
            <div className="xd-card xd-go">
              <div className="xd-go-head">
                <Icon name="map-pin" />
                <h3>{it ? "Punto d'incontro" : "Meeting point"}</h3>
                {clock && clock.length <= 18 ? <span className="xd-go-time"><Icon name="clock" />{clock}</span> : null}
              </div>
              <p className="xd-go-place">{meeting.place}</p>
              {meeting.lines.length ? <p className="xd-go-lines">{meeting.lines.join("\n")}</p> : null}
              {clock && clock.length > 18 ? <p className="xd-go-lines">{clock}</p> : null}
              {detail?.meetingQuery ? <iframe className="xd-map" title={it ? "Mappa del punto d'incontro" : "Meeting point map"} src={`https://maps.google.com/maps?q=${encodeURIComponent(detail.meetingQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : null}
              {detail?.meetingQuery ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.meetingQuery)}`} target="_blank" rel="noreferrer">{t.directionsGo}</a> : null}
            </div>
          ) : null}
          {bring.items.length || bring.notes.length ? (
            <div className="xd-card xd-go">
              <div className="xd-go-head">
                <Icon name="bag" />
                <h3>{t.bringTitle}</h3>
              </div>
              {bring.items.map((item) => (
                <p className="xd-go-row" key={item.label}><Icon name={item.icon} />{item.label}</p>
              ))}
              {bring.notes.length ? <p className="xd-go-note"><Icon name="info" />{bring.notes.join("\n")}</p> : null}
            </div>
          ) : null}
          {languagePills.length ? (
            <div className="xd-card xd-go">
              <div className="xd-go-head">
                <Icon name="globe" />
                <h3>{t.languages}</h3>
              </div>
              <div className="xd-pills">{languagePills.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          ) : null}
          {goodToKnow.length ? (
            <div className="xd-card xd-go">
              <div className="xd-go-head">
                <Icon name="info" />
                <h3>{t.know}</h3>
              </div>
              {goodToKnow.map((row) => (
                <p className="xd-go-row" key={row.label}><Icon name={knowIcon(row.label)} />{row.value}</p>
              ))}
            </div>
          ) : null}
        </div>
      </section>
      </div>
      <div className="xd-accordion">
          {experience.highlights.length || experience.paragraphs.length ? (
            <article className="disclosure-item">
              <input className="disclosure-toggle" id={`xd-${slug}-desc`} type="checkbox" />
              <label className="disclosure-question" htmlFor={`xd-${slug}-desc`}><Icon name="info" />{t.full}<span className="disclosure-icon" aria-hidden="true"><span className="disclosure-mark" /></span></label>
              <div className="disclosure-answer"><div className="disclosure-inner"><div className="xd-desc">
                {experience.paragraphs.length ? (
                  <div>
                    <h3>{experience.rightTitle}</h3>
                    {experience.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
                  </div>
                ) : null}
                {experience.highlights.length ? (
                  <div>
                    <h3>{experience.leftTitle}</h3>
                    {experience.highlights.map((item) => (
                      <div className="xd-hi" key={item.title}>
                        <Icon name={item.icon} />
                        <div><strong>{item.title}</strong>{item.line ? <span>{item.line}</span> : null}</div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div></div></div>
            </article>
          ) : null}
        </div>

      {mounted && detail?.fromPrice ? createPortal(
        <div className={`xd-bar${barOn ? " is-on" : ""}`}>
          <p>{detail.priceLine ? <strong>{detail.priceLine}</strong> : <><small>{t.from}</small><strong>{euro(detail.fromPrice, lang)}</strong></>}</p>
          {preview ? (
            <button type="button" className="button-02 button-02--teal" onClick={() => setBook(true)}>
              <span className="inner">{t.check}</span>
              <span className="circle" aria-hidden="true"><span>→</span></span>
            </button>
          ) : (
            <button type="button" onClick={() => setBook(true)}>{t.check} <Icon name="arrow-right" size={18} /></button>
          )}
        </div>,
        document.body,
      ) : null}

      {mounted && light != null && lightShots[light] ? createPortal(
        <div className="xd-light" role="dialog" aria-modal="true" aria-label={t.view} onClick={() => setLight(null)}>
          <button type="button" className="xd-light-x" aria-label={t.close} onClick={() => setLight(null)}><Icon name="x" /></button>
          {lightShots.length > 1 ? (
            <button type="button" className="xd-side is-prev" aria-label={t.prev} onClick={(event) => { event.stopPropagation(); setLight((index) => index == null ? index : (index - 1 + lightShots.length) % lightShots.length); }}><Icon name="arrow-left" /></button>
          ) : null}
          <figure onClick={(event) => event.stopPropagation()}>
            <Photo shot={lightShots[light]} eager sizes="90vw" />
            {lightShots[light].stock ? <StockLabel /> : null}
          </figure>
          {lightShots.length > 1 ? (
            <button type="button" className="xd-side is-next" aria-label={t.next} onClick={(event) => { event.stopPropagation(); setLight((index) => index == null ? index : (index + 1) % lightShots.length); }}><Icon name="arrow-right" /></button>
          ) : null}
          <p className="xd-light-count">{light + 1} / {lightShots.length}</p>
        </div>,
        document.body,
      ) : null}

      {mounted && book ? createPortal(
        <div className="xd-sheet" role="dialog" aria-modal="true" aria-labelledby="xd-book-title">
          <div className="xd-sheet-card" data-floating-avoid>
            <button type="button" className="xd-light-x" aria-label={t.close} onClick={() => setBook(false)}><Icon name="x" /></button>
            <h2 id="xd-book-title">{t.check}</h2>
            <p className="xd-note">{detail?.confirmNote}</p>
            <label>{t.date}<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
            {detail?.departures?.length ? (
              <label>{t.departure}
                <select value={departure} onChange={(event) => setDeparture(event.target.value)}>
                  {detail.departures.map((place) => <option key={place}>{place}</option>)}
                </select>
              </label>
            ) : null}
            {perPerson ? (
              <div className="xd-counts">
                <label>{t.adults}<input type="number" min={0} max={30} value={adults} onChange={(event) => setAdults(Number(event.target.value))} /></label>
                <label>{t.reduced}<input type="number" min={0} max={30} value={reduced} onChange={(event) => setReduced(Number(event.target.value))} /></label>
                <label>{t.children}<input type="number" min={0} max={30} value={children} onChange={(event) => setChildren(Number(event.target.value))} /></label>
              </div>
            ) : null}
            {perPerson ? <label className="xd-check"><input type="checkbox" checked={exclusive} onChange={(event) => setExclusive(event.target.checked)} />{t.exclusive}</label> : null}
            {date && !rate ? <p className="xd-note">{t.noRate}</p> : null}
            {estimate != null ? <p className="xd-estimate"><small>{exclusiveOn ? t.privateBoat : t.estimate}</small><strong>{euro(estimate, lang)}</strong></p> : null}
            {detail?.rateNote ? <p className="xd-note">{detail.rateNote}</p> : null}
            <p className="xd-note">{t.basketNote}</p>
            <button type="button" className="xd-add" disabled={!date || !estimate || (perPerson && guests < 1)} onClick={submit}>{t.add}</button>
          </div>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
