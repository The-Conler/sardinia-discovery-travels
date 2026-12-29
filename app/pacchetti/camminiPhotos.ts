export const CAMMINI_SLUG = "hike-and-history";
export const CAMMINI_BASE = "/images/packages/hike-and-history";

export type CamminiPhoto = {
  file: string;
  width: number;
  height: number;
  alt_en: string;
  alt_it: string;
  focus: string;
};

const photo = (n: number, width: number, height: number, alt_en: string, alt_it: string, focus: string): CamminiPhoto => ({
  file: `cammini-${String(n).padStart(2, "0")}.webp`,
  width,
  height,
  alt_en,
  alt_it,
  focus,
});

export const CAMMINI_PHOTOS: CamminiPhoto[] = [
  photo(4, 1600, 1200, "Cyclist on a viaduct above a wooded valley and limestone ridge", "Ciclista su un viadotto sopra una valle boscosa e una cresta calcarea", "68% 52%"),
  photo(2, 1200, 1600, "Mountain bike above a turquoise bay, beach and limestone cliffs", "Mountain bike sopra una baia turchese, una spiaggia e falesie calcaree", "58% 42%"),
  photo(12, 1200, 1600, "Hikers on a rocky trail toward limestone cliffs", "Escursionisti su un sentiero roccioso verso le falesie calcaree", "center 62%"),
  photo(7, 1600, 1200, "E-bike group pausing on a trail below a rocky peak", "Gruppo in e-bike in sosta su un sentiero sotto una cima rocciosa", "center 46%"),
  photo(9, 1600, 1200, "Cyclist crossing a stone bridge over a stream", "Ciclista che attraversa un ponte di pietra su un ruscello", "42% 48%"),
  photo(6, 1200, 1600, "Woman standing by a stone ruin with an arched niche", "Donna accanto a un rudere in pietra con una nicchia ad arco", "center 58%"),
  photo(1, 1200, 1600, "Hiker walking beneath a limestone overhang", "Escursionista sotto una sporgenza di calcare", "center 55%"),
  photo(3, 1204, 1600, "Hikers climbing a rocky passage between limestone walls", "Escursionisti in salita in un passaggio roccioso tra pareti calcaree", "center 48%"),
  photo(5, 1200, 1600, "Walker standing in a sunlit limestone gorge", "Escursionista in una gola calcarea illuminata dal sole", "center 62%"),
  photo(8, 1204, 1600, "Hikers moving through a narrow rock passage", "Escursionisti in un passaggio stretto tra le rocce", "center 46%"),
  photo(10, 1200, 1600, "Hikers on a path beneath a tall limestone cliff", "Escursionisti su un sentiero sotto un'alta parete calcarea", "center 48%"),
  photo(11, 1200, 1600, "Group of hikers on a rocky trail in a limestone canyon", "Gruppo di escursionisti su un sentiero roccioso in un canyon calcareo", "center 52%"),
];

export const CAMMINI_COVER = CAMMINI_PHOTOS[0];

const DAY_FILES = [
  "cammini-09.webp",
  "cammini-06.webp",
  "cammini-01.webp",
  "cammini-05.webp",
  "cammini-03.webp",
  "cammini-02.webp",
  "cammini-12.webp",
];

export function camminiSrc(file: string) {
  return `${CAMMINI_BASE}/${file}`;
}

export function camminiPhotoBySrc(src: string | null | undefined) {
  if (!src) return null;
  return CAMMINI_PHOTOS.find((item) => src.includes(item.file.replace(/\.webp$/, ""))) ?? null;
}

export function camminiAlt(src: string | null | undefined, lang: "it" | "en") {
  const item = camminiPhotoBySrc(src);
  if (!item) return "";
  return lang === "it" ? item.alt_it : item.alt_en;
}

export function camminiSrcSet(src: string | null | undefined) {
  if (!src || !src.includes("/hike-and-history/cammini-")) return undefined;
  const full = src.replace(/-800\.webp$/, ".webp");
  const small = full.replace(/\.webp$/, "-800.webp");
  return `${small} 800w, ${full} 1600w`;
}

export function camminiFocus(src: string | null | undefined) {
  return camminiPhotoBySrc(src)?.focus;
}

export function camminiDayPhoto(index: number) {
  const file = DAY_FILES[index % DAY_FILES.length];
  return CAMMINI_PHOTOS.find((item) => item.file === file) ?? CAMMINI_COVER;
}

export const CAMMINI_IMAGE_SRCS = CAMMINI_PHOTOS.map((item) => camminiSrc(item.file));
