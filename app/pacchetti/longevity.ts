
import type { SamplePackage } from "./packages";
import { LONGEVITY_CARD, LONGEVITY_PHOTOS, longevitySrc } from "./longevityPhotos";

const DAYS_A_EN = [
  { title: "Day 1: Welcome to the Blue Zone", text: "Arrival and welcome in the Santa Barbara forest, at a peaceful mountain retreat nestled in the Santa Barbara forest. A welcome aperitivo follows, then a project presentation and an introduction to the four pillars of longevity with a researcher. The day closes with a traditional dinner of local produce." },
  { title: "Day 2: Forest, herbs and wellness", text: "A morning guided walk in the Santa Barbara forest among ancient oaks, strawberry trees and Mediterranean scrub, with storytelling on natural movement, environment and longevity. A medicinal herbs workshop follows, identifying local aromatic and traditional plants. In the afternoon, an herbal tea and infusion blending workshop, free time in the SPA with optional wellness treatments, and dinner at the retreat." },
  { title: "Day 3: Flavours and traditions of longevity", text: "A morning meeting with local farmers and shepherds to learn about agricultural produce and pastoral traditions, then an Ogliastra culurgiones hands-on pasta workshop. In the afternoon, a traditional bread-making workshop preparing pane pistoccu in the historic wood-fired ovens, and a guided tour of artworks by Sardinian artists on site. In the evening, a traditional dinner and a Sardinian music night with canto a tenore and island stories." },
  { title: "Day 4: Farewell to Sardinia", text: "Breakfast, a final wellness moment tasting an herbal tea blended during the stay, and the departure transfer." },
];

const DAYS_A_IT = [
  { title: "Giorno 1: Benvenuti nella Blue Zone", text: "Arrivo e accoglienza nel bosco di Santa Barbara, in una struttura immersa nel bosco di Santa Barbara. Segue un aperitivo di benvenuto, poi la presentazione del progetto e l'introduzione ai quattro pilastri della longevità con un ricercatore. La giornata si chiude con una cena tradizionale a base di prodotti locali." },
  { title: "Giorno 2: Bosco, erbe e benessere", text: "Al mattino, camminata guidata nel bosco di Santa Barbara tra querce antiche, corbezzoli e macchia mediterranea, con racconti sul movimento naturale, l'ambiente e la longevità. Segue un laboratorio sulle erbe officinali, per riconoscere piante aromatiche e tradizionali del territorio. Nel pomeriggio, laboratorio di miscelazione di tisane e infusi, tempo libero in SPA con trattamenti benessere facoltativi, e cena in struttura." },
  { title: "Giorno 3: Sapori e tradizioni della longevità", text: "Al mattino, incontro con agricoltori e pastori locali per conoscere i prodotti agricoli e le tradizioni pastorali, poi laboratorio pratico di culurgiones ogliastrini. Nel pomeriggio, laboratorio di panificazione per preparare il pane pistoccu nei forni storici a legna, e visita guidata alle opere di artisti sardi in struttura. In serata, cena tradizionale e notte di musica sarda con canto a tenore e racconti dell'isola." },
  { title: "Giorno 4: Arrivederci alla Sardegna", text: "Colazione, un ultimo momento di benessere con una tisana miscelata durante il soggiorno, e trasferimento di partenza." },
];

const DAYS_B_EN = [
  ...DAYS_A_EN.slice(0, 3),
  { title: "Day 4: The Gennargentu and ancient shepherd trails", text: "A morning transfer to the Gennargentu, then a guided nature and pastoral hike across trails, pastures, forests and ancient sheepfolds, learning about shepherds' daily life and natural mountain movement, with a scenic stop immersed in nature. In the afternoon, immersion in pastoral tradition with an optional lunch or tasting at a local sheepfold or farm, then return to the retreat for free time and SPA relaxation, and a convivial dinner." },
  { title: "Day 5: Farewell to the Blue Zone", text: "Breakfast, departure preparation and the airport transfer." },
];

const DAYS_B_IT = [
  ...DAYS_A_IT.slice(0, 3),
  { title: "Giorno 4: Il Gennargentu e le antiche vie dei pastori", text: "Al mattino, trasferimento sul Gennargentu e camminata guidata tra sentieri, pascoli, boschi e antichi ovili, per conoscere la vita quotidiana dei pastori e il movimento naturale in montagna, con una sosta panoramica immersa nella natura. Nel pomeriggio, immersione nella tradizione pastorale con pranzo o degustazione facoltativi in un ovile o in un'azienda locale, poi rientro in struttura per tempo libero e relax in SPA, e cena conviviale." },
  { title: "Giorno 5: Arrivederci alla Blue Zone", text: "Colazione, preparazione alla partenza e trasferimento in aeroporto." },
];

