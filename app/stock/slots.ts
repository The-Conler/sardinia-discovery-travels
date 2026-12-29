/** Stand-in photos for slots that had none. A real `image` on the record always wins. */

const EXPERIENCE: Record<string, string> = {
  "Corsica (Bonifacio) by boat": "boat-corsica.webp",
  "Tavolara by boat": "boat-tavolara.webp",
  "Wine Tour": "wine.webp",
  "Shepherd Life": "shepherd.webp",
  "Cooking Class": "cooking.webp",
  "A Day as a Beekeeper": "beekeeper.webp",
  "Oil Tasting": "oil.webp",
  "Cheese Tasting": "cheese.webp",
  "Cheese Tasting in Porto Rotondo": "cheese.webp",
  "Cheese Tasting in Gergei": "cheese.webp",
  "Mirto Tasting": "mirto.webp",
  "San Pantaleo & Costa Smeralda": "san-pantaleo.webp",
  "Castelsardo": "castelsardo.webp",
  "The Cork Route": "cork.webp",
  "La Prijona + Coddu Ecchju Giants' Tomb": "giants-tomb.webp",
  "Sartiglia / Tempio Carnival": "/pacchetti/sartiglia.webp",
  "Candelieri in Sassari": "candelieri.webp",
  "Horse Riding": "horse.webp",
  "4x4 Tour": "four-by-four.webp",
  "Trekking / Hiking": "trekking.webp",
  "Kayak": "kayak.webp",
  "Cagliari by boat": "boat-cagliari.webp",
  "Cagliari City Tour": "cagliari.webp",
  "Barumini": "barumini.webp",
  "Nora + Pula": "nora.webp",
  "Porto Flavia": "porto-flavia.webp",
  "Alghero (Capo Caccia) by boat": "boat-alghero.webp",
  "Bosa": "bosa.webp",
  "Alghero City Tour": "alghero.webp",
  "The Corals – Alghero": "coral.webp",
  "Filigree – Dorgali": "filigree.webp",
  "Knives – Dorgali": "knives.webp",
  "Leather – Dorgali": "leather.webp",
  "Campanacci": "campanacci.webp",
  "Autunno in Barbagia": "barbagia.webp",
  "Ardia di Sedilo": "ardia.webp",
};

const EVENT: Record<string, string> = {
  "sa-sartiglia": "sa-sartiglia.webp",
  "sant-efisio": "sant-efisio.webp",
  cavalcata: "cavalcata.webp",
  tempio: "tempio.webp",
  "time-in-jazz": "time-in-jazz.webp",
  redentore: "redentore.webp",
  "san-simplicio": "san-simplicio.webp",
};

const PACKAGE: Record<string, string> = {
  "barbastra-mtb": "barbastra-mtb.webp",
  "sardinia-hiking": "sardinia-hiking.webp",
};

const PLAN: Record<string, string> = {
  benessere: "benessere.webp",
  guide: "guide.webp",
};

export function experienceStock(title: string): string | null {
  const file = EXPERIENCE[title];
  if (!file) return null;
  return file.startsWith("/") ? file : `/images/stock/experiences/${file}`;
}

export function eventStock(id: string): string | null {
  const file = EVENT[id];
  return file ? `/images/stock/events/${file}` : null;
}

export function packageStock(slug: string): string | null {
  const file = PACKAGE[slug];
  return file ? `/images/stock/packages/${file}` : null;
}

export function planStock(id: string): string | null {
  const file = PLAN[id];
  return file ? `/images/stock/plan/${file}` : null;
}

/**
 * Photos the client supplied with the quad tours (October 2026).
 * Logos are not photographs. Every other picture is a downloaded stand-in
 * or has no record that it was supplied, so it carries the stock label.
 */
