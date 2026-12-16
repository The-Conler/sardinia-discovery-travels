import type { StyledCard } from "./data";

const badge = { en: "Kayak", it: "Kayak" };
const when = { en: "Spring, summer, autumn", it: "Primavera, estate, autunno" };
const bring = [
  { en: "Swimsuit", it: "Costume da bagno" },
  { en: "Hat", it: "Cappello" },
  { en: "Sunscreen", it: "Crema solare" },
  { en: "Towel", it: "Asciugamano" },
  { en: "Water", it: "Acqua" },
  { en: "Snack", it: "Snack" },
];
const included = [
  { en: "An environmental hiking guide", it: "Accompagnamento di una Guida Ambientale Escursionistica" },
  { en: "Kayak, paddle and life jacket rental", it: "Noleggio kayak, pagaia e giubbotto salvagente" },
];
const excluded = [
  { en: "Accident insurance, optional, with a supplement to request when booking", it: "Assicurazione infortunio, facoltativa e con supplemento da richiedere all’atto della prenotazione" },
  { en: "Food and drinks", it: "Cibi e bevande" },
];
const notes = [
  { en: "The guide may cancel or change the excursion according to the weather.", it: "La guida si riserva di annullare e/o modificare l’escursione in base alle condizioni meteorologiche." },
  { en: "The environmental hiking guide can adapt to you and choose the route for your ability: individuals, couples, families, children, older people, people with reduced mobility and disabled people. On request the excursion can be customised or made exclusive.", it: "La Guida Ambientale Escursionistica può adattarsi alle vostre esigenze e scegliere il percorso in base alle vostre capacità: singoli, coppie, famiglie, bambini, anziani, persone con mobilità ridotta e disabili. Su richiesta è possibile personalizzare l’escursione o richiedere l’esclusiva." },
  { en: "The excursions are eco-sustainable experiences for individuals and small groups.", it: "Le escursioni sono esperienze eco-sostenibili per individuali e piccoli gruppi." },
  { en: "The excursions are led by professionals registered in the relevant regional register. Ask to see the professional card, and be wary of unauthorised guides.", it: "Le escursioni sono guidate da professionisti iscritti al rispettivo Registro Regionale. Si consiglia di diffidare dalle guide non autorizzate e di richiedere visione del tesserino professionale." },
];

function trip(slug: string, title: StyledCard["title"], text: StyledCard["text"], gallery: string[], duration: StyledCard["duration"], people: StyledCard["people"], place: StyledCard["place"], extra: StyledCard["blocks"]): StyledCard {
  return {
    group: "kayak",
    slug,
    title,
    badge,
    text,
    image: gallery[0],
    gallery,
    duration,
    people,
    place,
    when,
    blocks: [
      ...extra,
      { title: { en: "What's included", it: "Cosa include" }, lines: included },
      { title: { en: "Not included", it: "Cosa non include" }, lines: excluded },
      { title: { en: "What to bring", it: "Attrezzatura e abbigliamento" }, lines: bring },
      { title: { en: "Good to know", it: "Da sapere" }, lines: notes },
    ],
  };
}