const DAYS_C_EN = [
  { title: "Day 1: The pleasure of arriving", text: "Arrival and welcome in the Santa Barbara forest, at a peaceful mountain retreat nestled in the Santa Barbara forest. Settle in and enjoy the quiet of nature, then a welcome aperitivo and a presentation of the journey. The evening closes with a welcome dinner of local flavours." },
  { title: "Day 2: The forest teaches you to slow down", text: "A guided walk in the Santa Barbara forest among ancient oaks and strawberry trees, with a reflection on daily movement, environment and longevity. The afternoon is free for rest, SPA and wellness treatments, followed by dinner at the retreat." },
  { title: "Day 3: Herb wisdom and wellness rituals", text: "A workshop to identify medicinal and aromatic herbs, then herbal tea and infusion blending. Unhurried time to enjoy the grounds and the SPA, with an herbal tea tasting and a shared moment." },
  { title: "Day 4: Hands, earth and flavours of home", text: "A meeting with local farmers and shepherds, then an Ogliastra culurgiones workshop. In the afternoon, traditional pane pistoccu baking in the historic ovens, and a convivial traditional dinner." },
  { title: "Day 5: The Gennargentu and shepherd trails", text: "A guided excursion in the Gennargentu through trails, pastures, forests and ancient sheepfolds, with stories of pastoral life and natural movement. A scenic stop and an optional lunch or tasting at a local sheepfold or farm, then return to the retreat and a relaxing evening." },
  { title: "Day 6: The culture of conviviality", text: "An unhurried free morning for rest, nature or SPA wellness. A guided visit to artworks by Sardinian artists on site, then an encounter with island culture, stories, traditional music and, when available, canto a tenore. The day closes with a typical farewell dinner and a convivial evening." },
  { title: "Day 7: Taking time home with you", text: "Breakfast and a final quiet moment in nature, then farewell to the Blue Zone and the departure transfer." },
];

const DAYS_C_IT = [
  { title: "Giorno 1: Il piacere di arrivare", text: "Arrivo e accoglienza nel bosco di Santa Barbara, in una struttura immersa nel bosco di Santa Barbara. Sistemazione e quiete della natura, poi aperitivo di benvenuto e presentazione del viaggio. La sera si chiude con una cena di benvenuto dai sapori locali." },
  { title: "Giorno 2: Il bosco insegna a rallentare", text: "Camminata guidata nel bosco di Santa Barbara tra querce antiche e corbezzoli, con una riflessione sul movimento quotidiano, l'ambiente e la longevità. Pomeriggio libero per riposo, SPA e trattamenti benessere, poi cena in struttura." },
  { title: "Giorno 3: Sapienza delle erbe e riti di benessere", text: "Laboratorio per riconoscere erbe officinali e aromatiche, poi miscelazione di tisane e infusi. Tempo senza fretta per godere degli spazi e della SPA, con degustazione di tisane e un momento condiviso." },
  { title: "Giorno 4: Mani, terra e sapori di casa", text: "Incontro con agricoltori e pastori locali, poi laboratorio di culurgiones ogliastrini. Nel pomeriggio, cottura tradizionale del pane pistoccu nei forni storici, e cena tradizionale conviviale." },
  { title: "Giorno 5: Il Gennargentu e le vie dei pastori", text: "Escursione guidata sul Gennargentu tra sentieri, pascoli, boschi e antichi ovili, con racconti di vita pastorale e movimento naturale. Sosta panoramica e pranzo o degustazione facoltativi in un ovile o in un'azienda locale, poi rientro in struttura e serata di riposo." },
  { title: "Giorno 6: La cultura della convivialità", text: "Mattina libera, senza fretta, per riposo, natura o benessere in SPA. Visita guidata alle opere di artisti sardi in struttura, poi incontro con la cultura dell'isola, racconti, musica tradizionale e, quando disponibile, canto a tenore. La giornata si chiude con una cena tipica di saluto e una serata conviviale." },
  { title: "Giorno 7: Portare il tempo con sé", text: "Colazione e un ultimo momento di quiete nella natura, poi saluto alla Blue Zone e trasferimento di partenza." },
];

