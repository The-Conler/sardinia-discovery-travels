import type { SiteLang } from "../siteLang";

export type SeasonId = "winter" | "spring" | "summer" | "autumn";

type Copy = { name: string; place: string; month: string; season: string; description: string };

export type IslandEvent = {
  id: string;
  n: string;
  /** Months this event falls in, 1–12. Used only for the timeline dots and month filter. */
  months: number[];
  season: SeasonId;
  featured: boolean;
  /** A photo already in the repo that shows this event or its place. */
  image: string | null;
  en: Copy;
  it: Copy;
};

export const EVENTS: IslandEvent[] = [
  {
    id: "sa-sartiglia",
    n: "01",
    months: [2],
    season: "winter",
    featured: true,
    image: null,
    en: {
      name: "Sa Sartiglia",
      place: "Oristano",
      month: "February",
      season: "Winter",
      description: "Sa Sartiglia takes place in Oristano in February, during Carnival.",
    },
    it: {
      name: "Sa Sartiglia",
      place: "Oristano",
      month: "Febbraio",
      season: "Inverno",
      description: "La Sartiglia si svolge a Oristano a febbraio, durante il Carnevale.",
    },
  },
  {
    id: "sant-efisio",
    n: "02",
    months: [5],
    season: "spring",
    featured: false,
    image: null,
    en: {
      name: "Sant'Efisio",
      place: "Cagliari",
      month: "May",
      season: "Spring",
      description: "Sant'Efisio takes place in Cagliari in May.",
    },
    it: {
      name: "Sant'Efisio",
      place: "Cagliari",
      month: "Maggio",
      season: "Primavera",
      description: "Sant'Efisio si svolge a Cagliari a maggio.",
    },
  },
  {
    id: "mamoiada",
    n: "03",
    months: [1, 2],
    season: "winter",
    featured: false,
    image: "/pacchetti/carnevale-mamoiada.webp",
    en: {
      name: "Carnival of Mamoiada",
      place: "Mamoiada",
      month: "January–February",
      season: "Winter",
      description: "The Carnival of Mamoiada takes place in Mamoiada in January and February.",
    },
    it: {
      name: "Carnevale di Mamoiada",
      place: "Mamoiada",
      month: "Gennaio–febbraio",
      season: "Inverno",
      description: "Il Carnevale di Mamoiada si svolge a Mamoiada a gennaio e febbraio.",
    },
  },
  {
    id: "candelieri",
    n: "04",
    months: [8],
    season: "summer",
    featured: false,
    image: "/about/gruppo-folk.webp",
    en: {
      name: "Faradda dei Candelieri",
      place: "Sassari",
      month: "August",
      season: "Summer",
      description: "The Faradda dei Candelieri takes place in Sassari in August.",
    },
    it: {
      name: "Faradda dei Candelieri",
      place: "Sassari",
      month: "Agosto",
      season: "Estate",
      description: "La Faradda dei Candelieri si svolge a Sassari ad agosto.",
    },
  },
  {
    id: "autunno-barbagia",
    n: "05",
    months: [9, 10, 11, 12],
    season: "autumn",
    featured: false,
    image: "/off-road/area-barbagia.webp",
    en: {
      name: "Autunno in Barbagia",
      place: "Barbagia",
      month: "September–December",
      season: "Autumn",
      description: "Autunno in Barbagia takes place in Barbagia from September to December.",
    },
    it: {
      name: "Autunno in Barbagia",
      place: "Barbagia",
      month: "Settembre–dicembre",
      season: "Autunno",
      description: "Autunno in Barbagia si svolge in Barbagia da settembre a dicembre.",
    },
  },
  {
    id: "cavalcata",
    n: "06",
    months: [5],
    season: "spring",
    featured: false,
    image: null,
    en: {
      name: "Cavalcata Sarda",
      place: "Sassari",
      month: "May",
      season: "Spring",
      description: "The Cavalcata Sarda takes place in Sassari in May.",
    },
    it: {
      name: "Cavalcata Sarda",
      place: "Sassari",
      month: "Maggio",
      season: "Primavera",
      description: "La Cavalcata Sarda si svolge a Sassari a maggio.",
    },
  },
  {
    id: "tempio",
    n: "07",
    months: [2],
    season: "winter",
    featured: false,
    image: null,
    en: {
      name: "Carnival of Tempio",
      place: "Tempio Pausania",
      month: "February",
      season: "Winter",
      description: "The Carnival of Tempio takes place in Tempio Pausania in February.",
    },
    it: {
      name: "Carnevale di Tempio",
      place: "Tempio Pausania",
      month: "Febbraio",
      season: "Inverno",
      description: "Il Carnevale di Tempio si svolge a Tempio Pausania a febbraio.",
    },
  },
  {
    id: "time-in-jazz",
    n: "08",
    months: [8],
    season: "summer",
    featured: true,
    image: null,
    en: {
      name: "Time in Jazz",
      place: "Berchidda",
      month: "August",
      season: "Summer",
      description: "Time in Jazz takes place in Berchidda in August.",
    },
    it: {
      name: "Time in Jazz",
      place: "Berchidda",
      month: "Agosto",
      season: "Estate",
      description: "Time in Jazz si svolge a Berchidda ad agosto.",
    },
  },
  {
    id: "redentore",
    n: "09",
    months: [8],
    season: "summer",
    featured: false,
    image: null,
    en: {
      name: "Sagra del Redentore",
      place: "Nuoro",
      month: "August",
      season: "Summer",
      description: "The Sagra del Redentore takes place in Nuoro in August.",
    },
    it: {
      name: "Sagra del Redentore",
      place: "Nuoro",
      month: "Agosto",
      season: "Estate",
      description: "La Sagra del Redentore si svolge a Nuoro ad agosto.",
    },
  },
  {
    id: "san-simplicio",
    n: "10",
    months: [5],
    season: "spring",
    featured: false,
    image: null,
    en: {
      name: "Festa di San Simplicio",
      place: "Olbia",
      month: "May",
      season: "Spring",
      description: "The Festa di San Simplicio takes place in Olbia in May.",
    },
    it: {
      name: "Festa di San Simplicio",
      place: "Olbia",
      month: "Maggio",
      season: "Primavera",
      description: "La Festa di San Simplicio si svolge a Olbia a maggio.",
    },
  },
];

