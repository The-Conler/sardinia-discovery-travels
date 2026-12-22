import type { ExperienceCard, FactRow } from "../destinations/north-sardinia/ExperienceBrowser";
import type { ImportedCatalogueCard } from "./importedTours";

type Lang = "en" | "it";
type Copy = { en: string; it: string };
type BoatFilter = "Catamaran" | "Sailboat" | "Monomaran" | "RIB" | "Motorboat";
type Step = { title: Copy; text?: Copy };

const weatherSkipper: Copy = {
  en: "The skipper may change the route according to the weather.",
  it: "Lo skipper può variare l’itinerario in base alle condizioni meteo.",
};

function t(copy: Copy, lang: Lang) {
  return copy[lang];
}

function shots(files: string[], title: string) {
  return files.map((file) => ({ src: `/boat-tours/partners/${file}`, alt: title, stock: false as const }));
}

type Tour = {
  slug: string;
  title: Copy;
  lead: Copy;
  intro: Copy;
  departure: Copy;
  place: string;
  duration: Copy;
  meeting: Copy;
  meetingTime: Copy;
  map: string;
  boats: BoatFilter[];
  badge: Copy;
  boatLabel: Copy;
  capacity: Copy;
  steps: Step[];
  note: Copy;
  inclusions: Copy[];
  notIncluded: Copy[];
  photos: string[];
  fromPrice?: number;
  priceBasis?: "person" | "exclusive";
  rateNote?: Copy;
};

