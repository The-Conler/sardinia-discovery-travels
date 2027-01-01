"use client";

import { useEffect, useState } from "react";
import { experienceById } from "./lookup";

/** Selections only. Contact details stay in the checkout form and are not stored here. */
export type BasketLine = {
  id: string;
  date: string;
  period: string;
  people: number;
  answers: Record<string, string>;
};

const KEY = "sdt-experience-basket";
export const BASKET_EVENT = "sdt-basket";
export const BASKET_CHANGE = "sdt-basket-change";
export const BASKET_OPEN = "sdt-basket-open";

export type BasketChange = { id?: string; added: boolean; cleared?: boolean };

function blank(id: string): BasketLine {
  return { id, date: "", period: "", people: 2, answers: {} };
}

function parse(raw: string | null): BasketLine[] {
  try {
    const data = JSON.parse(raw || "[]");
    if (!Array.isArray(data)) return [];
    const seen = new Set<string>();
    const out: BasketLine[] = [];
    for (const row of data) {
      if (!row || typeof row.id !== "string" || !row.id || seen.has(row.id)) continue;
      seen.add(row.id);
      const people = Number(row.people);
      const answers: Record<string, string> = {};
      if (row.answers && typeof row.answers === "object") {
        for (const [key, value] of Object.entries(row.answers)) {
          if (typeof value === "string") answers[key] = value;
        }
      }
      out.push({
        id: row.id,
        date: typeof row.date === "string" ? row.date : "",
        period: typeof row.period === "string" ? row.period : "",
        people: Number.isFinite(people) ? Math.max(1, Math.min(30, Math.round(people))) : 2,
        answers,
      });
    }
    return out;
  } catch {
    return [];
  }
}

export function readBasket(): BasketLine[] {
  if (typeof window === "undefined") return [];
  return parse(window.localStorage.getItem(KEY));
}

function write(lines: BasketLine[], change?: BasketChange) {
  window.localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(BASKET_EVENT));
  if (change) window.dispatchEvent(new CustomEvent(BASKET_CHANGE, { detail: change }));
}

export function pruneBasket() {
  if (typeof window === "undefined") return;
  const lines = readBasket();
  const next = lines.filter((line) => experienceById(line.id, "en"));
  if (next.length !== lines.length) write(next);
}

export function toggleBasket(id: string) {
  const lines = readBasket();
  const added = !lines.some((line) => line.id === id);
  write(added ? [...lines, blank(id)] : lines.filter((line) => line.id !== id), { id, added });
}

export function removeFromBasket(id: string) {
  write(readBasket().filter((line) => line.id !== id), { id, added: false });
}

export function updateBasket(id: string, patch: Partial<Omit<BasketLine, "id">>) {
  write(readBasket().map((line) => (line.id === id ? { ...line, ...patch, answers: patch.answers ?? line.answers } : line)));
}

export function clearBasket() {
  write([], { added: false, cleared: true });
}

export function openBasketDrawer() {
  window.dispatchEvent(new Event(BASKET_OPEN));
}

export function useBasket() {
  const [lines, setLines] = useState<BasketLine[]>([]);
  useEffect(() => {
    const sync = () => setLines(readBasket());
    pruneBasket();
    sync();
    window.addEventListener(BASKET_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(BASKET_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return lines;
}
