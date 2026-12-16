import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import type { ImportedCatalogueCard } from "./importedTours";

type Lang = "en" | "it";
type Copy = { en: string; it: string };
type Step = { time?: Copy; title: Copy; text?: Copy };

const STINTINO = "40°56'23.9\"N 8°13'51.9\"E";
const PORTO_CONTE = "40°35'34.9\"N 8°12'48.2\"E";

const weather: Copy = {
  en: "In case of adverse weather or sea conditions, the itinerary may be subject to change, always ensuring the best possible experience in complete safety.",
  it: "In caso di condizioni meteo-marine avverse, l’itinerario potrà subire variazioni, garantendo sempre la migliore esperienza possibile in totale sicurezza.",
};
const weatherComfort: Copy = {
  en: "In case of adverse weather or sea conditions, the itinerary may be subject to change, always choosing the best route to ensure comfort and safety.",
  it: "In caso di condizioni meteo-marine avverse, l’itinerario potrà subire variazioni, scegliendo sempre la rotta migliore per garantire comfort e sicurezza.",
};
const weatherSafe: Copy = {
  en: "In case of adverse weather or sea conditions, the itinerary may be subject to change, always ensuring the best route for a safe and enjoyable experience.",
  it: "In caso di condizioni meteo-marine avverse, l’itinerario potrà subire variazioni, garantendo sempre la migliore rotta per un’esperienza sicura e piacevole.",
};
const noSmoke: Copy = {
  en: "Smoking is not allowed on the boat during the experience.",
  it: "È vietato fumare in barca durante l’esperienza.",
};
const lunchMenu: Copy = {
  en: "Lunch on board with a seafood first and second course, wine, water, local dessert, coffee and Sardinian mirto.",
  it: "Pranzo a bordo con primo e secondo di mare, vino, acqua, dessert locale, caffè e mirto.",
};
const masks: Copy = { en: "Snorkeling masks", it: "Maschere per lo snorkeling" };
const sup: Copy = { en: "A SUP available to guests", it: "Un SUP a disposizione degli ospiti" };
const tasting: Copy = { en: "Tasting of local products", it: "Degustazione di prodotti locali" };

function t(copy: Copy, lang: Lang) {
  return copy[lang];
}

function shots(files: string[], title: string) {
  return files.map((file) => ({ src: `/boat-tours/alghero/${file}`, alt: title, stock: false }));
}

type Tour = {
  slug: string;
  title: Copy;
  lead: Copy;
  departure: Copy;
  place: string;
  duration: Copy;
  meeting: Copy;
  meetingTime: Copy;
  map: string;
  intro: Copy;
  steps: Step[];
  note: Copy;
  lunch?: Copy;
  inclusions: { icon: string; label: Copy }[];
  photos: string[];
};

