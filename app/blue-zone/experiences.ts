import { ESCURSIONI, type StyledCard } from "../styled-experiences/data";
import { SHEPHERD } from "../styled-experiences/shepherd";

function bySlug(cards: StyledCard[], slug: string) {
  const card = cards.find((item) => item.slug === slug);
  if (!card) throw new Error(`Missing Blue Zone card ${slug}`);
  return card;
}

const buggy: StyledCard = {
  group: "escursioni",
  href: "/off-road/buggy-gennargentu",
  slug: "buggy-gennargentu",
  title: { en: "Buggy tour on the Gennargentu", it: "Tour in buggy sul Gennargentu" },
  badge: { en: "Buggy tour", it: "Tour in buggy" },
  text: {
    en: "A 4x4 buggy excursion for a small group of up to 4 people, through the Barbagia of Aritzo and Belvì, from the Gennargentu to the hills of Mandrolisai, among chestnut, holm-oak and cork woods. The ride to the plateau takes about 35 minutes. On the plateau at 1,400 metres there is a walk of about 30 minutes, then the return is by buggy on the opposite side, with a view of the Piana di Gesturi.",
    it: "Un’escursione in buggy 4x4 per un gruppo ristretto, al massimo 4 partecipanti, tra la Barbagia di Aritzo e quella di Belvì, dal massiccio del Gennargentu alle colline del Mandrolisai, tra boschi di castagni, lecci e querce da sughero. Il percorso in buggy fino all’altopiano dura circa 35 minuti. Sull’altopiano a 1.400 metri si prosegue a piedi per circa 30 minuti, poi si rientra in buggy sul lato opposto, con vista sulla Piana di Gesturi.",
  },
  image: "/off-road/buggy/mountain.jpg",
  people: { en: "Up to 4", it: "Fino a 4" },
  place: { en: "Aritzo and Belvì", it: "Aritzo e Belvì" },
  blocks: [],
};

export const BLUE_ZONE_EXPERIENCES: StyledCard[] = [
  bySlug(SHEPHERD, "seulo-farm-tour"),
  bySlug(ESCURSIONI, "ebike-belvi"),
  bySlug(ESCURSIONI, "horse-gennargentu"),
  bySlug(ESCURSIONI, "railway-trekking"),
  bySlug(SHEPHERD, "nelca-picnic"),
  bySlug(SHEPHERD, "nelca-lunch"),
  buggy,
  bySlug(SHEPHERD, "cowbell-making-tonara"),
];
