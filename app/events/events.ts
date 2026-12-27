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
    image: "/pacchetti/sartiglia.webp",
    en: {
      name: "Sa Sartiglia",
      place: "Oristano",
      month: "February",
      season: "Winter",
      description: "Sa Sartiglia is the equestrian tournament at the heart of Carnival in Oristano. A masked rider, su Componidori, leads horsemen who gallop to pierce a hanging star with a sword. Visitors see the rider being dressed, the charge marked by drums, and the acrobatic riding that follows.",
    },
    it: {
      name: "Sa Sartiglia",
      place: "Oristano",
      month: "Febbraio",
      season: "Inverno",
      description: "La Sartiglia è la giostra equestre al centro del Carnevale di Oristano. Un cavaliere mascherato, su Componidori, guida i cavalieri che al galoppo cercano di infilzare una stella sospesa con la spada. Si vedono la vestizione del capocorsa, la corsa scandita dai tamburi e le acrobazie a cavallo che seguono.",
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
      description: "The feast of Sant'Efisio is Cagliari's great May procession, kept since the vow made when the plague ended in the seventeenth century. The saint is carried from the city to Nora, the place of his martyrdom, and brought back in the days that follow. Visitors see groups from across Sardinia in traditional dress, decorated carts, horsemen and the sound of the launeddas.",
    },
    it: {
      name: "Sant'Efisio",
      place: "Cagliari",
      month: "Maggio",
      season: "Primavera",
      description: "La festa di Sant'Efisio è la grande processione di maggio a Cagliari, legata al voto fatto quando la peste cessò nel Seicento. Il santo viene accompagnato dalla città fino a Nora, luogo del martirio, e riportato indietro nei giorni seguenti. In corteo si vedono gruppi di tutta la Sardegna in abito tradizionale, carri addobbati, cavalieri e si sentono le launeddas.",
    },
  },
  {
    id: "mamoiada",
    n: "03",
    months: [1, 2],
    season: "winter",
    featured: false,
    image: "/pacchetti/carnevale-barbaricino.webp",
    en: {
      name: "Carnival of Mamoiada",
      place: "Mamoiada",
      month: "January–February",
      season: "Winter",
      description: "The Carnival of Mamoiada is one of the oldest mask rituals in Sardinia, lived in the village through January and February. The Mamuthones advance in a heavy, rhythmic step, with black wooden masks, sheepskins and a rack of cowbells. The Issohadores, in red waistcoats and white masks, set the pace and cast a rope toward the crowd.",
    },
    it: {
      name: "Carnevale di Mamoiada",
      place: "Mamoiada",
      month: "Gennaio–febbraio",
      season: "Inverno",
      description: "Il Carnevale di Mamoiada è uno dei riti di maschera più antichi della Sardegna, e si vive nel paese tra gennaio e febbraio. I Mamuthones avanzano con un passo pesante e cadenzato, la maschera nera di legno, le pelli di pecora e una fila di campanacci. Gli Issohadores, con il corpetto rosso e la maschera bianca, ne scandiscono il ritmo e lanciano una fune verso la folla.",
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
      description: "The Faradda dei Candelieri is Sassari's great August procession, listed by UNESCO as intangible heritage. It recalls a vow to the Assumption after the city was spared from plague. The guilds carry tall wooden candles on their shoulders down the main street, turning them through the crowd, as far as the church of Santa Maria di Betlem.",
    },
    it: {
      name: "Faradda dei Candelieri",
      place: "Sassari",
      month: "Agosto",
      season: "Estate",
      description: "La Faradda dei Candelieri è la grande processione di agosto a Sassari, riconosciuta dall'UNESCO come patrimonio immateriale. Ricorda un voto alla Madonna Assunta dopo che la città fu risparmiata dalla peste. I gremi portano a spalla alti candelieri di legno lungo la via principale, facendoli girare tra la folla, fino alla chiesa di Santa Maria di Betlem.",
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
      description: "Autunno in Barbagia, also called Cortes Apertas, is a circuit of weekends from September to December in the villages of Barbagia. Each stop opens the courtyards of its houses and shares the food, crafts and customs of that place. Visitors walk the lanes, watch artisans at work and taste what the village makes.",
    },
    it: {
      name: "Autunno in Barbagia",
      place: "Barbagia",
      month: "Settembre–dicembre",
      season: "Autunno",
      description: "Autunno in Barbagia, detto anche Cortes Apertas, è un circuito di fine settimana da settembre a dicembre nei paesi della Barbagia. Ogni tappa apre i cortili delle case e condivide il cibo, l'artigianato e gli usi di quel luogo. Si cammina per le vie, si vedono gli artigiani al lavoro e si assaggia ciò che produce il paese.",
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
      description: "The Cavalcata Sarda is Sassari's great secular festival in May, a parade of Sardinian dress and horsemanship. Groups from across the island walk and ride through the city in the costume of their own town, with embroidery and filigree jewellery. In the afternoon the riders perform acrobatic figures at the gallop.",
    },
    it: {
      name: "Cavalcata Sarda",
      place: "Sassari",
      month: "Maggio",
      season: "Primavera",
      description: "La Cavalcata Sarda è la grande festa laica di Sassari a maggio, una sfilata di abiti e cavalieri della Sardegna. Gruppi da tutta l'isola attraversano la città a piedi e a cavallo, nel costume del proprio paese, con ricami e gioielli in filigrana. Nel pomeriggio i cavalieri si esibiscono in figure acrobatiche al galoppo.",
    },
  },
  {
    id: "tempio",
    n: "07",
    months: [2],
    season: "winter",
    featured: false,
    image: "/pacchetti/tempio-carnival.webp",
    en: {
      name: "Carnival of Tempio",
      place: "Tempio Pausania",
      month: "February",
      season: "Winter",
      description: "The Carnival of Tempio, Lu Carrasciali, takes over the streets of Tempio Pausania in February. Allegorical floats and masked groups fill the town with satire, and King George is carried through the centre with his court. The week ends with a mock trial and the burning of his effigy, an old rite that closes the winter.",
    },
    it: {
      name: "Carnevale di Tempio",
      place: "Tempio Pausania",
      month: "Febbraio",
      season: "Inverno",
      description: "Il Carnevale di Tempio, Lu Carrasciali, occupa le strade di Tempio Pausania a febbraio. Carri allegorici e gruppi mascherati riempiono il paese di satira, e Re Giorgio attraversa il centro con la sua corte. La settimana si chiude con un processo in burla e il rogo del fantoccio, un rito antico che segna la fine dell'inverno.",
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
      description: "Time in Jazz is the August music festival based in Berchidda, created and directed by the trumpeter Paolo Fresu. Concerts spread through the town and into nearby places in northern Sardinia, in squares and open-air settings. Visitors come for jazz and for music from elsewhere, played where people already gather.",
    },
    it: {
      name: "Time in Jazz",
      place: "Berchidda",
      month: "Agosto",
      season: "Estate",
      description: "Time in Jazz è il festival musicale di agosto con base a Berchidda, ideato e diretto dal trombettista Paolo Fresu. I concerti si diffondono nel paese e nei luoghi vicini del nord Sardegna, in piazze e spazi all'aperto. Si viene per il jazz e per musiche d'altrove, suonate dove la gente si riunisce già.",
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
      description: "The Sagra del Redentore is Nuoro's August festival for the bronze statue of Christ the Redeemer, set on Monte Ortobene in 1901. Groups from all over Sardinia parade through the city in traditional costume, with horsemen and folk dance. The religious heart of the feast is the pilgrimage from the cathedral up to the statue on the mountain.",
    },
    it: {
      name: "Sagra del Redentore",
      place: "Nuoro",
      month: "Agosto",
      season: "Estate",
      description: "La Sagra del Redentore è la festa di agosto a Nuoro per la statua bronzea del Cristo Redentore, collocata sul Monte Ortobene nel 1901. Gruppi da tutta la Sardegna sfilano in città in costume tradizionale, con cavalieri e balli popolari. Il cuore religioso della festa è il pellegrinaggio dalla cattedrale fino alla statua sul monte.",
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
      description: "The Festa di San Simplicio is the feast of the patron saint of Olbia and Gallura, held in May. The town carries the saint in procession through the streets, with bands and folk groups. The days around it fill the squares with music and dance, and include the mussel festival of the gulf.",
    },
    it: {
      name: "Festa di San Simplicio",
      place: "Olbia",
      month: "Maggio",
      season: "Primavera",
      description: "La Festa di San Simplicio è la festa del patrono di Olbia e della Gallura, e si celebra a maggio. La città porta il santo in processione per le strade, con bande e gruppi folk. I giorni intorno riempiono le piazze di musica e balli, e comprendono anche la sagra delle cozze del golfo.",
    },
  },
];

