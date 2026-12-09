"use client";

import { useEffect, useState } from "react";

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

function blank(id: string): BasketLine {
  return { id, date: "", period: "", people: 2, answers: {} };
}

export function readBasket(): BasketLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    const seen = new Set<string>();
    const out: BasketLine[] = [];
    for (const row of raw) {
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

function write(lines: BasketLine[]) {
  window.localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(BASKET_EVENT));
}

export function toggleBasket(id: string) {
  const lines = readBasket();
  write(lines.some((line) => line.id === id) ? lines.filter((line) => line.id !== id) : [...lines, blank(id)]);
}

export function removeFromBasket(id: string) {
  write(readBasket().filter((line) => line.id !== id));
}

export function updateBasket(id: string, patch: Partial<Omit<BasketLine, "id">>) {
  write(readBasket().map((line) => (line.id === id ? { ...line, ...patch, answers: patch.answers ?? line.answers } : line)));
}

export function clearBasket() {
  write([]);
}

export function useBasket() {
  const [lines, setLines] = useState<BasketLine[]>([]);
  useEffect(() => {
    const sync = () => setLines(readBasket());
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