const CLIENT_PHOTOS = new Set([
  "/off-road/quad-the-mines.webp",
  "/off-road/quad-red-sands.webp",
  "/off-road/quad-villa-ginestra.webp",
  "/about/claudio-alias.webp",
  "/images/blue-zone/sardinia-blue-zone-elder-woman-mural.webp",
  "/images/blue-zone/sardinia-blue-zone-elder-man-mural.webp",
  "/pacchetti/carnevale-barbaricino.webp",
  "/pacchetti/sartiglia.webp",
  "/pacchetti/seulo-cheese.webp",
  "/pacchetti/tempio-carnival.webp",
  "/pacchetti/cabras-giganti.webp",
  "/pacchetti/tharros.webp",
  "/pacchetti/olbia-airport.webp",
  "/pacchetti/olbia-arrival-wheel.webp",
  "/escursioni/gorropu-1.webp",
  "/escursioni/gorropu-2.webp",
  "/escursioni/gorropu-3.webp",
  "/escursioni/cala-luna-1.webp",
  "/escursioni/cala-luna-2.webp",
  "/escursioni/sa-nurre-1.webp",
  "/escursioni/sa-nurre-2.webp",
  "/escursioni/sa-nurre-3.webp",
  "/escursioni/tiscali-1.webp",
  "/escursioni/tiscali-2.webp",
  "/escursioni/tiscali-3.webp",
  "/escursioni/tiscali-4.webp",
  "/escursioni/supramonte-1.webp",
  "/escursioni/supramonte-2.webp",
  "/escursioni/supramonte-3.webp",
  "/escursioni/tiscali-villaggio.webp",
  "/escursioni/su-hoda-1.webp",
  "/escursioni/su-hoda-2.webp",
  "/escursioni/su-hoda-3.webp",
  "/escursioni/su-hoda-4.webp",
  "/escursioni/su-hoda-5.webp",
  "/escursioni/su-hoda-6.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-1.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-2.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-3.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-4.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-5.webp",
  "/boat-tours/alghero/asinara-pelosa-catamarano-6.webp",
  "/boat-tours/alghero/capocaccia-catamarano-1.webp",
  "/boat-tours/alghero/capocaccia-catamarano-3.webp",
  "/boat-tours/alghero/capocaccia-catamarano-5.webp",
  "/boat-tours/alghero/capocaccia-catamarano-6.webp",
  "/boat-tours/alghero/capocaccia-catamarano-7.webp",
  "/boat-tours/alghero/Capocaccia-catamarano.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-1.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-2.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-3.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-4.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-5.webp",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-8.webp",
  "/boat-tours/alghero/pelosa-catamarano-1.webp",
  "/boat-tours/alghero/pelosa-catamarano-2.webp",
  "/boat-tours/alghero/pelosa-catamarano-4.webp",
  "/boat-tours/alghero/pelosa-catamarano-5.webp",
  "/boat-tours/alghero/la-pelosa-4.webp",
  "/kayak/tepilora-1.webp",
  "/kayak/tepilora-2.webp",
  "/kayak/tepilora-3.webp",
  "/kayak/tepilora-4.webp",
  "/kayak/tepilora-5.webp",
  "/kayak/biderosa-1.webp",
  "/kayak/biderosa-2.webp",
  "/shepherd-experiences/goats.webp",
  "/shepherd-experiences/goats-2.webp",
  "/shepherd-experiences/barn.webp",
  "/shepherd-experiences/games.webp",
  "/shepherd-experiences/tasting.webp",
  "/shepherd-experiences/cheese.webp",
  "/shepherd-experiences/dinner.webp",
  "/boat-tours/luux/baunei-1.webp",
  "/boat-tours/luux/baunei-2.webp",
  "/boat-tours/luux/baunei-3.webp",
  "/boat-tours/luux/baunei-4.webp",
  "/boat-tours/luux/baunei-5.webp",
  "/boat-tours/luux/baunei-6.webp",
  "/boat-tours/luux/baunei-7.webp",
  "/boat-tours/luux/baunei-8.webp",
  "/boat-tours/luux/baunei-9.webp",
  "/boat-tours/luux/baunei-10.webp",
  "/boat-tours/luux/baunei-11.webp",
  "/boat-tours/luux/baunei-12.webp",
  "/boat-tours/luux/aperitif-1.webp",
  "/boat-tours/luux/aperitif-2.webp",
  "/boat-tours/luux/aperitif-3.webp",
  "/boat-tours/luux/aperitif-4.webp",
  "/off-road/buggy/mountain.webp",
  "/off-road/buggy/plateau.webp",
  "/off-road/buggy/woods.webp",
  "/off-road/buggy/hill.webp",
  "/off-road/buggy/road.webp",
  "/off-road/buggy/lane.webp",
  "/off-road/buggy/line.webp",
  "/off-road/buggy/g1.webp",
  "/off-road/buggy/g2.webp",
  "/off-road/buggy/g3.webp",
  "/off-road/buggy/g4.webp",
  "/off-road/buggy/g5.webp",
  "/off-road/buggy/side.webp",
  "/workshop/loom.webp",
  "/workshop/cowbell/1.webp",
  "/workshop/cowbell/2.webp",
  "/workshop/cowbell/3.webp",
  "/workshop/cowbell/4.webp",
  "/workshop/cowbell/5.webp",
  "/workshop/cowbell/6.webp",
  "/workshop/cowbell/7.webp",
  "/workshop/cowbell/8.webp",
  "/workshop/cowbell/9.webp",
  "/workshop/cowbell/10.webp",
  "/workshop/cowbell/11.webp",
  "/workshop/cowbell/12.webp",
  "/workshop/cowbell/13.webp",
  "/workshop/cowbell/14.webp",
  "/workshop/cowbell/vertical.webp",
  "/shepherd-experiences/farm-tour.webp",
  "/escursioni/ebike-belvi.webp",
  "/escursioni/horse-belvi.webp",
  "/shepherd-experiences/nelca-picnic.webp",
  "/shepherd-experiences/nelca-picnic-2.webp",
  "/shepherd-experiences/nelca-lunch.webp",
  "/escursioni/railway-trekking.webp",
  "/footer/closing-coast.webp",
]);