const asinara: Tour = {
  slug: "asinara-catamaran",
  title: { en: "Asinara catamaran", it: "Asinara catamarano" },
  lead: {
    en: "We'll set sail from the Marina di Stintino port for an unforgettable day exploring one of Sardinia's most captivating paradises.",
    it: "Partiremo dal porto della Marina di Stintino per un’indimenticabile giornata alla scoperta di uno dei paradisi più affascinanti della Sardegna.",
  },
  departure: { en: "Stintino", it: "Stintino" },
  place: "Stintino",
  duration: { en: "Full day", it: "Giornata intera" },
  meeting: { en: "Marina di Stintino", it: "Marina di Stintino" },
  meetingTime: { en: "09:00", it: "09:00" },
  map: STINTINO,
  intro: {
    en: "Discover the Asinara National Park. Sailing along the south-east coast of Asinara, we will admire the coastal areas of the Piana di Santa Maria and the island’s spectacular granite landscape. Here, with a view of the Mediterranean scrub and a sea of incredible turquoise shades, we make the first swim stop, perfect for snorkeling. Continuing, we reach the south of the island and the wonderful natural pools of Fornelli. During the sail we circumnavigate Isola Piana and move to the stretch of sea in front of the famous Pelosa beach. Attractions: coves, crystal-clear sea, fauna. By sea, by catamaran. No landing at La Pelosa, and no landing on land.",
    it: "Scopri il Parco Nazionale dell’Asinara. Navigando lungo la costa sud-est dell’Asinara, ammireremo le zone costiere della piana di Santa Maria per ammirare lo spettacolare paesaggio granitico dell’isola. Qui, con vista sulla macchia mediterranea e un mare dalle incredibili sfumature turchesi, effettueremo la prima sosta bagno, perfetta per lo snorkeling. Proseguendo la navigazione, raggiungeremo la zona sud dell’isola e le meravigliose piscine naturali di Fornelli. Durante la navigazione circumnavigheremo l’Isola Piana e ci sposteremo nel tratto di mare antistante la celebre spiaggia della Pelosa. Attrazioni: calette, mare cristallino, fauna. Esperienza via mare, in catamarano. Non è previsto lo sbarco a La Pelosa e non è previsto lo sbarco a terra.",
  },
  steps: [
    { time: { en: "09:00", it: "09:00" }, title: { en: "Departure from the Marina di Stintino", it: "Partenza dalla Marina di Stintino" }, text: { en: "We'll set sail from the Marina di Stintino port for an unforgettable day exploring one of Sardinia's most captivating paradises.", it: "Partiremo dal porto della Marina di Stintino per un’indimenticabile giornata alla scoperta di uno dei paradisi più affascinanti della Sardegna." } },
    { title: { en: "South-east coast of Asinara", it: "Costa sud-est dell’Asinara" }, text: { en: "Sailing along the south-east coast of Asinara, we will admire the coastal areas of the Piana di Santa Maria and the island’s spectacular granite landscape.", it: "Navigando lungo la costa sud-est dell’Asinara, ammireremo le zone costiere della piana di Santa Maria per ammirare lo spettacolare paesaggio granitico dell’isola." } },
    { title: { en: "First swim stop", it: "Prima sosta bagno" }, text: { en: "Here, with a view of the Mediterranean scrub and a sea of incredible turquoise shades, we make the first swim stop, perfect for snorkeling.", it: "Qui, con vista sulla macchia mediterranea e un mare dalle incredibili sfumature turchesi, effettueremo la prima sosta bagno, perfetta per lo snorkeling." } },
    { title: { en: "Natural pools of Fornelli", it: "Piscine naturali di Fornelli" }, text: { en: "Continuing, we reach the south of the island and the wonderful natural pools of Fornelli.", it: "Proseguendo la navigazione, raggiungeremo la zona sud dell’isola e le meravigliose piscine naturali di Fornelli." } },
    { title: { en: "Isola Piana and the sea in front of Pelosa", it: "Isola Piana e il mare antistante La Pelosa" }, text: { en: "During the sail we circumnavigate Isola Piana and move to the stretch of sea in front of the famous Pelosa beach. The swim stops are in shallow water of Caribbean colours, ideal for relaxing and swimming.", it: "Durante la navigazione circumnavigheremo l’Isola Piana e ci sposteremo nel tratto di mare antistante la celebre spiaggia della Pelosa. Le soste bagno si svolgeranno in acque basse dai colori caraibici, ideali per rilassarsi e nuotare in totale tranquillità." } },
    { title: { en: "Lunch on board", it: "Pranzo a bordo" }, text: { en: "In this exclusive setting, you can enjoy a delicious seafood lunch on board, designed to showcase the flavors of the sea. Lunch on board with a seafood first and second course, wine, water, local dessert, coffee and Sardinian mirto.", it: "In questo contesto esclusivo potrete gustare a bordo un delizioso pranzo a base di pesce, pensato per esaltare i sapori del mare. Pranzo a bordo con primo e secondo di mare, vino, acqua, dessert locale, caffè e mirto." } },
    { time: { en: "15:00", it: "15:00" }, title: { en: "Return to Stintino", it: "Rientro a Stintino" } },
  ],
  note: {
    en: `${weather.en} By sea, by catamaran: no landing at La Pelosa, and no landing on land in the Asinara National Park. Snorkeling masks will always be available on board. ${noSmoke.en}`,
    it: `${weather.it} Esperienza via mare, in catamarano: non è previsto lo sbarco a La Pelosa e non è previsto lo sbarco a terra nel Parco Nazionale dell’Asinara. A bordo saranno sempre disponibili maschere per lo snorkeling. ${noSmoke.it}`,
  },
  lunch: lunchMenu,
  inclusions: [
    { icon: "utensils", label: lunchMenu },
    { icon: "fish", label: masks },
  ],
  photos: ["asinara-pelosa-catamarano-1.webp", "asinara-pelosa-catamarano-2.webp", "asinara-pelosa-catamarano-3.webp", "asinara-pelosa-catamarano-4.webp", "asinara-pelosa-catamarano-5.webp", "asinara-pelosa-catamarano-6.webp"],
};

