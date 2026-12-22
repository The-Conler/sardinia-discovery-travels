import { niedduOffroadPhotos, orgosoloOffroadPhotos } from "../styled-experiences/exploring";
import { nadirOffroadPhotos } from "../styled-experiences/nadir";

export type Area = "Gallura" | "Supramonte" | "Barbagia" | "Ogliastra";
export type TourKind = "Half day" | "Full day";

export const AREAS: { id: Area; img: string; pos?: string; text: string }[] = [
  { id: "Gallura", img: "/off-road/area-gallura.webp", pos: "50% 55%", text: "Granite hills around Tempio Pausania and the tracks up Monte Limbara." },
  { id: "Supramonte", img: "/off-road/area-supramonte.webp", pos: "50% 50%", text: "Limestone plateaus and canyons above Oliena, Dorgali and Baunei." },
  { id: "Barbagia", img: "/off-road/area-barbagia.webp", pos: "50% 45%", text: "Mountain villages, chestnut woods and the slopes of the Gennargentu." },
  { id: "Ogliastra", img: "/off-road/area-ogliastra.webp", pos: "50% 55%", text: "High ground between the Gennargentu and the east coast." },
];

export const TOUR_KINDS: TourKind[] = ["Half day", "Full day"];

export type Fact = { icon: string; label: string };

export type TourGroup = "Quad tours" | "Buggy tours" | "4x4 tours";
export const TOUR_GROUPS: TourGroup[] = ["Quad tours", "Buggy tours", "4x4 tours"];

export type Tour = {
  id: string;
  name: string;
  /** Italian name, when this tour has one. Quad tours stay English. */
  nameIt?: string;
  group: TourGroup;
  /** Type line under the name. */
  meta: string;
  metaIt?: string;
  /** Price as given by the operator, written "180 €". Shown on the card when known. */
  price?: string;
  /** External booking page (opens in a new tab). */
  book?: string;
  /** Empty when the area is agreed with the guest. */
  area: Area | "";
  /** Empty when the page does not say half day or full day. */
  kind: TourKind | "";
  img: string;
  pos?: string;
  text: string;
  textIt?: string;
  facts: Fact[];
  /** This tour's own photographs. When set, the page does not add stock photos. */
  photos?: string[];
  /** Shown large at the bottom of the card, in place of a price. */
  length: string;
};

/*
 * Quad tours supplied by the client (October 2026) with their own photos.
 * Descriptions were given in Italian; the site is English only (no Italian
 * locale on this page), so the originals are kept here in comments.
 * TODO: confirm where the quad tours start (area and meeting point) and their prices.
 */
