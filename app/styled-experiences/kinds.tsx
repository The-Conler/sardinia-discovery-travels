"use client";

import type { ReactNode } from "react";

export const TREK_KINDS = ["car", "caving", "walking", "horse", "ebike"] as const;

export type TrekKind = (typeof TREK_KINDS)[number];

/** Assigned from each Escursioni card's own description. A card can have several. */
export const ESCURSIONI_KINDS: Record<string, TrekKind[]> = {
  trekking: ["walking"],
  gorropu: ["car", "walking"],
  "cala-luna": ["car", "walking"],
  "sa-nurre-de-su-hoda": ["car", "caving", "walking"],
  tiscali: ["car", "walking"],
  supramonte: ["car"],
  "tiscali-villaggio-nuragico": ["car", "walking"],
  "grotta-su-hoda": ["car", "caving", "walking"],
  "ebike-belvi": ["ebike"],
  "horse-gennargentu": ["horse"],
  "railway-trekking": ["walking"],
  "cala-gonone-codula-fuili": ["walking"],
  "golfo-orosei-bacu-padente": ["walking"],
  "golfo-orosei-badde-pentumas": ["walking"],
  "golfo-orosei-cala-biriola": ["walking"],
  "golfo-orosei-cala-goloritze": ["walking"],
  "golfo-orosei-cala-luna": ["walking"],
  "golfo-orosei-plumare-cala-sisine": ["walking"],
  "monte-nieddu-san-teodoro-le-cascate": ["walking"],
  "monte-nieddu-san-teodoro-lu-casteddacciu": ["walking"],
  "monte-nieddu-san-teodoro-turrione": ["walking"],
  "padru-conca-dei-banditi": ["walking"],
  "san-pantaleo-scala-mpedrada": ["walking"],
  "selvaggio-blu": ["walking"],
  "supramonte-di-oliena-dorgali-monte-tiscali": ["walking"],
  "supramonte-gole-di-gorropu": ["walking"],
  "trekking-tavolara-la-vetta": ["walking"],
  "alghero-capo-caccia-via-ferrata-cabirol": ["walking"],
  "cargeghe-via-ferrata-giorre": ["walking"],
  "monteleone-roccadoria-via-ferrata-della-regina": ["walking"],
  "supramonte-oliena-via-ferrata-di-pentumas": ["walking"],
  "tavolara-via-degli-angeli": ["walking"],
  "authentic-barbagia-tour": ["car", "walking"],
  "gallura-vermentino-costa-smeralda-tour": ["car"],
  "capo-comino-hike-snorkel-tour": ["walking"],
  "siniscola-sunset-hike-food-wine-tasting-tour": ["walking"],
  "hidden-baronia-tour": ["car"],
  "gorropu-canyon-hiking-tour": ["walking"],
  "tiscali-lainattu-valley-hiking-tour": ["walking"],
  "best-beaches-baronia-tour": ["car", "walking"],
  "baronia-off-beaten-track-tour": ["car", "walking"],
  "posada-free-walking-tour": ["walking"],
  "cammino-100-torri-la-via-degli-angeli": ["walking"],
};

export const KIND_LABEL: Record<TrekKind, { en: string; it: string }> = {
  car: { en: "Car / off-road", it: "Auto / fuoristrada" },
  caving: { en: "Caving", it: "Speleologia" },
  walking: { en: "Walking / trekking", it: "A piedi / trekking" },
  horse: { en: "Horse", it: "Cavallo" },
  ebike: { en: "E-bike", it: "E-bike" },
};

export function kindsFor(slug: string): TrekKind[] {
  const kinds = ESCURSIONI_KINDS[slug] ?? [];
  return TREK_KINDS.filter((kind) => kinds.includes(kind));
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function KindIcon({ kind }: { kind: TrekKind }) {
  if (kind === "car") {
    return (
      <Icon>
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
      </Icon>
    );
  }
  if (kind === "caving") {
    return (
      <Icon>
        <path d="M4 19V12a8 8 0 0 1 16 0v7" />
        <path d="M4 19h16" />
        <path d="M9 19v-3.2M12 19V11.5M15 19v-4.2" />
      </Icon>
    );
  }
  if (kind === "walking") {
    return (
      <Icon>
        <circle cx="14" cy="4.5" r="1.8" />
        <path d="M8 20.5 12.2 13.5" />
        <path d="M18.5 20.5 14.6 13.2" />
        <path d="M12.2 13.5 14.2 8.2l2.2 2.4 3.2-.6" />
        <path d="M14.2 8.2 11.2 11.4 7.2 10" />
      </Icon>
    );
  }
  if (kind === "horse") {
    return (
      <Icon>
        <path d="M6 19c.6-3.4 1.6-7 1.8-10.2.2-2.2 1.6-3.8 3.4-4.4" />
        <path d="M11.2 4.4 13.2 2.2l1.2 2.6" />
        <path d="M14.4 4.8c2.2.1 4 1.6 4.4 3.6.3 1.4-.6 2.2-1.8 2.2" />
        <path d="M16.8 10.6 14.6 12.2c-.8 2.2-1.4 4.4-1.4 6.8" />
        <path d="M8 12.2c2.4-.4 4.6.2 6.2 1.6" />
        <circle cx="16.8" cy="7.2" r="0.55" fill="currentColor" stroke="none" />
      </Icon>
    );
  }
  return (
    <Icon>
      <circle cx="6" cy="17.2" r="3" />
      <circle cx="18" cy="17.2" r="3" />
      <path d="M6 17.2 10.5 9.5H15l3 7.7" />
      <path d="M10.5 9.5 8.6 13.4h5" />
      <path d="M13.2 9.5h3" />
      <path d="M16.6 4.6 14.8 7.4h2L15.2 10" />
    </Icon>
  );
}
