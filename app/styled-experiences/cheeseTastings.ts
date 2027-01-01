import type { StyledCard } from "./data";

function shots(folder: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => `/food-and-wine/${folder}/${i + 1}.webp`);
}

const tasting: StyledCard["text"] = {
  en: "The tasting is a plate with all their cheeses, 8 or 9 depending on the season and availability, with jams made by them, garden vegetables and fruit, bread, a glass of wine and water.",
  it: "La degustazione è un piatto con tutti i loro formaggi, 8 o 9 a seconda della stagione e della disponibilità, con le loro marmellate, verdure dell’orto e frutta, pane, un bicchiere di vino e acqua.",
};

const shared: StyledCard["text"] = {
  en: "A shared tasting is also offered. Participants: 2 to 6 maximum. Duration: 2 hours, morning or afternoon. Sale price: 90 euro. It includes the tasting. It does not include a driver, lunch or a guide. A private experience can be booked, contact us.",
  it: "C’è anche una degustazione condivisa. Partecipanti: da 2 a 6 al massimo. Durata: 2 ore, mattina o pomeriggio. Prezzo di vendita: 90 euro. Include la degustazione. Non include autista, pranzo o guida. Si può prenotare un’esperienza privata, contattaci.",
};

function tastingCard(slug: string, place: StyledCard["place"], gallery: string[], title: StyledCard["title"]): StyledCard {
  return {
    group: "food-and-wine",
    slug,
    title,
    badge: { en: "Food and wine", it: "Cibo e vino" },
    text: tasting,
    image: gallery[0],
    gallery,
    duration: { en: "1 h 30", it: "1 h 30" },
    people: { en: "2–12", it: "2–12" },
    place,
    when: { en: "10:30, every day on booking", it: "10:30, ogni giorno su prenotazione" },
    blocks: [
      { title: { en: "The tasting", it: "La degustazione" }, lines: [tasting] },
      {
        title: { en: "Price and time", it: "Prezzo e orario" },
        lines: [{
          en: "43 euro per person. Participants 2 to 12. On booking, every day, at 10:30. Duration 1 hour 30.",
          it: "43 euro a persona. Partecipanti da 2 a 12. Su prenotazione, ogni giorno, alle 10:30. Durata 1 ora e 30.",
        }],
      },
      { title: { en: "Shared tasting", it: "Degustazione condivisa" }, lines: [shared] },
    ],
  };
}

export const cheeseTastings: StyledCard[] = [
  tastingCard(
    "cheese-tasting-porto-rotondo",
    { en: "Olbia (north), Porto Rotondo", it: "Olbia (nord), Porto Rotondo" },
    shots("porto-rotondo", 10),
    { en: "Cheese Tasting in Porto Rotondo", it: "Degustazione di formaggi a Porto Rotondo" },
  ),
  tastingCard(
    "cheese-tasting-gergei",
    { en: "Gergei", it: "Gergei" },
    shots("gergei", 13),
    { en: "Cheese Tasting in Gergei", it: "Degustazione di formaggi a Gergei" },
  ),
];