const CLIENT_TOURS: Tour[] = [
  {
    id: "quad-the-mines",
    name: "Quad tour The Mines",
    group: "Quad tours",
    meta: "Quad tour",
    area: "",
    kind: "Half day",
    img: "/off-road/quad-the-mines.webp",
    pos: "50% 55%",
    // "Un percorso avvincente, unico, meraviglioso"
    text: "A gripping, one of a kind and beautiful route.",
    facts: [
      { icon: "mountain", label: "Easy" },
      { icon: "clock", label: "3 to 4 h" },
      { icon: "route", label: "70 km" },
    ],
    length: "3 to 4 hours",
  },
  {
    id: "quad-red-sands",
    name: "Quad tour Red Sands",
    group: "Quad tours",
    meta: "Quad tour",
    area: "",
    kind: "Half day",
    img: "/off-road/quad-red-sands.webp",
    pos: "50% 60%",
    // "Suggestivo, difficoltà tecnica e presenza di ostacoli"
    text: "A striking route with technical sections and obstacles.",
    facts: [
      { icon: "mountain", label: "Medium" },
      { icon: "clock", label: "4 to 5 h" },
      { icon: "route", label: "90 km" },
    ],
    length: "4 to 5 hours",
  },
  {
    id: "quad-villa-ginestra",
    name: "Quad tour Villa Ginestra",
    group: "Quad tours",
    meta: "Quad tour",
    area: "",
    kind: "Full day",
    img: "/off-road/quad-villa-ginestra.webp",
    pos: "50% 60%",
    // "Difficile ed emozionante, con ostacoli naturali."
    text: "Hard and thrilling, with natural obstacles.",
    facts: [
      { icon: "mountain", label: "Hard" },
      { icon: "clock", label: "6 to 7 h" },
      { icon: "route", label: "100 km" },
    ],
    length: "6 to 7 hours",
  },
  {
    id: "buggy-gennargentu",
    name: "Buggy tour on the Gennargentu",
    nameIt: "Tour in buggy sul Gennargentu",
    group: "Buggy tours",
    meta: "Buggy tour",
    metaIt: "Tour in buggy",
    area: "Barbagia",
    kind: "",
    img: "/off-road/buggy/mountain.webp",
    text: "A 4x4 buggy excursion for a small group of up to 4 people, through the Barbagia of Aritzo and Belvì, from the Gennargentu to the hills of Mandrolisai, among chestnut, holm-oak and cork woods. The ride to the plateau takes about 35 minutes. On the plateau at 1,400 metres there is a walk of about 30 minutes, then the return is by buggy on the opposite side, with a view of the Piana di Gesturi.",
    textIt: "Un’escursione in buggy 4x4 per un gruppo ristretto, al massimo 4 partecipanti, tra la Barbagia di Aritzo e quella di Belvì, dal massiccio del Gennargentu alle colline del Mandrolisai, tra boschi di castagni, lecci e querce da sughero. Il percorso in buggy fino all’altopiano dura circa 35 minuti. Sull’altopiano a 1.400 metri si prosegue a piedi per circa 30 minuti, poi si rientra in buggy sul lato opposto, con vista sulla Piana di Gesturi.",
    facts: [{ icon: "users", label: "Up to 4" }],
    photos: [
      "/off-road/buggy/mountain.webp",
      "/off-road/buggy/plateau.webp",
      "/off-road/buggy/woods.webp",
      "/off-road/buggy/hill.webp",
      "/off-road/buggy/road.webp",
      "/off-road/buggy/lane.webp",
      "/off-road/buggy/line.webp",
      "/off-road/buggy/g1.webp",
      "/off-road/buggy/g2.webp",
      "/off-road/buggy/g3.webp",
      "/off-road/buggy/g4.webp",
      "/off-road/buggy/g5.webp",
      "/off-road/buggy/side.webp",
    ],
    length: "",
  },
  {
    id: "offroad-farm-lunch",
    name: "4x4 off-road excursion with a farm lunch",
    nameIt: "Escursione 4x4 con pranzo contadino",
    group: "4x4 tours",
    meta: "4x4 tour",
    metaIt: "Tour 4x4",
    area: "",
    kind: "Full day",
    img: nadirOffroadPhotos[0],
    text: "A day by 4x4 through the Marganai woods in the Iglesiente, from Cagliari. The route passes the karst ground of Domusnovas, the Reigraxius and Sa Duchessa mines, the Marganai deer oasis, and the empty village of Arenas. Lunch is at a mountain hut: cured meats and cheeses, carasau bread, pasta, seasonal vegetables, rustic desserts and house wine. The return to Cagliari is set for 17:00. Closed shoes, a hat and water are recommended. The page gives 8 hours.",
    textIt: "Una giornata in 4x4 nei boschi del Marganai, nell’Iglesiente, da Cagliari. Il percorso passa dal carsismo di Domusnovas, dalle miniere di Reigraxius e Sa Duchessa, dall’oasi dei cervi del Marganai e dal villaggio disabitato di Arenas. Il pranzo è in una capanna di montagna: salumi e formaggi, pane carasau, pasta, verdure di stagione, dolci rustici e vino della casa. Il rientro a Cagliari è previsto alle 17:00. Sono consigliate scarpe chiuse, cappello e acqua. La pagina indica 8 ore.",
    facts: [{ icon: "clock", label: "8 h" }],
    photos: nadirOffroadPhotos,
    length: "8 hours",
  },
  {
    id: "offroad-monte-nieddu-cascate",
    name: "4x4 to the Rio Pitrisconi waterfalls, Monte Nieddu",
    nameIt: "4x4 alle cascate del Rio Pitrisconi, Monte Nieddu",
    group: "4x4 tours",
    meta: "4x4 tour",
    metaIt: "Tour 4x4",
    area: "Gallura",
    kind: "Half day",
    img: niedduOffroadPhotos[0],
    text: "A half-day 4x4 on Monte Nieddu, behind San Teodoro, a few kilometres south of Olbia. The page names Punta Maggiore at 970 metres as one of the highest peaks in Gallura, and woods of oak, downy oak and cork oak. The drive goes to the Pala di Monti viewpoint, with the Gulf of Olbia, Tavolara, San Teodoro and its lagoon, then a walk at Pitrisconi to the natural pools and the waterfall of Rio Pitrisconi. There is a stop at the Vedetta Palemonti viewpoint at 615 metres, and a tasting of typical products at the end. Included: the 4x4, a certified guide, and the tasting. Bring a swimsuit, a towel and trainers.",
    textIt: "Un 4x4 di mezza giornata sul Monte Nieddu, alle spalle di San Teodoro, pochi chilometri a sud di Olbia. La pagina indica Punta Maggiore a 970 metri come una delle vette più alte della Gallura, e boschi di querce, roverelle e sughere. Si va al punto panoramico di Pala di Monti, con il Golfo di Olbia, Tavolara, San Teodoro e la laguna, poi una passeggiata a Pitrisconi fino alle piscine naturali e alla cascata del Rio Pitrisconi. C’è una sosta alla Vedetta Palemonti a 615 metri, e una degustazione di prodotti tipici alla fine. Incluso: il 4x4, una guida certificata e la degustazione. Porta costume, asciugamano e scarpe da ginnastica.",
    facts: [{ icon: "clock", label: "Half day" }],
    photos: niedduOffroadPhotos,
    length: "Half day",
  },
  {
    id: "offroad-orgosolo-monte-novo",
    name: "4x4 to Orgosolo and Monte Novo San Giovanni",
    nameIt: "4x4 a Orgosolo e Monte Novo San Giovanni",
    group: "4x4 tours",
    meta: "4x4 tour",
    metaIt: "Tour 4x4",
    area: "Barbagia",
    kind: "Full day",
    img: orgosoloOffroadPhotos[0],
    text: "A full day from Olbia, San Teodoro and Padru to Orgosolo and Monte Novo San Giovanni. The page calls it easy and suitable for everyone. It includes the village and its murals, then a guided walk. A track through thick wood reaches a clearing and the limestone tacco of Monte Novo San Giovanni. A rock stair climbs to the top at 1,360 metres, with a view all round the mountains of the centre of Sardinia. Included: the 4x4, a certified guide, and shoes. Bring trainers. The page does not give a price.",
    textIt: "Una giornata intera da Olbia, San Teodoro e Padru a Orgosolo e Monte Novo San Giovanni. La pagina la descrive facile e adatta a tutti. Include il paese e i murales, poi una camminata guidata. Una carrareccia nel bosco arriva a una radura e al tacco calcareo di Monte Novo San Giovanni. Una scalinata rocciosa sale alla cima a 1.360 metri, con vista a 360 gradi sulle montagne del centro della Sardegna. Incluso: il 4x4, una guida certificata e le scarpe. Porta scarpe da ginnastica. La pagina non indica un prezzo.",
    facts: [{ icon: "clock", label: "Full day" }],
    photos: orgosoloOffroadPhotos,
    length: "Full day",
  },
];

