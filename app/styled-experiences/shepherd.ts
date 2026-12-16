import type { StyledCard } from "./data";
import { cowbellCard } from "./cowbell";
import { ederaShepherd } from "./edera";

const badge = { en: "Experience", it: "Esperienza" };
const place = { en: "Torpè", it: "Torpè" };
const people = { en: "Minimum 4", it: "Minimo 4" };
const bring = [
  { en: "Casual clothing", it: "Abbigliamento casual" },
  { en: "Comfortable shoes", it: "Scarpe comode" },
  { en: "Cap", it: "Cappellino" },
  { en: "Sunscreen", it: "Crema solare" },
];
const excluded = [
  { en: "Accident insurance, optional, with a supplement to request when booking", it: "Assicurazione infortunio, facoltativa e con supplemento da richiedere all’atto della prenotazione" },
  { en: "Dogs are not admitted", it: "Cani non ammessi" },
];
const onRequest = [
  { en: "Vegetarian, vegan or gluten-free products", it: "Prodotti vegetariani, vegani o senza glutine" },
];
const notes = [
  { en: "The guide may cancel or change the excursion according to the weather.", it: "La guida si riserva di annullare e/o modificare l’escursione in base alle condizioni meteorologiche." },
  { en: "The environmental hiking guide can adapt to you: individuals, couples, families, children, older people, people with reduced mobility and disabled people. On request the experience can be customised or made exclusive.", it: "La Guida Ambientale Escursionistica può adattarsi alle vostre esigenze: singoli, coppie, famiglie, bambini, anziani, persone con mobilità ridotta e disabili. Su richiesta è possibile personalizzare l’esperienza o richiedere l’esclusiva." },
  { en: "The experiences are eco-sustainable, for individuals and small groups.", it: "Le esperienze sono eco-sostenibili, per individuali e piccoli gruppi." },
  { en: "They are led by professionals registered in the relevant regional register. Ask to see the professional card, and be wary of unauthorised guides.", it: "Sono guidate da professionisti iscritti al rispettivo Registro Regionale. Si consiglia di diffidare dalle guide non autorizzate e di richiedere visione del tesserino professionale." },
];