const capoFull: Tour = {
  slug: "capo-caccia-catamaran-full-day",
  title: { en: "Capo Caccia catamaran, full day", it: "Capo Caccia in catamarano, giornata intera" },
  lead: {
    en: "We'll depart from Porto Conte Marina for an exciting sea excursion, sailing both inside and outside the bay and circumnavigating the imposing promontory of Capo Caccia, known as the evocative Sleeping Giant.",
    it: "Partiremo dalla Marina di Porto Conte per un’emozionante escursione in mare, navigando sia all’interno che all’esterno della baia e circumnavigando l’imponente promontorio di Capo Caccia, conosciuto come il suggestivo Gigante Addormentato.",
  },
  departure: { en: "Porto Conte", it: "Porto Conte" },
  place: "Porto Conte",
  duration: { en: "Full day", it: "Giornata intera" },
  meeting: { en: "Porto Conte Marina", it: "Marina di Porto Conte" },
  meetingTime: { en: "09:00", it: "09:00" },
  map: PORTO_CONTE,
  intro: {
    en: "Discover the gulf of Porto Conte and Capo Caccia by catamaran. A unique panorama offering spectacular views of sheer cliffs and crystal-clear sea. The first swimming stop will be at Cala Inferno, famous for its rocky seabed rich in marine life, a true paradise for snorkeling lovers. We will then continue towards Cala Dragunara, a splendid bay with calm, transparent waters, ideal for relaxing with a regenerating dip. Attractions: coves, crystal-clear sea, fauna. By sea, by catamaran. Location: Gulf of Porto Conte, Capo Caccia.",
    it: "Scopri il golfo di Porto Conte e Capo Caccia in catamarano. Un panorama unico che regala scorci spettacolari tra scogliere a picco e mare cristallino. La prima sosta bagno sarà a Cala Inferno, famosa per il suo fondale roccioso ricco di fauna marina, un vero paradiso per gli amanti dello snorkeling. Proseguiremo poi verso Cala Dragunara, una splendida baia dalle acque calme e trasparenti, ideale per rilassarsi con un tuffo rigenerante. Attrazioni: calette, mare cristallino, fauna. Esperienza via mare, in catamarano. Location: Golfo di Porto Conte, Capo Caccia.",
  },
  steps: [
    { time: { en: "09:00", it: "09:00" }, title: { en: "Departure from Porto Conte Marina", it: "Partenza dalla Marina di Porto Conte" }, text: { en: "We'll depart from Porto Conte Marina, sailing both inside and outside the bay and circumnavigating the imposing promontory of Capo Caccia, known as the evocative Sleeping Giant.", it: "Partiremo dalla Marina di Porto Conte, navigando sia all’interno che all’esterno della baia e circumnavigando l’imponente promontorio di Capo Caccia, conosciuto come il suggestivo Gigante Addormentato." } },
    { title: { en: "Cala Inferno", it: "Cala Inferno" }, text: { en: "The first swimming stop will be at Cala Inferno, famous for its rocky seabed rich in marine life, a true paradise for snorkeling lovers.", it: "La prima sosta bagno sarà a Cala Inferno, famosa per il suo fondale roccioso ricco di fauna marina, un vero paradiso per gli amanti dello snorkeling." } },
    { title: { en: "Cala Dragunara", it: "Cala Dragunara" }, text: { en: "We will then continue towards Cala Dragunara, a splendid bay with calm, transparent waters, ideal for relaxing with a regenerating dip.", it: "Proseguiremo poi verso Cala Dragunara, una splendida baia dalle acque calme e trasparenti, ideale per rilassarsi con un tuffo rigenerante." } },
    { title: { en: "Lunch on board", it: "Pranzo a bordo" }, text: { en: "Here you will also have the opportunity to enjoy our delicious seafood lunch on board, for a complete and authentic seafood experience. Lunch on board with a seafood first and second course, wine, water, local dessert, coffee and Sardinian mirto.", it: "Qui avrete anche l’occasione di gustare a bordo il nostro delizioso pranzo a base di pesce, per un’esperienza di mare completa e autentica. Pranzo a bordo con primo e secondo di mare, vino, acqua, dessert locale, caffè e mirto." } },
    { title: { en: "Snorkeling masks and a SUP", it: "Maschere per lo snorkeling e un SUP" }, text: { en: "To make the day even more fun, on board you will find snorkeling masks and a SUP available to guests.", it: "Per rendere la giornata ancora più divertente, a bordo troverete maschere per lo snorkeling e un SUP a disposizione degli ospiti." } },
    { time: { en: "15:00", it: "15:00" }, title: { en: "Return to Porto Conte", it: "Rientro a Porto Conte" } },
  ],
  note: { en: `${weatherComfort.en} ${noSmoke.en}`, it: `${weatherComfort.it} ${noSmoke.it}` },
  lunch: lunchMenu,
  inclusions: [
    { icon: "utensils", label: lunchMenu },
    { icon: "fish", label: masks },
    { icon: "boat", label: sup },
  ],
  photos: ["capocaccia-catamarano-1.webp", "capocaccia-catamarano-3.webp", "capocaccia-catamarano-5.webp", "capocaccia-catamarano-6.webp", "capocaccia-catamarano-7.webp", "Capocaccia-catamarano.webp"],
};

