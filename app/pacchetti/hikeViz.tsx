"use client";

import type { CSSProperties } from "react";
import type { SiteLang } from "../siteLang";

/** Day figures read from the itinerary text. Nothing here is guessed. */
export type DayHike = {
  km?: number;
  elev?: number;
  dur?: string;
  alt?: number;
  cai?: string;
};

const LABELS: Record<SiteLang, Record<"km" | "elev" | "dur" | "alt", string>> = {
  it: { km: "Distanza", elev: "Dislivello", dur: "Durata", alt: "Altitudine" },
  en: { km: "Distance", elev: "Elevation", dur: "Duration", alt: "Altitude" },
};

const TEAL = "#11b6bb";

function parseMeasure(raw: string): number | undefined {
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function firstNumber(text: string, pattern: RegExp): number | undefined {
  const hit = text.match(pattern);
  return hit ? parseMeasure(hit[1]) : undefined;
}

/** Distance and elevation only when the day states them. Duration, altitude and CAI stay absent otherwise. */
export function parseDayHike(text: string): DayHike | null {
  const km = firstNumber(text, /(?:Distanza|Distance)\s*:\s*(\d+(?:[.,]\d+)?)\s*km\b/i);
  const elev = firstNumber(text, /(?:Dislivello|Elevation gain|Total ascent|Elevation)\s*:\s*(\d+(?:[.,]\d+)?)\s*m\b/i);
  if (km == null && elev == null) return null;
  const dur = text.match(/(?:Durata|Duration)\s*:\s*([^.\n]+)/i)?.[1]?.trim();
  const alt = firstNumber(text, /(?:Altitudine(?:\s+massima)?|Maximum altitude|Altitude)\s*:\s*(\d+(?:[.,]\d+)?)\s*m\b/i);
  const cai = text.match(/\bCAI\s*[:\-]?\s*(EEA|EE|E|T)\b/i)?.[0]?.replace(/\s+/g, " ").trim()
    ?? text.match(/\bclasse\s+(facile|media|difficile|EEA|EE|E|T)\b/i)?.[0]?.trim();
  const profile: DayHike = {};
  if (km != null) profile.km = km;
  if (elev != null) profile.elev = elev;
  if (dur) profile.dur = dur;
  if (alt != null) profile.alt = alt;
  if (cai) profile.cai = cai;
  return profile;
}

/** Text above the distance line, then the remainder, so the phone graphic can sit under that line. */
export function splitAtDistanceLine(text: string): { lead: string; rest: string } {
  const lines = text.split("\n");
  const index = lines.findIndex((line) => /(?:Distanza|Distance)\s*:/i.test(line));
  if (index < 0) return { lead: text, rest: "" };
  return {
    lead: lines.slice(0, index + 1).join("\n"),
    rest: lines.slice(index + 1).join("\n").replace(/^\n+/, ""),
  };
}

function hkFormat(n: number, lang: SiteLang, max = 0) {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", {
    maximumFractionDigits: max,
    minimumFractionDigits: 0,
    useGrouping: true,
  }).format(n);
}

function hikeAxis(p: DayHike, lang: SiteLang): [string, string, string] {
  const alt = Number(p.alt) || 0;
  const elev = Number(p.elev) || 0;
  const fmt = (n: number) => hkFormat(n, lang);
  if (alt > 0 && elev > 0) {
    const lo = Math.max(0, Math.round(alt - elev));
    return [fmt(alt), "", fmt(lo)];
  }
  if (alt > 0) return [fmt(alt), "", "0"];
  if (elev > 0) return ["+" + fmt(elev), "", "0"];
  return ["", "", ""];
}

/** Copied from the partner form (`profileYs`). Same point count so one day's curve can morph into the next. */
function profileYs(p: DayHike) {
  const elev = Number(p.elev) || 0;
  const alt = Number(p.alt) || 0;
  const km = Number(p.km) || 0;
  const n = 24;
  const gain = elev || (alt ? Math.min(alt, Math.max(80, alt * 0.22)) : 0);
  const amp = gain ? Math.max(26, Math.min(84, 18 + gain / 11)) : 14;
  const peakAt = km > 0 && elev ? Math.max(0.38, Math.min(0.74, 0.4 + elev / (km * 800))) : 0.62;
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const y = t <= peakAt ? Math.pow(t / peakAt, 1.28) : Math.pow(1 - (t - peakAt) / (1 - peakAt), 0.7) * 0.9;
    const wobble = Math.sin(t * 17.4 + km * 0.13) * 0.05 + Math.sin(t * 8.1 + elev * 0.002) * 0.035 + Math.sin(t * 29 + alt * 0.001) * 0.02;
    let h = y;
    if (i !== 0 && i !== n - 1 && Math.abs(t - peakAt) > 0.05) h += wobble;
    ys.push(Math.max(0.04, Math.min(1, h)) * amp);
  }
  ys[0] = amp * 0.05;
  ys[n - 1] = amp * 0.1;
  const pi = Math.round(peakAt * (n - 1));
  ys[pi] = amp;
  return { ys, peak: pi };
}