const TOURS: Tour[] = [
  {
    slug: "alghero-sailing-day",
    title: { en: "Sailing day trip from Alghero", it: "Escursione giornaliera a vela da Alghero" },
    lead: {
      en: "A sailing day from Alghero port, about 10:00 to 17:30, along Porto Conte and the Capo Caccia marine protected area, with swim stops, an aperitif and lunch of local products.",
      it: "Escursione a vela dal porto di Alghero, circa dalle 10:00 alle 17:30, verso Porto Conte e l’area marina protetta di Capo Caccia, con soste bagno, aperitivo e pranzo a base di prodotti locali.",
    },
    intro: {
      en: "Departure is from Alghero port at 10:00, towards the Porto Conte regional park and the Capo Caccia marine protected area. The coastal sail passes the cliffs. After about 50 minutes there is a first swim stop, then a longer anchorage for swimming, an aperitif and lunch made with local products. The return to port is at about 17:30. At the skipper’s discretion, and depending on the weather, the route may instead follow the south coast towards Bosa.",
      it: "Si parte dal porto di Alghero alle 10:00 verso il parco regionale di Porto Conte e l’area marina protetta di Capo Caccia. La navigazione costiera passa lungo le falesie. Dopo circa 50 minuti c’è la prima sosta bagno, poi un ancoraggio più lungo per il bagno, l’aperitivo e il pranzo a base di prodotti locali. Il rientro in porto è verso le 17:30. A discrezione dello skipper e in base al meteo, l’itinerario può svolgersi verso la costa sud, lungo il litorale per Bosa.",
    },
    departure: { en: "Alghero port", it: "Porto di Alghero" },
    place: "Alghero",
    duration: { en: "About 10:00–17:30", it: "Circa 10:00–17:30" },
    meeting: { en: "Alghero port", it: "Porto di Alghero" },
    meetingTime: { en: "10:00", it: "10:00" },
    map: "Porto di Alghero",
    boats: ["Sailboat"],
    badge: { en: "Sailboat", it: "Barca a vela" },
    boatLabel: { en: "Sailboat", it: "Barca a vela" },
    capacity: { en: "", it: "" },
    steps: [
      { title: { en: "Alghero port", it: "Porto di Alghero" }, text: { en: "Departure at 10:00.", it: "Partenza alle 10:00." } },
      { title: { en: "Porto Conte and Capo Caccia", it: "Porto Conte e Capo Caccia" }, text: { en: "Coastal sailing under the cliffs, a first swim after about 50 minutes, then a longer stop for swimming, an aperitif and lunch.", it: "Navigazione costiera sotto le falesie, prima sosta bagno dopo circa 50 minuti, poi una sosta più lunga per bagno, aperitivo e pranzo." } },
      { title: { en: "Return", it: "Rientro" }, text: { en: "Back in port at about 17:30.", it: "Rientro in porto verso le 17:30." } },
    ],
    note: {
      en: "At the skipper’s discretion, and depending on the weather, the day may follow the south coast towards Bosa.",
      it: "A discrezione dello skipper e in base al meteo, la giornata può svolgersi verso la costa sud, in direzione di Bosa.",
    },
    inclusions: [
      { en: "Aperitif", it: "Aperitivo" },
      { en: "Lunch of local products", it: "Pranzo a base di prodotti locali" },
    ],
    notIncluded: [],
    photos: ["coral-sail-1.webp", "coral-sail-2.webp", "coral-sail-3.webp", "coral-sail-4.webp", "coral-sail-5.webp"],
  },
  {
    slug: "alghero-sailing-sunset-aperitif",
    title: { en: "Sunset aperitif from Alghero", it: "Aperitivo al tramonto da Alghero" },
    lead: {
      en: "An evening sail from Alghero port, about 18:30 to 20:30, past the old city walls, with the sunset over Capo Caccia and an aperitif.",
      it: "Uscita serale a vela dal porto di Alghero, circa dalle 18:30 alle 20:30, davanti alle mura, con il tramonto su Capo Caccia e un aperitivo.",
    },
    intro: {
      en: "Departure is from Alghero port at 18:30, for a relaxed sail with background music. The route passes in front of the old city walls. The sunset frames Capo Caccia, from orange to pink. The aperitif is served with sparkling wine, water and soft drinks. The return to port is at about 20:30.",
      it: "Si parte dal porto di Alghero alle 18:30 per una navigazione in relax, con musica di sottofondo. La rotta passa davanti alle antiche mura. Il tramonto incornicia Capo Caccia, dall’arancione al rosa. L’aperitivo è accompagnato da bollicine, acqua e bibite. Il rientro in porto è verso le 20:30.",
    },
    departure: { en: "Alghero port", it: "Porto di Alghero" },
    place: "Alghero",
    duration: { en: "About 18:30–20:30", it: "Circa 18:30–20:30" },
    meeting: { en: "Alghero port", it: "Porto di Alghero" },
    meetingTime: { en: "18:30", it: "18:30" },
    map: "Porto di Alghero",
    boats: ["Sailboat"],
    badge: { en: "Sailboat", it: "Barca a vela" },
    boatLabel: { en: "Sailboat", it: "Barca a vela" },
    capacity: { en: "", it: "" },
    steps: [
      { title: { en: "Departure", it: "Partenza" }, text: { en: "Leave Alghero port at 18:30.", it: "Partenza dal porto di Alghero alle 18:30." } },
      { title: { en: "The old walls and Capo Caccia", it: "Le mura e Capo Caccia" }, text: { en: "A short sail in front of the old walls, then the sunset over Capo Caccia with an aperitif.", it: "Breve navigazione davanti alle mura, poi il tramonto su Capo Caccia con aperitivo." } },
      { title: { en: "Return", it: "Rientro" }, text: { en: "Back in port at about 20:30.", it: "Rientro in porto verso le 20:30." } },
    ],
    note: { en: "", it: "" },
    inclusions: [
      { en: "Aperitif with sparkling wine, water and soft drinks", it: "Aperitivo con bollicine, acqua e bibite" },
    ],
    notIncluded: [],
    photos: ["coral-sail-3.webp", "coral-sail-2.webp", "coral-sail-1.webp", "coral-sail-5.webp"],
  },
  {
    slug: "alghero-sailing-catamaran-full-day",
    title: { en: "Full-day sailing catamaran from Alghero", it: "Giornata intera in catamarano a vela da Alghero" },
    lead: {
      en: "A full-day sailing catamaran from Alghero port, 10:00 to 17:00, through the Capo Caccia Isola Piana marine protected area, with three swim stops and lunch on board. Maximum 12 guests.",
      it: "Giornata intera in catamarano a vela dal porto di Alghero, dalle 10:00 alle 17:00, nell’area marina protetta di Capo Caccia Isola Piana, con tre soste bagno e pranzo a bordo. Massimo 12 persone.",
    },
    intro: {
      en: "The day runs from 10:00 to 17:00 and enters the Capo Caccia Isola Piana marine protected area, where the boat is an authorised nautical operator. Three swim stops are normally planned, with a maximum of 12 guests. Meet at 9:45 at the entrance of the pier where the catamaran is moored. After a short briefing the boat leaves for the Capo Galera bay and a first swim of about half an hour. It then follows the cliffs of Punta Giglio into Porto Conte, anchored for about two and a half hours. Masks and fins, and SUPs, are available. Lunch is prepared on board with local products, and the crew can arrange the most common food intolerances. After lunch the route follows the Capo Caccia cliffs to the entrance of the Neptune caves and Isola Foradada, then sails for about an hour back towards the Alghero bay for a last swim and a snack. Return to Alghero port is at about 17:00.",
      it: "L’escursione va dalle 10:00 alle 17:00 ed entra nell’area marina protetta di Capo Caccia Isola Piana, per la quale la barca è un operatore nautico autorizzato. Di solito sono previste tre soste bagno, con un massimo di 12 persone. L’incontro è alle 9:45 all’ingresso del pontile dove è ormeggiato il catamarano. Dopo un breve briefing si esce verso la rada di Capo Galera per la prima sosta bagno, di circa mezz’ora. Poi si costeggiano le falesie di Punta Giglio e si entra nella baia di Porto Conte, con un ancoraggio di circa due ore e mezza. A disposizione ci sono maschere, pinne e SUP. Il pranzo è preparato a bordo con prodotti locali; l’equipaggio è organizzato per le intolleranze alimentari più diffuse. Dopo pranzo si seguono le falesie di Capo Caccia fino all’ingresso delle grotte di Nettuno e all’isola Foradada, poi circa un’ora di vela verso la rada di Alghero per un ultimo bagno e una merenda. Il rientro al porto di Alghero è verso le 17:00.",
    },
    departure: { en: "Alghero port", it: "Porto di Alghero" },
    place: "Alghero",
    duration: { en: "10:00–17:00", it: "10:00–17:00" },
    meeting: { en: "Entrance of the pier, Alghero port", it: "Ingresso del pontile, porto di Alghero" },
    meetingTime: { en: "9:45", it: "9:45" },
    map: "Porto di Alghero",
    boats: ["Catamaran"],
    badge: { en: "Sailing catamaran", it: "Catamarano a vela" },
    boatLabel: { en: "Sailing catamaran", it: "Catamarano a vela" },
    capacity: { en: "Maximum 12 guests", it: "Massimo 12 persone" },
    steps: [
      { title: { en: "Capo Galera", it: "Capo Galera" }, text: { en: "First swim stop, about half an hour.", it: "Prima sosta bagno, circa mezz’ora." } },
      { title: { en: "Punta Giglio and Porto Conte", it: "Punta Giglio e Porto Conte" }, text: { en: "Along the cliffs into Porto Conte, anchored for about two and a half hours, with swimming, masks and fins, SUPs and lunch on board.", it: "Lungo le falesie fino a Porto Conte, ancorati circa due ore e mezza, con bagno, maschere e pinne, SUP e pranzo a bordo." } },
      { title: { en: "Capo Caccia", it: "Capo Caccia" }, text: { en: "The cliffs, the entrance of the Neptune caves and Isola Foradada.", it: "Le falesie, l’ingresso delle grotte di Nettuno e l’isola Foradada." } },
      { title: { en: "Alghero bay", it: "Rada di Alghero" }, text: { en: "A last swim and a snack, then back to port at about 17:00.", it: "Ultimo bagno e merenda, poi rientro in porto verso le 17:00." } },
    ],
    note: weatherSkipper,
    inclusions: [
      { en: "Masks and fins", it: "Maschere e pinne" },
      { en: "SUPs", it: "SUP" },
      { en: "Lunch on board", it: "Pranzo a bordo" },
      { en: "Snack", it: "Merenda" },
    ],
    notIncluded: [],
    photos: ["alghero-sail-1.webp", "alghero-sail-2.webp", "alghero-sail-3.webp", "alghero-sail-4.webp"],
  },
  {
    slug: "alghero-motor-catamaran-full-day",
    title: { en: "Full-day motor catamaran from Alghero", it: "Giornata intera in catamarano a motore da Alghero" },
    lead: {
      en: "The same full-day route on a 10-metre motor catamaran from Alghero port, with three swim stops and lunch on board. Maximum 12 guests. Return between 17:00 and 17:30.",
      it: "Lo stesso itinerario di giornata intera su un catamarano a motore di 10 metri dal porto di Alghero, con tre soste bagno e pranzo a bordo. Massimo 12 persone. Rientro tra le 17:00 e le 17:30.",
    },
    intro: {
      en: "This is the full-day excursion on a 10-metre motor catamaran, along the bay of Alghero and the Capo Caccia Isola Piana marine protected area, where the boat is an authorised nautical operator. Three swim stops are normally planned, with a maximum of 12 guests. Meet at 9:45 at the entrance of the pier. After a short briefing the boat goes to Capo Galera for a first swim of about half an hour, then along the cliffs of Punta Giglio into Porto Conte for about two and a half hours at anchor. Masks and fins, and SUPs, are on board. Lunch is prepared on board with local products; the crew can arrange the most common allergies and intolerances. After lunch the route follows the Capo Caccia cliffs to the entrance of the Neptune caves, then back to the Alghero bay for a last swim and a snack. Return to Alghero port is between 17:00 and 17:30. The motor catamaran has two hulls, a wide central deck and a flybridge with a sun area. The cockpit is used for lunch outside.",
      it: "È l’escursione giornaliera in catamarano a motore di 10 metri, nella baia di Alghero e nell’area marina protetta di Capo Caccia Isola Piana, per la quale la barca è un operatore nautico autorizzato. Di solito ci sono tre soste bagno, con un massimo di 12 persone. L’incontro è alle 9:45 all’ingresso del molo. Dopo un breve briefing si va a Capo Galera per la prima sosta bagno di circa mezz’ora, poi lungo le scogliere di Punta Giglio fino a Porto Conte, ancorati circa due ore e mezza. A bordo ci sono maschere, pinne e SUP. Il pranzo è preparato a bordo con prodotti locali; l’equipaggio è organizzato per le allergie e le intolleranze più comuni. Dopo pranzo si seguono le scogliere di Capo Caccia fino all’ingresso delle grotte di Nettuno, poi si torna nella baia di Alghero per un ultimo bagno e uno spuntino. Il rientro al porto di Alghero è tra le 17:00 e le 17:30. Il catamarano a motore ha due scafi, un ponte centrale ampio e un flybridge con zona prendisole. Il pozzetto si usa per il pranzo all’aperto.",
    },
    departure: { en: "Alghero port", it: "Porto di Alghero" },
    place: "Alghero",
    duration: { en: "Full day, return 17:00–17:30", it: "Giornata intera, rientro 17:00–17:30" },
    meeting: { en: "Entrance of the pier, Alghero port", it: "Ingresso del molo, porto di Alghero" },
    meetingTime: { en: "9:45", it: "9:45" },
    map: "Porto di Alghero",
    boats: ["Catamaran"],
    badge: { en: "Motor catamaran", it: "Catamarano a motore" },
    boatLabel: { en: "10-metre motor catamaran", it: "Catamarano a motore di 10 metri" },
    capacity: { en: "Maximum 12 guests", it: "Massimo 12 persone" },
    steps: [
      { title: { en: "Capo Galera", it: "Capo Galera" }, text: { en: "First swim stop, about half an hour.", it: "Prima sosta bagno, circa mezz’ora." } },
      { title: { en: "Punta Giglio and Porto Conte", it: "Punta Giglio e Porto Conte" }, text: { en: "About two and a half hours at anchor, with swimming, masks and fins, SUPs and lunch.", it: "Circa due ore e mezza all’ancora, con bagno, maschere e pinne, SUP e pranzo." } },
      { title: { en: "Capo Caccia", it: "Capo Caccia" }, text: { en: "The cliffs as far as the entrance of the Neptune caves.", it: "Le scogliere fino all’ingresso delle grotte di Nettuno." } },
      { title: { en: "Return", it: "Rientro" }, text: { en: "A last swim and a snack, then Alghero port between 17:00 and 17:30.", it: "Ultimo bagno e spuntino, poi porto di Alghero tra le 17:00 e le 17:30." } },
    ],
    note: {
      en: "For safety, the captain can change the programme according to the weather. Tell the skipper about allergies, intolerances or anything you need to bring, including medicine for seasickness.",
      it: "Per sicurezza, il comandante può modificare il programma in base al meteo. Avvisa lo skipper in caso di allergie, intolleranze o di farmaci da portare, anche per il mal di mare.",
    },
    inclusions: [
      { en: "Masks and fins", it: "Maschere e pinne" },
      { en: "Stand-up paddle", it: "Stand up paddle" },
      { en: "Water, coffee, lunch and soft drinks", it: "Acqua, caffè, pranzo e bevande analcoliche" },
      { en: "Alcoholic drinks only during lunch", it: "Bevande alcoliche solo durante il pranzo" },
    ],
    notIncluded: [
      { en: "Towel and sunscreen", it: "Asciugamano e crema solare" },
    ],
    photos: ["alghero-motor-1.webp"],
  },
  {
    slug: "alghero-catamaran-sunset-aperitif",
    title: { en: "Sunset aperitif by catamaran from Alghero", it: "Aperitivo al tramonto in catamarano da Alghero" },
    lead: {
      en: "A two-hour evening trip from Alghero port, departing at 19:00 and returning at 21:00, with a swim stop and an aperitif of local products.",
      it: "Uscita serale di due ore dal porto di Alghero, partenza alle 19:00 e rientro alle 21:00, con una sosta bagno e un aperitivo di prodotti locali.",
    },
    intro: {
      en: "The evening aperitif is a two-hour trip along part of the coast, to watch the sun go down on the gulf of Alghero. Departure is every day at 19:00 from Alghero port, with return at 21:00. Meet at 18:45 at the mooring for a short briefing. After about 30 minutes the boat anchors in a sheltered bay of the Alghero roadstead, where you can swim and use the SUPs and snorkelling equipment. An aperitif of local products is then served with a Sardinian white wine. With the sunset, the boat heads towards the old walls of Alghero.",
      it: "L’aperitivo al tramonto è un’uscita di due ore lungo una parte della costa, per vedere il calare del sole sul golfo di Alghero. La partenza è tutti i giorni alle 19:00 dal porto di Alghero, con rientro alle 21:00. L’incontro è alle 18:45 all’ormeggio, per un breve briefing. Dopo circa 30 minuti si ancora in una baia riparata della rada di Alghero, dove si può fare il bagno e usare i SUP e l’attrezzatura da snorkeling. Poi si serve un aperitivo di prodotti locali con un vino bianco sardo. Con il tramonto si va verso le vecchie mura di Alghero.",
    },
    departure: { en: "Alghero port", it: "Porto di Alghero" },
    place: "Alghero",
    duration: { en: "19:00–21:00", it: "19:00–21:00" },
    meeting: { en: "The mooring, Alghero port", it: "L’ormeggio, porto di Alghero" },
    meetingTime: { en: "18:45", it: "18:45" },
    map: "Porto di Alghero",
    boats: ["Catamaran"],
    badge: { en: "Catamaran", it: "Catamarano" },
    boatLabel: { en: "Catamaran", it: "Catamarano" },
    capacity: { en: "", it: "" },
    steps: [
      { title: { en: "Departure", it: "Partenza" }, text: { en: "Every day at 19:00 from Alghero port. Meet at 18:45.", it: "Tutti i giorni alle 19:00 dal porto di Alghero. Incontro alle 18:45." } },
      { title: { en: "A sheltered bay", it: "Una baia riparata" }, text: { en: "About 30 minutes of navigation, then a swim, with SUPs and snorkelling equipment, and an aperitif.", it: "Circa 30 minuti di navigazione, poi bagno, SUP, attrezzatura da snorkeling e aperitivo." } },
      { title: { en: "The old walls", it: "Le vecchie mura" }, text: { en: "Back towards the old walls of Alghero with the sunset, and into port at 21:00.", it: "Verso le vecchie mura di Alghero con il tramonto, e rientro in porto alle 21:00." } },
    ],
    note: { en: "", it: "" },
    inclusions: [
      { en: "SUPs and snorkelling equipment", it: "SUP e attrezzatura da snorkeling" },
      { en: "Aperitif of local products with Sardinian white wine", it: "Aperitivo di prodotti locali con vino bianco sardo" },
    ],
    notIncluded: [],
    photos: ["alghero-sunset-1.webp", "alghero-sunset-2.webp", "alghero-sail-3.webp"],
  },
  {
    slug: "alghero-gozzo-tour",
    title: { en: "Gozzo tour from Alghero", it: "Escursione in gozzo da Alghero" },
    lead: {
      en: "A three-hour gozzo trip along the Alghero coast with a skipper, two swim stops, snorkelling equipment and an aperitif. Morning 10:00–13:00 or afternoon 14:30–17:30. Shared, or the boat to yourselves.",
      it: "Escursione di tre ore in gozzo lungo la costa di Alghero con skipper, due soste bagno, attrezzatura da snorkeling e aperitivo. Mattina 10:00–13:00 o pomeriggio 14:30–17:30. In condivisione, oppure la barca in esclusiva.",
    },
    intro: {
      en: "The gozzo trip follows the Alghero coast. You can share the boat or reserve it. The aperitif on board includes wine, soft drinks and local specialities. The three-hour excursion is accompanied by the skipper. It includes two swim stops and snorkelling equipment. Departures are in the morning from 10:00 to 13:00, or in the afternoon from 14:30 to 17:30.",
      it: "L’escursione in gozzo segue la costa di Alghero. Si può condividere la barca o riservarla. L’aperitivo a bordo comprende vino, bevande analcoliche e specialità locali. L’uscita di tre ore è accompagnata dallo skipper. Include due soste bagno e l’attrezzatura da snorkeling. Le partenze sono al mattino dalle 10:00 alle 13:00, o al pomeriggio dalle 14:30 alle 17:30.",
    },
    departure: { en: "Alghero", it: "Alghero" },
    place: "Alghero",
    duration: { en: "3 hours", it: "3 ore" },
    meeting: { en: "Alghero", it: "Alghero" },
    meetingTime: { en: "10:00 or 14:30", it: "10:00 o 14:30" },
    map: "Porto di Alghero",
    boats: ["Motorboat"],
    badge: { en: "Gozzo", it: "Gozzo" },
    boatLabel: { en: "Gozzo", it: "Gozzo" },
    capacity: { en: "Shared or exclusive", it: "Condivisa o in esclusiva" },
    steps: [
      { title: { en: "Morning", it: "Mattina" }, text: { en: "10:00–13:00.", it: "10:00–13:00." } },
      { title: { en: "Afternoon", it: "Pomeriggio" }, text: { en: "14:30–17:30.", it: "14:30–17:30." } },
    ],
    note: { en: "The boat can be shared or reserved.", it: "La barca si può condividere o riservare." },
    inclusions: [
      { en: "Skipper", it: "Skipper" },
      { en: "Two swim stops", it: "Due soste bagno" },
      { en: "Snorkelling equipment", it: "Attrezzatura da snorkeling" },
      { en: "Aperitif with wine, soft drinks and local specialities", it: "Aperitivo con vino, bevande analcoliche e specialità locali" },
    ],
    notIncluded: [],
    photos: ["alghero-gozzo-1.webp", "alghero-gozzo-2.webp"],
  },
  {
    slug: "golfo-aranci-motor-yacht-day",
    title: { en: "Day tour from Golfo Aranci", it: "Tour giornaliero da Golfo Aranci" },
    lead: {
      en: "A day on a 16-metre motor yacht from Golfo Aranci, 9:00 to 16:30, in the Tavolara marine protected area, with the natural pools of Molara, Cala Girgolu, and lunch and an aperitif on board.",
      it: "Giornata su un motor yacht di 16 metri da Golfo Aranci, dalle 9:00 alle 16:30, nell’area marina protetta di Tavolara, con le piscine naturali di Molara, Cala Girgolu, pranzo e aperitivo a bordo.",
    },
    intro: {
      en: "The day trip leaves the small port of Golfo Aranci at 9:00 and returns at 16:30. It is on a spacious 16-metre motor yacht, in the Tavolara marine protected area, with swims in the natural pools of Molara and in the clear water of Cala Girgolu, at the flat stones. An aperitif and lunch are served on board. Dolphin sightings are possible.",
      it: "La gita parte dal porticciolo di Golfo Aranci alle 9:00 e rientra alle 16:30. Si svolge su uno spazioso motor yacht di 16 metri, nell’area marina protetta di Tavolara, con tuffi nelle piscine naturali di Molara e nell’acqua di Cala Girgolu, ai sassi piatti. A bordo si servono aperitivo e pranzo. È possibile avvistare delfini.",
    },
    departure: { en: "Golfo Aranci", it: "Golfo Aranci" },
    place: "Golfo Aranci",
    duration: { en: "9:00–16:30", it: "9:00–16:30" },
    meeting: { en: "Small port of Golfo Aranci", it: "Porticciolo di Golfo Aranci" },
    meetingTime: { en: "9:00", it: "9:00" },
    map: "Porticciolo di Golfo Aranci",
    boats: ["Motorboat"],
    badge: { en: "Motor yacht", it: "Motor yacht" },
    boatLabel: { en: "16-metre motor yacht", it: "Motor yacht di 16 metri" },
    capacity: { en: "", it: "" },
    steps: [
      { title: { en: "Tavolara", it: "Tavolara" }, text: { en: "The marine protected area.", it: "L’area marina protetta." } },
      { title: { en: "Molara", it: "Molara" }, text: { en: "A swim in the natural pools.", it: "Un tuffo nelle piscine naturali." } },
      { title: { en: "Cala Girgolu", it: "Cala Girgolu" }, text: { en: "The clear water and the flat stones.", it: "L’acqua cristallina e i sassi piatti." } },
    ],
    note: { en: "Dolphin sightings are possible.", it: "È possibile avvistare delfini." },
    inclusions: [
      { en: "Aperitif on board", it: "Aperitivo a bordo" },
      { en: "Lunch on board", it: "Pranzo a bordo" },
    ],
    notIncluded: [],
    photos: ["golfo-aranci-1.webp", "golfo-aranci-2.webp", "golfo-aranci-3.webp"],
  },
  {
    slug: "golfo-aranci-sunset-apericena",
    title: { en: "Sunset apericena from Golfo Aranci", it: "Apericena al tramonto da Golfo Aranci" },
    lead: {
      en: "An evening departure from Golfo Aranci at 18:00, back around 20:30–21:00 as the sun goes down, by Figarolo and Cala Moresca, with an apericena.",
      it: "Uscita serale da Golfo Aranci alle 18:00, rientro intorno alle 20:30–21:00 al calar del sole, tra Figarolo e Cala Moresca, con apericena.",
    },
    intro: {
      en: "The sunset apericena leaves at 18:00 and returns at about 20:30–21:00, as the sun goes down. It is set by the island of Figarolo and at Cala Moresca, where mouflon, dolphins and endemic species that live along this coast can be seen. There is time for a swim and the sunset.",
      it: "L’apericena al tramonto parte alle 18:00 e rientra verso le 20:30–21:00, al calar del sole. Si svolge nella cornice dell’isola di Figarolo e a Cala Moresca, dove si possono avvistare mufloni, delfini e specie endemiche della costa. C’è il tempo per un tuffo e per il tramonto.",
    },
    departure: { en: "Golfo Aranci", it: "Golfo Aranci" },
    place: "Golfo Aranci",
    duration: { en: "18:00 to about 20:30–21:00", it: "18:00 fino a circa 20:30–21:00" },
    meeting: { en: "Golfo Aranci", it: "Golfo Aranci" },
    meetingTime: { en: "18:00", it: "18:00" },
    map: "Porticciolo di Golfo Aranci",
    boats: ["Motorboat"],
    badge: { en: "Motor yacht", it: "Motor yacht" },
    boatLabel: { en: "Motor yacht", it: "Motor yacht" },
    capacity: { en: "", it: "" },
    steps: [
      { title: { en: "Figarolo", it: "Figarolo" }, text: { en: "The island, where mouflon and dolphins may be seen.", it: "L’isola, dove si possono avvistare mufloni e delfini." } },
      { title: { en: "Cala Moresca", it: "Cala Moresca" }, text: { en: "A swim and the sunset, with the apericena.", it: "Un tuffo e il tramonto, con l’apericena." } },
    ],
    note: { en: "Return is about 20:30–21:00, as the sun goes down.", it: "Il rientro è verso le 20:30–21:00, al calar del sole." },
    inclusions: [{ en: "Apericena", it: "Apericena" }],
    notIncluded: [],
    photos: ["golfo-aranci-1.webp", "golfo-aranci-3.webp", "golfo-aranci-2.webp"],
  },
  {
    slug: "golfo-aranci-private-boat",
    title: { en: "Private boat from Golfo Aranci", it: "Barca privata da Golfo Aranci" },
    lead: {
      en: "The boat for your group, up to 12 people, from Golfo Aranci. The route can include Tavolara, Cala Girgolu, the natural pools of Molara, Figarolo and Cala Moresca, with an aperitif and lunch on board.",
      it: "La barca per il vostro gruppo, fino a 12 persone, da Golfo Aranci. L’itinerario può includere Tavolara, Cala Girgolu, le piscine naturali di Molara, Figarolo e Cala Moresca, con aperitivo e pranzo a bordo.",
    },
    intro: {
      en: "The boat can be booked for your own group, up to 12 people. The published route takes in Tavolara, Cala Girgolu, the natural pools of Molara, the island of Figarolo and Cala Moresca. An aperitif and lunch are served on board. Departures are from the small port of Golfo Aranci.",
      it: "La barca si può prenotare per il proprio gruppo, fino a 12 persone. L’itinerario pubblicato comprende Tavolara, Cala Girgolu, le piscine naturali di Molara, l’isola di Figarolo e Cala Moresca. A bordo si servono aperitivo e pranzo. Le partenze sono dal porticciolo di Golfo Aranci.",
    },
    departure: { en: "Golfo Aranci", it: "Golfo Aranci" },
    place: "Golfo Aranci",
    duration: { en: "", it: "" },
    meeting: { en: "Small port of Golfo Aranci", it: "Porticciolo di Golfo Aranci" },
    meetingTime: { en: "", it: "" },
    map: "Porticciolo di Golfo Aranci",
    boats: ["Motorboat"],
    badge: { en: "Private boat", it: "Barca privata" },
    boatLabel: { en: "Motor yacht", it: "Motor yacht" },
    capacity: { en: "Up to 12 people", it: "Fino a 12 persone" },
    steps: [
      { title: { en: "Tavolara and Cala Girgolu", it: "Tavolara e Cala Girgolu" } },
      { title: { en: "Molara", it: "Molara" }, text: { en: "The natural pools.", it: "Le piscine naturali." } },
      { title: { en: "Figarolo and Cala Moresca", it: "Figarolo e Cala Moresca" } },
    ],
    note: { en: "", it: "" },
    inclusions: [
      { en: "Aperitif on board", it: "Aperitivo a bordo" },
      { en: "Lunch on board", it: "Pranzo a bordo" },
    ],
    notIncluded: [],
    photos: ["golfo-aranci-2.webp", "golfo-aranci-1.webp", "golfo-aranci-3.webp"],
  },
  {
    slug: "gulf-of-orosei-catamaran",
    title: { en: "Catamaran tour, Gulf of Orosei", it: "Tour in catamarano nel Golfo di Orosei" },
    lead: {
      en: "A catamaran from the port of Cala Gonone through the Gulf of Orosei, with Cala Luna, Cala Mariolu and Cala Goloritzè, swimming and snorkelling, and an aperitif of sausage, local cheeses and white wine. From €140 per person.",
      it: "Catamarano dal porto di Cala Gonone nel Golfo di Orosei, con Cala Luna, Cala Mariolu e Cala Goloritzè, bagno e snorkeling, e un aperitivo con salsiccia, formaggi locali e vino bianco. Da 140 € a persona.",
    },
    intro: {
      en: "The catamaran leaves the port of Cala Gonone. The gulf stops named for the tour are Cala Luna, Cala Mariolu and Cala Goloritzè. Two beach stops are planned at Cala Luna and at Cala Mariolu or Cala dei Gabbiani, plus two or three swim stops at the Piscine di Venere, Cala Goloritzè or Cala delle Sorgenti. During the beach stops it is not possible to stay on board. An aperitif of typical Sardinian products is served: sausage, local cheeses and white wine. You can swim, snorkel, or stay in the sun on the stern. The boats are an Aquila 36 and an Aquila 35 S, built in 2026, 12 metres long and 4.40 metres wide, for 14 people in all: 12 guests and 2 crew. On board: two Mercury engines of 300 hp, a cabin and bathroom, a galley, sun pads at the bow and stern, a fridge, a freshwater shower, a swim ladder, safety equipment, a stereo and a first-aid kit. The price starts at €140 per person.",
      it: "Il catamarano parte dal porto di Cala Gonone. Le tappe indicate sono Cala Luna, Cala Mariolu e Cala Goloritzè. Sono previste due soste in spiaggia a Cala Luna e a Cala Mariolu o Cala dei Gabbiani, più due o tre soste bagno alle Piscine di Venere, a Cala Goloritzè o a Cala delle Sorgenti. Durante le soste in spiaggia non è consentito rimanere a bordo. Si serve un aperitivo di prodotti tipici: salsiccia, formaggi locali e vino bianco. Si può nuotare, fare snorkeling o restare al sole in poppa. Le barche sono un Aquila 36 e un Aquila 35 S, anno 2026, lunghe 12 metri e larghe 4,40 metri, per 14 persone in tutto: 12 partecipanti e 2 membri dell’equipaggio. A bordo: due motori Mercury da 300 cv, cabina e bagno, cucina, prendisole a prua e a poppa, frigo, doccetta d’acqua dolce, scaletta, dotazioni di sicurezza, impianto stereo e kit di pronto soccorso. Il prezzo parte da 140 € a persona.",
    },
    departure: { en: "Cala Gonone", it: "Cala Gonone" },
    place: "Cala Gonone",
    duration: { en: "", it: "" },
    meeting: { en: "Port of Cala Gonone", it: "Porto di Cala Gonone" },
    meetingTime: { en: "", it: "" },
    map: "Porto di Cala Gonone",
    boats: ["Catamaran"],
    badge: { en: "Catamaran", it: "Catamarano" },
    boatLabel: { en: "Aquila 36 / Aquila 35 S", it: "Aquila 36 / Aquila 35 S" },
    capacity: { en: "12 guests", it: "12 partecipanti" },
    steps: [
      { title: { en: "Beach stops", it: "Soste in spiaggia" }, text: { en: "About the stops at Cala Luna and at Cala Mariolu or Cala dei Gabbiani. Guests do not stay on board during a beach stop.", it: "Le soste a Cala Luna e a Cala Mariolu o Cala dei Gabbiani. Durante la sosta in spiaggia non si resta a bordo." } },
      { title: { en: "Swim stops", it: "Soste bagno" }, text: { en: "Two or three stops at the Piscine di Venere, Cala Goloritzè or Cala delle Sorgenti.", it: "Due o tre soste alle Piscine di Venere, a Cala Goloritzè o a Cala delle Sorgenti." } },
    ],
    note: {
      en: "The itinerary, the stops and how long they last can change with the skipper’s decision and the sea conditions.",
      it: "L’itinerario, le soste e la loro durata possono cambiare in base allo skipper e alle condizioni del mare.",
    },
    inclusions: [
      { en: "Aperitif with sausage, local cheeses and white wine", it: "Aperitivo con salsiccia, formaggi locali e vino bianco" },
    ],
    notIncluded: [],
    photos: ["orosei-cat-1.webp", "orosei-cat-2.webp"],
    fromPrice: 140,
    priceBasis: "person",
  },
  {
    slug: "gulf-of-orosei-rib-silver",
    title: { en: "RIB mini-cruise Silver, Gulf of Orosei", it: "Minicrociera in gommone Silver nel Golfo di Orosei" },
    lead: {
      en: "The Silver RIB mini-cruise from the port of Cala Gonone, with beach time at Cala Mariolu or Cala dei Gabbiani, Cala Biriala and Cala Luna, and a photo stop at Cala Goloritzè or Cala delle Sorgenti. From €75 per person.",
      it: "Minicrociera in gommone Silver dal porto di Cala Gonone, con soste in spiaggia a Cala Mariolu o Cala dei Gabbiani, Cala Biriala e Cala Luna, e una sosta fotografica a Cala Goloritzè o Cala delle Sorgenti. Da 75 € a persona.",
    },
    intro: {
      en: "The Silver RIB leaves the port of Cala Gonone. The published stops are a beach stop of about an hour and a half at Cala Mariolu or Cala dei Gabbiani, a photo stop at Cala Goloritzè or Cala delle Sorgenti, a beach stop of about an hour and a half at Cala Biriala, and a beach stop of about an hour and a half at Cala Luna. The boat is a Clubman 26 built in 2019, 8 metres long and 3 metres wide, for 13 people in all: 12 guests and the skipper. It has a Yamaha engine, a bimini, a freshwater shower, a swim ladder, safety equipment and a first-aid kit. The price starts at €75 per person.",
      it: "Il gommone Silver parte dal porto di Cala Gonone. Le soste pubblicate sono una sosta in spiaggia di circa un’ora e mezza a Cala Mariolu o Cala dei Gabbiani, una sosta fotografica a Cala Goloritzè o Cala delle Sorgenti, una sosta in spiaggia di circa un’ora e mezza a Cala Biriala e una sosta in spiaggia di circa un’ora e mezza a Cala Luna. La barca è un Clubman 26 del 2019, lunga 8 metri e larga 3 metri, per 13 persone in tutto: 12 partecipanti e lo skipper. Ha motore Yamaha, tendalino, doccetta d’acqua dolce, scaletta, dotazioni di sicurezza e kit di pronto soccorso. Il prezzo parte da 75 € a persona.",
    },
    departure: { en: "Cala Gonone", it: "Cala Gonone" },
    place: "Cala Gonone",
    duration: { en: "", it: "" },
    meeting: { en: "Port of Cala Gonone", it: "Porto di Cala Gonone" },
    meetingTime: { en: "", it: "" },
    map: "Porto di Cala Gonone",
    boats: ["RIB"],
    badge: { en: "RIB", it: "Gommone" },
    boatLabel: { en: "Clubman 26", it: "Clubman 26" },
    capacity: { en: "12 guests", it: "12 partecipanti" },
    steps: [
      { title: { en: "Cala Mariolu or Cala dei Gabbiani", it: "Cala Mariolu o Cala dei Gabbiani" }, text: { en: "A beach stop of about an hour and a half.", it: "Sosta in spiaggia di circa un’ora e mezza." } },
      { title: { en: "Cala Goloritzè or Cala delle Sorgenti", it: "Cala Goloritzè o Cala delle Sorgenti" }, text: { en: "A photo stop.", it: "Sosta fotografica." } },
      { title: { en: "Cala Biriala", it: "Cala Biriala" }, text: { en: "A beach stop of about an hour and a half.", it: "Sosta in spiaggia di circa un’ora e mezza." } },
      { title: { en: "Cala Luna", it: "Cala Luna" }, text: { en: "A beach stop of about an hour and a half, then the return.", it: "Sosta in spiaggia di circa un’ora e mezza, poi il rientro." } },
    ],
    note: weatherSkipper,
    inclusions: [],
    notIncluded: [],
    photos: ["orosei-silver-1.webp", "orosei-silver-2.webp"],
    fromPrice: 75,
    priceBasis: "person",
  },
  {
    slug: "gulf-of-orosei-rib-gold",
    title: { en: "RIB mini-cruise Gold with aperitif", it: "Minicrociera in gommone Gold con aperitivo" },
    lead: {
      en: "The Gold RIB mini-cruise from Cala Gonone, with an aperitif. Stops include the Piscine di Venere, Cala Mariolu or Cala dei Gabbiani, a photo stop, Portu Pedrosu and Porto Quau, and Cala Luna. From €85 per person.",
      it: "Minicrociera in gommone Gold da Cala Gonone, con aperitivo. Le soste comprendono le Piscine di Venere, Cala Mariolu o Cala dei Gabbiani, una sosta fotografica, Portu Pedrosu e Porto Quau, e Cala Luna. Da 85 € a persona.",
    },
    intro: {
      en: "The Gold mini-cruise is the RIB trip with an aperitif. It leaves the port of Cala Gonone. The published stops are a swim at the Piscine di Venere, a beach stop of about an hour and a half at Cala Mariolu or Cala dei Gabbiani, a photo stop at Cala Goloritzè or Cala delle Sorgenti, a swim at Portu Pedrosu and Porto Quau, and a beach stop of about an hour and a half at Cala Luna. The boat is a Clubman 28 built in 2021, 8.50 metres long and 3.15 metres wide, for 13 people in all: 12 guests and the skipper. It has a Yamaha 225 hp engine, one bathroom, a freshwater shower, a swim ladder, a bimini, safety equipment, a stereo and a first-aid kit. The price starts at €85 per person.",
      it: "La minicrociera Gold è l’uscita in gommone con aperitivo. Parte dal porto di Cala Gonone. Le soste pubblicate sono un bagno alle Piscine di Venere, una sosta in spiaggia di circa un’ora e mezza a Cala Mariolu o Cala dei Gabbiani, una sosta fotografica a Cala Goloritzè o Cala delle Sorgenti, un bagno a Portu Pedrosu e Porto Quau, e una sosta in spiaggia di circa un’ora e mezza a Cala Luna. La barca è un Clubman 28 del 2021, lunga 8,50 metri e larga 3,15 metri, per 13 persone in tutto: 12 partecipanti e lo skipper. Ha un motore Yamaha da 225 cv, un bagno, doccetta d’acqua dolce, scaletta, tendalino, dotazioni di sicurezza, impianto stereo e kit di pronto soccorso. Il prezzo parte da 85 € a persona.",
    },
    departure: { en: "Cala Gonone", it: "Cala Gonone" },
    place: "Cala Gonone",
    duration: { en: "", it: "" },
    meeting: { en: "Port of Cala Gonone", it: "Porto di Cala Gonone" },
    meetingTime: { en: "", it: "" },
    map: "Porto di Cala Gonone",
    boats: ["RIB"],
    badge: { en: "RIB", it: "Gommone" },
    boatLabel: { en: "Clubman 28", it: "Clubman 28" },
    capacity: { en: "12 guests", it: "12 partecipanti" },
    steps: [
      { title: { en: "Piscine di Venere", it: "Piscine di Venere" }, text: { en: "A swim stop.", it: "Sosta bagno." } },
      { title: { en: "Cala Mariolu or Cala dei Gabbiani", it: "Cala Mariolu o Cala dei Gabbiani" }, text: { en: "A beach stop of about an hour and a half.", it: "Sosta in spiaggia di circa un’ora e mezza." } },
      { title: { en: "Cala Goloritzè or Cala delle Sorgenti", it: "Cala Goloritzè o Cala delle Sorgenti" }, text: { en: "A photo stop.", it: "Sosta fotografica." } },
      { title: { en: "Portu Pedrosu and Porto Quau", it: "Portu Pedrosu e Porto Quau" }, text: { en: "A swim stop.", it: "Sosta bagno." } },
      { title: { en: "Cala Luna", it: "Cala Luna" }, text: { en: "A beach stop of about an hour and a half, then the return.", it: "Sosta in spiaggia di circa un’ora e mezza, poi il rientro." } },
    ],
    note: weatherSkipper,
    inclusions: [{ en: "Aperitif", it: "Aperitivo" }],
    notIncluded: [],
    photos: ["orosei-gold-1.webp", "orosei-gold-2.webp"],
    fromPrice: 85,
    priceBasis: "person",
  },
  {
    slug: "cagliari-shared-cruise",
    title: { en: "Shared cruise from Cagliari", it: "Crociera condivisa da Cagliari" },
    lead: {
      en: "A shared three-hour cruise in the Gulf of Cagliari. Morning 10:00–13:00, afternoon 15:00–18:00, or sunset 17:00–20:00 are three departure times for this same cruise. Swim and snorkel near Poetto, with an aperitif on board.",
      it: "Crociera condivisa di tre ore nel Golfo di Cagliari. Mattina 10:00–13:00, pomeriggio 15:00–18:00 o tramonto 17:00–20:00 sono tre orari della stessa crociera. Bagno e snorkeling vicino al Poetto, con aperitivo a bordo.",
    },
    intro: {
      en: "The shared cruise lasts three hours and can leave in the morning from 10:00 to 13:00, in the afternoon from 15:00 to 18:00, or for sunset from 17:00 to 20:00. Be there 30 minutes before departure at Su Siccu, Cagliari. The boat leaves Su Siccu towards the water off Poetto, passing the Sella del Diavolo, the cliffs, Cala Fighera and the Grotta dei Colombi. When the weather and sea allow, the sails go up. Dolphins are sometimes seen. The stop is near Poetto for a swim and snorkelling, and a light aperitif of local products: cheese, salami and pane carasau. The cruise is guaranteed from a minimum of 2 people per boat. Children up to 3 years are free, and ages 4 to 11 pay 50%. Prices are per person and depend on the season and on whether the boat is a sailing boat or a catamaran: 1 April–31 May and 1 September–31 October €50 or €75; 1 June–31 July €60 or €85; 1–31 August €70 or €90.",
      it: "La crociera condivisa dura tre ore e può partire al mattino dalle 10:00 alle 13:00, al pomeriggio dalle 15:00 alle 18:00, o al tramonto dalle 17:00 alle 20:00. Presentarsi 30 minuti prima a Su Siccu, Cagliari. Si esce da Su Siccu verso il mare del Poetto, passando dalla Sella del Diavolo, dalle falesie, da Cala Fighera e dalla Grotta dei Colombi. Se meteo e mare lo permettono, si issano le vele. A volte si vedono i delfini. La sosta è vicino al Poetto per bagno e snorkeling, con un aperitivo leggero di prodotti locali: formaggio, salame e pane carasau. La crociera è garantita da un minimo di 2 persone per barca. I bambini fino a 3 anni non pagano, dai 4 agli 11 anni pagano il 50%. I prezzi sono a persona e dipendono dalla stagione e dal tipo di barca, a vela o catamarano: 1 aprile–31 maggio e 1 settembre–31 ottobre 50 € o 75 €; 1 giugno–31 luglio 60 € o 85 €; 1–31 agosto 70 € o 90 €.",
    },
    departure: { en: "Cagliari", it: "Cagliari" },
    place: "Cagliari",
    duration: { en: "3 hours", it: "3 ore" },
    meeting: { en: "Su Siccu, Cagliari", it: "Su Siccu, Cagliari" },
    meetingTime: { en: "30 minutes before departure", it: "30 minuti prima della partenza" },
    map: "Su Siccu Cagliari",
    boats: ["Sailboat", "Catamaran"],
    badge: { en: "Sailing boat or catamaran", it: "Barca a vela o catamarano" },
    boatLabel: { en: "Sailing boat or catamaran", it: "Barca a vela o catamarano" },
    capacity: { en: "Minimum 2 people", it: "Minimo 2 persone" },
    steps: [
      { title: { en: "Morning", it: "Mattina" }, text: { en: "10:00–13:00.", it: "10:00–13:00." } },
      { title: { en: "Afternoon", it: "Pomeriggio" }, text: { en: "15:00–18:00.", it: "15:00–18:00." } },
      { title: { en: "Sunset", it: "Tramonto" }, text: { en: "17:00–20:00.", it: "17:00–20:00." } },
      { title: { en: "Poetto", it: "Poetto" }, text: { en: "Past the Sella del Diavolo, Cala Fighera and the Grotta dei Colombi, then a swim and snorkel near Poetto.", it: "Oltre la Sella del Diavolo, Cala Fighera e la Grotta dei Colombi, poi bagno e snorkeling vicino al Poetto." } },
    ],
    note: {
      en: "Morning, afternoon and sunset are departure times of this cruise. Sails go up when the weather and sea allow.",
      it: "Mattina, pomeriggio e tramonto sono orari di questa crociera. Le vele si issano se meteo e mare lo permettono.",
    },
    inclusions: [
      { en: "Aperitif of cheese, salami and pane carasau", it: "Aperitivo con formaggio, salame e pane carasau" },
    ],
    notIncluded: [],
    photos: ["cagliari-cruise-1.webp"],
    fromPrice: 50,
    priceBasis: "person",
    rateNote: {
      en: "Per person, sailing boat or catamaran. 1 April–31 May and 1 September–31 October: €50 or €75. 1 June–31 July: €60 or €85. 1–31 August: €70 or €90. Up to 3 years free. Ages 4 to 11: 50%.",
      it: "A persona, barca a vela o catamarano. 1 aprile–31 maggio e 1 settembre–31 ottobre: 50 € o 75 €. 1 giugno–31 luglio: 60 € o 85 €. 1–31 agosto: 70 € o 90 €. Fino a 3 anni gratis. Dai 4 agli 11 anni: 50%.",
    },
  },
  {
    slug: "cagliari-private-half-day",
    title: { en: "Private half-day cruise from Cagliari", it: "Mezza giornata privata da Cagliari" },
    lead: {
      en: "A private four-hour cruise from Su Siccu, Cagliari. The same coast as the shared cruise, with the captain. Departures 10:00–14:00 or 15:00–19:00. From €530 for the boat.",
      it: "Crociera privata di quattro ore da Su Siccu, Cagliari. La stessa costa della crociera condivisa, con il comandante. Partenze 10:00–14:00 o 15:00–19:00. Da 530 € per la barca.",
    },
    intro: {
      en: "The private half day lasts four hours. Departure slots are 10:00–14:00 or 15:00–19:00. The itinerary is the same as the shared cruise, in accordance with the captain: from Su Siccu towards Poetto, the Sella del Diavolo, Cala Fighera and the Grotta dei Colombi, with a swim stop. A skipper is required. Catering is an extra. A hostess is €100 on request. The cruise is guaranteed from a minimum of 2 people, and the number on board depends on the boat. Boat prices, sailing boat or catamaran: 1 April–31 May and 1 September–31 October €530 or €790; 1–30 June €660 or €920; 1–31 August €860 or €1,080. Be there 30 minutes before departure at Su Siccu.",
      it: "La mezza giornata privata dura quattro ore. Gli orari sono 10:00–14:00 o 15:00–19:00. L’itinerario è lo stesso della crociera condivisa, in accordo con il comandante: da Su Siccu verso il Poetto, la Sella del Diavolo, Cala Fighera e la Grotta dei Colombi, con una sosta bagno. Lo skipper è obbligatorio. Il catering è extra. L’hostess costa 100 € su richiesta. La crociera è garantita da un minimo di 2 persone, e il numero a bordo dipende dalla barca. Prezzi della barca, a vela o catamarano: 1 aprile–31 maggio e 1 settembre–31 ottobre 530 € o 790 €; 1–30 giugno 660 € o 920 €; 1–31 agosto 860 € o 1.080 €. Presentarsi 30 minuti prima a Su Siccu.",
    },
    departure: { en: "Cagliari", it: "Cagliari" },
    place: "Cagliari",
    duration: { en: "4 hours", it: "4 ore" },
    meeting: { en: "Su Siccu, Cagliari", it: "Su Siccu, Cagliari" },
    meetingTime: { en: "30 minutes before departure", it: "30 minuti prima della partenza" },
    map: "Su Siccu Cagliari",
    boats: ["Sailboat", "Catamaran"],
    badge: { en: "Private", it: "Privata" },
    boatLabel: { en: "Sailing boat or catamaran", it: "Barca a vela o catamarano" },
    capacity: { en: "Minimum 2 people", it: "Minimo 2 persone" },
    steps: [
      { title: { en: "Morning half day", it: "Mezza giornata del mattino" }, text: { en: "10:00–14:00.", it: "10:00–14:00." } },
      { title: { en: "Afternoon half day", it: "Mezza giornata del pomeriggio" }, text: { en: "15:00–19:00.", it: "15:00–19:00." } },
      { title: { en: "The shared-cruise coast", it: "La costa della crociera condivisa" }, text: { en: "The same route, in accordance with the captain.", it: "Lo stesso itinerario, in accordo con il comandante." } },
    ],
    note: {
      en: "A skipper is required. Catering is an extra. A hostess is €100 on request.",
      it: "Lo skipper è obbligatorio. Il catering è extra. L’hostess costa 100 € su richiesta.",
    },
    inclusions: [],
    notIncluded: [
      { en: "Catering", it: "Catering" },
    ],
    photos: ["cagliari-cruise-1.webp"],
    fromPrice: 530,
    priceBasis: "exclusive",
    rateNote: {
      en: "For the boat, sailing boat or catamaran. 1 April–31 May and 1 September–31 October: €530 or €790. 1–30 June: €660 or €920. 1–31 August: €860 or €1,080. A skipper is required. Catering is extra. Hostess €100 on request.",
      it: "Per la barca, a vela o catamarano. 1 aprile–31 maggio e 1 settembre–31 ottobre: 530 € o 790 €. 1–30 giugno: 660 € o 920 €. 1–31 agosto: 860 € o 1.080 €. Lo skipper è obbligatorio. Il catering è extra. Hostess 100 € su richiesta.",
    },
  },
  {
    slug: "cagliari-private-full-day",
    title: { en: "Private full-day cruise from Cagliari", it: "Giornata intera privata da Cagliari" },
    lead: {
      en: "A private eight-hour cruise from Su Siccu, Cagliari, 10:00 to 18:00. It continues the half-day coast towards Cala Regina, Mare Pintau, Torre delle Stelle and Solanas, or towards Nora and Chia. From €660 for the boat.",
      it: "Crociera privata di otto ore da Su Siccu, Cagliari, dalle 10:00 alle 18:00. Prosegue la costa della mezza giornata verso Cala Regina, Mare Pintau, Torre delle Stelle e Solanas, oppure verso Nora e Chia. Da 660 € per la barca.",
    },
    intro: {
      en: "The private full day lasts eight hours, from 10:00 to 18:00. It follows the half-day excursion and then continues, in accordance with the captain, either south-east as far as Cala Regina, Mare Pintau, Torre delle Stelle and Solanas, or south-west to Nora and Chia. A skipper is required. Catering is an extra. A hostess is €100 on request. The cruise is guaranteed from a minimum of 2 people, and the number on board depends on the boat. Boat prices, sailing boat or catamaran: 1 April–31 May and 1 September–31 October €660 or €920; 1–30 June €920 or €1,180; 1–31 August €1,050 or €1,320. Be there 30 minutes before departure at Su Siccu.",
      it: "La giornata privata dura otto ore, dalle 10:00 alle 18:00. Segue l’escursione di mezza giornata e poi prosegue, in accordo con il comandante, a sud-est fino a Cala Regina, Mare Pintau, Torre delle Stelle e Solanas, oppure a sud-ovest verso Nora e Chia. Lo skipper è obbligatorio. Il catering è extra. L’hostess costa 100 € su richiesta. La crociera è garantita da un minimo di 2 persone, e il numero a bordo dipende dalla barca. Prezzi della barca, a vela o catamarano: 1 aprile–31 maggio e 1 settembre–31 ottobre 660 € o 920 €; 1–30 giugno 920 € o 1.180 €; 1–31 agosto 1.050 € o 1.320 €. Presentarsi 30 minuti prima a Su Siccu.",
    },
    departure: { en: "Cagliari", it: "Cagliari" },
    place: "Cagliari",
    duration: { en: "8 hours", it: "8 ore" },
    meeting: { en: "Su Siccu, Cagliari", it: "Su Siccu, Cagliari" },
    meetingTime: { en: "30 minutes before departure", it: "30 minuti prima della partenza" },
    map: "Su Siccu Cagliari",
    boats: ["Sailboat", "Catamaran"],
    badge: { en: "Private", it: "Privata" },
    boatLabel: { en: "Sailing boat or catamaran", it: "Barca a vela o catamarano" },
    capacity: { en: "Minimum 2 people", it: "Minimo 2 persone" },
    steps: [
      { title: { en: "The half-day coast", it: "La costa della mezza giornata" }, text: { en: "The same first part, in accordance with the captain.", it: "La stessa prima parte, in accordo con il comandante." } },
      { title: { en: "South-east", it: "Sud-est" }, text: { en: "As far as Cala Regina, Mare Pintau, Torre delle Stelle and Solanas.", it: "Fino a Cala Regina, Mare Pintau, Torre delle Stelle e Solanas." } },
      { title: { en: "South-west", it: "Sud-ovest" }, text: { en: "Or towards Nora and Chia, if that coast is chosen.", it: "Oppure verso Nora e Chia, se si sceglie quella costa." } },
    ],
    note: {
      en: "A skipper is required. Catering is an extra. A hostess is €100 on request.",
      it: "Lo skipper è obbligatorio. Il catering è extra. L’hostess costa 100 € su richiesta.",
    },
    inclusions: [],
    notIncluded: [
      { en: "Catering", it: "Catering" },
    ],
    photos: ["cagliari-cruise-1.webp"],
    fromPrice: 660,
    priceBasis: "exclusive",
    rateNote: {
      en: "For the boat, sailing boat or catamaran. 1 April–31 May and 1 September–31 October: €660 or €920. 1–30 June: €920 or €1,180. 1–31 August: €1,050 or €1,320. A skipper is required. Catering is extra. Hostess €100 on request.",
      it: "Per la barca, a vela o catamarano. 1 aprile–31 maggio e 1 settembre–31 ottobre: 660 € o 920 €. 1–30 giugno: 920 € o 1.180 €. 1–31 agosto: 1.050 € o 1.320 €. Lo skipper è obbligatorio. Il catering è extra. Hostess 100 € su richiesta.",
    },
  },
];

