/** Stand-in photos for slots that had none. A real `image` on the record always wins. */

const EXPERIENCE: Record<string, string> = {
  "Corsica (Bonifacio) by boat": "boat-corsica.jpg",
  "Tavolara by boat": "boat-tavolara.jpg",
  "Wine Tour": "wine.jpg",
  "Shepherd Life": "shepherd.jpg",
  "Cooking Class": "cooking.jpg",
  "A Day as a Beekeeper": "beekeeper.jpg",
  "Oil Tasting": "oil.jpg",
  "Cheese Tasting": "cheese.jpg",
  "Mirto Tasting": "mirto.jpg",
  "San Pantaleo & Costa Smeralda": "san-pantaleo.jpg",
  "Castelsardo": "castelsardo.jpg",
  "The Cork Route": "cork.jpg",
  "La Prijona + Coddu Ecchju Giants' Tomb": "giants-tomb.jpg",
  "Sartiglia / Tempio Carnival": "carnival-horse.jpg",
  "Candelieri in Sassari": "candelieri.jpg",
  "Horse Riding": "horse.jpg",
  "4x4 Tour": "four-by-four.jpg",
  "Trekking / Hiking": "trekking.jpg",
  "Kayak": "kayak.jpg",
  "Cagliari by boat": "boat-cagliari.jpg",
  "Cagliari City Tour": "cagliari.jpg",
  "Barumini": "barumini.jpg",
  "Nora + Pula": "nora.jpg",
  "Porto Flavia": "porto-flavia.jpg",
  "Alghero (Capo Caccia) by boat": "boat-alghero.jpg",
  "Bosa": "bosa.jpg",
  "Alghero City Tour": "alghero.jpg",
  "The Corals – Alghero": "coral.jpg",
  "Filigree – Dorgali": "filigree.jpg",
  "Knives – Dorgali": "knives.jpg",
  "Leather – Dorgali": "leather.jpg",
  "Campanacci": "campanacci.jpg",
  "Autunno in Barbagia": "barbagia.jpg",
  "Ardia di Sedilo": "ardia.jpg",
};

const EVENT: Record<string, string> = {
  "sa-sartiglia": "sa-sartiglia.jpg",
  "sant-efisio": "sant-efisio.jpg",
  cavalcata: "cavalcata.jpg",
  tempio: "tempio.jpg",
  "time-in-jazz": "time-in-jazz.jpg",
  redentore: "redentore.jpg",
  "san-simplicio": "san-simplicio.jpg",
};

const PACKAGE: Record<string, string> = {
  "barbastra-mtb": "barbastra-mtb.jpg",
  "sardinia-hiking": "sardinia-hiking.jpg",
  "hike-and-history": "hike-and-history.jpg",
};

const PLAN: Record<string, string> = {
  benessere: "benessere.jpg",
  guide: "guide.jpg",
};