/** Copied from the partner form (`smoothPath`). */
function smoothPath(pts: { x: number; y: number }[]) {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = (p1.x + (p2.x - p0.x) / 6).toFixed(1);
    const c1y = (p1.y + (p2.y - p0.y) / 6).toFixed(1);
    const c2x = (p2.x - (p3.x - p1.x) / 6).toFixed(1);
    const c2y = (p2.y - (p3.y - p1.y) / 6).toFixed(1);
    d += `C${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Copied from the partner form (`hikeGeometry`). */
function hikeGeometry(p: DayHike, lang: SiteLang) {
  const { ys, peak } = profileYs(p);
  const L = 36;
  const R = 8;
  const base = 108;
  const step = (320 - L - R) / (ys.length - 1);
  const pts = ys.map((h, i) => ({ x: +(L + i * step).toFixed(1), y: +(base - h).toFixed(1) }));
  const line = smoothPath(pts);
  const last = pts[pts.length - 1];
  return {
    line,
    area: `${line}L${last.x} ${base}L${pts[0].x} ${base}Z`,
    peak: pts[peak],
    axis: hikeAxis(p, lang),
  };
}

function metricText(profile: DayHike, key: "km" | "elev" | "dur" | "alt", lang: SiteLang): string | null {
  if (key === "dur") return profile.dur ?? null;
  if (key === "km" && profile.km != null) return `${hkFormat(profile.km, lang, 1)} km`;
  if (key === "elev" && profile.elev != null) return `+${hkFormat(profile.elev, lang)} m`;
  if (key === "alt" && profile.alt != null) return `${hkFormat(profile.alt, lang)} m`;
  return null;
}

const pathStyle = (d: string) => ({ d: `path('${d}')` }) as CSSProperties;

export function HikeViz({ profile, lang, uid }: { profile: DayHike; lang: SiteLang; uid: string }) {
  const g = hikeGeometry(profile, lang);
  const gradId = `hkAreaGrad-${uid}`;
  const labels = LABELS[lang];
  const metrics = (["km", "elev", "dur", "alt"] as const)
    .map((key) => {
      const text = metricText(profile, key, lang);
      return text ? { key, text, label: labels[key] } : null;
    })
    .filter((item): item is { key: "km" | "elev" | "dur" | "alt"; text: string; label: string } => !!item);

  return (
    <div className="hk-viz" data-tone="teal" style={{ ["--hk" as string]: TEAL }}>
      {profile.cai ? (
        <div className="hk-top">
          <span className="hk-pill">{profile.cai}</span>
        </div>
      ) : null}
      <svg viewBox="0 0 320 124" className="hk-svg" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--hk)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--hk)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="hk-grid" stroke="rgba(255,255,255,.14)" strokeWidth="0.6" vectorEffect="non-scaling-stroke">
          <line x1="36" y1="28" x2="312" y2="28" />
          <line x1="36" y1="68" x2="312" y2="68" />
          <line x1="36" y1="108" x2="312" y2="108" stroke="rgba(255,255,255,.22)" />
        </g>
        <g fill="rgba(255,255,255,.38)" fontSize="9" fontFamily="-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, system-ui, sans-serif">
          {g.axis.map((txt, i) => (
            <text key={i} x="8" y={[34, 72, 111][i]}>{txt}</text>
          ))}
        </g>
        <path className="hk-area" d={g.area} style={pathStyle(g.area)} fill={`url(#${gradId})`} />
        <path className="hk-line" pathLength={1} d={g.line} style={pathStyle(g.line)} />
        <circle className="hk-halo" cx={g.peak.x} cy={g.peak.y} r="8" fill="var(--hk)" opacity="0.22" />
        <circle className="hk-summit" cx={g.peak.x} cy={g.peak.y} r="3.25" fill="var(--hk)" />
      </svg>
      <ul className="hk-metrics">
        {metrics.map((item) => (
          <li key={item.key}>
            <b data-spec={item.key}>{item.text}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
