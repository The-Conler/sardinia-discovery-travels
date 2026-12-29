/**
 * EXAMPLE packages only.
 * Every trip in this file is sample content for the Pacchetti section.
 * Prices are invented. Replace this list with real trips before selling anything.
 * Add a package by appending one object: the listing and the detail page both read this array.
 */

export type ThemeId = "mare" | "natura" | "enogastronomia" | "cultura";
export type ZoneId = "nord" | "sud" | "est" | "ovest" | "interno";
export type DurationId = "short" | "mid" | "long";

export type PackageCopy = {
  title: string;
  intro: string;
  /** Extra lines that belong to this trip, shown as written. */
  notes?: string[];
  days: { title: string; text: string }[];
  included: string[];
  excluded: string[];
};

export type SamplePackage = {
  /** False for a real trip. Example trips keep the example badge. */
  example: boolean;
  slug: string;
  theme: ThemeId;
  /** Null when the trip is not one of the five areas. */
  zone: ZoneId | null;
  days: number;
  nights: number;
  /** Null when the fare is not published yet. */
  priceFrom: number | null;
  /** Local site images only. */
  images: string[];
  /** EXAMPLE date ranges. Not real departures. */
  dates: { it: string; en: string }[];
  it: PackageCopy;
  en: PackageCopy;
};

export const THEMES: { id: ThemeId; it: string; en: string }[] = [
  { id: "mare", it: "Mare", en: "Sea" },
  { id: "natura", it: "Natura", en: "Nature" },
  { id: "enogastronomia", it: "Enogastronomia", en: "Food and wine" },
  { id: "cultura", it: "Cultura", en: "Culture" },
];

export const ZONES: { id: ZoneId; it: string; en: string }[] = [
  { id: "nord", it: "Nord", en: "North" },
  { id: "sud", it: "Sud", en: "South" },
  { id: "est", it: "Est", en: "East" },
  { id: "ovest", it: "Ovest", en: "West" },
  { id: "interno", it: "Interno", en: "Inland" },
];

export const DURATIONS: { id: DurationId; it: string; en: string }[] = [
  { id: "short", it: "Fino a 3 notti", en: "Up to 3 nights" },
  { id: "mid", it: "4 o 5 notti", en: "4 or 5 nights" },
  { id: "long", it: "6 notti o più", en: "6 nights or more" },
];

export function durationBand(nights: number): DurationId {
  if (nights <= 3) return "short";
  if (nights <= 5) return "mid";
  return "long";
}