export const KAYAK: StyledCard[] = [
  trip(
    "parco-di-tepilora",
    { en: "Kayak Parco di Tepilora", it: "Kayak Parco di Tepilora" },
    {
      en: "An unforgettable kayak adventure in the Tepilora Park, Sardinia. Discover unspoiled nature paddling along the Rio Posada or Lago Maccheronis, surrounded by extraordinary flora and fauna. Suitable for everyone, this trip combines fun and breathtaking landscapes, led by an experienced environmental hiking guide. You do not need to know how to swim: choose the EASY route for a safe experience within everyone's reach.",
      it: "Vivi un’indimenticabile avventura in kayak nel Parco di Tepilora, Sardegna. Scopri la natura incontaminata navigando lungo il Rio Posada o il Lago Maccheronis, circondato da flora e fauna straordinarie. Ideale per tutti, questa escursione combina divertimento e paesaggi mozzafiato, guidati da una Guida Ambientale Escursionistica esperta. Non serve saper nuotare: scegli il percorso EASY e goditi un’esperienza sicura e alla portata di tutti.",
    },
    ["/kayak/tepilora-1.webp", "/kayak/tepilora-2.webp", "/kayak/tepilora-3.webp", "/kayak/tepilora-4.webp", "/kayak/tepilora-5.webp"],
    { en: "2 hours", it: "2 ore" },
    { en: "Minimum 2", it: "Minimo 2" },
    { en: "Posada or Torpè", it: "Posada o Torpè" },
    [
      {
        title: { en: "The trip", it: "L’escursione" },
        lines: [
          { en: "Kayaking", it: "Kayaking" },
          { en: "Difficulty: T - Tourist, FF - Family friendly", it: "Difficoltà: T - Turistica, FF - Family friendly" },
          { en: "2 hours: morning 08:30, afternoon 18:00", it: "2 ore: mattina h 08:30, pomeriggio h 18:00" },
          { en: "Departure from Posada or Torpè, along the Rio Posada or Lago Maccheronis", it: "Partenza da Posada o Torpè, lungo il Rio Posada o il Lago Maccheronis" },
        ],
      },
      {
        title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" },
        lines: [
          { en: "Pet friendly: dogs are admitted with dog sitting", it: "Pet friendly: i cani sono ammessi con servizio di dog sitting" },
          { en: "Off-road pickup, guaranteed with 4 people", it: "Pick-up in fuoristrada, servizio garantito con 4 persone" },
        ],
      },
    ],
  ),
  trip(
    "oasi-biderosa",
    { en: "Kayak Oasi Biderosa", it: "Kayak Oasi Biderosa" },
    {
      en: "Explore the crystal-clear waters of the Gulf of Orosei and the enchanting Oasi di Biderosa in Sardinia by kayak, and take in the unspoiled beauty of these breathtaking places. With experienced guides, we leave from a beach in the Gulf of Orosei and enter the quiet of the Oasi di Biderosa, with its white-sand beaches and a swim at the end of the trip. The experiences are for every ability level, for an authentic immersion in the wild nature of Sardinia.",
      it: "Esplora le acque cristalline del Golfo di Orosei e l’incantevole Oasi di Biderosa in Sardegna con un’escursione in kayak e immergiti nella bellezza incontaminata di questi luoghi mozzafiato. Con guide esperte, si parte da una spiaggia del golfo di Orosei e ci si immerge nella serenità dell’Oasi di Biderosa, con le sue spiagge di sabbia bianca e l’immancabile nuotata a fine escursione. Esperienze per tutti i livelli di abilità, per un’immersione autentica nella natura selvaggia della Sardegna.",
    },
    ["/kayak/biderosa-2.webp", "/kayak/biderosa-1.webp"],
    { en: "3 hours", it: "3 ore" },
    { en: "Minimum 6", it: "Minimo 6" },
    { en: "Orosei, province of Nuoro", it: "Orosei (Provincia di Nuoro)" },
    [
      {
        title: { en: "The trip", it: "L’escursione" },
        lines: [
          { en: "Difficulty: E - Hiker", it: "Difficoltà: E - Escursionista" },
          { en: "3 hours, with the time set according to wind and tide", it: "3 ore, orario da definire in base al vento e alla marea" },
          { en: "Departure from a beach in the Gulf of Orosei, then the Oasi di Biderosa, with a swim at the end", it: "Partenza da una spiaggia del golfo di Orosei, poi l’Oasi di Biderosa, con la nuotata a fine escursione" },
        ],
      },
      {
        title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" },
        lines: [
          { en: "Off-road pickup, guaranteed with 6 people", it: "Pick-up in fuoristrada, servizio garantito con 6 persone" },
        ],
      },
    ],
  ),
];