export const TOURS: Tour[] = CLIENT_TOURS;

// What the live site lists as included on its 4x4 tours (sardiniadiscoverytravels.com/our-tours).
// TODO: confirm with the team which of these apply to every tour.
export const INCLUDED: { icon: string; title: string; text: string }[] = [
  { icon: "user", title: "An experienced guide", text: "Listed with the full day tour on mountain tracks." },
  { icon: "car", title: "Private transfer", text: "From where you stay on the full day tour, for up to 5 people within 50 km of the start." },
];

export const PHOTO_CREDITS: { file: string; title: string; author: string; license: string; url: string }[] = [
  { file: "Hero", title: "Supramonte, Richtung Scala e’ Pradu", author: "Falk2", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:14_674_Supramonte,_Richtung_Scala_e%E2%80%99_Pradu.webp" },
  { file: "Gallura", title: "Monte Limbara (05)", author: "Gianni Careddu", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Monte_Limbara_(05).webp" },
  { file: "Supramonte", title: "Supramonte view from Punta Sos Nidos", author: "Rafael Brix", license: "CC BY 2.5", url: "https://commons.wikimedia.org/wiki/File:Supramonte_view-from-Punta-Sos-Nidos-to-North-East_2.webp" },
  { file: "Barbagia", title: "Gennargentu view 1996", author: "JopkeB", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Gennargentu_view_1996.webp" },
  { file: "Ogliastra", title: "Talana Orrunori, vista Gennargentu", author: "Enzo Encius", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Talana_Orrunori,_vista_Gennargentu.webp" },
];

export const STAY_AREAS = ["North", "South", "East", "West", "Inland", "Not sure"] as const;
export const STAY_TYPES = ["Hotel", "Villa", "Apartment", "Agriturismo", "Any"] as const;
export const BUDGETS = ["Under €100", "€100 to €200", "€200 to €350", "Over €350", "Not sure yet"];

/* ---------- Tour pages (/off-road/[slug]) ---------- */

export const tourHref = (t: Tour) => `/off-road/${t.id}`;
export const tourBySlug = (slug: string) => TOURS.find((t) => t.id === slug);

/** The value shown in the card's bottom bar: the price when known, otherwise the duration. */
export const barValue = (t: Tour) => (t.price ? { label: "Price", value: t.price } : { label: "Duration", value: t.length });

/** Chips on the card. When the bar shows the duration, the duration chip is dropped. */
export const cardFacts = (t: Tour) => (t.price ? t.facts : t.facts.filter((f) => f.icon !== "clock"));

export type TourDetails = {
  /** Stops or highlights along the route. */
  stops: { title: string; text?: string }[];
  /** What the price includes. */
  included: { icon: string; title: string; text?: string }[];
  bring?: string;
  rules?: string;
  meeting?: string;
  /** Optional video (mp4 path) shown in the gallery. */
  video?: string;
};

/*
 * Per tour page content. We only have the title, level, duration, distance,
 * price, one line and one photo per tour, so everything below is empty on
 * purpose and the page shows a neutral "confirmed in our reply" line instead.
 * TODO: fill in stops, inclusions, what to bring, age and licence rules,
 * meeting point and a video for every tour once the client sends them.
 */
const NO_DETAILS: TourDetails = { stops: [], included: [] };

const BUGGY_DETAILS: TourDetails = {
  stops: [
    { title: "Barbagia of Aritzo and Belvì, the Gennargentu and Mandrolisai", text: "Chestnut, holm-oak and cork woods, on mule tracks and panoramic paths." },
    { title: "About 35 minutes by buggy to the plateau", text: "The plateau is at 1,400 metres." },
    { title: "A walk of about 30 minutes", text: "2 km, 80 m of elevation, medium difficulty. A point where you can see mouflons, wild horses and eagles." },
    { title: "Back by buggy on the opposite side", text: "A view of the Piana di Gesturi." },
    { title: "Two CF 800 Zforce two-seater buggies", text: "The guide leads. If the number of participants is odd, the guide drives one vehicle." },
  ],
  included: [
    { icon: "car", title: "Buggy excursion" },
    { icon: "user", title: "Driver guide" },
    { icon: "check", title: "Fuel" },
    { icon: "wine", title: "Food and drinks" },
    { icon: "pin", title: "Hotel pickup and return" },
  ],
  rules: "Not suitable for pregnant women, children under 12, or people under 150 cm. Animals are not allowed. Times can change with the weather. If they do, the guide gets in touch within 24 hours of the start.",
  meeting: "B&B La Baita di Aritzo, Via Bigna e Mariccu 4, 08031 Aritzo NU",
};

const NIEDDU_4X4: TourDetails = {
  stops: [
    { title: "Vedetta Palemonti", text: "A viewpoint at 615 metres." },
    { title: "Pala di Monti", text: "Views of the Gulf of Olbia, Tavolara, San Teodoro and its lagoon." },
    { title: "Rio Pitrisconi", text: "A walk to the natural pools and the waterfall. A swim is possible." },
    { title: "Tasting", text: "Typical products at the end of the excursion." },
  ],
  included: [
    { icon: "car", title: "4x4" },
    { icon: "user", title: "Certified guide" },
    { icon: "wine", title: "Tasting of typical products" },
  ],
  bring: "A swimsuit, a towel and trainers.",
  rules: "The page describes the excursion as suitable for everyone.",
};

const ORGOSOLO_4X4: TourDetails = {
  stops: [
    { title: "Orgosolo", text: "The village and its murals." },
    { title: "Monte Novo San Giovanni", text: "A guided walk. A track through the wood reaches the limestone tacco, then a rock stair to the top at 1,360 metres." },
  ],
  included: [
    { icon: "car", title: "4x4" },
    { icon: "user", title: "Certified guide" },
    { icon: "check", title: "Shoes" },
  ],
  bring: "Trainers.",
  rules: "The page describes it as easy and suitable for everyone. Departure from Olbia, San Teodoro and Padru.",
};

export const detailsFor = (t: Tour): TourDetails =>
  t.id === "buggy-gennargentu" ? BUGGY_DETAILS
  : t.id === "offroad-monte-nieddu-cascate" ? NIEDDU_4X4
  : t.id === "offroad-orgosolo-monte-novo" ? ORGOSOLO_4X4
  : NO_DETAILS;

/*
 * Stock photos for the tour page galleries (public/off-road/stock/), from Pexels
 * under the Pexels License (free to use, no attribution required; credited anyway
 * on the page and in public/off-road/CREDITS.md). Chosen for dry hills and dirt
 * tracks, no readable plates or recognisable faces.
 * TODO: these are stock, not this operator's tours. Replace them with the
 * client's own photos and video for each tour when they arrive.
 */
export type StockPhoto = { src: string; type: "quad"; alt: string; author: string; url: string };
export const STOCK: StockPhoto[] = [
  { src: "/off-road/stock/quad-1.webp", type: "quad", alt: "Quad rider on a dusty dirt track", author: "Daniel", url: "https://www.pexels.com/photo/person-riding-on-black-atv-quad-bike-1135197/" },
  { src: "/off-road/stock/quad-2.webp", type: "quad", alt: "Quad bike raising dust on an off road trail", author: "Luis Becerra Fotógrafo", url: "https://www.pexels.com/photo/man-riding-in-dust-on-4x4-quad-bike-15490755/" },
  { src: "/off-road/stock/quad-3.webp", type: "quad", alt: "Quad bike on a dusty hillside trail", author: "Ricardo Avalos", url: "https://www.pexels.com/photo/off-road-adventure-on-quad-bike-in-desert-28580479/" },
  { src: "/off-road/stock/quad-4.webp", type: "quad", alt: "Quad bike on a dirt track", author: "Daniel", url: "https://www.pexels.com/photo/man-riding-atv-on-race-track-1135198/" },
  { src: "/off-road/stock/quad-5.webp", type: "quad", alt: "Quad bike on a rocky dirt road", author: "Malik Cil", url: "https://www.pexels.com/photo/man-riding-quad-on-dirt-road-16959272/" },
  { src: "/off-road/stock/quad-6.webp", type: "quad", alt: "Quad bike on a grassy hill with mountain views", author: "White Noiise", url: "https://www.pexels.com/photo/atv-on-scenic-mountain-landscape-during-daytime-29008357/" },
];

export type GalleryItem = { src: string; pos?: string; alt: string; credit?: { author: string; url: string } };

/** Gallery: the tour's own photo first, then stock photos of the same kind of tour. */
export function galleryFor(t: Tour): GalleryItem[] {
  if (t.photos?.length) return t.photos.map((src) => ({ src, alt: t.name }));
  return [
    { src: t.img, pos: t.pos, alt: t.name },
    ...STOCK.map((p) => ({ src: p.src, alt: p.alt, credit: { author: p.author, url: p.url } })),
  ];
}

/** Other tours row: the same group first, then the rest. */
export const otherTours = (t: Tour, n = 3) => [...TOURS.filter((o) => o.id !== t.id && o.group === t.group), ...TOURS.filter((o) => o.group !== t.group)].slice(0, n);