export function isStockPhoto(src: string | null | undefined): boolean {
  if (!src) return false;
  let path = src.trim();
  if (/^https?:/i.test(path)) {
    try {
      const url = new URL(path);
      if (/unsplash\.com|pexels\.com/i.test(url.hostname)) return true;
      path = url.pathname;
    } catch {
      return true;
    }
  }
  path = path.split("?")[0].split("#")[0];
  const pages = "/sardinia-discovery-travels";
  const stripped = path.startsWith(`${pages}/`) ? path.slice(pages.length) : path;
  if (stripped.startsWith("/experiences/boat-fleet/")) return false;
  // Match the folder name without a leading slash. The Pages build prefixes
  // string literals that start with a route, which would miss these photos.
  if (stripped.includes("escursioni/nadir/") || stripped.includes("escursioni/exploring/") || stripped.includes("escursioni/slow/") || stripped.includes("off-road/exploring/") || stripped.includes("cooking-class/sestu/") || stripped.includes("food-and-wine/porto-rotondo/") || stripped.includes("food-and-wine/gergei/") || stripped.includes("boat-tours/partners/") || stripped.includes("images/packages/longevity-in-sardinia/") || stripped.includes("images/packages/hike-and-history/") || stripped.includes("images/packages/coastal-explorer-west-coast-cycling/")) return false;
  const file = stripped.split("/").pop() ?? "";
  if (/\.svg$/i.test(file) || file.startsWith("sardinia-logo")) return false;
  // The pages build rewrites these paths, so a client photo can be stored with or without the prefix.
  const known = CLIENT_PHOTOS.has(path) || CLIENT_PHOTOS.has(stripped) || CLIENT_PHOTOS.has(`${pages}${stripped}`);
  return !known;
}
