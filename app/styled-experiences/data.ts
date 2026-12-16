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
    image: "/experiences/escursioni.png",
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
    image: "/experiences/cooking-class.png",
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
    image: "/experiences/cooking-class.png",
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
    text: cookText,
    image: "/experiences/cooking-class.png",
    duration: { en: "6h", it: "6h" },
    people: { en: "Min 2, max 6", it: "Min: 2 / Max: 6" },
    place: { en: "Sestu, Cagliari", it: "Sestu, Cagliari" },
    blocks: [
      {
        title: { en: "Private experience", it: "Esperienza privata" },
        lines: [{ en: "Private experience - contact us", it: "Esperienza privata - contattaci" }],
      },
    ],
  },
  {
    group: "cooking-class",
    slug: "shared",
    title: { en: "Shared experience", it: "Esperienza condivisa" },
    badge: cookingBadge,
    text: cookText,
    image: "/experiences/cooking-class.png",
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
