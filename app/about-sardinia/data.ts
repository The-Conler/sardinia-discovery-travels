import type { SiteLang } from "../siteLang";

/**
 * Editable facts for /about-sardinia/.
 * `operators` lists public carriers only (not travel partners). Clear an array to hide that line.
 * Photo files live in public/images/about-sardinia/stock/. Swap a file and keep the name.
 */
export type Lang = SiteLang;

type L = Record<Lang, string>;

export const PHOTOS: {
  hero: string | null;
  discover: string | null;
  pace: [string | null, string | null, string | null, string | null];
  islands: [string | null, string | null, string | null, string | null, string | null];
} = {
  hero: "/images/about-sardinia/stock/hero.webp",
  discover: "/images/about-sardinia/stock/discover.webp",
  pace: [
    "/images/about-sardinia/stock/pace-car.webp",
    "/images/about-sardinia/stock/pace-transfer.webp",
    "/images/about-sardinia/stock/pace-public.webp",
    "/images/about-sardinia/stock/pace-wheels.webp",
  ],
  islands: [
    "/images/about-sardinia/stock/island-maddalena.webp",
    "/images/about-sardinia/stock/island-asinara.webp",
    "/images/about-sardinia/stock/island-tavolara.webp",
    "/images/about-sardinia/stock/island-carloforte.webp",
    "/images/about-sardinia/stock/island-sant-antioco.webp",
  ],
};

/** Same Openpolis / ISTAT outline used on the Blue Zone map. */
export const ISLAND =
  "M40.5 151.3L36.6 150.6L31.0 133.6L19.1 138.0L21.2 132.2L18.1 129.0L14.1 139.6L12.2 135.0L11.4 128.0L16.9 125.2L19.3 117.6L10.0 108.3L21.1 83.0L15.6 71.0L18.9 64.1L23.4 68.4L23.7 76.9L31.9 86.4L57.1 92.0L69.5 87.9L83.5 74.7L95.3 73.3L107.2 54.0L113.3 51.2L124.0 36.5L143.1 29.7L144.2 17.2L141.2 13.9L153.0 11.9L158.8 17.2L158.4 23.8L159.9 19.0L160.1 23.7L164.1 21.9L165.6 25.2L169.6 21.1L170.5 25.6L177.4 26.7L175.1 30.4L180.0 34.4L179.7 40.0L183.1 32.9L190.2 30.4L192.6 38.2L196.1 37.9L188.1 57.5L195.3 52.2L194.6 58.4L199.6 55.1L208.7 60.1L201.8 58.5L198.4 61.6L197.1 72.3L187.7 75.0L195.3 73.6L198.9 77.5L206.1 73.8L202.7 79.4L216.9 87.8L211.5 89.3L209.6 98.5L215.6 104.8L215.4 112.4L219.9 118.1L220.1 132.2L230.0 145.5L221.7 170.6L211.0 180.5L203.5 196.0L207.7 216.1L218.0 228.0L211.7 245.1L211.7 251.7L215.4 255.1L211.0 260.4L212.9 269.0L206.5 306.0L206.3 340.9L200.1 360.8L204.8 370.5L198.0 376.8L195.6 388.9L197.6 393.1L190.1 403.7L190.5 407.9L187.7 401.3L179.3 402.9L164.2 387.9L150.1 383.7L143.4 392.0L136.9 386.2L127.6 393.5L123.6 402.7L124.7 409.4L129.5 409.7L125.8 410.4L128.4 415.0L126.0 425.1L103.7 448.0L86.2 436.9L78.9 441.3L75.8 450.0L76.6 444.6L71.6 444.8L73.1 434.7L68.9 433.4L66.2 425.8L67.3 419.4L61.6 414.4L53.5 415.2L50.1 431.1L45.2 432.4L38.2 407.4L48.0 405.3L53.3 414.8L56.1 409.8L53.3 403.5L49.8 404.2L49.4 396.6L46.5 393.8L46.1 397.9L40.6 385.7L49.4 372.2L41.2 356.8L46.3 346.9L42.3 341.7L53.8 315.6L50.3 286.5L52.4 284.6L58.0 294.5L63.5 279.7L63.6 267.8L66.6 267.1L56.6 258.7L49.2 268.2L48.8 262.9L44.5 259.8L43.8 245.9L46.5 239.1L41.7 235.7L51.6 232.9L56.7 226.4L51.9 209.8L55.5 192.0L52.3 183.9L42.4 180.1L44.8 167.3L40.5 151.3ZM34.1 37.0L37.9 42.7L36.7 48.0L29.2 47.2L23.2 54.7L26.2 61.2L20.0 61.4L21.3 51.6L34.1 37.0ZM183.6 14.2L183.5 28.2L179.0 24.8L183.6 14.2ZM32.9 390.9L32.5 406.4L24.9 405.4L22.1 395.8L32.9 390.9ZM177.1 10.0L179.5 19.6L172.2 20.6L171.5 16.3L177.1 10.0Z";