/** Thousands use a dot and cents a comma: 1.250,00 €. Example amounts only. */
export function formatEuro(amount: number) {
  const [whole, cents] = amount.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${grouped},${cents} €`;
}

/* EXAMPLE packages. None of these trips or prices are for sale. */
export const PACKAGES: SamplePackage[] = [
  {
    example: true,
    slug: "esempio-costa-smeralda",
    theme: "mare",
    zone: "nord",
    days: 5,
    nights: 4,
    priceFrom: 1250,
    images: [
      "/destinations/north/nd-costa-smeralda.webp",
      "/destinations/north/ns-yacht.webp",
      "/experiences/boat-tour.webp",
      "/locations/la-maddalena.webp",
    ],
    dates: [
      { it: "12–16 maggio 2027", en: "12–16 May 2027" },
      { it: "9–13 giugno 2027", en: "9–13 June 2027" },
    ],
    it: {
      title: "Quattro giorni in Costa Smeralda",
      intro: "Un viaggio di prova tra cale e isole. Programma e prezzo sono solo un esempio.",
      days: [
        { title: "Arrivo a Olbia", text: "Trasferimento di esempio verso un paese della costa. Passeggiata serale sul porto. Nessuna prenotazione reale." },
        { title: "Arcipelago", text: "Giornata in barca di esempio verso calette vicine. Soste per nuotare, rientro nel pomeriggio." },
        { title: "Costa a piedi", text: "Cammino breve su un sentiero costiero e tempo libero in un borgo. Il percorso è solo indicativo." },
        { title: "Un'altra cala", text: "Seconda uscita in mare, più corta, con rientro per una cena semplice in paese." },
        { title: "Rientro", text: "Mattina libera e trasferimento di esempio verso l'aeroporto o il porto." },
      ],
      included: ["Quattro notti in camera doppia di esempio", "Due uscite in barca di esempio", "Trasferimenti indicati nel programma"],
      excluded: ["Voli e traghetti", "Pranzi e cene", "Qualsiasi extra non scritto sopra"],
    },
    en: {
      title: "Four days on the Costa Smeralda",
      intro: "A sample trip of coves and islands. The plan and the price are examples.",
      days: [
        { title: "Arrival in Olbia", text: "A sample transfer to a coastal village. An evening walk on the harbour. Nothing here is a real booking." },
        { title: "The archipelago", text: "A sample boat day toward nearby coves, with swimming stops and a return in the afternoon." },
        { title: "The coast on foot", text: "A short coastal walk and free time in a village. The route is only a sketch." },
        { title: "Another cove", text: "A shorter second boat trip, then a simple dinner back in the village." },
        { title: "Departure", text: "A free morning and a sample transfer to the airport or the port." },
      ],
      included: ["Four nights in a sample double room", "Two sample boat days", "The transfers named in the plan"],
      excluded: ["Flights and ferries", "Lunches and dinners", "Anything not written above"],
    },
  },
  {
    example: true,
    slug: "esempio-supramonte",
    theme: "natura",
    zone: "est",
    days: 4,
    nights: 3,
    priceFrom: 890,
    images: [
      "/off-road/hero-supramonte-track.webp",
      "/off-road/area-supramonte.webp",
      "/cinematic-hero/photos/coastal-hike.webp",
      "/about/perda-e-liana.webp",
    ],
    dates: [
      { it: "3–6 aprile 2027", en: "3–6 April 2027" },
      { it: "2–5 ottobre 2027", en: "2–5 October 2027" },
    ],
    it: {
      title: "Sentieri del Supramonte",
      intro: "Tre notti di prova tra altopiano e mare. Le tappe e il prezzo non sono un'offerta.",
      days: [
        { title: "Oliena", text: "Arrivo di esempio e cammino breve verso un belvedere. Pernottamento in paese." },
        { title: "Altopiano", text: "Giornata a piedi su un sentiero di esempio, con guida. Il dislivello è indicativo." },
        { title: "Verso la costa", text: "Trasferimento di esempio fino a un belvedere sul mare e tempo per una cala." },
        { title: "Partenza", text: "Colazione e rientro di esempio verso Olbia." },
      ],
      included: ["Tre notti di esempio", "Guide per le due camminate", "Trasferimenti del programma"],
      excluded: ["Pranzi al sacco", "Noleggio auto", "Attrezzatura personale"],
    },
    en: {
      title: "Supramonte trails",
      intro: "Three sample nights between the plateau and the sea. The stages and the price are not an offer.",
      days: [
        { title: "Oliena", text: "A sample arrival and a short walk to a viewpoint. Overnight in the village." },
        { title: "The plateau", text: "A sample day on foot with a guide. The elevation is only a sketch." },
        { title: "Toward the coast", text: "A sample drive to a sea viewpoint, with time for a cove." },
        { title: "Departure", text: "Breakfast and a sample return toward Olbia." },
      ],
      included: ["Three sample nights", "Guides for the two walks", "The transfers in the plan"],
      excluded: ["Picnic lunches", "A hire car", "Personal kit"],
    },
  },
  {
    example: true,
    slug: "esempio-tavola-gallura",
    theme: "enogastronomia",
    zone: "nord",
    days: 3,
    nights: 2,
    priceFrom: 640,
    images: [
      "/destinations/north/ns-wine.webp",
      "/destinations/north/ns-cooking.webp",
      "/explore/food-expierences.webp",
      "/about/tile-food-lovers.webp",
    ],
    dates: [
      { it: "21–23 maggio 2027", en: "21–23 May 2027" },
      { it: "18–20 settembre 2027", en: "18–20 September 2027" },
    ],
    it: {
      title: "Tavola in Gallura",
      intro: "Un fine settimana di prova tra una cantina e una cucina. Prezzi e tappe sono fittizi.",
      days: [
        { title: "Cantina", text: "Arrivo di esempio e visita breve in una cantina immaginaria, con assaggio." },
        { title: "In cucina", text: "Mattina in cucina per un piatto semplice, pomeriggio libero in un borgo." },
        { title: "Mercato e partenza", text: "Sosta di esempio a un mercato e rientro." },
      ],
      included: ["Due notti di esempio", "Una visita in cantina", "Una mattina in cucina"],
      excluded: ["Cene al ristorante", "Acquisti in cantina", "Trasferimenti non indicati"],
    },
    en: {
      title: "A Gallura table",
      intro: "A sample weekend between a winery and a kitchen. Prices and stops are fictional.",
      days: [
        { title: "Winery", text: "A sample arrival and a short visit to an imaginary winery, with a tasting." },
        { title: "In the kitchen", text: "A morning cooking one simple dish, then a free afternoon in a village." },
        { title: "Market and departure", text: "A sample stop at a market, then the return." },
      ],
      included: ["Two sample nights", "One winery visit", "One morning in the kitchen"],
      excluded: ["Restaurant dinners", "Bottles you buy", "Transfers that are not listed"],
    },
  },
  {
    example: true,
    slug: "esempio-nuraghi",
    theme: "cultura",
    zone: "interno",
    days: 6,
    nights: 5,
    priceFrom: 1480,
    images: [
      "/destinations/interlands.webp",
      "/about/tile-culture-traditions.webp",
      "/destinations/north/nd-castelsardo.webp",
      "/about/gruppo-folk.webp",
    ],
    dates: [
      { it: "6–11 settembre 2027", en: "6–11 September 2027" },
      { it: "4–9 ottobre 2027", en: "4–9 October 2027" },
    ],
    it: {
      title: "Nuraghi e paesi",
      intro: "Sei giorni di prova nell'interno. I siti e il prezzo sono solo uno schema.",
      days: [
        { title: "Ingresso nell'interno", text: "Arrivo di esempio in un paese e prima sosta a un sito nuragico." },
        { title: "Un villaggio", text: "Mattina in un borgo, pomeriggio in un museo civico immaginario." },
        { title: "Verso la Barbagia", text: "Strada di esempio tra due paesi, con una sosta panoramica." },
        { title: "Artigiani", text: "Visita di esempio a un laboratorio. Nessun acquisto è incluso." },
        { title: "Una festa", text: "Serata di esempio con musica, solo come indicazione." },
        { title: "Rientro", text: "Partenza di esempio verso la costa." },
      ],
      included: ["Cinque notti di esempio", "Ingressi indicati nel programma", "Guida per quattro giornate"],
      excluded: ["Pranzi e cene", "Acquisti", "Voli"],
    },
    en: {
      title: "Nuraghi and villages",
      intro: "Six sample days inland. The sites and the price are only a sketch.",
      days: [
        { title: "Into the interior", text: "A sample arrival in a village and a first stop at a nuragic site." },
        { title: "A village", text: "A morning in a town and an afternoon in an imaginary civic museum." },
        { title: "Toward Barbagia", text: "A sample road between two villages, with one viewpoint stop." },
        { title: "Makers", text: "A sample visit to a workshop. Nothing you buy is included." },
        { title: "A gathering", text: "A sample evening of music, only as an indication." },
        { title: "Return", text: "A sample departure toward the coast." },
      ],
      included: ["Five sample nights", "The entries named in the plan", "A guide for four days"],
      excluded: ["Lunches and dinners", "Shopping", "Flights"],
    },
  },
  {
    example: false,
    slug: "pacchetto-carnevale",
    theme: "cultura",
    zone: null,
    days: 8,
    nights: 7,
    priceFrom: 1200,
    images: [
      "/pacchetti/carnevale-barbaricino.webp",
      "/pacchetti/sartiglia.webp",
      "/pacchetti/seulo-cheese.webp",
      "/pacchetti/tempio-carnival.webp",
      "/pacchetti/cabras-giganti.webp",
      "/pacchetti/tharros.webp",
      "/pacchetti/olbia-airport.webp",
    ],
    dates: [
      { it: "Dal 3 al 10 febbraio 2027", en: "From 3 to 10 February 2027" },
    ],
    it: {
      title: "Pacchetto Carnevale",
      intro: "Un tour dedicato alla scoperta delle 3 principali tipologie di carnevale che viene vissuto in Sardegna: Carnevale di Tempio, la Sartiglia e il Carnevale Barbaricino. Durante le giornate saranno previste ulteriori attività extra e tour personalizzati a tema culturale ed enogastronomico, come la visita al sito archeologico di Tharros e di Mont'e Prama, un'esperienza legata alla lavorazione del formaggio sardo e due pranzi tipici tradizionali, in aggiunta, chiaramente, alla partecipazione ai tre eventi nelle tre città del carnevale.",
      notes: [
        "8 giorni (7 notti) – dal 3 al 10 febbraio 2027",
        "Gruppo privato (12 persone)",
        "Prenotazione in camera doppia con colazione inclusa",
      ],
      days: [
        { title: "3 febbraio", text: "Arrivo del gruppo all'aeroporto di Olbia e accoglienza da parte della guida. Trasferimento verso l'hotel Tramas di Olbia. In serata sarà prevista una cena di benvenuto, dove verrà illustrato con maggiori dettagli tutto l'itinerario dei giorni successivi." },
        { title: "4 febbraio – Carnevale di Tempio", text: "Partenza da Olbia direzione Tempio e visita della città nella mattinata. A seguire pranzo tipico e poi sfilata dei carri allegorici del Giovedì Grasso. Terminata la sfilata, rientro ad Olbia." },
        { title: "5 febbraio", text: "Partenza direzione Oristano. Arrivo in hotel e sistemazione. Nel pomeriggio visita al sito archeologico di Tharros con visita guidata, a fine visita rientro ad Oristano." },
        { title: "6 febbraio", text: "Partenza verso Cabras, visita al sito archeologico di Mont'e Prama e museo dei Giganti. A seguire pranzo tipico in un ittiturismo. Primo pomeriggio, rientro a Oristano e tempo libero in città." },
        { title: "7 febbraio – La Sartiglia", text: "Intera giornata dedicata a vivere l'esperienza della Sartiglia. Saranno previsti dei posti a sedere in tribuna per ammirare la corsa alla stella." },
        { title: "8 febbraio", text: "Partenza in direzione Seulo per esperienza dedicata alla lavorazione del formaggio con pranzo tipico a seguire. Nel pomeriggio si proseguirà verso Dorgali." },
        { title: "9 febbraio – Carnevale Barbaricino", text: "Partenza in direzione Mamoiada per assistere alla sfilata delle maschere tradizionali. Pranzo libero e poi nel pomeriggio, proseguimento verso Ottana per continuare l'esperienza dedicata alle maschere tradizionali. Tardo pomeriggio, rientro a Dorgali." },
        { title: "10 febbraio", text: "Rientro verso Olbia per volo di rientro." },
      ],
      included: [
        "7 notti in camera doppia (matrimoniale o 2 letti singoli) – colazione inclusa",
        "Minibus con autista dedicato",
        "Tour leader – guida dedicata",
        "Biglietti di ingresso a tutte le esperienze",
        "2 pranzi tipici",
        "Esperienza formaggi",
      ],
      excluded: [
        "Tasse di soggiorno",
        "Eventuali esperienze extra (su richiesta)",
        "Tutto quello non presente nella sezione \"Incluso\"",
      ],
    },
    en: {
      title: "Carnival package",
      intro: "A tour devoted to the three main kinds of carnival lived in Sardinia: the Carnival of Tempio, the Sartiglia and the Carnevale Barbaricino. During the days there will be further extra activities and tailored tours on culture and food and wine, such as a visit to the archaeological site of Tharros and of Mont'e Prama, an experience of Sardinian cheese making and two traditional typical lunches, in addition, of course, to taking part in the three events in the three carnival towns.",
      notes: [
        "8 days (7 nights) – from 3 to 10 February 2027",
        "Private group (12 people)",
        "Double room booking with breakfast included",
      ],
      days: [
        { title: "3 February", text: "The group arrives at Olbia airport and is met by the guide. Transfer to the Hotel Tramas in Olbia. In the evening a welcome dinner is planned, where the itinerary of the following days will be explained in more detail." },
        { title: "4 February – Carnival of Tempio", text: "Departure from Olbia toward Tempio and a visit of the town in the morning. Then a typical lunch and the parade of floats of Giovedì Grasso. After the parade, return to Olbia." },
        { title: "5 February", text: "Departure toward Oristano. Arrival at the hotel and check-in. In the afternoon a visit to the archaeological site of Tharros with a guided visit; at the end of the visit, return to Oristano." },
        { title: "6 February", text: "Departure toward Cabras, visit to the archaeological site of Mont'e Prama and the Museo dei Giganti. Then a typical lunch at an ittiturismo. Early afternoon, return to Oristano and free time in town." },
        { title: "7 February – The Sartiglia", text: "The whole day is given to the Sartiglia. Seats in the stands are planned, to watch the corsa alla stella." },
        { title: "8 February", text: "Departure toward Seulo for a cheese-making experience, followed by a typical lunch. In the afternoon, continue toward Dorgali." },
        { title: "9 February – Carnevale Barbaricino", text: "Departure toward Mamoiada to see the parade of traditional masks. Lunch is free, then in the afternoon continue toward Ottana to go on with the traditional masks. Late afternoon, return to Dorgali." },
        { title: "10 February", text: "Return toward Olbia for the flight home." },
      ],
      included: [
        "7 nights in a double room (double bed or 2 single beds) – breakfast included",
        "Minibus with a dedicated driver",
        "Tour leader – dedicated guide",
        "Entrance tickets to all the experiences",
        "2 typical lunches",
        "Cheese experience",
      ],
      excluded: [
        "Tourist taxes",
        "Any extra experiences (on request)",
        "Everything that is not in the \"Included\" section",
      ],
    },
  },
  {
    example: false,
    slug: "barbastra-mtb",
    theme: "natura",
    zone: null,
    days: 5,
    nights: 4,
    priceFrom: null,
    images: [],
    dates: [],
    it: {
      title: "«Barbastra» in MTB",
      intro: "Cinque giorni in mountain bike da Orgosolo, sotto le pendici del Supramonte, fino a Villanova Strisaili, intorno a Perda Liana e alla foresta di Montarbu, poi verso Baunei e un anello fino alla spiaggia di Cala Sisine.",
      days: [
        {
          title: "Anello di Orgosolo (Domus de janas Sirilò)",
          text: "Distanza: 49 km. Dislivello: 1350 m.\nSi parte da Orgosolo per un giro ad anello che porta sotto le pendici del Supramonte, un imponente altopiano carsico che si estende per circa 35 km, un tempo conosciuto per essere dimora di banditi e predoni, oggi meta di escursionisti e mountain biker. Si pedala tra piste forestali, mulattiere e innumerevoli single track, molto spesso all’interno di dense foreste di lecci. Lungo il percorso si incontrano anche alcuni antichi monumenti.\nPernottamento in un agriturismo a Orgosolo.",
        },
        {
          title: "Orgosolo – Villanova Strisaili",
          text: "Distanza: 53 km. Dislivello: 1390 m.\nSi lascia Orgosolo in direzione sud. Dopo un breve tratto di asfalto, si rientra in foresta tra sterrate e mulattiere, fino alla stazione forestale di Montes. Una breve pausa per rifornirsi d’acqua, poi si prosegue verso sud, passando sotto lo spettacolare tacco calcareo di Monte Fumai. Segue un lungo tratto di saliscendi tra valli selvagge e montagne che superano i 1000 m di altitudine, principalmente su piste sterrate, con alcune discese molto veloci. Con un po’ di fortuna si possono avvistare branchi di mufloni.\nPernottamento in un hotel a Villanova Strisaili.",
        },
        {
          title: "Anello Villanova Strisaili – Perda Liana",
          text: "Distanza: 55 km. Dislivello: 1450 m.\nUn anello impegnativo e molto spettacolare, sia dal punto di vista ciclistico che paesaggistico. Lungo il percorso è possibile fare variazioni e adattamenti a seconda delle necessità del gruppo. Si passa sotto lo spettacolare monolito di Perda e Liana e si attraversa la verdissima foresta di Montarbu. Si percorrono 4 tra i single track più divertenti della Sardegna.\nPernottamento a Villanova Strisaili.",
        },
        {
          title: "Villanova Strisaili – Baunei (via Monte Olinie, Sorberine)",
          text: "Distanza: 56 km. Dislivello: 1100 m.\nSi lascia Villanova Strisaili alla volta della costa est. Dopo pochi chilometri di asfalto inizia la lunga salita sterrata che porta in cima a Monte Olinie (1370 m), da cui si gode una vista spettacolare su un ampio tratto di costa. Una breve pausa per le foto, poi il lunghissimo single track di Sorberine. Tra stretti tornanti e viste mozzafiato si arriva in fondovalle; stradine di campagna conducono poi alla cittadina di Baunei.\nPernottamento in un hotel o in una guest house a Baunei.",
        },
        {
          title: "Anello Baunei – Cala Sisine",
          text: "Distanza: 58 km. Dislivello: 1400 m.\nL’ultima giornata è un altro anello, tanto impegnativo quanto spettacolare.\nPartendo da Baunei si percorre su asfalto la strada statale SS 125 per una dozzina di chilometri, poi si imbocca la pista sterrata che attraversa l’ampio altopiano di Genna Salbene. Seguono circa 20 chilometri su e giù su pista forestale, a tratti pietrosa, in direzione della costa, con alcuni panorami mozzafiato. Giunti sul bordo dell’altopiano, un lungo e spettacolare single track, con tratti veloci e qualche passaggio impegnativo, porta direttamente sulla spiaggia di Cala Sisine. Dopo una pausa, restano gli ultimi 20 chilometri, principalmente in salita, per rientrare in hotel e una cena tipica.",
        },
      ],
      included: [],
      excluded: [],
    },
    en: {
      title: "“Barbastra” in MTB",
      intro: "Five days of mountain biking from Orgosolo, under the slopes of the Supramonte, to Villanova Strisaili, around Perda Liana and the forest of Montarbu, then on to Baunei and a loop to the beach of Cala Sisine.",
      days: [
        {
          title: "Orgosolo loop (Domus de janas Sirilò)",
          text: "Distance: 49 km. Elevation gain: 1350 m.\nWe start from Orgosolo for a loop that takes us under the slopes of the Supramonte, an imposing karst plateau that extends for about 35 km, once known as the home of bandits and kidnappers, today a destination for hikers and mountain bikers. We ride among forest tracks, mule tracks and countless single tracks, very often within dense holm oak forests. Along the route there is the chance to admire some ancient historical monuments.\nOvernight in an agriturismo in Orgosolo.",
        },
        {
          title: "Orgosolo – Villanova Strisaili",
          text: "Distance: 53 km. Elevation gain: 1390 m.\nWe leave Orgosolo heading south. After a short stretch of asphalt, we are back in the forest among dirt roads and mule tracks, until we reach the ranger station of Montes. A short break to refill our water bottles, then we continue south, passing under the spectacular limestone heel of Monte Fumai. A long stretch of ups and downs follows, between wild valleys and mountains that exceed 1000 m above sea level, mainly on gravel roads, with a few very fast descents. With a bit of luck, we might spot some mouflon.\nOvernight in a hotel in Villanova Strisaili.",
        },
        {
          title: "Villanova Strisaili – Perda Liana loop",
          text: "Distance: 55 km. Elevation gain: 1450 m.\nA challenging loop, and a spectacular one, both for the riding and for the landscape. Along the way there is the opportunity to make variations and adaptations as needed by the group. We pass under the spectacular monolith of Perda e Liana and cross the green forest of Montarbu. We ride 4 of the most enjoyable single tracks in Sardinia.\nOvernight in Villanova Strisaili.",
        },
        {
          title: "Villanova Strisaili – Baunei (via Monte Olinie, Sorberine)",
          text: "Distance: 56 km. Elevation gain: 1100 m.\nWe leave Villanova Strisaili heading to the east coast. After a few kilometres of asphalt, we start the long climb on a forest track that takes us to the top of Monte Olinie (1370 m), which offers spectacular views of a wide stretch of coast. A short break for photographs, then the long single track of Sorberine. Through narrow switchbacks and breathtaking views we reach the bottom of the valley, and country roads take us to our next destination, the town of Baunei.\nOvernight in a hotel or guest house in Baunei.",
        },
        {
          title: "Baunei – Cala Sisine loop",
          text: "Distance: 58 km. Elevation gain: 1400 m.\nOn the final day, another loop, as challenging as it is spectacular.\nStarting from Baunei, we follow the SS 125 on asphalt for about a dozen kilometres, then take the dirt track that runs along the wide plateau of Genna Salbene. About 20 kilometres follow, up and down on a forest track, rocky in places, toward the coast, with a few breathtaking views. At the edge of the plateau, a long and spectacular single track, with fast sections and some challenging passages, takes us directly to the beach of Cala Sisine. After a refreshing break, the last 20 kilometres, mostly uphill, return us to the hotel for a well-deserved traditional dinner.",
        },
      ],
      included: [],
      excluded: [],
    },
  },
{
    example: false,
    slug: "sardinia-hiking",
    theme: "natura",
    zone: null,
    days: 7,
    nights: 6,
    priceFrom: null,
    images: [],
    dates: [],
    it: {
      title: "Trekking in Sardegna",
      intro: "Un viaggio di una settimana pensato per mostrare il carattere naturalistico, storico, geologico e gastronomico della Sardegna. Si parte dalla costa ovest, nota per le spiagge e per dune tra le più alte d’Europa, e per la sua storia mineraria. Procedendo verso est si raggiunge il cuore dell’isola, per scoprire luoghi naturali e antichi siti storici. Si arriva sulla costa est, dove si cammina su antichi sentieri dei carbonai, lungo un tratto di costa di falesie calcaree e spiagge nascoste, noto per l’acqua trasparente e cristallina.",
      notes: [
        "Spiagge e dune della costa ovest",
        "L’archeologia mineraria intorno a Piscinas e Montevecchio",
        "Il sito punico-romano di Tharros",
        "Monumenti nuragici (età del Bronzo)",
        "La dolina di Tiscali",
        "La costa rocciosa orientale",
        "Cucina tipica e genuina",
      ],
      days: [
        {
          title: "Arrivo e trasferimento a Piscinas",
          text: "L’incontro con le guide è all’aeroporto di Cagliari (consigliato). Dopo un trasferimento di 1,5 ore si raggiunge la prima sistemazione, un hotel accanto alla spiaggia di Piscinas, a poche decine di metri dal mare: un punto ideale per il mare e una base per le escursioni.",
        },
        {
          title: "Trekking: anello Piscinas–Ingurtosu",
          text: "Distanza: 10 km. Dislivello: 200 m.\nOpzione: kayak in mare.\nLa prima escursione porta alla scoperta di antiche strutture minerarie circondate da densa vegetazione mediterranea; poi si cammina tra dune che si internano per un miglio e superano i 170 piedi di altezza. Si rientra in tempo per un bagno nelle acque chiare. In alternativa, un’uscita in kayak per vedere questo tratto di costa dal mare.\nPernottamento in un hotel accanto alla spiaggia di Piscinas.",
        },
        {
          title: "Tharros e, a scelta, anello della penisola del Sinis",
          text: "Trasferimento a Tharros (2 ore di viaggio).\nVisita del sito archeologico.\nEscursione facoltativa: anello della penisola del Sinis. Distanza: 4,5 km. Dislivello: 180 m.\nSi lascia la spiaggia di Piscinas verso nord per visitare uno dei siti storici più importanti della Sardegna: un abitato fenicio-romano dell’VIII secolo a.C., conservato e restaurato con cura.\nPranzo di pesce accanto alla spiaggia e, se si desidera, una breve camminata sul promontorio vicino.\nPernottamento in un hotel a Cabras.",
        },
        {
          title: "Verso Oliena, con sosta a Santa Cristina",
          text: "Trasferimento verso Oliena passando dal sito nuragico di Santa Cristina (2 ore di viaggio).\nVisita del sito di Santa Cristina.\nUna breve passeggiata alla sorgente di Su Gologone, oppure un breve trasferimento (20 minuti) alla grotta di Ispinigoli.\nPicnic a Santa Cristina.\nSi lascia la costa ovest per l’interno, nell’area meno conosciuta e più genuina dell’isola chiamata Barbagia (dal latino, «terra dei barbari»). Lungo il percorso vale la pena fermarsi al sito archeologico di Santa Cristina, con diversi monumenti dell’età nuragica (1800–500 a.C.), testimonianza di una civiltà unica, piena di fascino e mistero. Una volta in struttura, c’è tempo per una breve passeggiata alla sorgente carsica di Su Gologone, oppure per visitare la grotta di Ispinigoli (20 minuti di viaggio).\nPernottamento nei pressi di Oliena, vicino alla sorgente di Su Gologone.",
        },
        {
          title: "Trekking a Tiscali",
          text: "Distanza: 7,5 km. Dislivello: 410 m.\nTiscali è una delle mete più amate dagli escursionisti in Sardegna. Dopo un breve trasferimento si raggiunge il rifugio di Sa Oche («la voce» in sardo), punto di partenza del sentiero. Camminando su un tracciato dei carbonai usato fino al XIX secolo, si arriva all’incredibile dolina di Tiscali, un cratere nato dal crollo di una grotta, all’interno del quale si trovano le rovine di un villaggio nuragico.\nPernottamento nei pressi di Oliena, vicino alla sorgente di Su Gologone.",
        },
        {
          title: "Santa Maria Navarrese: kayak oppure trekking da Pedra Longa",
          text: "Trasferimento a Santa Maria Navarrese (1,45 ore di viaggio).\nKayak verso l’Isolotto d’Ogliastra, oppure trekking Pedra Longa – Santa Maria Navarrese. Distanza: 5,5 km. Dislivello: 110 m.\nPranzo a Santa Maria Navarrese.\nSi cambia area e si entra in Ogliastra, nota per essere una delle 5 Blue Zone del mondo, i luoghi con un’alta percentuale di centenari.\nIn meno di due ore si è di nuovo al mare, nel paese di Santa Maria Navarrese, sulla costa est. Un buon punto per il kayak: si può andare a pagaiare fino all’Isola d’Ogliastra, a un miglio dalla costa. In alternativa, un trekking costiero dalla baia di Pedra Longa a Santa Maria Navarrese.\nMolte occasioni per assaggiare del buon pesce.\nPernottamento in un hotel a Santa Maria Navarrese.",
        },
        {
          title: "Gita in barca, oppure trekking dall’altopiano del Golgo a Cala Mariolu",
          text: "Gita in barca verso il litorale nord, oppure trekking: altopiano del Golgo – Cala Mariolu, con rientro a Santa Maria Navarrese in barca. Distanza: 6,5 km. Dislivello: 250 m.\nUltima giornata di attività: si può restare in una mini crociera che porta verso il litorale nord, oppure, dopo un breve trasferimento, camminare fino a Cala Mariolu, una delle spiagge più belle della costa est. Si raggiunge con un lungo sentiero, in gran parte in discesa, piuttosto impegnativo, con viste mozzafiato. Il rientro è in barca, per ammirare questo tratto di costa navigando sotto falesie calcaree alte fino a 1500 piedi.",
        },
      ],
      included: [],
      excluded: [],
    },
    en: {
      title: "Sardinia Hiking",
      intro: "This tour is designed to show you, in a week, the naturalistic, historical, geological and gastronomic character of Sardinia. We start from the west coast, known for its beaches and for dunes among the highest in Europe, and for its mining history. Moving east, we reach the heart of the island, to discover natural places and ancient historical sites. We arrive on the east coast, where we walk on old coal miners’ paths along a stretch of coast of limestone cliffs and hidden beaches, known for transparent, crystal-clear water.",
      notes: [
        "Beaches and sand dunes on the west coast",
        "The mining archaeology around Piscinas and Montevecchio",
        "The Punic-Roman site of Tharros",
        "Nuragic monuments (Bronze Age)",
        "The Tiscali sinkhole",
        "The rocky east coast",
        "Typical and genuine food",
      ],
      days: [
        {
          title: "Arrival and transfer to Piscinas",
          text: "You meet your guides at Cagliari airport (suggested). After a 1.5-hour drive we reach the first accommodation, a hotel by Piscinas beach, a few dozen metres from the sea: a good place to enjoy the sea and a starting point for the excursions.",
        },
        {
          title: "Hiking: Piscinas–Ingurtosu loop",
          text: "Distance: 10 km. Total ascent: 200 m.\nOption: sea kayak.\nThe first excursion takes us to discover ancient mining structures surrounded by dense Mediterranean vegetation. We then walk among the dunes that stretch inland for a mile and reach over 170 feet in elevation. We will be back in time for a dip in the clear water. Alternatively, we can take a kayak tour to enjoy this stretch of coast from the water.\nOvernight at the hotel by Piscinas beach.",
        },
        {
          title: "Tharros and, optionally, the Sinis Peninsula loop",
          text: "Transfer to Tharros (2-hour drive).\nVisit of the archaeological site.\nOptional hike: Sinis Peninsula loop. Distance: 4.5 km. Total ascent: 180 m.\nWe leave the beach of Piscinas and head north to visit one of the most important historical sites in Sardinia: a Phoenician-Roman village dating back to the 8th century BC, carefully preserved and restored.\nA seafood lunch by the beach, and, if we wish, a short hike on the nearby promontory.\nOvernight in a hotel in Cabras.",
        },
        {
          title: "Toward Oliena, via the Santa Cristina nuragic site",
          text: "Transfer to Oliena via the Santa Cristina nuragic site (2-hour drive).\nVisit of the Santa Cristina site.\nA short walk to the Su Gologone spring, or a short drive (20 min) to the Ispinigoli cave.\nPicnic at Santa Cristina.\nWe leave the west coast for the inland, in the lesser-known and more genuine area of the island called Barbagia (from the Roman “land of the barbarians”). Along the way, a stop at the archaeological site of Santa Cristina, with several monuments from the Nuragic era (1800–500 BC), a unique civilisation full of charm and mystery. Once at the accommodation, there is time for a short walk to the karst spring of Su Gologone, or we can visit the cave of Ispinigoli (a 20-minute drive).\nOvernight near Oliena, by the Su Gologone spring.",
        },
        {
          title: "Hike to Tiscali",
          text: "Distance: 7.5 km. Total ascent: 410 m.\nTiscali is one of the most popular destinations among hikers in Sardinia. After a short transfer, we reach the refuge of Sa Oche (“the voice” in Sardinian), the starting point of the hike. Walking on a coal miners’ path used until the 19th century, we reach the sinkhole of Tiscali, a crater formed after the collapse of a cave, with the ruins of a Nuragic village inside.\nOvernight near Oliena, by the Su Gologone spring.",
        },
        {
          title: "Santa Maria Navarrese: sea kayak or hike from Pedra Longa",
          text: "Transfer to Santa Maria Navarrese (1.45-hour drive).\nSea kayak to Isolotto d’Ogliastra, or hike Pedra Longa – Santa Maria Navarrese. Distance: 5.5 km. Total ascent: 110 m.\nLunch in Santa Maria Navarrese.\nWe move to the Ogliastra area, known as one of the five Blue Zones in the world, places with a high percentage of centenarians.\nIn less than two hours we are back at the sea, in the village of Santa Maria Navarrese on the east coast. A good place for sea kayaking: we can paddle to Isola d’Ogliastra, one mile from the coast. Alternatively, a coastal hike from the bay of Pedra Longa to Santa Maria Navarrese.\nThere are many possibilities to taste seafood.\nOvernight in a hotel in Santa Maria Navarrese.",
        },
        {
          title: "Boat ride, or hike from the Golgo Plateau to Cala Mariolu",
          text: "Boat ride to the north shore, or hike: Golgo Plateau – Cala Mariolu, returning to Santa Maria Navarrese by boat. Distance: 6.5 km. Total ascent: 250 m.\nOur last day of activity: we can relax on a mini cruise to the north shore, or, after a short transfer, hike to Cala Mariolu, one of the finest beaches of the east coast. It is reached by a long path, mainly downhill, quite challenging, with breathtaking views. The return is by boat, so we can admire this stretch of coast, cruising under limestone cliffs up to 1500 ft high.",
        },
      ],
      included: [],
      excluded: [],
    },
  },
{
    example: false,
    slug: "hike-and-history",
    theme: "cultura",
    zone: null,
    days: 7,
    nights: 6,
    priceFrom: null,
    images: [],
    dates: [],
    it: {
      title: "Cammini e storia",
      intro: "Tra natura, storia e tradizioni, questo viaggio porta a scoprire la Sardegna più autentica e meno conosciuta. Si cammina su sentieri antichi, tra querce e vegetazione mediterranea, visitando alcuni dei siti storici più iconici e misteriosi dell’isola. C’è anche l’occasione di assaggiare la cucina tipica e genuina del territorio, arricchita da vini e liquori fatti secondo tradizioni antiche.",
      days: [
        {
          title: "Arrivo a Olbia e trasferimento a Bitti",
          text: "Arrivo a Olbia (aeroporto consigliato) e trasferimento a Bitti.\nPernottamento in un hotel a Bitti.",
        },
        {
          title: "Trekking: Bitti – Su Romanzesu",
          text: "Distanza: 12 km. Dislivello: 90 m.\nTrasferimento di rientro in hotel.\nSi parte a piedi direttamente dalla struttura. Camminando tra foreste di querce e campagne si raggiunge il sito nuragico di Su Romanzesu, una testimonianza ben conservata della civiltà nuragica, che risale all’età del Bronzo (1500 a.C.). Vale decisamente la pena fare una visita guidata del sito. Un pranzo al sacco viene organizzato sul posto, poi il bus riporta in hotel.\nPernottamento a Bitti.",
        },
        {
          title: "Trekking: Bitti – Su Tempiesu",
          text: "Distanza: 14 km. Dislivello: 245 m.\nTrasferimento a Lollove.\nDi nuovo si parte a piedi dalla struttura, verso un altro monumento spettacolare dell’età nuragica: la fonte sacra di Su Tempiesu. Il percorso è un po’ più impegnativo rispetto al giorno precedente. Una volta arrivati, pranzo al sacco e visita del monumento e del piccolo museo accanto. Il bus porta poi alla sistemazione successiva, nel paese di Lollove. Frazione di Nuoro, Lollove è un piccolo gruppo di case che, con soli 13 abitanti, dà davvero l’impressione che il tempo si sia fermato.\nPernottamento in un agriturismo a Lollove.",
        },
        {
          title: "Trekking: Lollove – cascata Bau Sa Mela – Lollove",
          text: "Distanza: 9,5 km. Dislivello: 580 m.\nPernottamento e corso di cucina a Lollove.\nLa giornata è dedicata interamente alla natura. Si cammina su un sentiero aspro, tra querce, olivi e imponenti rocce granitiche che rendono il paesaggio duro e selvaggio. La meta è la spettacolare e remota cascata del Rio Sa Mela. Dopo qualche foto e, se si vuole, un tuffo nelle acque fresche del piccolo fiume, si rientra sullo stesso sentiero all’agriturismo, dove aspetta un corso di cucina seguito da una cena tradizionale.",
        },
        {
          title: "Trekking a Monte Novo San Giovanni e trasferimento a Orgosolo",
          text: "Trasferimento a Funtana Bona.\nTrekking a Monte Novo San Giovanni. Distanza: 8,5 km. Dislivello: 370 m.\nTrasferimento a Orgosolo.\nSi lascia Lollove per Monte Novo San Giovanni (50 minuti di viaggio). L’escursione porta alle pendici meridionali del Supramonte, un imponente altopiano carsico, un tempo noto come dimora di banditi e predoni, oggi meta di escursionisti e mountain biker. La vista dalla cima è assolutamente mozzafiato. Un breve trasferimento di 20 minuti porta alla sistemazione successiva, nel paese di Orgosolo, noto per i murales e anche per il cibo e il vino.\nPernottamento in un agriturismo a Orgosolo.",
        },
        {
          title: "Trasferimento a Cala Gonone e giornata di riposo",
          text: "Trasferimento a Cala Gonone.\nGiornata di riposo, con una degustazione di vino nel pomeriggio.\nSi va verso la costa, nel paese di Cala Gonone, un villaggio turistico piacevole, per una giornata di meritato riposo: un tuffo nelle acque cristalline, un gelato e della buona cucina di mare. Nel pomeriggio è prevista una degustazione in una cantina locale, nota per la produzione di Cannonau.\nPernottamento in un hotel a Cala Gonone.",
        },
        {
          title: "Kayak al mattino (oppure trekking a Cala Luna)",
          text: "Distanza: 5,5 km. Dislivello: 220 m.\nDopo un breve trasferimento (5 minuti) si raggiunge la piccola spiaggia di Cala Fuili, da cui si partono in canoe verso la spiaggia di Cala Luna. Si naviga per circa 5 km in acque cristalline, pagaiando tra spiagge nascoste e falesie calcaree.\nIn alternativa, si può raggiungere Cala Luna con un sentiero semicostiero che si snoda tra viste mozzafiato e tratti di vegetazione.\nUna volta a Cala Luna, si può pranzare in spiaggia e rientrare a Cala Gonone in barca.",
        },
      ],
      included: [],
      excluded: [],
    },
    en: {
      title: "Hike and History",
      intro: "Between nature, history and traditions, this tour takes us to discover a more authentic and less known Sardinia. We walk along ancient paths among oaks and Mediterranean vegetation, visiting some of the island’s most iconic and mysterious historical sites. There is also the chance to taste typical, genuine local cuisine, enriched by wines and liqueurs made according to ancient traditions.",
      days: [
        {
          title: "Arrival in Olbia and transfer to Bitti",
          text: "Arrival in Olbia (suggested airport) and transfer to Bitti.\nOvernight in a hotel in Bitti.",
        },
        {
          title: "Hike: Bitti – Su Romanzesu",
          text: "Distance: 12 km. Elevation: 90 m.\nTransfer back to the hotel.\nToday we start hiking directly from the hotel. Walking through oak forests and rural areas, we reach the Nuragic site of Su Romanzesu, a well-preserved testimony to the Nuragic civilisation, dating back to the Bronze Age (1500 BC). A guided visit of the site is well worth it. A picnic lunch is organised on the spot, then the bus takes us back to the hotel.\nOvernight in Bitti.",
        },
        {
          title: "Hike: Bitti – Su Tempiesu",
          text: "Distance: 14 km. Elevation: 245 m.\nTransfer to Lollove.\nAgain we start from the hotel, walking to another spectacular Nuragic monument: the holy spring of Su Tempiesu. The hike is a little more demanding than the day before. At the destination we enjoy a picnic lunch and visit the monument and the small museum nearby. The bus then takes us to the next accommodation, in the village of Lollove. A hamlet of Nuoro, Lollove is a small group of houses; with only 13 inhabitants, it really gives the feeling that time has stopped.\nOvernight in an agriturismo in Lollove.",
        },
        {
          title: "Hike: Lollove – Bau Sa Mela waterfall – Lollove",
          text: "Distance: 9.5 km. Elevation: 580 m.\nOvernight and a cooking class in Lollove.\nToday’s route is entirely given to nature. We walk on a rugged path, among oaks, olive trees and imposing granite rocks that make the landscape harsh and wild. Our destination is the spectacular and remote Rio Sa Mela waterfall. After a few photographs, and perhaps a dip in the cool water of the small river, we return by the same path to the agriturismo, where a cooking class is followed by a traditional dinner.",
        },
        {
          title: "Hike to Monte Novo San Giovanni and transfer to Orgosolo",
          text: "Transfer to Funtana Bona.\nHike to Monte Novo San Giovanni. Distance: 8.5 km. Elevation: 370 m.\nTransfer to Orgosolo.\nWe leave Lollove for Monte Novo San Giovanni (50-minute drive). The hike takes us to the southern slopes of the Supramonte, an imposing karst plateau, once known as a home to bandits and kidnappers, today a destination for hikers and mountain bikers. The view from the top is absolutely breathtaking. A short transfer of 20 minutes takes us to the next accommodation in Orgosolo, a village known for its murals, and for its food and wine.\nOvernight in an agriturismo in Orgosolo.",
        },
        {
          title: "Transfer to Cala Gonone and a rest day",
          text: "Transfer to Cala Gonone.\nRest day, with a wine tasting in the afternoon.\nWe move to the coast, to Cala Gonone, a charming tourist village, for a well-deserved rest day: a dip in the crystal-clear water, ice cream, and seafood. In the afternoon there is a wine tasting at a local winery, known for Cannonau.\nOvernight in a hotel in Cala Gonone.",
        },
        {
          title: "Kayak in the morning (or hiking to Cala Luna)",
          text: "Distance: 5.5 km. Elevation: 220 m.\nAfter a short transfer (5 min) we reach the small beach of Cala Fuili, and launch the canoes for the beach of Cala Luna. We navigate for about 5 km in crystal-clear water, paddling between hidden beaches and limestone cliffs.\nAlternatively, we can reach Cala Luna on a semi-coastal path that winds between breathtaking views and stretches of vegetation.\nOnce at Cala Luna, we can have lunch by the beach, then take the boat back to Cala Gonone.",
        },
      ],
      included: [],
      excluded: [],
    },
  },
  {
    example: false,
    slug: "coastal-explorer-west-coast-cycling",
    theme: "mare",
    zone: "ovest",
    days: 9,
    nights: 8,
    priceFrom: null,
    images: [
      "/images/stock/experiences/alghero.webp",
      "/images/stock/experiences/bosa.webp",
      "/images/stock/experiences/porto-flavia.webp",
      "/images/stock/packages/sardinia-hiking.webp",
    ],
    dates: [],
    it: {
      title: "Coastal Explorer: ciclismo sulla costa ovest",
      intro: "Nove giorni da Alghero a Chia, con sette tappe in bicicletta lungo la costa ovest. Si pedala su strade costiere asfaltate, per 351 km e 3.756 m di dislivello, in un piccolo gruppo privato di 6–7 ciclisti. Il viaggio è curato e guidato dalle guide ciclistiche e ambientali certificate di Sardinia Discovery Travels.",
      notes: [
        "9 giorni / 8 notti, 7 giorni in sella",
        "Gruppo privato di 6–7 ciclisti",
        "351 km e 3.756 m di dislivello",
        "Strade costiere asfaltate, adatte a e-bike ibride e trekking",
      ],
      days: [
        { title: "Giorno 1 – Arrivo a Cagliari e trasferimento ad Alghero", text: "Incontro con le guide all’aeroporto di Cagliari Elmas e trasferimento privato ad Alghero. Check-in in un hotel sul mare, regolazione della bicicletta, briefing di sicurezza e passeggiata al tramonto sui bastioni catalani. Degustazione in cantina facoltativa nel tardo pomeriggio, secondo l’orario del volo.\nPernottamento in hotel 4 stelle ad Alghero." },
        { title: "Giorno 2 – Alghero–Bosa", text: "Distanza: 42 km. Dislivello: 660 m.\nSi pedala sulla SP105, tra falesie vulcaniche e mare, con vista su Capo Caccia, poi si scende nella valle del Temo fino a Bosa. Picnic leggero verso il km 24 a Torre Argentina e Capo Marrargiu, con formaggi sardi, pane carasau e frutta. All’arrivo, pausa sulla spiaggia di Bosa Marina. Degustazione facoltativa di Malvasia di Bosa.\nPernottamento in hotel 3 stelle a Bosa." },
        { title: "Giorno 3 – Bosa–Putzu Idu", text: "Distanza: 59 km. Dislivello: 580 m.\nSalita dolce nell’entroterra tra gli ulivi della Planargia verso Cuglieri, poi ritorno al mare passando l’arco di calcare di S’Archittu fino alla riva di Putzu Idu. Pausa caffè a Cuglieri e pranzo sul mare a S’Archittu.\nPernottamento in hotel 3 stelle direttamente sulla spiaggia di Putzu Idu, di fronte all’isola di Mal di Ventre." },
        { title: "Giorno 4 – Putzu Idu–Torre dei Corsari", text: "Distanza: 63 km. Dislivello: 136 m.\nLa tappa più pianeggiante passa le lagune dei fenicotteri, le rovine fenicie di Tharros, le spiagge di quarzo di Is Arutas e la piana di Oristano, fino alle dune della Costa Verde. Caffè a Torre Grande e pranzo di pesce a Marceddì.\nPernottamento in hotel 3 stelle a Torre dei Corsari." },
        { title: "Giorno 5 – Torre dei Corsari–Fluminimaggiore", text: "Distanza: 45 km. Dislivello: 780 m.\nSi entra nella Costa Verde accanto alle dune di Piscinas, con tempo per la spiaggia. Nel pomeriggio una sterrata di circa 5 km attraversa la valle mineraria di Ingurtosu, poi la strada torna asfaltata fino a un agriturismo di montagna. Pranzo leggero e bagno a Piscinas.\nPernottamento in agriturismo, con cena sarda disponibile in loco." },
        { title: "Giorno 6 – Fluminimaggiore–Carloforte", text: "Distanza: 50 km. Dislivello: 690 m.\nDiscesa verso Buggerru e strada a picco sul mare, davanti al Pan di Zucchero e alle miniere di Nebida. Traghetto da Portovesme all’isola di San Pietro. Arrivo a Carloforte, tra case sul porto, vicoli e la tradizione del tonno.\nPernottamento in hotel 4 stelle a Carloforte." },
        { title: "Giorno 7 – Carloforte–Porto Pino", text: "Distanza: 52 km. Dislivello: 360 m.\nTraghetto del mattino da Carloforte a Calasetta, sull’isola di Sant’Antioco. Si segue la costa nord, si attraversa l’istmo e le saline dei fenicotteri, poi la campagna del Sulcis e i vigneti di Carignano fino alle dune e alla pineta di Porto Pino. Degustazione facoltativa di Carignano. Pranzo a Tratalias.\nPernottamento in suite e ville a Porto Pino." },
        { title: "Giorno 8 – Porto Pino–Chia", text: "Distanza: 40 km. Dislivello: 550 m.\nUltima tappa sulla SP71 della Costa del Sud, tra torri spagnole, cale turchesi e promontori di granito, fino a Tuerredda e Chia. Pranzo in spiaggia a Tuerredda e brindisi all’arrivo a Chia.\nPernottamento in hotel 4 stelle a Chia, vicino alla spiaggia di Su Giudeu." },
        { title: "Giorno 9 – Trasferimento a Cagliari e partenza", text: "Colazione in hotel, carico delle biciclette e trasferimento privato in van all’aeroporto di Cagliari Elmas, circa 50 minuti, per il volo di ritorno." },
      ],
      included: [
        "Due guide ciclistiche certificate, con primo soccorso outdoor, per 9 giorni",
        "Van di supporto privato e carrello per le biciclette, con trasferimento bagagli e assistenza meccanica",
        "Trasferimenti di gruppo da e per l’aeroporto di Cagliari",
        "Biglietti del traghetto tra Portovesme, Carloforte e Calasetta",
      ],
      excluded: [
        "Voli",
        "Pernottamenti e pasti, confermati nel preventivo su misura",
        "Noleggio bicicletta, se richiesto, confermato nel preventivo",
        "Degustazioni e attività facoltative",
      ],
    },
    en: {
      title: "Coastal Explorer: West Coast cycling holiday",
      intro: "Nine days from Alghero to Chia, with seven riding days along the west coast. The route follows paved coastal roads for 351 km and 3,756 m of climbing, in a small private group of 6–7 riders. The journey is curated and guided by Sardinia Discovery Travels’ local certified cycling and environmental guides.",
      notes: [
        "9 days / 8 nights, 7 riding days",
        "Private group of 6–7 riders",
        "351 km and 3,756 m of elevation gain",
        "Paved coastal roads, suited to E-hybrid and trekking bikes",
      ],
      days: [
        { title: "Day 1 – Arrival in Cagliari and transfer to Alghero", text: "Meet the guides at Cagliari Elmas Airport and take a private transfer to Alghero. Check in at a seaside hotel, then bike fitting, a safety briefing, and a sunset walk on the Catalan ramparts. An optional winery tasting is possible in the late afternoon, depending on the flight.\nOvernight in a 4-star hotel in Alghero." },
        { title: "Day 2 – Alghero to Bosa", text: "Distance: 42 km. Elevation gain: 660 m.\nRide the SP105 coastal road between volcanic cliffs and the sea, with views of Capo Caccia, then descend the Temo valley into Bosa. A light picnic around km 24 at Torre Argentina and Capo Marrargiu, with Sardinian cheeses, pane carasau, and fruit. On arrival, time on Bosa Marina beach. Optional Malvasia di Bosa tasting.\nOvernight in a 3-star hotel in Bosa." },
        { title: "Day 3 – Bosa to Putzu Idu", text: "Distance: 59 km. Elevation gain: 580 m.\nClimb gently inland through the olive groves of Planargia toward Cuglieri, then return to the sea past the limestone arch of S’Archittu and on to the shore at Putzu Idu. Coffee in Cuglieri and a waterfront lunch in S’Archittu.\nOvernight in a 3-star beachfront hotel at Putzu Idu, facing Mal di Ventre island." },
        { title: "Day 4 – Putzu Idu to Torre dei Corsari", text: "Distance: 63 km. Elevation gain: 136 m.\nThe flattest stage passes flamingo lagoons, the Phoenician ruins of Tharros, the quartz beaches of Is Arutas, and the Oristano plain, then reaches the dunes of the Costa Verde. Coffee in Torre Grande and a seafood lunch in Marceddì.\nOvernight in a 3-star hotel in Torre dei Corsari." },
        { title: "Day 5 – Torre dei Corsari to Fluminimaggiore", text: "Distance: 45 km. Elevation gain: 780 m.\nRide into the Costa Verde beside the Piscinas dunes, with time on the beach. In the afternoon a dirt road of about 5 km crosses the mining valley of Ingurtosu, then paved roads climb to a mountain farmstead. A light lunch and a swim at Piscinas.\nOvernight at a farm stay, with a Sardinian dinner available on site." },
        { title: "Day 6 – Fluminimaggiore to Carloforte", text: "Distance: 50 km. Elevation gain: 690 m.\nDescend toward Buggerru and ride the cliff road past the Pan di Zucchero sea stack and the mines of Nebida. Ferry from Portovesme to San Pietro island, then into Carloforte, with its harbour houses, lanes, and bluefin tuna tradition.\nOvernight in a 4-star hotel in Carloforte." },
        { title: "Day 7 – Carloforte to Porto Pino", text: "Distance: 52 km. Elevation gain: 360 m.\nMorning ferry from Carloforte to Calasetta on Sant’Antioco. Follow the north coast, cross the causeway past the flamingo salt flats, then ride the Sulcis countryside and Carignano vineyards to the dunes and pine forest of Porto Pino. Optional Carignano tasting. Lunch in Tratalias.\nOvernight in suites and villas at Porto Pino." },
        { title: "Day 8 – Porto Pino to Chia", text: "Distance: 40 km. Elevation gain: 550 m.\nA final stage on the SP71 Costa del Sud, past Spanish watchtowers, turquoise coves, and granite headlands to Tuerredda and Chia. Beach lunch at Tuerredda and a toast on arrival in Chia.\nOvernight in a 4-star hotel in Chia, near Su Giudeu beach." },
        { title: "Day 9 – Transfer to Cagliari and departure", text: "Breakfast at the hotel, bike loading, and a private van transfer to Cagliari Elmas Airport, about 50 minutes, for the flight home." },
      ],
      included: [
        "Two certified cycling guides, with outdoor first aid, for 9 days",
        "Private support van and bike trailer, with luggage transfers and mechanical help",
        "Group transfers to and from Cagliari airport",
        "Ferry tickets between Portovesme, Carloforte, and Calasetta",
      ],
      excluded: [
        "Flights",
        "Accommodation and meals, confirmed in the tailored quote",
        "Bike hire, if requested, confirmed in the quote",
        "Optional tastings and extra activities",
      ],
    },
  },
  {
    example: false,
    slug: "living-better-blue-zone",
    theme: "natura",
    zone: "interno",
    days: 8,
    nights: 7,
    priceFrom: null,
    images: [
      "/images/stock/experiences/barbagia.webp",
      "/images/stock/experiences/trekking.webp",
      "/images/stock/experiences/shepherd.webp",
      "/images/stock/experiences/cooking.webp",
      "/images/stock/experiences/cheese.webp",
    ],
    dates: [],
    it: {
      title: "Vivere meglio: 8 giorni nel cuore della Blue Zone",
      intro: "Otto giorni tra Ogliastra e Barbagia, con base prima a Villagrande Strisaili e poi ad Aritzo. Camminate facili, incontri con pastori e anziani, pane, culurgiones e un ricercatore sulla longevità, insieme a una guida escursionistica e ambientale locale. Arrivo e partenza dall’aeroporto di Cagliari Elmas, con minibus privato.",
      notes: [
        "8 giorni / 7 notti",
        "Trasferimenti privati in minibus da e per Cagliari Elmas",
        "Guida locale e ricercatore sulla longevità",
      ],
      days: [
        { title: "Giorno 1 – Arrivo e boschi di Villagrande", text: "Accoglienza all’aeroporto di Cagliari Elmas e trasferimento privato in Alta Ogliastra, circa 2 ore. Check-in in un hotel 4 stelle con spa, immerso nella foresta di Santa Barbara a Villagrande Strisaili. In serata aperitivo di benvenuto e briefing del ricercatore sui quattro pilastri della Blue Zone, poi cena tradizionale in hotel." },
        { title: "Giorno 2 – Sentieri di Santa Barbara e civiltà nuragica", text: "Camminata facile ad anello nei boschi intorno all’hotel, sui sentieri pianeggianti del parco di Santa Barbara, circa 5–6 km e 120 m di dislivello. Nel pomeriggio trasferimento breve, circa 20 minuti, per la visita guidata al complesso nuragico di S’Arcu ’e Is Forros. Cena in hotel e conversazione con il ricercatore." },
        { title: "Giorno 3 – Contadini, pastori e culurgiones", text: "Al mattino trasferimento in campagna per incontrare piccoli agricoltori e pastori, visitare un orto e un allevamento, e vedere come si fanno i formaggi di pecora. Nel pomeriggio cooking class in hotel per preparare i culurgiones ogliastrini con gli ingredienti raccolti al mattino." },
        { title: "Giorno 4 – Pane pistoccu, assaggi e ritmo lento", text: "Laboratorio di panificazione nei forni antichi dell’hotel, per impastare e cuocere il pane pistoccu, con il ricercatore sul ruolo della fermentazione. Pomeriggio libero nel bosco o in spa. Nel tardo pomeriggio degustazione di prosciutto di Villagrande, formaggi, miele e Cannonau, con un intervento su convivialità e riposo." },
        { title: "Giorno 5 – Bosco Seleni e arrivo in Barbagia", text: "Check-out e trasferimento a Lanusei, circa 25 minuti. Camminata facile di circa 2 km sull’Anello Andala Segura nel parco archeologico di Bosco Seleni, tra lecci, tombe dei giganti e nuraghi, con vista sulla costa ogliastrina. Poi trasferimento panoramico ad Aritzo, circa 1 ora e 30 minuti, e check-in in un hotel 4 stelle di montagna con centro benessere. Cena barbaricina in hotel." },
        { title: "Giorno 6 – Su Texile e le voci degli anziani di Aritzo", text: "Trasferimento breve al sentiero del monumento naturale di Su Texile: circa 1,5 km a tratta e 100 m di dislivello, tra castagni e noccioli, fino alla base della roccia calcarea. Nel pomeriggio passeggiata nel centro di Aritzo, museo etnografico e neviere, poi un dialogo con gli anziani del paese, moderato dal ricercatore e dalla guida." },
        { title: "Giorno 7 – Seulo, vita pastorale e laboratorio finale", text: "Trasferimento a Seulo, circa 35 minuti. Camminata facile lungo un tratto pianeggiante dell’alto Flumendosa, tra sorgenti e flora di fiume, su sentieri comodi. Pranzo conviviale in un ovile o agriturismo della campagna di Seulo, con dimostrazione casearia. Rientro ad Aritzo per il laboratorio finale con il ricercatore, un piano personale da portare a casa, e cena di saluto." },
        { title: "Giorno 8 – Colazione lenta e partenza", text: "Colazione in hotel e trasferimento privato in minibus all’aeroporto di Cagliari Elmas, circa 1 ora e 45 minuti." },
      ],
      included: [
        "7 notti: 4 in un hotel 4 stelle con spa nella foresta di Villagrande Strisaili, 3 in un hotel 4 stelle di montagna con centro benessere ad Aritzo",
        "Minibus privato per tutta la durata del viaggio",
        "Guida escursionistica e ambientale locale, con un ricercatore sulla longevità",
        "Le camminate, le visite e i laboratori indicati nel programma",
      ],
      excluded: [
        "Voli",
        "Pasti non indicati nel programma",
        "Attività extra su richiesta",
      ],
    },
    en: {
      title: "Living Better: 8 days in the Sardinian Blue Zone",
      intro: "Eight days between Ogliastra and Barbagia, based first in Villagrande Strisaili and then in Aritzo. Easy walks, meetings with shepherds and village elders, bread, culurgiones, and a longevity researcher, alongside a local hiking and environmental guide. Arrival and departure at Cagliari Elmas Airport, with a private minibus.",
      notes: [
        "8 days / 7 nights",
        "Private minibus transfers to and from Cagliari Elmas",
        "Local guide and longevity researcher",
      ],
      days: [
        { title: "Day 1 – Arrival and the forests of Villagrande", text: "Meet the group at Cagliari Elmas Airport and transfer privately to Alta Ogliastra, about 2 hours. Check in at a 4-star forest hotel with a spa, in the Santa Barbara forest of Villagrande Strisaili. In the evening, a welcome aperitif and a briefing by the researcher on the four pillars of the Blue Zone, then a traditional dinner at the hotel." },
        { title: "Day 2 – Santa Barbara trails and Nuragic civilisation", text: "An easy loop walk in the woods around the hotel, on the flat forest tracks of Santa Barbara park, about 5–6 km and 120 m of climbing. In the afternoon, a short transfer of about 20 minutes for a guided visit to the Nuragic complex of S’Arcu ’e Is Forros. Dinner at the hotel and a conversation with the researcher." },
        { title: "Day 3 – Farmers, shepherds, and culurgiones", text: "In the morning, a short transfer into the countryside to meet small farmers and shepherds, visit a vegetable garden and a pastoral farm, and see how sheep’s cheese is made. In the afternoon, a cooking class at the hotel to make Ogliastra culurgiones with the morning’s ingredients." },
        { title: "Day 4 – Pistoccu bread, tastings, and a slow pace", text: "A bread workshop in the hotel’s old ovens, kneading and baking pane pistoccu, with the researcher on fermentation. Free time in the forest or the spa. In the late afternoon, a tasting of Villagrande ham, cheeses, honey, and Cannonau, with a talk on conviviality and rest." },
        { title: "Day 5 – Bosco Seleni and arrival in Barbagia", text: "Check out and transfer to Lanusei, about 25 minutes. An easy walk of about 2 km on the Andala Segura loop in Bosco Seleni archaeological park, among holm oaks, Giants’ Tombs, and nuraghi, with views of the Ogliastra coast. Then a scenic transfer to Aritzo, about 1 hour 30 minutes, and check-in at a 4-star mountain hotel with a wellness centre. Traditional Barbagia dinner at the hotel." },
        { title: "Day 6 – Su Texile and the elders of Aritzo", text: "A short transfer to the Su Texile natural monument: about 1.5 km each way and 100 m of climbing, through chestnut and hazel woods to the limestone rock. In the afternoon, a walk in Aritzo, the ethnographic museum and the old snow houses, then a conversation with village elders, moderated by the researcher and the guide." },
        { title: "Day 7 – Seulo, pastoral life, and the closing workshop", text: "Transfer to Seulo, about 35 minutes. An easy walk on a flat stretch of the upper Flumendosa, among springs and river plants, on comfortable paths. A shared lunch at a shepherd’s farm in the Seulo countryside, with a cheesemaking demonstration. Return to Aritzo for the final workshop with the researcher, a personal plan to take home, and a farewell dinner." },
        { title: "Day 8 – Slow breakfast and departure", text: "Breakfast at the hotel and a private minibus transfer to Cagliari Elmas Airport, about 1 hour 45 minutes." },
      ],
      included: [
        "7 nights: 4 in a 4-star forest hotel with spa in Villagrande Strisaili, 3 in a 4-star mountain hotel with wellness centre in Aritzo",
        "Private minibus throughout the trip",
        "A local hiking and environmental guide, with a longevity researcher",
        "The walks, visits, and workshops named in the programme",
      ],
      excluded: [
        "Flights",
        "Meals not named in the programme",
        "Extra activities on request",
      ],
    },
  },
];

/** Crop shared by the home hero and the package opening, so the photo does not jump. */
export const HERO_FOCUS: Record<string, string> = {
  "esempio-costa-smeralda": "center 46%",
  "esempio-supramonte": "center 40%",
  "esempio-tavola-gallura": "center 72%",
  "esempio-nuraghi": "center 30%",
  "pacchetto-carnevale": "center 30%",
};

/** Crop for the Carnival Package photos Valentina supplied. */
export function carnivalPhotoFocus(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  if (src.includes("sartiglia.webp")) return "center 18%";
  if (src.includes("carnevale-barbaricino.webp")) return "center 30%";
  if (src.includes("seulo-cheese.webp")) return "center";
  if (src.includes("tempio-carnival.webp")) return "center top";
  if (src.includes("cabras-giganti.webp")) return "center";
  if (src.includes("tharros.webp")) return "center";
  if (src.includes("olbia-airport.webp")) return "center";
  if (src.includes("olbia-arrival-wheel.webp")) return "center 75%";
  return undefined;
}

/** Itinerary photo for a Carnival Package day, when Valentina supplied one. */
export function carnivalDayPhoto(slug: string, day: { title: string; text: string }): string | null {
  if (/Tharros/i.test(day.title) || /Tharros/i.test(day.text)) return "/pacchetti/tharros.webp";
  if (slug !== "pacchetto-carnevale") return null;
  if (/Sartiglia/i.test(day.title)) return "/pacchetti/sartiglia.webp";
  if (/Barbaricino/i.test(day.title)) return "/pacchetti/carnevale-barbaricino.webp";
  if (/Seulo/i.test(day.title) || /Seulo/i.test(day.text)) return "/pacchetti/seulo-cheese.webp";
  if (/Tempio/i.test(day.title)) return "/pacchetti/tempio-carnival.webp";
  if (/Cabras/i.test(day.text) || /Mont['’]e Prama/i.test(day.text) || /Giganti|Giants/i.test(day.text)) return "/pacchetti/cabras-giganti.webp";
  if (/^10 febbraio$|^10 February$/i.test(day.title) || /volo di rientro|flight home/i.test(day.text)) return "/pacchetti/olbia-airport.webp";
  if (/^3 febbraio$|^3 February$/i.test(day.title) || /aeroporto di Olbia|Olbia airport/i.test(day.text)) return "/pacchetti/olbia-arrival-wheel.webp";
  return null;
}

export function packageBySlug(slug: string) {
  return PACKAGES.find((p) => p.slug === slug);
}

/** Notes that are not already shown as the group size or the room line. */
export function spareNotes(notes: string[] | undefined) {
  return (notes ?? []).filter((note) => !/grupp|person|people|persone|camera|room|colazione|breakfast/i.test(note));
}

/** Shown wherever a package has no published fare. */
export const COMING_SOON = "Coming soon";

export function packagePrice(amount: number | null) {
  return amount == null ? COMING_SOON : formatEuro(amount);
}

/** English title, with the example mark only on example trips. */
export function packageLabel(slug: string) {
  const pkg = packageBySlug(slug);
  if (!pkg) return "";
  return pkg.example ? `${pkg.en.title} (example)` : pkg.en.title;
}