export const PARTNER_SLUGS = TOURS.map((tour) => tour.slug);

export function partnerExperienceCard(slug: string, lang: Lang): ExperienceCard | null {
  const tour = TOURS.find((item) => item.slug === slug);
  if (!tour) return null;
  const title = t(tour.title, lang);
  const gallery = shots(tour.photos, title);
  const inclusions = tour.inclusions.map((item) => t(item, lang));
  const notIncluded = tour.notIncluded.map((item) => t(item, lang));
  const facts: FactRow[] = [
    { icon: "check", label: lang === "it" ? "Tipo di barca" : "Boat type", value: t(tour.boatLabel, lang) },
    { icon: "pin", label: lang === "it" ? "Partenza" : "Departure", value: t(tour.departure, lang) },
  ];
  if (tour.duration.en) facts.unshift({ icon: "timer", label: lang === "it" ? "Durata" : "Duration", value: t(tour.duration, lang) });
  if (tour.capacity.en) facts.push({ icon: "users", label: lang === "it" ? "Ospiti" : "Guests", value: t(tour.capacity, lang) });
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
      facts,
      included: inclusions,
      notIncluded,
      itinerary: tour.steps.map((step) => t(step.title, lang)),
      options: [],
      notes: tour.note.en ? [t(tour.note, lang)] : [],
      other: [],
    },
    detail: {
      badge: t(tour.badge, lang),
      sourceUrl: `/boat-tours/${tour.slug}`,
      title,
      duration: tour.duration.en ? t(tour.duration, lang) : undefined,
      participants: tour.capacity.en ? t(tour.capacity, lang) : undefined,
      departure: t(tour.departure, lang),
      departures: [t(tour.departure, lang)],
      fromPrice: tour.fromPrice,
      priceBasis: tour.priceBasis,
      gallery,
      intro: t(tour.intro, lang),
      dayTitle: lang === "it" ? "Itinerario" : "Itinerary",
      programme: tour.steps.map((step) => ({ title: t(step.title, lang), text: step.text ? t(step.text, lang) : undefined })),
      programmeNote: tour.note.en ? t(tour.note, lang) : undefined,
      includedLong: inclusions.join(", "),
      inclusions: inclusions.map((label) => ({ icon: "check", label })),
      rateNote: tour.rateNote ? t(tour.rateNote, lang) : undefined,
      meetingAddress: t(tour.meeting, lang),
      meetingTime: tour.meetingTime.en ? t(tour.meetingTime, lang) : undefined,
      meetingQuery: tour.map,
    },
  };
}

export function partnerCatalogueCards(lang: Lang): ImportedCatalogueCard[] {
  return TOURS.flatMap((tour) => {
    const card = partnerExperienceCard(tour.slug, lang);
    if (!card) return [];
    return [{
      id: card.id || `boat--${tour.slug}`,
      title: card.title,
      description: card.body.lead || "",
      image: card.image || "",
      imageSrcSet: undefined,
      href: `/boat-tours/${tour.slug}`,
      boats: tour.boats,
      departure: t(tour.departure, lang),
      locations: [tour.place],
      duration: tour.duration.en ? t(tour.duration, lang) : "",
      capacity: tour.capacity.en ? t(tour.capacity, lang) : "",
    }];
  });
}