export type Link = { label: L; href: string };

export type Place = {
  id: string;
  x: number;
  y: number;
  code?: string;
  name: L;
  area: L;
  body: L;
  links: Link[];
  /** Public carriers. Not partners. Empty array hides the line. */
  operators: string[];
};

export const AIRPORTS: Place[] = [
  {
    id: "olb",
    x: 192,
    y: 74,
    code: "OLB",
    name: { en: "Olbia Costa Smeralda", it: "Olbia Costa Smeralda" },
    area: { en: "North-east", it: "Nord-est" },
    body: {
      en: "The airport for the Costa Smeralda and Gallura, in the municipality of Olbia. Car rental desks, taxis and buses run from the terminal. It is run by GEASAR.",
      it: "L'aeroporto della Costa Smeralda e della Gallura, nel comune di Olbia. In aeroporto ci sono autonoleggi, taxi e autobus. È gestito da GEASAR.",
    },
    links: [{ label: { en: "Airport website", it: "Sito dell'aeroporto" }, href: "https://www.geasar.it/" }],
    operators: [],
  },
  {
    id: "aho",
    x: 34,
    y: 98,
    code: "AHO",
    name: { en: "Alghero-Fertilia", it: "Alghero-Fertilia" },
    area: { en: "North-west", it: "Nord-ovest" },
    body: {
      en: "Alghero Riviera del Corallo airport sits at Fertilia, about 10 km north of Alghero. Taxis, buses and car rental desks serve the terminal. It is run by SOGEAAL.",
      it: "L'aeroporto di Alghero Riviera del Corallo è a Fertilia, a circa 10 km a nord di Alghero. Taxi, autobus e autonoleggi servono il terminal. È gestito da SOGEAAL.",
    },
    links: [{ label: { en: "Airport website", it: "Sito dell'aeroporto" }, href: "https://www.aeroportodialghero.it/" }],
    operators: [],
  },
  {
    id: "cag",
    x: 168,
    y: 388,
    code: "CAG",
    name: { en: "Cagliari-Elmas", it: "Cagliari-Elmas" },
    area: { en: "South", it: "Sud" },
    body: {
      en: "The airport of the regional capital, in Elmas, a few kilometres from Cagliari. A railway station and buses connect it with the city, alongside taxis and car rental. It is run by SOGAER.",
      it: "L'aeroporto del capoluogo, a Elmas, a pochi chilometri da Cagliari. Una stazione ferroviaria e gli autobus lo collegano alla città, insieme a taxi e autonoleggi. È gestito da SOGAER.",
    },
    links: [
      { label: { en: "Airport website", it: "Sito dell'aeroporto" }, href: "https://www.sogaer.it/" },
      { label: { en: "Sardegna Mobilità", it: "Sardegna Mobilità" }, href: "https://www.sardegnamobilita.it/informazioni-sul-trasporto-aereo" },
    ],
    operators: [],
  },
];