export const SHEPHERD: StyledCard[] = [
  {
    group: "shepherd-experiences",
    slug: "apericapra",
    title: { en: "Apericapra", it: "Apericapra" },
    badge,
    text: {
      en: "An experience to remember on the farm, with the animals. Sofia, the goat mascot, takes you to discover the flora and fauna of the Sardinian countryside, and back into the real work of the shepherd in Sardinia, the games and the old traditions. After a short walk with the goats, and feeding them, you can taste local zero-kilometre products in an outdoor place of calm, 15 minutes by car from the sea.",
      it: "Un’esperienza da ricordare in fattoria, in compagnia degli animali. Sofia, la capretta mascotte, accompagna alla scoperta della flora e della fauna della campagna sarda, e fa fare un tuffo nel passato raccontando il vero lavoro del pastore in Sardegna, i giochi e le tradizioni antiche. Dopo una breve passeggiata con le caprette e aver dato loro da mangiare, è possibile degustare i prodotti locali a km zero in un’oasi di relax all’aria aperta, a soli 15 minuti di auto dal mare.",
    },
    image: "/shepherd-experiences/goats.webp",
    gallery: [
      "/shepherd-experiences/goats.webp",
      "/shepherd-experiences/goats-2.webp",
      "/shepherd-experiences/barn.webp",
      "/shepherd-experiences/games.webp",
      "/shepherd-experiences/tasting.webp",
    ],
    duration: { en: "2 hours", it: "2 ore" },
    people,
    place,
    when: { en: "All year. Morning, around 09:00", it: "Tutto l’anno. Mattino, ore 09:00 circa" },
    blocks: [
      {
        title: { en: "The experience", it: "L’esperienza" },
        lines: [
          { en: "Difficulty: T - Tourist, F - Family friendly, D - Disabled.", it: "Difficoltà: T - Turista, F - Family friendly, D - Disabili." },
          { en: "About 2 hours, in the morning at around 09:00, on the farm in Torpè.", it: "Circa 2 ore, al mattino verso le 09:00, in fattoria a Torpè." },
          { en: "A short walk with the goats, then feeding them, and a visit to the animal farm.", it: "Una breve passeggiata con le caprette, poi da mangiare per loro, e la visita alla fattoria degli animali." },
          { en: "Sofia, the goat mascot, tells the real work of the shepherd in Sardinia, the games and the old traditions.", it: "Sofia, la capretta mascotte, racconta il vero lavoro del pastore in Sardegna, i giochi e le tradizioni antiche." },
          { en: "Tasting of local zero-kilometre products outdoors, 15 minutes by car from the sea.", it: "Degustazione di prodotti locali a km zero all’aria aperta, a 15 minuti di auto dal mare." },
        ],
      },
      {
        title: { en: "What's included", it: "Cosa include" },
        lines: [
          { en: "An environmental hiking guide and the shepherd", it: "Accompagnamento di una Guida Ambientale Escursionistica e del pastore" },
          { en: "A walk with the goats and a visit to the animal farm", it: "Passeggiata con le caprette e visita alla fattoria degli animali" },
          { en: "Aperitif tasting of typical zero-kilometre products, with drinks (water and wine)", it: "Aperitivo con degustazione di prodotti tipici a km zero, con bevande (acqua e vino)" },
        ],
      },
      { title: { en: "Not included", it: "Cosa non include" }, lines: excluded },
      { title: { en: "What to bring", it: "Attrezzatura e abbigliamento" }, lines: bring },
      { title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" }, lines: onRequest },
      { title: { en: "Good to know", it: "Da sapere" }, lines: notes },
    ],
  },
  {
    group: "shepherd-experiences",
    slug: "esperienza-del-pastore",
    title: { en: "The shepherd's experience", it: "Esperienza del pastore" },
    badge,
    text: {
      en: "This experience takes you into the soul of Sardinia and its agro-pastoral life. On the farm you meet the animals, watch the milking or the making of cheese and ricotta by traditional methods, on request and with a minimum number of participants, and taste a full dinner of the shepherd's products. The shepherd and an environmental hiking guide are with you for the whole experience.",
      it: "Questa esperienza fa immergere nell’anima della Sardegna e della sua vita agropastorale. In fattoria si conoscono i vari animali, si ammira dal vivo la mungitura o la produzione del formaggio e della ricotta con metodi tradizionali, su richiesta e con un numero minimo di partecipanti, e si degusta una cena completa a base dei prodotti del pastore. Per tutta l’esperienza si è accompagnati dal pastore e da una Guida Ambientale Escursionistica.",
    },
    image: "/shepherd-experiences/cheese.webp",
    gallery: ["/shepherd-experiences/cheese.webp", "/shepherd-experiences/dinner.webp"],
    duration: { en: "3 hours", it: "3 ore" },
    people,
    place,
    when: { en: "All year. From 19:30", it: "Tutto l’anno. Dalle 19:30" },
    blocks: [
      {
        title: { en: "The experience", it: "L’esperienza" },
        lines: [
          { en: "Difficulty: T - Tourist, F - Family friendly, D - Disabled.", it: "Difficoltà: T - Turista, F - Family friendly, D - Disabili." },
          { en: "About 3 hours, from 19:30, on the farm in Torpè.", it: "Circa 3 ore, dalle 19:30, in fattoria a Torpè." },
          { en: "Visit the animal farm.", it: "Visita alla fattoria degli animali." },
          { en: "Watch the milking, or the making of cheese and ricotta by traditional methods, on request and with a minimum number of participants.", it: "Si ammira dal vivo la mungitura o la produzione del formaggio e della ricotta con metodi tradizionali, su richiesta e con un numero minimo di partecipanti." },
          { en: "A full dinner of the shepherd's products.", it: "Cena completa a base dei prodotti del pastore." },
          { en: "The shepherd and the guide tell Sardinia from an unusual point of view, away from the usual clichés.", it: "Il pastore e la guida raccontano la Sardegna da un punto di vista inedito e lontano dai luoghi comuni." },
        ],
      },
      {
        title: { en: "What's included", it: "Cosa include" },
        lines: [
          { en: "An environmental hiking guide and the shepherd", it: "Accompagnamento di una Guida Ambientale Escursionistica e del pastore" },
          { en: "Visit to the animal farm", it: "Visita alla fattoria degli animali" },
          { en: "Milking and cheese-making demonstration", it: "Dimostrazione di mungitura e caseificazione" },
          { en: "Full dinner of typical zero-kilometre products, with drinks (water and wine)", it: "Cena completa a base di prodotti tipici a km zero, con bevande (acqua e vino)" },
        ],
      },
      { title: { en: "Not included", it: "Cosa non include" }, lines: excluded },
      { title: { en: "What to bring", it: "Attrezzatura e abbigliamento" }, lines: bring },
      { title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" }, lines: onRequest },
      { title: { en: "Good to know", it: "Da sapere" }, lines: notes },
    ],
  },
  {
    group: "shepherd-experiences",
    slug: "seulo-farm-tour",
    title: { en: "Seulo farm tour with tasting of local products", it: "Seulo: tour dell’azienda agricola con degustazione di prodotti tipici" },
    badge,
    text: {
      en: "Discover rural life with an authentic experience on a farm in Seulo, in the heart of Barbagia. Surrounded by unspoilt landscapes, you walk through the sheepfold, meet friendly sheep, goats, piglets and hens, and see where the island’s most genuine flavours come from. With the owners, it is a genuine, engaging experience: you hear stories of rural life, learn traditional farming techniques, and discover how each product takes shape with passion and originality. The visit ends with a tasting of typical local products such as artisan salami, pane carasau and local wine. A journey through flavours and culture in the heart of Sardinia.",
      it: "Scopri la vita rurale con un’esperienza autentica in una fattoria a Seulo, nel cuore della Barbagia. Circondato da paesaggi incontaminati, camminerai nell’ovile, incontrerai pecore, capre, maialini e galline amichevoli e osserverai da dove provengono i sapori più genuini dell’isola. Accompagnato dai proprietari, vivrai un’esperienza vera e coinvolgente: ascolterai storie di vita rurale, imparerai le tecniche agricole tradizionali e scoprirai come ogni prodotto prende forma con passione e originalità. La visita si conclude con una degustazione di prodotti tipici locali come salame artigianale, pane carasau e vino locale. Un viaggio tra sapori e cultura nel cuore della Sardegna.",
    },
    image: "/shepherd-experiences/farm-tour.webp",
    gallery: ["/shepherd-experiences/farm-tour.webp"],
    place: { en: "Taccu, Seulo", it: "Taccu, Seulo" },
    blocks: [
      {
        title: { en: "The visit", it: "La visita" },
        lines: [
          { en: "Rural life at a farm stay in Seulo, in Barbagia.", it: "La vita rurale in un agriturismo a Seulo, in Barbagia." },
          { en: "A visit to a local farm in the heart of Barbagia.", it: "Una visita in un’azienda agricola locale, nel cuore della Barbagia." },
          { en: "Meet sheep, goats, piglets and hens in their natural habitat.", it: "Incontro con pecore, capre, maialini e galline nel loro habitat naturale." },
          { en: "Traditional farming techniques, with the owners of the farm.", it: "Le tecniche agricole tradizionali, dai proprietari dell’azienda agricola." },
          { en: "A tasting of local products such as artisan cured meats and cheeses.", it: "Una degustazione di prodotti locali come salumi artigianali e formaggi." },
        ],
      },
      {
        title: { en: "Programme", it: "Programma" },
        lines: [
          { en: "A visit to the farm, and themed workshops on the farm’s production.", it: "Visita alla fattoria e laboratori tematici sulle attività produttive dell’azienda agricola." },
          { en: "A taste of the typical products.", it: "Assaggio dei prodotti tipici." },
        ],
      },
      {
        title: { en: "Tasting", it: "Degustazione" },
        lines: [
          { en: "A board of cheeses of different ages, and other local products.", it: "Tagliere con formaggi di varie stagionature e altri prodotti locali." },
        ],
      },
      {
        title: { en: "What's included", it: "Cosa è incluso" },
        lines: [
          { en: "Visit to the farm", it: "Visita dell’azienda agricola" },
          { en: "Tasting", it: "Degustazione" },
        ],
      },
      {
        title: { en: "What to bring", it: "Porta con te" },
        lines: [
          { en: "Water", it: "Acqua" },
          { en: "Clothing suited to the weather", it: "Abbigliamento adeguato al clima" },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "Meeting point: Taccu, 08030 Seulo.", it: "Punto di incontro: Taccu, 08030 Seulo." },
          { en: "Options for allergies, intolerances, or vegetarian and vegan choices, on request at the number on the booking voucher, at least 24 hours in advance.", it: "Sono disponibili opzioni per allergie, intolleranze o soluzioni vegetariane e vegane, su richiesta al numero indicato sul voucher di prenotazione, con almeno 24 ore di anticipo." },
          { en: "This experience is wheelchair accessible.", it: "Questa esperienza è accessibile in sedia a rotelle." },
        ],
      },
    ],
  },
  ...ederaShepherd,
  cowbellCard("shepherd-experiences"),
];