const slots: Copy = { en: "9:00–12:00, 12:00–15:00, 15:00–18:00, 18:00–20:00", it: "9:00–12:00, 12:00–15:00, 15:00–18:00, 18:00–20:00" };

const capoHalf: Tour = {
  slug: "capo-caccia-catamaran-half-day",
  title: { en: "Capo Caccia catamaran, half day", it: "Capo Caccia in catamarano, mezza giornata" },
  lead: {
    en: "We'll set sail from Porto Conte Marina, just minutes from the Marine Protected Area's most enchanting coves, for an exclusive sailing experience to discover one of Sardinia's most spectacular stretches of coast.",
    it: "Salperemo dalla strategica Marina di Porto Conte, a pochi minuti dalle più affascinanti insenature dell’Area Marina Protetta, per un’esperienza di navigazione esclusiva alla scoperta di uno dei tratti di costa più spettacolari della Sardegna.",
  },
  departure: { en: "Porto Conte", it: "Porto Conte" },
  place: "Porto Conte",
  duration: { en: "Half day", it: "Mezza giornata" },
  meeting: { en: "Porto Conte Marina", it: "Marina di Porto Conte" },
  meetingTime: slots,
  map: PORTO_CONTE,
  intro: {
    en: "Discover the gulf of Porto Conte and Capo Caccia by catamaran. Sailing towards Capo Caccia, we will admire majestic cliffs, hidden coves and a sea of infinite shades of blue. We'll then reach Cala Dragunara, where a relaxing swim awaits us in its crystal-clear waters, perfect for swimming and snorkeling. Duration: half day, with four time slots. Attractions: coves, crystal-clear sea, fauna. By sea, by catamaran. Location: Gulf of Porto Conte, Capo Caccia. Tasting of local typical products.",
    it: "Scopri il golfo di Porto Conte e Capo Caccia in catamarano. Veleggiando in direzione di Capo Caccia, ammireremo scogliere maestose, calette nascoste e un mare dalle infinite sfumature di blu. Raggiungeremo poi Cala Dragunara, dove ci attenderà una rilassante sosta bagno nelle sue acque limpide e cristalline, perfette per nuotare e fare snorkeling. Durata: mezza giornata, quattro fasce orarie. Attrazioni: calette, mare cristallino, fauna. Esperienza via mare, in catamarano. Location: Golfo di Porto Conte, Capo Caccia. Degustazione di prodotti tipici locali.",
  },
  steps: [
    { title: { en: "Departure and return at Porto Conte", it: "Partenza e rientro a Porto Conte" }, text: { en: "We'll set sail from Porto Conte Marina, just minutes from the Marine Protected Area's most enchanting coves.", it: "Salperemo dalla strategica Marina di Porto Conte, a pochi minuti dalle più affascinanti insenature dell’Area Marina Protetta." } },
    { title: { en: "Towards Capo Caccia", it: "Verso Capo Caccia" }, text: { en: "Sailing towards Capo Caccia, we will admire majestic cliffs, hidden coves and a sea of infinite shades of blue.", it: "Veleggiando in direzione di Capo Caccia, ammireremo scogliere maestose, calette nascoste e un mare dalle infinite sfumature di blu." } },
    { title: { en: "Cala Dragunara", it: "Cala Dragunara" }, text: { en: "We'll then reach Cala Dragunara, where a relaxing swim awaits us in its crystal-clear waters, perfect for swimming and snorkeling.", it: "Raggiungeremo poi Cala Dragunara, dove ci attenderà una rilassante sosta bagno nelle sue acque limpide e cristalline, perfette per nuotare e fare snorkeling." } },
    { title: { en: "Snorkeling masks and a SUP", it: "Maschere per lo snorkeling e un SUP" }, text: { en: "Snorkeling masks are available on board and a SUP available to guests, to make the day even more fun and engaging.", it: "A bordo troverete maschere per lo snorkeling e un SUP a disposizione degli ospiti, per rendere la giornata ancora più divertente e coinvolgente." } },
    { title: tasting, text: { en: "Tasting of local typical products.", it: "Degustazione di prodotti tipici locali." } },
    { title: { en: "Time slots", it: "Fasce orarie" }, text: { en: `To visit the Capo Caccia coast you can choose between one of the following time slots: ${slots.en}.`, it: `Per visitare la costa di Capo Caccia è possibile scegliere tra una delle seguenti fasce orarie: ${slots.it}.` } },
  ],
  note: { en: `${weatherSafe.en} ${noSmoke.en}`, it: `${weatherSafe.it} ${noSmoke.it}` },
  inclusions: [
    { icon: "utensils", label: { en: "Tasting of local typical products", it: "Degustazione di prodotti tipici locali" } },
    { icon: "fish", label: masks },
    { icon: "boat", label: sup },
  ],
  photos: ["capocaccia-catamarano-mezza-1.webp", "capocaccia-catamarano-mezza-2.webp", "capocaccia-catamarano-mezza-3.webp", "capocaccia-catamarano-mezza-4.webp", "capocaccia-catamarano-mezza-5.webp", "capocaccia-catamarano-mezza-8.webp"],
};

