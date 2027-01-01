import { calaLuna, gorropu, saNurre, supramonte, tiscali } from "./beranu";
import { grottaSuHoda, tiscaliVillage } from "./dorgali";
import { ederaEscursioni } from "./edera";
import { exploringEscursioni } from "./exploring";
import { slowCooking, slowEscursioni } from "./slow";
import { nadirEscursioni } from "./nadir";

export type Copy = { en: string; it: string };

export type StyledCard = {
  group: "escursioni" | "cooking-class" | "kayak" | "shepherd-experiences" | "workshop" | "food-and-wine";
  slug: string;
  /** When set, the catalogue card opens this path instead of /group/slug. */
  href?: string;
  title: Copy;
  badge: Copy;
  text: Copy;
  image: string;
  gallery?: string[];
  duration?: Copy;
  people?: Copy;
  place?: Copy;
  when?: Copy;
  blocks: { title: Copy; lines: Copy[] }[];
};

const trekText: Copy = {
  en: "Trekking of 4 or 8 hours, in the morning or the afternoon. It is private, from 2 people, with up to 4 in the morning and 4 in the afternoon.",
  it: "Trekking di 4 o 8 ore, al mattino o al pomeriggio. È privato, da 2 persone, con un massimo di 4 al mattino e 4 al pomeriggio.",
};

const cookText: Copy = {
  en: "A cooking class, private or shared. The private class is for 2 to 12 people.",
  it: "Una lezione di cucina, privata o condivisa. La versione privata è da 2 a 12 persone.",
};

export const ESCURSIONI: StyledCard[] = [
  {
    group: "escursioni",
    slug: "trekking",
    title: { en: "Trekking / Hiking", it: "Trekking / Hiking" },
    badge: { en: "Trekking", it: "Trekking" },
    text: trekText,
    image: "/experiences/escursioni.webp",
    duration: { en: "4h or 8h", it: "4h / 8h" },
    people: {
      en: "Private: min 2 people; morning: max 4; afternoon: max 4",
      it: "Privata / Minimo: 2 persone / mattina: max 4 / pomeriggioì: max 4",
    },
    when: { en: "Morning - afternoon", it: "Mattina - Pomeriggio" },
    blocks: [
      {
        title: { en: "Destinations", it: "Destinazioni" },
        lines: [
          { en: "North: LIMBARA, PEVERO, MONTE NIEDDU, CAPO TESTA, TAVOLARA", it: "(Nord) LIMBARA / PEVERO / MONTE NIEDDU / CAPO TESTA / TAVOLARA" },
          { en: "Centre: CALA LUNA, GORROPU, SA NUGHE DE SU ORA, TISCALI, LANAITHO, GOLOGONE", it: "(Centro) CALA LUNA / GORROPU / SA NUGHE DE SU ORA / TISCALI / LANAITHO / GOLOGONE" },
          { en: "South: SELLA DEL DIAVOLO + CALA MOSCA + CALA FIGHERA", it: "(Sud) SELLA DEL DIAVOLO + CALA MOSCA + CALA FIGHERA" },
          { en: "SANTA BARBARA WAY (Porto Flavia Mine) - to be defined", it: "CAMMINO SANTA BARBARA (Miniera Porto Flavia) / Da definire" },
        ],
      },
      {
        title: { en: "Not included", it: "Non include" },
        lines: [
          { en: "Transfer", it: "Trasferimento" },
          { en: "Lunch", it: "Pranzo" },
        ],
      },
    ],
  },
  gorropu,
  calaLuna,
  saNurre,
  tiscali,
  supramonte,
  tiscaliVillage,
  grottaSuHoda,
  ...ederaEscursioni,
  ...nadirEscursioni,
  ...exploringEscursioni,
  ...slowEscursioni,
];

const cookingBadge: Copy = { en: "Cooking class", it: "Corso di cucina" };

