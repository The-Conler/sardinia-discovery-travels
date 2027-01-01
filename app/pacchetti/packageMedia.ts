import { packageStock } from "../stock/slots";
import { CAMMINI_PHOTOS, CAMMINI_SLUG, camminiSrc } from "./camminiPhotos";
import { COASTAL_PHOTOS, COASTAL_SLUG, coastalDayPhoto, coastalSrc } from "./coastalPhotos";
import { LONGEVITY_PHOTOS, longevitySrc } from "./longevityPhotos";
import { carnivalDayPhoto, packageFare, packageStay, type SamplePackage } from "./packages";

export type PackagePhoto = { src: string; alt: string };

const DAY_PHOTOS = [
  "/images/stock/experiences/alghero.webp",
  "/images/stock/experiences/bosa.webp",
  "/images/stock/experiences/castelsardo.webp",
  "/images/stock/experiences/cagliari.webp",
  "/images/stock/experiences/barumini.webp",
  "/images/stock/experiences/porto-flavia.webp",
  "/images/stock/packages/sardinia-hiking.webp",
  "/images/stock/experiences/trekking.webp",
  "/images/stock/experiences/nora.webp",
  "/images/stock/experiences/boat-tavolara.webp",
  "/images/stock/experiences/san-pantaleo.webp",
];

const CARNIVAL_HEADING: Record<string, { it: string; en: string }> = {
  "3 February": { en: "Arrival in Olbia", it: "Arrivo a Olbia" },
  "3 febbraio": { en: "Arrival in Olbia", it: "Arrivo a Olbia" },
  "5 February": { en: "Oristano & Tharros", it: "Oristano e Tharros" },
  "5 febbraio": { en: "Oristano e Tharros", it: "Oristano e Tharros" },
  "6 February": { en: "Cabras & the Giants", it: "Cabras e i Giganti" },
  "6 febbraio": { en: "Cabras e i Giganti", it: "Cabras e i Giganti" },
  "8 February": { en: "Cheese-making in Seulo", it: "Lavorazione del formaggio a Seulo" },
  "8 febbraio": { en: "Lavorazione del formaggio a Seulo", it: "Lavorazione del formaggio a Seulo" },
};

export function packageGallery(pkg: SamplePackage, lang: "it" | "en"): PackagePhoto[] {
  if (pkg.slug === "longevity-in-sardinia") {
    return LONGEVITY_PHOTOS.map((photo) => ({
      src: longevitySrc(photo.filename),
      alt: lang === "it" ? photo.alt_it : photo.alt_en,
    }));
  }
  if (pkg.slug === CAMMINI_SLUG) {
    return CAMMINI_PHOTOS.map((photo) => ({
      src: camminiSrc(photo.file),
      alt: lang === "it" ? photo.alt_it : photo.alt_en,
    }));
  }
  if (pkg.slug === COASTAL_SLUG) {
    return COASTAL_PHOTOS.map((photo) => ({
      src: coastalSrc(photo.file),
      alt: lang === "it" ? photo.alt_it : photo.alt_en,
    }));
  }
  const images = pkg.images.filter(Boolean);
  const stock = packageStock(pkg.slug);
  const srcs = images.length ? images : stock ? [stock] : [];
  return srcs.map((src) => ({ src, alt: pkg[lang].title }));
}

export function packageDuration(pkg: SamplePackage, lang: "it" | "en", optionId?: string) {
  const option = pkg.options?.find((item) => item.id === optionId);
  if (option) return option.name[lang].split(":")[0]?.trim() || packageStay(pkg, lang);
  return packageStay(pkg, lang);
}

export function packagePlace(pkg: SamplePackage, lang: "it" | "en") {
  if (pkg.place) return pkg.place[lang];
  return lang === "it" ? "Sardegna" : "Sardinia";
}

export function packagePriceLine(pkg: SamplePackage, lang: "it" | "en") {
  const fare = packageFare(pkg, lang);
  if (fare) return fare;
  if (pkg.priceFrom != null) {
    const whole = Math.round(pkg.priceFrom).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",");
    return lang === "it" ? `€${whole} / persona` : `€${whole} / person`;
  }
  return lang === "it" ? "Su misura · Su richiesta" : "Tailor-made · On request";
}

export function packageDayHeading(pkg: SamplePackage, title: string, lang: "it" | "en") {
  const stripped = title.replace(/^(Day|Giorno)\s+\d+:\s*/i, "");
  const parts = stripped.split(/\s+[–—-]\s+/);
  const first = parts[0]?.trim() ?? "";
  if (/^\d/.test(first) && parts.length > 1) return parts.slice(1).join(" – ");
  if (pkg.slug === "pacchetto-carnevale" && CARNIVAL_HEADING[first]) return CARNIVAL_HEADING[first][lang];
  return stripped;
}

export function packageDayPhoto(pkg: SamplePackage, day: { title: string; text: string }, index: number, lang: "it" | "en") {
  if (pkg.slug === "longevity-in-sardinia") {
    const photo = packageGallery(pkg, lang)[index % Math.max(packageGallery(pkg, lang).length, 1)];
    return photo?.src ?? null;
  }
  if (pkg.slug === CAMMINI_SLUG || pkg.slug === "sardinia-hiking") return null;
  if (pkg.slug === COASTAL_SLUG) {
    const photo = coastalDayPhoto(index);
    return photo ? coastalSrc(photo.file) : null;
  }
  return carnivalDayPhoto(pkg.slug, day) ?? pkg.images[index % Math.max(pkg.images.length, 1)] ?? packageStock(pkg.slug) ?? DAY_PHOTOS[index % DAY_PHOTOS.length];
}