export const HERO_IMAGE = "/pacchetti/carnevale-barbaricino.webp";

export const UI: Record<SiteLang, {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: [string, string];
  description: string;
  cta: string;
  collectionTitle: string;
  collectionSub: string;
  all: string;
  seasons: Record<SeasonId, string>;
  empty: string;
  dateLabel: string;
  startsIn: string;
  illustrative: string;
  location: string;
  month: string;
  season: string;
  ask: string;
  howEyebrow: string;
  howTitleBefore: string;
  howTitleAccent: string;
  howDescription: string;
  steps: { n: string; title: string; line: string }[];
}> = {
  en: {
    metaTitle: "Top 10 Events in Sardinia | Sardinia Discovery Travels",
    metaDescription: "Ten events in Sardinia, from Carnival to summer festivals, with the month and the place.",
    eyebrow: "The island, beyond the landscape",
    title: ["10 events worth", "travelling for"],
    description: "Discover the traditions, celebrations and moments that bring Sardinia to life.",
    cta: "Explore events",
    collectionTitle: "Discover the events.",
    collectionSub: "10 unmissable island experiences.",
    all: "All events",
    seasons: { winter: "Winter", spring: "Spring", summer: "Summer", autumn: "Autumn" },
    empty: "No events match this selection.",
    dateLabel: "Event date",
    startsIn: "Starts in",
    illustrative: "Dates and countdowns are illustrative.",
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
  },
  it: {
    metaTitle: "Top 10 eventi in Sardegna | Sardinia Discovery Travels",
    metaDescription: "Dieci eventi in Sardegna, dal Carnevale alle feste d'estate, con il mese e il luogo.",
    eyebrow: "L'isola, oltre il paesaggio",
    title: ["10 eventi per cui vale", "la pena viaggiare"],
    description: "Scopri le tradizioni, le feste e i momenti che danno vita alla Sardegna.",
    cta: "Esplora gli eventi",
    collectionTitle: "Scopri gli eventi.",
    collectionSub: "10 esperienze imperdibili dell'isola.",
    all: "Tutti gli eventi",
    seasons: { winter: "Inverno", spring: "Primavera", summer: "Estate", autumn: "Autunno" },
    empty: "Nessun evento corrisponde a questa selezione.",
    dateLabel: "Data",
    startsIn: "Mancano",
    illustrative: "Date e conti alla rovescia sono illustrativi.",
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
  },
};