const pelosa: Tour = {
  slug: "pelosa-catamaran",
  title: { en: "Pelosa catamaran", it: "Pelosa catamarano" },
  lead: {
    en: "We'll set sail from the Stintino Marina for an unforgettable experience amidst turquoise waters and picture-perfect scenery.",
    it: "Salperemo dalla Marina di Stintino per un’esperienza indimenticabile tra acque turchesi e paesaggi da cartolina.",
  },
  departure: { en: "Stintino", it: "Stintino" },
  place: "Stintino",
  duration: { en: "Half day", it: "Mezza giornata" },
  meeting: { en: "Marina di Stintino", it: "Marina di Stintino" },
  meetingTime: { en: "15:00", it: "15:00" },
  map: STINTINO,
  intro: {
    en: "Welcome to Stintino's dream: La Pelosa. Our route will take us to the enchanting natural pools of the Strait of Fornelli, located south of the Asinara National Park, where our first swim in the crystal-clear sea awaits us. We will then continue sailing around Isola Piana until we reach the stretch of sea opposite the famous Pelosa beach, considered one of the most beautiful in Europe. Both swim stops are in shallow water of Caribbean colours. Attractions: island view, crystal-clear sea. By sea, by catamaran. South Asinara, the sea at La Pelosa. No landing at La Pelosa. Tasting of local typical products.",
    it: "Benvenuti nel sogno di Stintino: La Pelosa. La nostra rotta ci condurrà verso le incantevoli piscine naturali dello Stretto di Fornelli, situate a sud del Parco Nazionale dell’Asinara, dove ci attenderà la prima sosta bagno in un mare cristallino. Proseguiremo poi circumnavigando l’Isola Piana, fino a raggiungere il tratto di mare antistante la celebre spiaggia della Pelosa, considerata una delle più belle d’Europa. Entrambe le soste bagno saranno caratterizzate da fondali bassi dai colori caraibici. Attrazioni: vista sulle isole, mare cristallino. Esperienza via mare, in catamarano. Sud Asinara, mare de La Pelosa. Non è previsto lo sbarco a La Pelosa. Degustazione di prodotti tipici locali.",
  },
  steps: [
    { time: { en: "15:00", it: "15:00" }, title: { en: "Departure from the Stintino Marina", it: "Partenza dalla Marina di Stintino" }, text: { en: "We'll set sail from the Stintino Marina for an unforgettable experience amidst turquoise waters and picture-perfect scenery.", it: "Salperemo dalla Marina di Stintino per un’esperienza indimenticabile tra acque turchesi e paesaggi da cartolina." } },
    { title: { en: "Strait of Fornelli", it: "Stretto di Fornelli" }, text: { en: "Our route will take us to the enchanting natural pools of the Strait of Fornelli, located south of the Asinara National Park, where our first swim in the crystal-clear sea awaits us.", it: "La nostra rotta ci condurrà verso le incantevoli piscine naturali dello Stretto di Fornelli, situate a sud del Parco Nazionale dell’Asinara, dove ci attenderà la prima sosta bagno in un mare cristallino." } },
    { title: { en: "The sea opposite Pelosa beach", it: "Il mare antistante la spiaggia della Pelosa" }, text: { en: "We will then continue sailing around Isola Piana until we reach the stretch of sea opposite the famous Pelosa beach, considered one of the most beautiful in Europe, which extends like a natural painting in the far north-west of Sardinia. Here we will make our second swim stop, immersed in clear, shallow waters.", it: "Proseguiremo poi circumnavigando l’Isola Piana, fino a raggiungere il tratto di mare antistante la celebre spiaggia della Pelosa, considerata una delle più belle d’Europa, che si estende come un dipinto naturale all’estremo nord-ovest della Sardegna. Qui effettueremo la seconda sosta bagno, immersi in acque limpide e poco profonde." } },
    { title: { en: "Shallow swim stops", it: "Soste bagno in acque basse" }, text: { en: "Both swim stops will feature shallow waters with Caribbean colors, ideal for swimming, relaxing, and soaking up the magic of one of the Mediterranean's most iconic locations. No landing at La Pelosa.", it: "Entrambe le soste bagno saranno caratterizzate da fondali bassi dai colori caraibici, ideali per nuotare, rilassarsi e lasciarsi conquistare dalla magia di uno dei luoghi più iconici del Mediterraneo. Non è previsto lo sbarco a La Pelosa." } },
    { title: tasting, text: { en: "Tasting of local typical products.", it: "Degustazione di prodotti tipici locali." } },
    { time: { en: "18:00", it: "18:00" }, title: { en: "Return to Stintino", it: "Rientro a Stintino" } },
  ],
  note: {
    en: `South Asinara, the sea at La Pelosa: no landing at La Pelosa. ${noSmoke.en}`,
    it: `Sud Asinara, mare de La Pelosa: non è previsto lo sbarco a La Pelosa. ${noSmoke.it}`,
  },
  inclusions: [
    { icon: "utensils", label: { en: "Tasting of local typical products", it: "Degustazione di prodotti tipici locali" } },
  ],
  photos: ["pelosa-catamarano-1.webp", "pelosa-catamarano-2.webp", "pelosa-catamarano-4.webp", "pelosa-catamarano-5.webp", "la-pelosa-4.webp"],
};