export const COOKING: StyledCard[] = [
  {
    group: "cooking-class",
    slug: "luogosanto",
    title: { en: "Private - North: Luogosanto", it: "Nord, Luogosanto" },
    badge: cookingBadge,
    text: cookText,
    image: "/experiences/cooking-class.webp",
    people: { en: "Min 2, max 5", it: "Min: 2 / Max: 5" },
    place: { en: "Luogosanto", it: "Luogosanto" },
    blocks: [
      {
        title: { en: "Private experience", it: "Esperienza privata" },
        lines: [{ en: "Private experience - contact us", it: "Esperienza privata - contattaci" }],
      },
    ],
  },
  {
    group: "cooking-class",
    slug: "priatu",
    title: { en: "Private - North: Priatu", it: "Priatu" },
    badge: cookingBadge,
    text: cookText,
    image: "/experiences/cooking-class.webp",
    duration: { en: "6h", it: "6h" },
    people: { en: "Min 2, max 12", it: "Min: 2 / Max: 12" },
    place: { en: "Priatu", it: "Priatu" },
    blocks: [
      {
        title: { en: "Private experience", it: "Esperienza privata" },
        lines: [{ en: "Private experience - contact us", it: "Esperienza privata - contattaci" }],
      },
    ],
  },
  {
    group: "cooking-class",
    slug: "sestu",
    title: { en: "Private - South: Sestu, Cagliari", it: "Sud, Sestu, Cagliari" },
    badge: cookingBadge,
    text: {
      en: "A fresh pasta cooking class for beginners. The total cost is 700 euro. You learn tagliatelle and traditional culurgiones: kneading, rolling the dough by hand, and the Sardinian spike-shaped closure. At the end there is a full lunch or dinner, with a starter, the two pastas prepared, and a typical dessert. Small groups of 2 to 6, in the kitchen in Sestu (CA). Monday to Sunday, 10:00–13:00 or 17:00–20:00. Children from 0 to 3 are free. Children from 3 to 10 are 25 euro.",
      it: "Una cooking class di pasta fresca per principianti. Il costo totale è 700 euro. Si imparano le tagliatelle e i culurgiones tradizionali: impastare, tirare la sfoglia a mano e la chiusura a spiga sarda. Alla fine c’è un pranzo o una cena completa, con un antipasto, le due paste preparate e un dolce tipico. Piccoli gruppi da 2 a 6 persone, nella cucina di Sestu (CA). Dal lunedì alla domenica, 10:00–13:00 o 17:00–20:00. I bambini da 0 a 3 anni sono gratis. I bambini da 3 a 10 anni pagano 25 euro.",
    },
    image: "/cooking-class/sestu/2.webp",
    gallery: Array.from({ length: 16 }, (_, i) => `/cooking-class/sestu/${i + 2}.webp`),
    duration: { en: "6h", it: "6h" },
    people: { en: "Min 2, max 6", it: "Min: 2 / Max: 6" },
    place: { en: "Sestu, Cagliari", it: "Sestu, Cagliari" },
    blocks: [
      {
        title: { en: "The class", it: "La lezione" },
        lines: [
          { en: "Tagliatelle and traditional culurgiones: kneading, rolling the dough by hand, and the Sardinian spike-shaped closure.", it: "Tagliatelle e culurgiones tradizionali: impastare, tirare la sfoglia a mano e la chiusura a spiga sarda." },
          { en: "A full lunch or dinner: a starter, the two pastas prepared, and a typical dessert.", it: "Un pranzo o una cena completa: un antipasto, le due paste preparate e un dolce tipico." },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "Total cost 700 euro.", it: "Costo totale 700 euro." },
          { en: "Monday to Sunday, 10:00–13:00 or 17:00–20:00.", it: "Dal lunedì alla domenica, 10:00–13:00 o 17:00–20:00." },
          { en: "Children from 0 to 3 are free. Children from 3 to 10 are 25 euro.", it: "I bambini da 0 a 3 anni sono gratis. I bambini da 3 a 10 anni pagano 25 euro." },
        ],
      },
    ],
  },
  {
    group: "cooking-class",
    slug: "shared",
    title: { en: "Shared Sardinian cooking class", it: "Lezione di cucina sarda condivisa" },
    badge: cookingBadge,
    text: cookText,
    image: "/experiences/cooking-class.webp",
    duration: { en: "5 hours", it: "5 ore" },
    people: { en: "Min 2, max 12", it: "Min: 2 / Max: 12" },
    blocks: [],
  },
  ...slowCooking,
];

export const catalogues = {
  escursioni: ESCURSIONI,
  "cooking-class": COOKING,
} as const;

export function cardBySlug(group: keyof typeof catalogues, slug: string) {
  return catalogues[group].find((card) => card.slug === slug);
}
