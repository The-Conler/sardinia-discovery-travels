export const COASTAL_SLUG = "coastal-explorer-west-coast-cycling";
export const COASTAL_BASE = "/images/packages/coastal-explorer-west-coast-cycling";

export type CoastalPhoto = {
  file: string;
  width: number;
  height: number;
  alt_en: string;
  alt_it: string;
  focus: string;
};

const photo = (file: string, width: number, height: number, alt_en: string, alt_it: string, focus: string): CoastalPhoto => ({
  file,
  width,
  height,
  alt_en,
  alt_it,
  focus,
});

export const COASTAL_PHOTOS: CoastalPhoto[] = [
  photo("alghero-bike-day.webp", 2000, 900, "Two cyclists riding along the coastal road above the bay near Alghero", "Due ciclisti sulla strada costiera sopra la baia vicino ad Alghero", "30% 62%"),
  photo("porto-conte-bay.webp", 1296, 616, "Panoramic view of Porto Conte Bay from the coastal road near Alghero", "Vista panoramica della baia di Porto Conte dalla strada costiera vicino ad Alghero", "32% 48%"),
  photo("alghero-to-bosa.webp", 2000, 682, "Two cyclists on the coastal road between Alghero and Bosa", "Due ciclisti sulla strada costiera tra Alghero e Bosa", "72% 55%"),
  photo("dscn4455.webp", 2000, 1500, "Cyclists riding up a bend on a coastal road above the deep blue sea", "Ciclisti in salita su una curva della strada costiera sopra il mare blu", "center 62%"),
  photo("dscn4570.webp", 2000, 1500, "Colourful houses of Bosa beside the Temo river and its stone bridge", "Case colorate di Bosa accanto al fiume Temo e al ponte di pietra", "center 48%"),
  photo("dscn4739.webp", 2000, 1500, "Stone nuraghe behind a dry stone wall under a deep blue sky", "Nuraghe di pietra dietro un muro a secco sotto un cielo blu intenso", "center 42%"),
  photo("portixeddu-panorama.webp", 2000, 553, "Sandy beach and surf at Portixeddu below green mountains", "Spiaggia di sabbia e onde a Portixeddu sotto montagne verdi", "center 55%"),
  photo("dscn5037.webp", 2000, 1500, "Pan di Zucchero sea stack rising from the blue sea off the Iglesiente coast", "Faraglione del Pan di Zucchero che emerge dal mare blu sulla costa dell'Iglesiente", "center 42%"),
  photo("dscn5044.webp", 2000, 1500, "Ruined mining building and chimney above the sea", "Edificio minerario in rovina e ciminiera sopra il mare", "center 58%"),
  photo("dscn5150.webp", 2000, 1500, "Cyclist riding past a sandy beach and turquoise water with a sailboat offshore", "Ciclista lungo una spiaggia di sabbia e acqua turchese con una barca a vela al largo", "62% 68%"),
  photo("dscn5144.webp", 2000, 1500, "Cyclist on a coastal road beside a blue bay with an old watchtower", "Ciclista su una strada costiera accanto a una baia blu con un'antica torre di avvistamento", "48% 55%"),
  photo("costa-del-sud.webp", 2000, 446, "Two cyclists following a winding road above a turquoise bay on the Costa del Sud", "Due ciclisti su una strada sinuosa sopra una baia turchese della Costa del Sud", "78% 55%"),
  photo("bike-day-chia.webp", 1433, 2000, "Group of cyclists crossing a wooden boardwalk over the lagoon at Chia", "Gruppo di ciclisti su una passerella di legno sopra la laguna di Chia", "center 72%"),
];

const DAY_FILES = [
  "porto-conte-bay.webp",
  "alghero-to-bosa.webp",
  "dscn4739.webp",
  null,
  "portixeddu-panorama.webp",
  "dscn5037.webp",
  "dscn5150.webp",
  "costa-del-sud.webp",
  "bike-day-chia.webp",
];

export function coastalSrc(file: string) {
  return `${COASTAL_BASE}/${file}`;
}

export function coastalPhotoBySrc(src: string | null | undefined) {
  if (!src) return null;
  return COASTAL_PHOTOS.find((item) => src.includes(item.file.replace(/\.webp$/, ""))) ?? null;
}

export function coastalAlt(src: string | null | undefined, lang: "it" | "en") {
  const item = coastalPhotoBySrc(src);
  if (!item) return "";
  return lang === "it" ? item.alt_it : item.alt_en;
}

export function coastalSrcSet(src: string | null | undefined) {
  if (!src || !src.includes("/coastal-explorer-west-coast-cycling/")) return undefined;
  const full = src.replace(/-800\.webp$/, ".webp");
  const small = full.replace(/\.webp$/, "-800.webp");
  return `${small} 800w, ${full} 2000w`;
}

export function coastalFocus(src: string | null | undefined) {
  return coastalPhotoBySrc(src)?.focus;
}

export function coastalDayPhoto(index: number) {
  const file = DAY_FILES[index];
  if (!file) return null;
  return COASTAL_PHOTOS.find((item) => item.file === file) ?? null;
}

export const COASTAL_IMAGE_SRCS = COASTAL_PHOTOS.map((item) => coastalSrc(item.file));