const TOURS = [asinara, capoFull, capoHalf, pelosa];

export const ALGHERO_SLUGS = TOURS.map((tour) => tour.slug);

export function algheroExperienceCard(slug: string, lang: Lang): ExperienceCard | null {
  const tour = TOURS.find((item) => item.slug === slug);
  if (!tour) return null;
  const title = t(tour.title, lang);
  const gallery = shots(tour.photos, title);
  const inclusions = tour.inclusions.map((item) => ({ icon: item.icon, label: t(item.label, lang) }));
  return {
    id: `boat--${tour.slug}`,
    sourceId: tour.slug,
    title,
    category: lang === "it" ? "Tour in barca" : "Boat tour",
    image: gallery[0]?.src || null,
    gallery: gallery.map((shot) => shot.src),
    labels: {
      included: lang === "it" ? "Include" : "Included",
      excluded: lang === "it" ? "Non include" : "Not included",
      itinerary: lang === "it" ? "Itinerario" : "Itinerary",
      options: lang === "it" ? "Opzioni" : "Options",
      notes: lang === "it" ? "Note" : "Notes",
      gallery: lang === "it" ? "Galleria" : "Gallery",
    },
    variants: [],
    body: {
      lead: t(tour.lead, lang),
      extra: null,
      modeLabel: null,
      mode: null,
      facts: [
        { icon: "timer", label: lang === "it" ? "Durata" : "Duration", value: t(tour.duration, lang) },
        { icon: "check", label: lang === "it" ? "Tipo di barca" : "Boat type", value: lang === "it" ? "Catamarano" : "Catamaran" },
        { icon: "pin", label: lang === "it" ? "Porti" : "Ports", value: t(tour.departure, lang) },
      ],
      included: inclusions.map((item) => item.label),
      notIncluded: [],
      itinerary: tour.steps.map((step) => t(step.title, lang)),
      options: [],
      notes: [],
      other: [],
    },
    detail: {
      badge: lang === "it" ? "Catamarano" : "Catamaran",
      sourceUrl: `/boat-tours/${tour.slug}`,
      title,
      duration: t(tour.duration, lang),
      departure: t(tour.departure, lang),
      departures: [t(tour.departure, lang)],
      gallery,
      intro: t(tour.intro, lang),
      dayTitle: lang === "it" ? "Itinerario" : "Itinerary",
      programme: tour.steps.map((step) => ({
        time: step.time ? t(step.time, lang) : undefined,
        title: t(step.title, lang),
        text: step.text ? t(step.text, lang) : undefined,
      })),
      programmeNote: t(tour.note, lang),
      tasteText: tour.lunch ? t(tour.lunch, lang) : undefined,
      includedLong: inclusions.map((item) => item.label).join(", "),
      inclusions,
      meetingAddress: t(tour.meeting, lang),
      meetingTime: t(tour.meetingTime, lang),
      meetingQuery: tour.map,
    },
  };
}

export function algheroCatalogueCards(lang: Lang): ImportedCatalogueCard[] {
  return TOURS.flatMap((tour) => {
    const card = algheroExperienceCard(tour.slug, lang);
    if (!card) return [];
    return [{
      id: card.id || `boat--${tour.slug}`,
      title: card.title,
      description: card.body.lead || "",
      image: card.image || "",
      imageSrcSet: undefined,
      href: `/boat-tours/${tour.slug}`,
      boats: ["Catamaran"],
      departure: t(tour.departure, lang),
      locations: [tour.place],
      duration: t(tour.duration, lang),
      capacity: "",
    }];
  });
}