export function experienceStock(title: string): string | null {
  const file = EXPERIENCE[title];
  return file ? `/images/stock/experiences/${file}` : null;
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
  "/about/claudio-alias.jpg",
  "/pacchetti/carnevale-mamoiada.webp",
  "/escursioni/gorropu-1.jpg",
  "/escursioni/gorropu-2.jpg",
  "/escursioni/gorropu-3.jpg",
  "/escursioni/cala-luna-1.jpg",
  "/escursioni/cala-luna-2.jpg",
  "/escursioni/sa-nurre-1.jpg",
  "/escursioni/sa-nurre-2.jpg",
  "/escursioni/sa-nurre-3.jpg",
  "/escursioni/tiscali-1.jpg",
  "/escursioni/tiscali-2.jpg",
  "/escursioni/tiscali-3.jpg",
  "/escursioni/tiscali-4.jpg",
  "/escursioni/supramonte-1.jpg",
  "/escursioni/supramonte-2.jpg",
  "/escursioni/supramonte-3.jpg",
  "/escursioni/tiscali-villaggio.jpg",
  "/escursioni/su-hoda-1.jpg",
  "/escursioni/su-hoda-2.jpg",
  "/escursioni/su-hoda-3.jpg",
  "/escursioni/su-hoda-4.jpg",
  "/escursioni/su-hoda-5.jpg",
  "/escursioni/su-hoda-6.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-1.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-2.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-3.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-4.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-5.jpg",
  "/boat-tours/alghero/asinara-pelosa-catamarano-6.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-1.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-3.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-5.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-6.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-7.jpg",
  "/boat-tours/alghero/Capocaccia-catamarano.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-1.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-2.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-3.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-4.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-5.jpg",
  "/boat-tours/alghero/capocaccia-catamarano-mezza-8.jpg",
  "/boat-tours/alghero/pelosa-catamarano-1.jpg",
  "/boat-tours/alghero/pelosa-catamarano-2.jpg",
  "/boat-tours/alghero/pelosa-catamarano-4.jpg",
  "/boat-tours/alghero/pelosa-catamarano-5.jpg",
  "/boat-tours/alghero/la-pelosa-4.jpg",
  "/kayak/tepilora-1.jpg",
  "/kayak/tepilora-2.jpg",
  "/kayak/tepilora-3.jpg",
  "/kayak/tepilora-4.jpg",
  "/kayak/tepilora-5.jpg",
  "/kayak/biderosa-1.jpg",
  "/kayak/biderosa-2.jpg",
  "/shepherd-experiences/goats.jpg",
  "/shepherd-experiences/goats-2.jpg",
  "/shepherd-experiences/barn.jpg",
  "/shepherd-experiences/games.jpg",
  "/shepherd-experiences/tasting.jpg",
  "/shepherd-experiences/cheese.jpg",
  "/shepherd-experiences/dinner.jpg",
  "/boat-tours/luux/baunei-1.jpg",
  "/boat-tours/luux/baunei-2.jpg",
  "/boat-tours/luux/baunei-3.jpg",
  "/boat-tours/luux/baunei-4.jpg",
  "/boat-tours/luux/baunei-5.jpg",
  "/boat-tours/luux/baunei-6.jpg",
  "/boat-tours/luux/baunei-7.jpg",
  "/boat-tours/luux/baunei-8.jpg",
  "/boat-tours/luux/baunei-9.jpg",
  "/boat-tours/luux/baunei-10.jpg",
  "/boat-tours/luux/baunei-11.jpg",
  "/boat-tours/luux/baunei-12.jpg",
  "/boat-tours/luux/aperitif-1.jpg",
  "/boat-tours/luux/aperitif-2.jpg",
  "/boat-tours/luux/aperitif-3.jpg",
  "/boat-tours/luux/aperitif-4.jpg",
  "/off-road/buggy/mountain.jpg",
  "/off-road/buggy/plateau.jpg",
  "/off-road/buggy/woods.jpg",
  "/off-road/buggy/hill.jpg",
  "/off-road/buggy/road.jpg",
  "/off-road/buggy/lane.jpg",
  "/off-road/buggy/line.jpg",
  "/off-road/buggy/g1.jpg",
  "/off-road/buggy/g2.jpg",
  "/off-road/buggy/g3.jpg",
  "/off-road/buggy/g4.jpg",
  "/off-road/buggy/g5.jpg",
  "/off-road/buggy/side.jpg",
  "/workshop/loom.jpg",
  "/workshop/cowbell/1.jpg",
  "/workshop/cowbell/2.jpg",
  "/workshop/cowbell/3.jpg",
  "/workshop/cowbell/4.jpg",
  "/workshop/cowbell/5.jpg",
  "/workshop/cowbell/6.jpg",
  "/workshop/cowbell/7.jpg",
  "/workshop/cowbell/8.jpg",
  "/workshop/cowbell/9.jpg",
  "/workshop/cowbell/10.jpg",
  "/workshop/cowbell/11.jpg",
  "/workshop/cowbell/12.jpg",
  "/workshop/cowbell/13.jpg",
  "/workshop/cowbell/14.jpg",
  "/workshop/cowbell/vertical.webp",
  "/shepherd-experiences/farm-tour.jpg",
  "/escursioni/ebike-belvi.jpg",
  "/escursioni/horse-belvi.jpg",
  "/shepherd-experiences/nelca-picnic.jpg",
  "/shepherd-experiences/nelca-picnic-2.jpg",
  "/shepherd-experiences/nelca-lunch.jpg",
  "/escursioni/railway-trekking.jpg",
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
  const file = stripped.split("/").pop() ?? "";
  if (/\.svg$/i.test(file) || file.startsWith("sardinia-logo")) return false;
  // The pages build rewrites these paths, so a client photo can be stored with or without the prefix.
  const known = CLIENT_PHOTOS.has(path) || CLIENT_PHOTOS.has(stripped) || CLIENT_PHOTOS.has(`${pages}${stripped}`);
  return !known;
}