export const LONGEVITY_PACKAGE: SamplePackage = {
  example: false,
  slug: "longevity-in-sardinia",
  theme: "natura",
  zone: "interno",
  days: 7,
  nights: 6,
  priceFrom: null,
  images: [
    longevitySrc(LONGEVITY_CARD.filename),
    ...LONGEVITY_PHOTOS.filter((photo) => photo.filename !== LONGEVITY_CARD.filename).map((photo) => longevitySrc(photo.filename)),
  ],
  dates: [],
  stay: { en: "4, 5 or 7 days", it: "4, 5 o 7 giorni" },
  fare: { en: "Request tailored quote", it: "Su richiesta" },
  place: { en: "Ogliastra · Villagrande Strisaili", it: "Ogliastra · Villagrande Strisaili" },
  options: [
    {
      id: "4",
      days: 4,
      nights: 3,
      name: { en: "4 days / 3 nights: The essence of Villagrande longevity", it: "4 giorni / 3 notti: L'essenza della longevità di Villagrande" },
      en: DAYS_A_EN,
      it: DAYS_A_IT,
    },
    {
      id: "5",
      days: 5,
      nights: 4,
      name: { en: "5 days / 4 nights: Longevity between forests, mountains and ancient shepherd trails", it: "5 giorni / 4 notti: La longevità tra boschi, montagne e antiche vie dei pastori" },
      en: DAYS_B_EN,
      it: DAYS_B_IT,
    },
    {
      id: "7",
      days: 7,
      nights: 6,
      name: { en: "7 days / 6 nights: The time of longevity, living the Blue Zone unhurried", it: "7 giorni / 6 notti: Il tempo della longevità, vivere la Blue Zone senza fretta" },
      en: DAYS_C_EN,
      it: DAYS_C_IT,
    },
  ],
  en: {
    title: "Longevity in Sardinia: A Journey into the Heart of the Blue Zone",
    intro: "An immersive stay in Villagrande Strisaili, nestled in the Santa Barbara forest, exploring nature, local herbs, traditional bread and culurgiones, shepherd trails in the Gennargentu, and the unhurried rhythm of Sardinian longevity.",
    themes: "Nature · Wellness · Traditions · Culture · Gastronomy",
    overview: "In the heart of Ogliastra, in Villagrande Strisaili, one of the iconic villages of Sardinian longevity, this immersive journey invites you to slow down, reconnect with nature in the Santa Barbara forest, meet local farmers and shepherds, and discover the daily movement, genuine food, conviviality, and human bonds behind the Blue Zone lifestyle.",
    quote: "We don't simply invite you to discover the secret of longevity. We invite you to get to know a land that has learned to give value to time, to people, and to life.",
    highlights: [
      "Encounters with longevity experts",
      "Medicinal herbs and herbal tea workshops",
      "Gastronomic and bread-making workshops",
      "Sardinian folk music and culture",
      "Art and cultural visits",
      "SPA, massages and wellness in nature",
      "Meetings with the local community",
    ],
    note: "All programs are customizable based on season, group composition, weather conditions and participants' fitness level.",
    days: DAYS_A_EN,
    included: [
      "Stay at a peaceful mountain retreat nestled in the Santa Barbara forest",
      "The walks, workshops, meetings and dinners named in the chosen program",
      "Welcome aperitivo and the longevity presentation with a researcher",
    ],
    excluded: [
      "Flights",
      "Meals not named in the chosen program",
      "Optional SPA treatments and extra activities",
    ],
  },
  it: {
    title: "Longevità in Sardegna: un viaggio nel cuore della Blue Zone",
    intro: "Un soggiorno immersivo a Villagrande Strisaili, nel bosco di Santa Barbara, tra natura, erbe officinali, pane pistoccu, culurgiones, antiche vie dei pastori nel Gennargentu e il ritmo lento della longevità sarda.",
    themes: "Natura · Benessere · Tradizioni · Cultura · Gastronomia",
    overview: "Nel cuore dell'Ogliastra, a Villagrande Strisaili, uno dei paesi simbolo della longevità sarda, questo viaggio immersivo invita a rallentare, a ritrovare il contatto con la natura nel bosco di Santa Barbara, a incontrare agricoltori e pastori locali e a scoprire il movimento quotidiano, il cibo genuino, la convivialità e i legami umani dello stile di vita della Blue Zone.",
    quote: "Non vi invitiamo semplicemente a scoprire il segreto della longevità. Vi invitiamo a conoscere una terra che ha imparato a dare valore al tempo, alle persone e alla vita.",
    highlights: [
      "Incontri con esperti di longevità",
      "Laboratori di erbe officinali e tisane",
      "Laboratori gastronomici e di panificazione",
      "Musica e cultura popolare sarda",
      "Visite d'arte e di cultura",
      "SPA, massaggi e benessere nella natura",
      "Incontri con la comunità locale",
    ],
    note: "Tutti i programmi sono personalizzabili in base alla stagione, alla composizione del gruppo, alle condizioni meteo e al livello di forma dei partecipanti.",
    days: DAYS_A_IT,
    included: [
      "Soggiorno in una struttura immersa nel bosco di Santa Barbara",
      "Le camminate, i laboratori, gli incontri e le cene indicati nel programma scelto",
      "Aperitivo di benvenuto e presentazione della longevità con un ricercatore",
    ],
    excluded: [
      "Voli",
      "Pasti non indicati nel programma scelto",
      "Trattamenti SPA facoltativi e attività extra",
    ],
  },
};