export const HERO_IMAGE = "/pacchetti/carnevale-mamoiada.webp";

export const UI: Record<SiteLang, {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: [string, string];
  description: string;
  cta: string;
  collectionEyebrow: string;
  collectionTitle: string;
  all: string;
  seasons: Record<SeasonId, string>;
  count: (n: number) => string;
  yearSpan: string;
  calendarEyebrow: string;
  calendarTitle: string;
  months: string[];
  clearMonth: string;
  empty: string;
  photo: string;
  location: string;
  month: string;
  season: string;
  ask: string;
  howEyebrow: string;
  howTitleBefore: string;
  howTitleAccent: string;
  howDescription: string;
  steps: { n: string; title: string; line: string }[];
  plan: string;
}> = {
  en: {
    metaTitle: "Top 10 Events in Sardinia | Sardinia Discovery Travels",
    metaDescription: "Ten events in Sardinia, from Carnival to summer festivals, with the month and the place.",
    eyebrow: "The island, beyond the landscape",
    title: ["10 events worth", "travelling for"],
    description: "Discover the traditions, celebrations and moments that bring Sardinia to life.",
    cta: "Explore events",
    collectionEyebrow: "The annual collection",
    collectionTitle: "An island worth celebrating.",
    all: "All events",
    seasons: { winter: "Winter", spring: "Spring", summer: "Summer", autumn: "Autumn" },
    count: (n) => `${n} selected event${n === 1 ? "" : "s"}`,
    yearSpan: "January — December",
    calendarEyebrow: "Find your moment",
    calendarTitle: "Every season has a story.",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    clearMonth: "Show every month",
    empty: "No events match this selection.",
    photo: "Photo coming soon",
    location: "Location",
    month: "Month",
    season: "Season",
    ask: "Ask about this",
    howEyebrow: "Make it part of your journey",
    howTitleBefore: "Don't just visit.",
    howTitleAccent: "Be part of it.",
    howDescription: "We can build your Sardinian journey around the events you want to experience.",
    steps: [
      { n: "01", title: "Choose your event", line: "Tell us which celebration you want to experience." },
      { n: "02", title: "Plan", line: "We organise your stay and itinerary around your chosen event." },
      { n: "03", title: "Experience", line: "Discover Sardinia from within." },
    ],
    plan: "Plan your experience",
  },
  it: {
    metaTitle: "Top 10 eventi in Sardegna | Sardinia Discovery Travels",
    metaDescription: "Dieci eventi in Sardegna, dal Carnevale alle feste d'estate, con il mese e il luogo.",
    eyebrow: "L'isola, oltre il paesaggio",
    title: ["10 eventi per cui vale", "la pena viaggiare"],
    description: "Scopri le tradizioni, le feste e i momenti che danno vita alla Sardegna.",
    cta: "Esplora gli eventi",
    collectionEyebrow: "La collezione dell'anno",
    collectionTitle: "Un'isola da festeggiare.",
    all: "Tutti gli eventi",
    seasons: { winter: "Inverno", spring: "Primavera", summer: "Estate", autumn: "Autunno" },
    count: (n) => `${n} ${n === 1 ? "evento selezionato" : "eventi selezionati"}`,
    yearSpan: "Gennaio — Dicembre",
    calendarEyebrow: "Trova il tuo momento",
    calendarTitle: "Ogni stagione ha una storia.",
    months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
    clearMonth: "Mostra tutti i mesi",
    empty: "Nessun evento corrisponde a questa selezione.",
    photo: "Foto in arrivo",
    location: "Luogo",
    month: "Mese",
    season: "Stagione",
    ask: "Chiedi di questo",
    howEyebrow: "Rendilo parte del tuo viaggio",
    howTitleBefore: "Non limitarti a visitare.",
    howTitleAccent: "Fanne parte.",
    howDescription: "Possiamo costruire il tuo viaggio in Sardegna intorno agli eventi che vuoi vivere.",
    steps: [
      { n: "01", title: "Scegli il tuo evento", line: "Dicci quale festa vuoi vivere." },
      { n: "02", title: "Pianifica", line: "Organizziamo il soggiorno e l'itinerario intorno all'evento che hai scelto." },
      { n: "03", title: "Vivi", line: "Scopri la Sardegna da dentro." },
    ],
    plan: "Pianifica la tua esperienza",
  },
};