export const PORTS: Place[] = [
  {
    id: "olbia",
    x: 186,
    y: 86,
    name: { en: "Olbia", it: "Olbia" },
    area: { en: "North-east", it: "Nord-est" },
    body: {
      en: "The main passenger port for the north-east and the Costa Smeralda. Ferries sail to Civitavecchia, Genoa and Livorno. The sailing to Piombino runs in the summer season.",
      it: "Il principale porto passeggeri del nord-est e della Costa Smeralda. I traghetti collegano Civitavecchia, Genova e Livorno. La tratta per Piombino è stagionale, d'estate.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
    operators: ["Moby", "Tirrenia"],
  },
  {
    id: "golfo-aranci",
    x: 208,
    y: 58,
    name: { en: "Golfo Aranci", it: "Golfo Aranci" },
    area: { en: "North-east", it: "Nord-est" },
    body: {
      en: "A passenger port just north of Olbia, and one of the closest sailings to mainland Italy. The regular connection is with Livorno.",
      it: "Porto passeggeri appena a nord di Olbia, tra i collegamenti più vicini alla penisola. La tratta regolare è con Livorno.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
    operators: ["Corsica Sardinia Ferries"],
  },
  {
    id: "porto-torres",
    x: 86,
    y: 64,
    name: { en: "Porto Torres", it: "Porto Torres" },
    area: { en: "North-west", it: "Nord-ovest" },
    body: {
      en: "The main commercial and passenger port of the north-west. Year-round sailings reach Genoa. The Civitavecchia connection is seasonal.",
      it: "Il principale porto commerciale e passeggeri del nord-ovest. I collegamenti con Genova sono annuali. La tratta per Civitavecchia è stagionale.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
    operators: ["Grandi Navi Veloci", "SNAV", "Grimaldi Lines"],
  },
  {
    id: "arbatax",
    x: 208,
    y: 236,
    name: { en: "Arbatax", it: "Arbatax" },
    area: { en: "East", it: "Est" },
    body: {
      en: "The port of Ogliastra, at Tortolì. Ferries connect it with Genoa and Civitavecchia, and with Cagliari.",
      it: "Il porto dell'Ogliastra, a Tortolì. I traghetti lo collegano con Genova e Civitavecchia, e con Cagliari.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
    operators: ["Tirrenia"],
  },
  {
    id: "cagliari-port",
    x: 156,
    y: 404,
    name: { en: "Cagliari", it: "Cagliari" },
    area: { en: "South", it: "Sud" },
    body: {
      en: "The historic port of the capital. Passenger ferries connect it with Civitavecchia, Naples and Palermo.",
      it: "Il porto storico del capoluogo. I traghetti passeggeri lo collegano con Civitavecchia, Napoli e Palermo.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
    operators: ["Tirrenia"],
  },
];

export type Pace = {
  id: string;
  title: L;
  line: L;
  body: L;
  links: Link[];
};

export const PACE: Pace[] = [
  {
    id: "car",
    title: { en: "Car rental", it: "Noleggio auto" },
    line: { en: "Discover the island independently.", it: "Scopri l'isola in autonomia." },
    body: {
      en: "Rental desks are at Olbia, Alghero and Cagliari airports. You need a full driving licence. If it is not in Italian, carry an International Driving Permit or an official translation. Traffic keeps to the right. Historic centres use limited-traffic zones (ZTL), and town parking is often paid. Inland roads are narrow and winding.",
      it: "Gli autonoleggi sono negli aeroporti di Olbia, Alghero e Cagliari. Serve una patente completa. Se non è in italiano, porta un permesso internazionale o una traduzione ufficiale. Si guida a destra. I centri storici hanno zone a traffico limitato (ZTL) e i parcheggi in paese sono spesso a pagamento. Le strade dell'interno sono strette e piene di curve.",
    },
    links: [],
  },
  {
    id: "transfer",
    title: { en: "Private transfers", it: "Trasferimenti privati" },
    line: { en: "Travel comfortably between destinations.", it: "Viaggia comodo tra una tappa e l'altra." },
    body: {
      en: "A driver can meet you at the airport or the port and take you to your stay. This is a service we arrange.",
      it: "Un autista può aspettarti in aeroporto o al porto e accompagnarti alla struttura. È un servizio che organizziamo noi.",
    },
    links: [{ label: { en: "Private transfers", it: "Trasferimenti privati" }, href: "/private-transfers" }],
  },
  {
    id: "public",
    title: { en: "Public transport", it: "Trasporto pubblico" },
    line: { en: "Explore Sardinia's bus and railway connections.", it: "Autobus e treni dell'isola." },
    body: {
      en: "ARST runs the regional buses and some railway lines. Trenitalia runs the main trains, including the link at Cagliari-Elmas airport. Tickets are sold at stations, ARST offices and on the operators' sites. Services are thinner in the mountains and on Sundays.",
      it: "L'ARST gestisce gli autobus regionali e alcune linee ferroviarie. Trenitalia gestisce i treni principali, compreso il collegamento dell'aeroporto di Cagliari-Elmas. I biglietti si comprano in stazione, negli uffici ARST e sui siti delle aziende. In montagna e la domenica i collegamenti sono più radi.",
    },
    links: [
      { label: { en: "ARST", it: "ARST" }, href: "https://www.arst.sardegna.it/" },
      { label: { en: "Trenitalia", it: "Trenitalia" }, href: "https://www.trenitalia.com/" },
      { label: { en: "Sardegna Mobilità", it: "Sardegna Mobilità" }, href: "https://www.sardegnamobilita.it/" },
    ],
  },
  {
    id: "wheels",
    title: { en: "Two wheels", it: "Due ruote" },
    line: { en: "Discover scenic routes by motorcycle or bicycle.", it: "Strade panoramiche in moto o in bici." },
    body: {
      en: "A helmet is required. The licence you need depends on the size of the motorbike. Coastal and mountain roads are scenic and often narrow, with little shade in summer. Carry water, and do not treat a bike day as a substitute for a booked transfer.",
      it: "Il casco è obbligatorio. La patente dipende dalla cilindrata. Le strade di costa e di montagna sono panoramiche e spesso strette, con poca ombra d'estate. Porta acqua, e non sostituire una giornata in bici a un trasferimento prenotato.",
    },
    links: [],
  },
];

export type Island = {
  id: string;
  name: string;
  access: L;
  reach: L;
  see: L;
  rules: L;
  links: Link[];
};

export const ISLANDS: Island[] = [
  {
    id: "maddalena",
    name: "La Maddalena",
    access: { en: "Ferry from Palau", it: "Traghetto da Palau" },
    reach: {
      en: "A short public ferry crosses from Palau to La Maddalena town. The archipelago is also the usual day by boat from the north-east coast.",
      it: "Un breve traghetto pubblico collega Palau al paese di La Maddalena. L'arcipelago è anche la classica giornata in barca dalla costa nord-orientale.",
    },
    see: {
      en: "Granite islands, clear bays and the town of La Maddalena. Budelli and its pink beach are part of the same archipelago.",
      it: "Isole di granito, baie limpide e il paese di La Maddalena. Budelli e la sua spiaggia rosa fanno parte dello stesso arcipelago.",
    },
    rules: {
      en: "The islands are a national park. Landing rules apply, and the pink beach of Budelli is closed to visitors.",
      it: "Le isole sono un parco nazionale. Valgono regole di sbarco, e la spiaggia rosa di Budelli è chiusa ai visitatori.",
    },
    links: [
      { label: { en: "Park", it: "Parco" }, href: "https://www.lamaddalenapark.it/" },
      { label: { en: "Boat days", it: "Giornate in barca" }, href: "/boat-tours" },
    ],
  },
  {
    id: "asinara",
    name: "Asinara",
    access: { en: "Ferry from Porto Torres or Stintino", it: "Traghetto da Porto Torres o Stintino" },
    reach: {
      en: "Boats leave from Stintino and from Porto Torres. The island is visited on foot, by the park's own shuttle, or from the sea.",
      it: "Le barche partono da Stintino e da Porto Torres. L'isola si visita a piedi, con la navetta del parco o dal mare.",
    },
    see: {
      en: "A wild national park of coves, maquis and white donkeys. Cala Sabina is the best-known bay.",
      it: "Un parco nazionale selvaggio di cale, macchia e asinelli bianchi. Cala Sabina è la baia più nota.",
    },
    rules: {
      en: "Access is regulated by the park. Private cars are not the way to tour the island, and you follow the park's routes and permits.",
      it: "L'accesso è regolato dal parco. Non si gira l'isola con l'auto propria, e si seguono percorsi e permessi del parco.",
    },
    links: [
      { label: { en: "Park", it: "Parco" }, href: "https://www.parcoasinara.org/" },
      { label: { en: "Boat days", it: "Giornate in barca" }, href: "/boat-tours" },
    ],
  },
  {
    id: "tavolara",
    name: "Tavolara",
    access: { en: "Boat from Porto San Paolo", it: "Barca da Porto San Paolo" },
    reach: {
      en: "Boats leave from Porto San Paolo, south of Olbia. Day trips also sail from Olbia, Golfo Aranci and San Teodoro.",
      it: "Le barche partono da Porto San Paolo, a sud di Olbia. Le uscite in giornata partono anche da Olbia, Golfo Aranci e San Teodoro.",
    },
    see: {
      en: "A limestone island that rises straight from the sea, with a small landing at Spalmatore di Terra.",
      it: "Un'isola di calcare che sale dritta dal mare, con un piccolo approdo a Spalmatore di Terra.",
    },
    rules: {
      en: "Tavolara sits in a marine protected area. Landing and anchoring follow the reserve's rules.",
      it: "Tavolara è in un'area marina protetta. Sbarco e ancoraggio seguono le regole della riserva.",
    },
    links: [
      { label: { en: "Marine area", it: "Area marina" }, href: "https://www.amptavolara.com/" },
      { label: { en: "Boat days", it: "Giornate in barca" }, href: "/boat-tours" },
    ],
  },
  {
    id: "san-pietro",
    name: "San Pietro",
    access: { en: "Ferry to Carloforte", it: "Traghetto per Carloforte" },
    reach: {
      en: "Ferries run from Portovesme (Portoscuso) and from Calasetta, on Sant'Antioco, to Carloforte.",
      it: "I traghetti partono da Portovesme (Portoscuso) e da Calasetta, a Sant'Antioco, per Carloforte.",
    },
    see: {
      en: "Carloforte is a Ligurian-speaking town of alleys, tuna history and cliffs on the south-west coast.",
      it: "Carloforte è un paese di lingua ligure, di vicoli, storia del tonno e falesie sulla costa sud-occidentale.",
    },
    rules: {
      en: "The island is lived in year round. No national-park permit is required for the town.",
      it: "L'isola è abitata tutto l'anno. Per il paese non serve un permesso da parco nazionale.",
    },
    links: [{ label: { en: "Port authority", it: "Autorità portuale" }, href: "https://www.adspmaredisardegna.it/i-porti/" }],
  },
  {
    id: "sant-antioco",
    name: "Sant'Antioco",
    access: { en: "Accessible by road", it: "Si raggiunge su strada" },
    reach: {
      en: "A causeway and a road bridge join Sant'Antioco to the mainland, so you drive or take a bus across. Calasetta, on the island, is the ferry port for Carloforte.",
      it: "Un istmo e un ponte stradale uniscono Sant'Antioco alla terraferma: si arriva in auto o in autobus. Calasetta, sull'isola, è il porto dei traghetti per Carloforte.",
    },
    see: {
      en: "The town of Sant'Antioco, the Punic tophet and the beaches of the south-west.",
      it: "Il paese di Sant'Antioco, il tofet punico e le spiagge del sud-ovest.",
    },
    rules: {
      en: "The island is part of everyday Sardinia. Beach and archaeological sites keep their own visiting rules.",
      it: "L'isola fa parte della Sardegna di tutti i giorni. Spiagge e aree archeologiche hanno le loro regole di visita.",
    },
    links: [],
  },
];

export type Tip = { id: string; title: L; body: L; icon: string };

export const TIPS: Tip[] = [
  {
    id: "season",
    icon: "sun",
    title: { en: "Best time to visit", it: "Periodo migliore" },
    body: {
      en: "Late spring and early autumn are the easiest months: warm sea, open trails and fewer crowds. July and August are hot and busy. Winter is mild on the coast and quiet inland.",
      it: "Tarda primavera e inizio autunno sono i mesi più comodi: mare caldo, sentieri aperti e meno folla. Luglio e agosto sono caldi e affollati. L'inverno è mite in costa e quieto nell'interno.",
    },
  },
  {
    id: "language",
    icon: "chat",
    title: { en: "Language", it: "Lingua" },
    body: {
      en: "Italian is the everyday language. Sardinian is also spoken, and in tourist towns you will often be understood in English.",
      it: "L'italiano è la lingua di tutti i giorni. Si parla anche il sardo e, nei paesi turistici, spesso si viene capiti in inglese.",
    },
  },
  {
    id: "money",
    icon: "card",
    title: { en: "Currency & payments", it: "Moneta e pagamenti" },
    body: {
      en: "The currency is the euro. Cards are widely accepted in towns. Small villages, markets and beach kiosks still prefer cash.",
      it: "La moneta è l'euro. Le carte sono diffuse nei centri. Nei paesi piccoli, ai mercati e ai chioschi in spiaggia si preferisce ancora il contante.",
    },
  },
  {
    id: "drive",
    icon: "car",
    title: { en: "Driving in Sardinia", it: "Guidare in Sardegna" },
    body: {
      en: "Drive on the right. A full licence is required, with an International Driving Permit or a translation if it is not in Italian. Watch for ZTL zones, and allow extra time on mountain roads.",
      it: "Si guida a destra. Serve la patente, con permesso internazionale o traduzione se non è in italiano. Attenzione alle ZTL, e calcola più tempo sulle strade di montagna.",
    },
  },
  {
    id: "power",
    icon: "plug",
    title: { en: "Electricity & sockets", it: "Elettricità e prese" },
    body: {
      en: "230 volts, 50 Hz. Sockets are European types C, F and L. A simple European adapter covers most chargers.",
      it: "230 volt, 50 Hz. Le prese sono europee, tipi C, F e L. Un adattatore europeo basta per la maggior parte dei caricabatterie.",
    },
  },
  {
    id: "sos",
    icon: "phone",
    title: { en: "Emergency information", it: "Emergenze" },
    body: {
      en: "Dial 112 for any emergency. It reaches ambulance, fire and police. In the mountains and at sea, say where you are as clearly as you can.",
      it: "Il 112 è il numero unico di emergenza. Raggiunge ambulanza, vigili del fuoco e polizia. In montagna e in mare, indica il punto nel modo più chiaro possibile.",
    },
  },
  {
    id: "net",
    icon: "wifi",
    title: { en: "Internet & mobile connectivity", it: "Internet e rete mobile" },
    body: {
      en: "Coverage is good in towns and along much of the coast. It drops in the mountains, inside parks and in some coves. Download maps before a remote day.",
      it: "La copertura è buona nei centri e su buona parte della costa. Cala in montagna, nei parchi e in alcune cale. Scarica le mappe prima di una giornata isolata.",
    },
  },
  {
    id: "beaches",
    icon: "waves",
    title: { en: "Beaches & protected areas", it: "Spiagge e aree protette" },
    body: {
      en: "Most beaches are public. National parks and marine reserves set their own rules on landing, anchoring and drones. Follow the signs rather than a social-media pin.",
      it: "La maggior parte delle spiagge è pubblica. Parchi nazionali e riserve marine hanno regole proprie su sbarco, ancoraggio e droni. Segui i cartelli, non il pin di un social.",
    },
  },
  {
    id: "tips",
    icon: "info",
    title: { en: "Useful travel tips", it: "Consigli utili" },
    body: {
      en: "In summer, book ferries and the most popular boat days ahead. Carry water on walks. A light layer is enough on the coast in the evening; the interior is cooler.",
      it: "D'estate prenota in anticipo traghetti e le giornate in barca più richieste. Porta acqua nelle passeggiate. In costa la sera basta una giacca leggera; l'interno è più fresco.",
    },
  },
];

export const COPY = {
  en: {
    metaTitle: "About Sardinia | Sardinia Discovery Travels",
    metaDescription: "A practical guide to reaching Sardinia, moving around the island and visiting the smaller islands.",
    eyebrow: "Your guide to the island",
    badge: "Island guide",
    explore: "Explore the guide",
    exploreLead: "Getting here · Getting around · Islands",
    titleA: "Sardinia.",
    titleB: "An island of possibilities.",
    lead: "Everything you need to know before discovering the island.",
    jumps: [
      { href: "#getting-here", label: "Getting here" },
      { href: "#getting-around", label: "Getting around" },
      { href: "#islands", label: "Explore the islands" },
    ],
    discoverTitle: "One island. Endless discoveries.",
    discover: "From the turquoise waters of the Mediterranean to the mountain villages of its interior, Sardinia offers a remarkable diversity of landscapes, cultures and traditions.",
    hereTitle: "Getting to Sardinia.",
    hereLead: "By air or by sea. Choose where your journey begins.",
    plane: "By plane",
    ferry: "By ferry",
    operators: "Operators",
    mapLabel: "Sardinia, with arrival points marked",
    paceTitle: "Explore at your own pace.",
    islandsTitle: "Beyond the mainland.",
    islandsLead: "Discover the smaller islands surrounding Sardinia.",
    reach: "How to get there",
    see: "What you find",
    rules: "Protected areas",
    knowTitle: "Good to know.",
    ctaA: "Your Sardinian journey.",
    ctaB: "It starts here.",
    ctaNote: "Let us help you plan every detail.",
    ctaLabel: "Plan your trip",
  },
  it: {
    metaTitle: "Scopri la Sardegna | Sardinia Discovery Travels",
    metaDescription: "Una guida pratica per arrivare in Sardegna, spostarsi sull'isola e visitare le isole minori.",
    eyebrow: "La tua guida all'isola",
    badge: "Guida dell'isola",
    explore: "Esplora la guida",
    exploreLead: "Arrivare · Muoversi · Le isole",
    titleA: "Sardegna.",
    titleB: "Un'isola di possibilità.",
    lead: "Tutto quello che serve sapere prima di scoprire l'isola.",
    jumps: [
      { href: "#getting-here", label: "Arrivare" },
      { href: "#getting-around", label: "Muoversi" },
      { href: "#islands", label: "Le isole" },
    ],
    discoverTitle: "Un'isola. Scoperte senza fine.",
    discover: "Dalle acque turchesi del Mediterraneo ai paesi di montagna dell'interno, la Sardegna offre una straordinaria varietà di paesaggi, culture e tradizioni.",
    hereTitle: "Arrivare in Sardegna.",
    hereLead: "In aereo o via mare. Scegli dove inizia il viaggio.",
    plane: "In aereo",
    ferry: "In traghetto",
    operators: "Compagnie",
    mapLabel: "La Sardegna, con i punti di arrivo",
    paceTitle: "Al tuo ritmo.",
    islandsTitle: "Oltre la terraferma.",
    islandsLead: "Scopri le isole minori intorno alla Sardegna.",
    reach: "Come arrivare",
    see: "Cosa si trova",
    rules: "Aree protette",
    knowTitle: "Buono a sapersi.",
    ctaA: "Il tuo viaggio in Sardegna.",
    ctaB: "Inizia qui.",
    ctaNote: "Ti aiutiamo a organizzare ogni dettaglio.",
    ctaLabel: "Organizza il viaggio",
  },
} as const;
