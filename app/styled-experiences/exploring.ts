import type { Copy, StyledCard } from "./data";

const canyoning: Copy = { en: "Canyoning", it: "Canyoning" };
const trekking: Copy = { en: "Trekking", it: "Trekking" };
const ferrata: Copy = { en: "Via ferrata", it: "Via ferrata" };

function shots(slug: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => `/escursioni/exploring/${slug}-${i + 1}.webp`);
}

function excursion(
  slug: string,
  title: Copy,
  badge: Copy,
  text: Copy,
  gallery: string[],
  duration: Copy,
  place: Copy,
  blocks: StyledCard["blocks"],
): StyledCard {
  return {
    group: "escursioni",
    slug,
    title,
    badge,
    text,
    image: gallery[0],
    gallery,
    duration,
    place,
    blocks,
  };
}

const from = (euro: string): Copy => ({
  en: `The page gives a starting price of ${euro} euro.`,
  it: `La pagina indica un prezzo a partire da ${euro} euro.`,
});

const guide: Copy = {
  en: "An experienced certified guide leads the excursion.",
  it: "L’escursione è condotta da una guida esperta e certificata.",
};

const eea: Copy = {
  en: "The page grades it EEA, for expert hikers with equipment.",
  it: "La pagina la indica come EEA, per escursionisti esperti con attrezzatura.",
};

const forAll: Copy = {
  en: "The page says no specific skills are required.",
  it: "La pagina dice che non sono richieste abilità specifiche.",
};

const packed: Copy = {
  en: "Bring clothing for the season, a packed lunch and water. The page recommends a 2-litre bottle.",
  it: "Porta vestiario adatto alla stagione, pranzo al sacco e acqua. La pagina consiglia una bottiglia da 2 litri.",
};

const packedShort: Copy = {
  en: "Bring clothing for the season, a packed lunch and water. The page recommends a 1.5-litre bottle.",
  it: "Porta vestiario adatto alla stagione, pranzo al sacco e acqua. La pagina consiglia una bottiglia da 1,5 litri.",
};

const trekKit: Copy = {
  en: "Clothing for the season and trekking shoes. Technical equipment is provided.",
  it: "Vestiario adatto alla stagione e scarpe da trekking. L’attrezzatura tecnica è fornita.",
};

const canyonKit: Copy = {
  en: "Trainers or rock shoes. Technical equipment and a wetsuit are provided. Bring a swimsuit and a towel.",
  it: "Scarpe da ginnastica o da scoglio. Attrezzatura tecnica e muta sono fornite. Porta costume e asciugamano.",
};

const includedGuideKit: Copy = {
  en: "Included: full equipment, a certified guide, and suitable clothing.",
  it: "Incluso: attrezzatura completa, guida certificata e vestiario adeguato.",
};

function facts(place: Copy, duration: Copy, extra: Copy[]): StyledCard["blocks"] {
  return [
    { title: { en: "Departure", it: "Partenza" }, lines: [place] },
    { title: { en: "Duration", it: "Durata" }, lines: [duration] },
    { title: { en: "Good to know", it: "Da sapere" }, lines: extra },
  ];
}

export const niedduOffroadPhotos = shots("monte-nieddu-san-teodoro-cascate-rio-pitrisconi", 2).map((src) => src.replace("/escursioni/", "/off-road/"));
export const orgosoloOffroadPhotos = shots("orgosolo-monte-novo-san-giovanni", 5).map((src) => src.replace("/escursioni/", "/off-road/"));

const sanTeodoro: Copy = { en: "San Teodoro", it: "San Teodoro" };
const baunei: Copy = { en: "Baunei", it: "Baunei" };
const dorgali: Copy = { en: "Dorgali, Cala Gonone", it: "Dorgali, Cala Gonone" };
const oliena: Copy = { en: "Oliena", it: "Oliena" };
const urzulei: Copy = { en: "Urzulei", it: "Urzulei" };
const padru: Copy = { en: "Padru", it: "Padru" };

export const exploringEscursioni: StyledCard[] = [
  excursion(
    "canyoning-san-teodoro-monte-nieddu",
    { en: "Canyoning at Monte Nieddu, San Teodoro", it: "Canyoning a Monte Nieddu, San Teodoro" },
    canyoning,
    {
      en: "The canyon is on Monte Nieddu, near San Teodoro, a few kilometres south of Olbia. The page says it is the only canyoning in Sardinia where water runs all year, and that you can still jump and swim in many of the natural pools in summer. The rock is granite. The route has abseils, jumps and slides, and is also described as suitable for beginners. The drop is about 200 metres. Trainers or rock shoes; technical equipment and a wetsuit are provided. Bring a swimsuit and a towel, and water for the season. Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon and back.",
      it: "Il canyon si trova a Monte Nieddu, vicino a San Teodoro, pochi chilometri a sud di Olbia. La pagina dice che è l’unico canyoning della Sardegna in cui l’acqua scorre tutto l’anno e che in molte piscine naturali si può tuffarsi e nuotare anche d’estate. L’ambiente è granitico. Il percorso ha calate, tuffi e toboga, ed è indicato anche per i principianti. Il dislivello è di circa 200 metri in discesa. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite. Porta costume, asciugamano e una scorta d’acqua adatta alla stagione. Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon e ritorno.",
    },
    shots("canyoning-san-teodoro-monte-nieddu", 8),
    { en: "About 200 m of descent", it: "Circa 200 m in discesa" },
    sanTeodoro,
    facts(sanTeodoro, { en: "About 200 m of descent", it: "Circa 200 m in discesa" }, [forAll, guide, canyonKit, {
      en: "Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon and back.",
      it: "Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon e ritorno.",
    }]),
  ),
  excursion(
    "canyoning-san-teodoro-per-famiglie",
    { en: "Family canyoning in San Teodoro", it: "Canyoning per famiglie a San Teodoro" },
    canyoning,
    {
      en: "A family canyoning route for children and adults of any age, described as a small adventure park in nature. It is on Monte Nieddu, a few minutes from San Teodoro, south of Olbia, and the page says water is there all year. The route has abseils, jumps and slides. About 2 hours, with about 10 metres of descent. Trainers or rock shoes; technical equipment and a wetsuit are provided. Bring a swimsuit and a towel, and water for the season. Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon.",
      it: "Un percorso di canyoning per famiglie con bambini, pensato per tutte le età e descritto come un mini parco avventura nella natura. Si trova a Monte Nieddu, a pochi minuti da San Teodoro, a sud di Olbia, e la pagina dice che l’acqua c’è tutto l’anno. Durante il percorso ci sono calate, tuffi e toboga. Circa 2 ore, con circa 10 metri di dislivello in discesa. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite. Porta costume, asciugamano e una scorta d’acqua adatta alla stagione. Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon.",
    },
    shots("canyoning-san-teodoro-per-famiglie", 5),
    { en: "About 2 hours", it: "2 ore circa" },
    sanTeodoro,
    facts(sanTeodoro, { en: "About 2 hours", it: "2 ore circa" }, [forAll, guide, {
      en: "About 10 metres of descent.",
      it: "Dislivello di circa 10 metri in discesa.",
    }, canyonKit, {
      en: "Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon.",
      it: "Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon.",
    }]),
  ),
  excursion(
    "canyoning-padru-su-duttore",
    { en: "Canyoning at Su Duttore, Padru", it: "Canyoning a Su Duttore, Padru" },
    canyoning,
    {
      en: "The canyon is in the territory of Padru, near Olbia and San Teodoro, with a view over the Padru valley. The page says it is still little known. The first pitch goes through a natural hole into a chamber formed by huge stacked granite boulders, and Gallura granite continues down the descent. About 2 hours 30 minutes, plus about 30 minutes on the return path, and about 110 metres of descent. A packed lunch is listed. Trainers or rock shoes; technical equipment and a wetsuit are provided. Bring a swimsuit and a towel, and water for the season. Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon.",
      it: "Il canyon si trova nel territorio di Padru, vicino a Olbia e San Teodoro, con vista sulla vallata di Padru. La pagina dice che è ancora poco conosciuto. Il primo salto passa da un foro naturale in una grotta formata da enormi massi di granito sovrapposti, e il granito della Gallura accompagna tutta la discesa. Circa 2 ore e 30 minuti, più circa 30 minuti di sentiero di rientro, e circa 110 metri di dislivello in discesa. È previsto il pranzo al sacco. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite. Porta costume, asciugamano e una scorta d’acqua adatta alla stagione. Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon.",
    },
    shots("padru-su-duttore", 5),
    { en: "About 2 hours 30 minutes, plus 30 minutes back", it: "2 ore e 30 circa, più 30 minuti di rientro" },
    padru,
    facts(padru, { en: "About 2 hours 30 minutes, plus 30 minutes back", it: "2 ore e 30 circa, più 30 minuti di rientro" }, [forAll, guide, {
      en: "About 110 metres of descent. A packed lunch is listed.",
      it: "Dislivello di circa 110 metri in discesa. È previsto il pranzo al sacco.",
    }, canyonKit, {
      en: "Included: full equipment, an ENGC-certified canyoning guide, and a shuttle from the meeting point to the canyon.",
      it: "Incluso: attrezzatura completa, guida canyoning certificata ENGC e navetta dal luogo di incontro al canyon.",
    }]),
  ),
  excursion(
    "canyoning-codula-orbisi",
    { en: "Canyoning in Codula Orbisi, Supramonte di Urzulei", it: "Canyoning nella Codula Orbisi, Supramonte di Urzulei" },
    canyoning,
    {
      en: "Codula Orbisi is in the Supramonte di Urzulei. The approach leaves the SS 125 near Genna Silana for the Planu Campu Oddeu plateau, then the car is left at Sedda Ar Baccas. The page describes an off-road approach of about an hour, a stop at Pischina Urthaddala, abseils into clear pools, the passage through the Grotta dei Colombi, and the exit at Sa Giuntura where the stream meets the Riu Flumineddu on the way toward Gola di Gorropu. About 5 hours and about 240 metres of descent. Bring up to 2 litres of water per person, a swimsuit and a towel. Trainers or rock shoes; technical equipment and a wetsuit are provided. Included: full equipment and an ENGC-certified canyoning guide.",
      it: "La Codula Orbisi si trova nel Supramonte di Urzulei. L’avvicinamento lascia la SS 125 vicino al passo di Genna Silana verso l’altopiano di Planu Campu Oddeu, poi si lascia la macchina a Sedda Ar Baccas. La pagina descrive un avvicinamento in fuoristrada di circa un’ora, una sosta alla Pischina Urthaddala, calate su piscine cristalline, il passaggio nella Grotta dei Colombi e l’uscita a Sa Giuntura, dove il torrente incrocia il Riu Flumineddu verso le Gole di Gorropu. Circa 5 ore e circa 240 metri di dislivello in discesa. Porta fino a 2 litri d’acqua a persona, costume e asciugamano. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite. Incluso: attrezzatura completa e guida canyoning certificata ENGC.",
    },
    shots("supramonte-di-urzulei-codula-orbisi", 3),
    { en: "About 5 hours", it: "5 ore circa" },
    urzulei,
    facts(urzulei, { en: "About 5 hours", it: "5 ore circa" }, [forAll, guide, {
      en: "About 240 metres of descent. The off-road approach is about 1 hour.",
      it: "Dislivello di circa 240 metri in discesa. L’avvicinamento in fuoristrada dura circa 1 ora.",
    }, {
      en: "Water for the season, up to 2 litres per person. Bring a swimsuit and a towel. Trainers or rock shoes; technical equipment and a wetsuit are provided.",
      it: "Scorta d’acqua adatta alla stagione, anche 2 litri a persona. Porta costume e asciugamano. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite.",
    }, {
      en: "Included: full equipment and an ENGC-certified canyoning guide.",
      it: "Incluso: attrezzatura completa e guida canyoning certificata ENGC.",
    }]),
  ),
  excursion(
    "canyoning-grotta-donini",
    { en: "Canyoning at Grotta Donini, Supramonte di Urzulei", it: "Canyoning alla Grotta Donini, Supramonte di Urzulei" },
    canyoning,
    {
      en: "Grotta Donini is in the Supramonte di Urzulei. The page calls it a covered gorge: a real cave, with a high ceiling and a downstream exit, walked with canyoning technique rather than caving ascents. An underground river, underground pools, swims, abseils and jumps by torchlight, and a final 50-metre abseil out of the cave. The approach leaves the SS 125 near Genna Silana for Planu Campu Oddeu, and the car is left at Sedda Ar Baccas. About 2 hours 30 minutes, plus about 50 minutes on the return path, and about 190 metres of descent. A packed lunch is listed. Bring up to 2 litres of water per person, a swimsuit and a towel. Trainers or rock shoes; technical equipment and a wetsuit are provided. Included: full equipment and an ENGC-certified canyoning guide.",
      it: "La Grotta Donini si trova nel Supramonte di Urzulei. La pagina la chiama una forra al coperto: una grotta vera, con soffitti alti e uscita a valle, percorsa con tecniche di canyoning. Un fiume sotterraneo, laghetti, tratti di nuoto, calate e tuffi alla luce delle torce, e una calata finale di 50 metri in uscita dalla grotta. L’avvicinamento lascia la SS 125 vicino a Genna Silana verso Planu Campu Oddeu, e si lascia la macchina a Sedda Ar Baccas. Circa 2 ore e 30 minuti, più circa 50 minuti di sentiero di rientro, e circa 190 metri di dislivello in discesa. È previsto il pranzo al sacco. Porta fino a 2 litri d’acqua a persona, costume e asciugamano. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite. Incluso: attrezzatura completa e guida canyoning certificata ENGC.",
    },
    shots("supramonte-di-urzulei-grotta-donini", 5),
    { en: "About 2 hours 30 minutes, plus 50 minutes back", it: "2 ore e 30 circa, più 50 minuti di rientro" },
    urzulei,
    facts(urzulei, { en: "About 2 hours 30 minutes, plus 50 minutes back", it: "2 ore e 30 circa, più 50 minuti di rientro" }, [guide, {
      en: "About 190 metres of descent. A packed lunch is listed.",
      it: "Dislivello di circa 190 metri in discesa. È previsto il pranzo al sacco.",
    }, {
      en: "Water for the season, up to 2 litres per person. Bring a swimsuit and a towel. Trainers or rock shoes; technical equipment and a wetsuit are provided.",
      it: "Scorta d’acqua adatta alla stagione, anche 2 litri a persona. Porta costume e asciugamano. Scarpe da ginnastica o da scoglio; attrezzatura tecnica e muta sono fornite.",
    }, {
      en: "Included: full equipment and an ENGC-certified canyoning guide.",
      it: "Incluso: attrezzatura completa e guida canyoning certificata ENGC.",
    }]),
  ),
  excursion(
    "cala-gonone-codula-fuili",
    { en: "Trekking Codula Fuili, Cala Gonone", it: "Trekking Codula Fuili, Cala Gonone" },
    trekking,
    {
      en: "More content is needed. A loop a few kilometres from Cala Gonone, graded EEA for expert hikers with equipment. The approach is about 2 hours on a path partly shaded by very old junipers, with views of the Gulf of Orosei coast. After the codula, four abseils lead through an oleander wood to Cala Fuili, where the page says a swim is possible when the season allows. About 5 hours. Ascent about 350 metres and descent about 350 metres. The page gives a starting price of 70 euro. Clothing for the season and trekking shoes; technical equipment is provided. Bring a packed lunch and water, with a 2-litre bottle recommended. Included: full equipment, a certified guide, and suitable clothing.",
      it: "Servono altri contenuti. Un percorso ad anello a pochi chilometri da Cala Gonone, indicato come EEA per escursionisti esperti con attrezzatura. L’avvicinamento è di circa 2 ore su un sentiero in parte ombreggiato da ginepri ultracentenari, con scorci sulla costa del Golfo di Orosei. Dopo la codula, quattro calate in corda doppia conducono a un bosco di oleandri e alla spiaggia di Cala Fuili, dove la pagina dice che si può fare il bagno quando la stagione lo permette. Circa 5 ore. Circa 350 metri in salita e 350 metri in discesa. La pagina indica un prezzo a partire da 70 euro. Vestiario adatto alla stagione e scarpe da trekking; l’attrezzatura tecnica è fornita. Porta pranzo al sacco e acqua, con una bottiglia da 2 litri consigliata. Incluso: attrezzatura completa, guida certificata e vestiario adeguato.",
    },
    shots("cala-gonone-codula-fuili", 1),
    { en: "About 5 hours", it: "5 ore circa" },
    dorgali,
    [
      { title: { en: "Note", it: "Nota" }, lines: [{ en: "More content is needed", it: "Servono altri contenuti" }] },
      ...facts(dorgali, { en: "About 5 hours", it: "5 ore circa" }, [eea, guide, from("70"), {
        en: "Ascent about 350 metres and descent about 350 metres.",
        it: "Circa 350 metri in salita e 350 metri in discesa.",
      }, trekKit, packed, includedGuideKit]),
    ],
  ),
  excursion(
    "golfo-orosei-bacu-padente",
    { en: "Trekking Bacu Padente, Gulf of Orosei", it: "Trekking Bacu Padente, Golfo di Orosei" },
    trekking,
    {
      en: "An EEA trek at Bacu Padente, in Baunei. The car is left at Ololbizzi, near the church of San Pietro in Golgo. The page explains the name: in Sardinian, bacu is a gorge no longer cut by a stream, and padente was the wood where pigs ate acorns. The route crosses old mule tracks, charcoal clearings, scree, rock arches and cliffs above the sea, and the cave Sa rutta de su Tentorgiu, which the page says is told to connect with Grotta del Fico. The cave exit opens onto the Gulf of Orosei and a short stretch of the Selvaggio Blu at Arcu su Feilau, then the last abseil and the climb back to the car park. About 6 hours. Ascent about 440 metres and descent about 440 metres. The page gives a starting price of 70 euro.",
      it: "Un trekking EEA a Bacu Padente, a Baunei. Si lascia la macchina a Ololbizzi, vicino alla chiesetta di San Pietro in Golgo. La pagina spiega il nome: in sardo, bacu è una gola non più interessata dallo scorrimento dell’acqua, e padente era il bosco dove i maiali mangiavano le ghiande. Il percorso attraversa antiche mulattiere, aie carbonili, pietraie, archi di roccia e verticali a picco sul mare, e la grotta Sa rutta de su Tentorgiu, che la pagina dice comunichi con la Grotta del Fico. L’uscita della grotta guarda il Golfo di Orosei e un breve tratto del Selvaggio Blu ad Arcu su Feilau, poi l’ultima calata e la risalita al parcheggio. Circa 6 ore. Circa 440 metri in salita e 440 metri in discesa. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("golfo-orosei-bacu-padente", 5),
    { en: "About 6 hours", it: "6 ore circa" },
    baunei,
    facts(baunei, { en: "About 6 hours", it: "6 ore circa" }, [eea, guide, from("70"), {
      en: "Ascent about 440 metres and descent about 440 metres.",
      it: "Circa 440 metri in salita e 440 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "golfo-orosei-badde-pentumas",
    { en: "Trekking Badde Pentumas, Gulf of Orosei", it: "Trekking Badde Pentumas, Golfo di Orosei" },
    trekking,
    {
      en: "An EEA trek in Badde Pentumas, in the limestone Supramonte di Oliena. The page calls it a wild gorge, second only to Gorropu. The approach is about 2 and a half hours of trekking on limestone, then the Sovana valley and the descent of the Pentumas gorge, with 13 rope passages in large amphitheatres. About 8 hours. Ascent about 460 metres and descent about 460 metres. The page gives a starting price of 70 euro. Clothing for the season and trekking shoes; technical equipment is provided. Bring a packed lunch and water, with a 2-litre bottle recommended. Included: full equipment, a certified guide, and suitable clothing.",
      it: "Un trekking EEA a Badde Pentumas, nel massiccio calcareo del Supramonte di Oliena. La pagina la descrive come una gola selvaggia, seconda solo a Gorropu. L’avvicinamento è di circa 2 ore e mezza su lamine di calcare, poi la vallata di Sovana e la discesa lungo la gola di Pentumas, con 13 passaggi in corda in anfiteatri. Circa 8 ore. Circa 460 metri in salita e 460 metri in discesa. La pagina indica un prezzo a partire da 70 euro. Vestiario adatto alla stagione e scarpe da trekking; l’attrezzatura tecnica è fornita. Porta pranzo al sacco e acqua, con una bottiglia da 2 litri consigliata. Incluso: attrezzatura completa, guida certificata e vestiario adeguato.",
    },
    shots("golfo-orosei-badde-pentumas", 6),
    { en: "About 8 hours", it: "8 ore circa" },
    oliena,
    facts(oliena, { en: "About 8 hours", it: "8 ore circa" }, [eea, guide, from("70"), {
      en: "Ascent about 460 metres and descent about 460 metres. The approach is about 2 and a half hours.",
      it: "Circa 460 metri in salita e 460 metri in discesa. L’avvicinamento dura circa 2 ore e mezza.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "golfo-orosei-cala-biriola",
    { en: "Trekking Cala Biriola, Gulf of Orosei", it: "Trekking Cala Biriola, Golfo di Orosei" },
    trekking,
    {
      en: "An EEA trek to Cala Birìola, also written Cala Birìala, on the Baunei coast between Cala Goloritzé and Cala Luna, near Grotta del Fico and Cala Sisine. The car is left at Ololbizzi, near San Pietro in Golgo, on the Golgo plateau. The path climbs the north side of Bacu Padente and joins the fifth stage of the Selvaggio Blu. After the Piddi sheepfold, abseils lead through a holm-oak wood to the beach. The return uses iscale, juniper fustes and easy climbs. About 6 hours. Ascent about 440 metres and descent about 440 metres. The page gives a starting price of 70 euro.",
      it: "Un trekking EEA fino a Cala Birìola, scritta anche Cala Birìala, sulla costa di Baunei tra Cala Goloritzé e Cala Luna, vicino alla Grotta del Fico e a Cala Sisine. Si lascia la macchina a Ololbizzi, vicino a San Pietro in Golgo, sull’altopiano del Golgo. Il sentiero risale il versante nord di Bacu Padente e si innesta sulla quinta tappa del Selvaggio Blu. Dopo l’ovile Piddi, alcune calate in corda doppia portano a un lecceto e poi alla spiaggia. Il rientro passa da iscale, fustes di ginepro e facili arrampicate. Circa 6 ore. Circa 440 metri in salita e 440 metri in discesa. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("golfo-orosei-cala-biriola", 5),
    { en: "About 6 hours", it: "6 ore circa" },
    baunei,
    facts(baunei, { en: "About 6 hours", it: "6 ore circa" }, [eea, guide, from("70"), {
      en: "Ascent about 440 metres and descent about 440 metres.",
      it: "Circa 440 metri in salita e 440 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "golfo-orosei-cala-goloritze",
    { en: "Trekking Cala Goloritzé, Gulf of Orosei", it: "Trekking Cala Goloritzé, Golfo di Orosei" },
    trekking,
    {
      en: "A trek to Cala Goloritzé and the Guglia di Goloritzé. The car is left at Ololbizzi, near San Pietro in Golgo. The path climbs a scree to the top of the plateau, with a view of the sea and the pinnacle, then drops through white stones and junipers, old shepherds’ cuili cut into the rock, and a natural rock arch. The page gives the pinnacle as 120 metres of limestone. A steep wooden stair reaches the beach, with a swim when the season allows, then the return is on the same path. The page says no specific skills are required. About 4 hours. Ascent about 60 metres and descent about 470 metres. The page gives a starting price of 60 euro. The listed area is Dorgali and Cala Gonone.",
      it: "Un trekking fino a Cala Goloritzé e alla Guglia di Goloritzé. Si lascia la macchina a Ololbizzi, vicino a San Pietro in Golgo. Il sentiero sale una pietraia fino alla sommità dell’altopiano, con vista sul mare e sul pinnacolo, poi scende tra ciottoli bianchi e ginepri, cuili scavati nella roccia e un arco naturale. La pagina indica la guglia come un pinnacolo calcareo di 120 metri. Una ripida scala in legno porta alla spiaggia, con bagno quando la stagione lo permette, e il rientro è sullo stesso sentiero. La pagina dice che non sono richieste abilità specifiche. Circa 4 ore. Circa 60 metri in salita e 470 metri in discesa. La pagina indica un prezzo a partire da 60 euro. I comuni indicati sono Dorgali e Cala Gonone.",
    },
    shots("golfo-orosei-cala-goloritze", 4),
    { en: "About 4 hours", it: "4 ore circa" },
    dorgali,
    facts(dorgali, { en: "About 4 hours", it: "4 ore circa" }, [forAll, guide, from("60"), {
      en: "Ascent about 60 metres and descent about 470 metres. The pinnacle is given as 120 metres.",
      it: "Circa 60 metri in salita e 470 metri in discesa. La guglia è indicata di 120 metri.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "golfo-orosei-cala-luna",
    { en: "Trekking Cala Luna from Cala Gonone", it: "Trekking Cala Luna da Cala Gonone" },
    trekking,
    {
      en: "A trek from Cala Gonone to Cala Luna, starting at the Buchi Arta sheepfold a few kilometres from Cala Gonone. The path goes through a holm-oak wood and a wide valley to Scala S’Arga, the steepest point, then junipers in the rocks and an oleander garden in the river codula to the beach. The page says a swim is possible when the season allows, and that the trek can finish by sea with the boat shuttle back to Cala Gonone. The page says no specific skills are required. About 4 hours, with about 500 metres of elevation. The page gives a starting price of 60 euro.",
      it: "Un trekking da Cala Gonone a Cala Luna, con inizio all’ovile Buchi Arta, a pochi chilometri da Cala Gonone. Il sentiero attraversa un bosco di lecci e un’ampia vallata fino alla Scala S’Arga, il punto più ripido, poi ginepri tra le rocce e un giardino di oleandri nella codula fino alla spiaggia. La pagina dice che si può fare il bagno quando la stagione lo permette, e che si può chiudere via mare con la navetta per Cala Gonone. La pagina dice che non sono richieste abilità specifiche. Circa 4 ore, con circa 500 metri di dislivello. La pagina indica un prezzo a partire da 60 euro.",
    },
    shots("golfo-orosei-cala-luna", 4),
    { en: "About 4 hours", it: "4 ore circa" },
    dorgali,
    facts(dorgali, { en: "About 4 hours", it: "4 ore circa" }, [forAll, guide, from("60"), {
      en: "About 500 metres of elevation. A boat shuttle back to Cala Gonone is mentioned.",
      it: "Dislivello di circa 500 metri. È indicata una navetta via mare per il rientro a Cala Gonone.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "golfo-orosei-plumare-cala-sisine",
    { en: "Trekking Plumare and Cala Sisine, Gulf of Orosei", it: "Trekking Plumare e Cala Sisine, Golfo di Orosei" },
    trekking,
    {
      en: "An EEA trek along the Plumare ledge and vertical wall, above the sea and Cala Sisine, in Baunei. Cala Sisine is reached by 4x4 or by sea. The path becomes a steep scree, then a wood, then an equipped section at Genna e Plumare, near the landslide from the flood of October 2015. A couple of abseils join the last stage of the Selvaggio Blu to Cala Sisine, passing the Piras sheepfold a few metres from the beach. A swim is mentioned when the season allows. About 6 hours. Ascent about 350 metres and descent about 350 metres. The page gives a starting price of 70 euro.",
      it: "Un trekking EEA lungo la cengia e la parete verticale di Plumare, a picco sul mare e su Cala Sisine, a Baunei. Cala Sisine si raggiunge in 4x4 o via mare. Il sentiero diventa una pietraia impegnativa, poi un bosco, poi un tratto attrezzato a Genna e Plumare, vicino alla frana dell’alluvione dell’ottobre 2015. Un paio di calate in corda intercettano l’ultima tappa del Selvaggio Blu fino a Cala Sisine, passando dall’ovile Piras a pochi metri dalla spiaggia. È indicato un bagno quando la stagione lo permette. Circa 6 ore. Circa 350 metri in salita e 350 metri in discesa. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("golfo-orosei-plumare-cala-sisine", 5),
    { en: "About 6 hours", it: "6 ore circa" },
    baunei,
    facts(baunei, { en: "About 6 hours", it: "6 ore circa" }, [eea, guide, from("70"), {
      en: "Ascent about 350 metres and descent about 350 metres.",
      it: "Circa 350 metri in salita e 350 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "monte-nieddu-san-teodoro-le-cascate",
    { en: "Trekking the waterfalls of Monte Nieddu, San Teodoro", it: "Trekking delle cascate di Monte Nieddu, San Teodoro" },
    trekking,
    {
      en: "A loop on the San Teodoro side of Monte Nieddu, starting at Stazzo Pitrisconi and crossing between the two sides of the Rio Pitrisconi valley. The page describes waterfalls, jumps and natural pools. About halfway the path drops, crosses the stream and climbs back, through the rock cluster called Casa delle Fate, and returns to Stazzu Pitrisconi. A swim in the pools is mentioned when the season allows. The page says no specific skills are required. About 3 and a half hours. Ascent about 200 metres and descent about 200 metres. The page gives a starting price of 60 euro.",
      it: "Un anello sul versante di San Teodoro del Monte Nieddu, con partenza dallo Stazzo Pitrisconi, a mezza costa tra i due versanti della valle del Rio Pitrisconi. La pagina descrive salti d’acqua, cascate e piscine naturali. A circa metà si scende, si attraversa il torrente e si risale, con il passaggio nella Casa delle Fate, e si rientra allo Stazzu Pitrisconi. È indicato un bagno nelle piscine quando la stagione lo permette. La pagina dice che non sono richieste abilità specifiche. Circa 3 ore e mezza. Circa 200 metri in salita e 200 metri in discesa. La pagina indica un prezzo a partire da 60 euro.",
    },
    shots("monte-nieddu-san-teodoro-le-cascate", 3),
    { en: "About 3.5 hours", it: "3,5 ore circa" },
    sanTeodoro,
    facts(sanTeodoro, { en: "About 3.5 hours", it: "3,5 ore circa" }, [forAll, guide, from("60"), {
      en: "Ascent about 200 metres and descent about 200 metres.",
      it: "Circa 200 metri in salita e 200 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "monte-nieddu-san-teodoro-lu-casteddacciu",
    { en: "Trekking Lu Casteddacciu, Monte Nieddu", it: "Trekking Lu Casteddacciu, Monte Nieddu" },
    trekking,
    {
      en: "A trek to Lu Castedducciu on the San Teodoro side of Monte Nieddu, starting at Stazzu Pitrisconi. A steep climb reaches a saddle between the San Teodoro coast and the Padru interior. The page says wild goats are often seen along the rock walls, with a stop under a large holm oak before the descent along the ridge and the track back. The page says no specific skills are required. About 4 hours. Ascent about 400 metres and descent about 400 metres. The page gives a starting price of 60 euro.",
      it: "Un trekking a Lu Castedducciu, sul versante di San Teodoro del Monte Nieddu, con inizio allo Stazzu Pitrisconi. Una salita impegnativa porta a una sella tra la costa di San Teodoro e l’entroterra di Padru. La pagina dice che le capre selvatiche si incontrano spesso lungo le pareti, con una sosta sotto un grande leccio prima della discesa sulla cresta e della carrareccia di rientro. La pagina dice che non sono richieste abilità specifiche. Circa 4 ore. Circa 400 metri in salita e 400 metri in discesa. La pagina indica un prezzo a partire da 60 euro.",
    },
    shots("monte-nieddu-san-teodoro-lu-casteddacciu", 4),
    { en: "About 4 hours", it: "4 ore circa" },
    sanTeodoro,
    facts(sanTeodoro, { en: "About 4 hours", it: "4 ore circa" }, [forAll, guide, from("60"), {
      en: "Ascent about 400 metres and descent about 400 metres.",
      it: "Circa 400 metri in salita e 400 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "monte-nieddu-san-teodoro-turrione",
    { en: "Trekking Turrione, Monte Nieddu", it: "Trekking Turrione, Monte Nieddu" },
    trekking,
    {
      en: "A trek on the San Teodoro side of Monte Nieddu, starting at the Vedetta Palemonti viewpoint over the Tavolara–Coda Cavallo marine protected area. The path through the maquis reaches the Turrione, a rock tooth with a flag on top. The page says the rocks at its base look deep red because of the small plant borraccina, and that holm oaks grow in the cracks. The return follows a track. The page says it is suitable for everyone and can be walked at any time of year. About 2 hours. Ascent about 120 metres and descent about 120 metres. The page gives a starting price of 60 euro.",
      it: "Un trekking sul versante di San Teodoro del Monte Nieddu, con inizio alla Vedetta Palemonti, punto panoramico sull’area marina protetta di Tavolara–Coda Cavallo. Il sentiero nella macchia arriva al Turrione, un dente di roccia con una bandiera in cima. La pagina dice che le rocce alla base appaiono rosse per la borraccina e che tra le spaccature crescono lecci. Il rientro è lungo una carrareccia. La pagina lo indica adatto a tutti e percorribile in qualsiasi periodo dell’anno. Circa 2 ore. Circa 120 metri in salita e 120 metri in discesa. La pagina indica un prezzo a partire da 60 euro.",
    },
    shots("monte-nieddu-san-teodoro-turrione", 3),
    { en: "About 2 hours", it: "2 ore circa" },
    sanTeodoro,
    facts(sanTeodoro, { en: "About 2 hours", it: "2 ore circa" }, [forAll, guide, from("60"), {
      en: "Ascent about 120 metres and descent about 120 metres.",
      it: "Circa 120 metri in salita e 120 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "padru-conca-dei-banditi",
    { en: "Trekking Conca dei Banditi, Padru", it: "Trekking Conca dei Banditi, Padru" },
    trekking,
    {
      en: "A trek to the Conca dei Banditi, also called Conca di Li Banditi, at Padru near San Teodoro. The approach goes through very old cork oaks, holm oaks, strawberry trees and Mediterranean maquis, then granite walls and an equipped descent from the top of the conca. The return path leads to Agriturismo Casteddu. The page says the route is still little used. About 4 and a half hours. Ascent about 350 metres and descent about 350 metres. The page gives a starting price of 70 euro.",
      it: "Un trekking alla Conca dei Banditi, chiamata anche Conca di Li Banditi, a Padru, vicino a San Teodoro. L’avvicinamento attraversa sughere ultracentenarie, lecci, corbezzoli e macchia mediterranea, poi pareti di granito e una discesa attrezzata dalla sommità della conca. Il sentiero di rientro conduce all’Agriturismo Casteddu. La pagina dice che il percorso è ancora poco frequentato. Circa 4 ore e mezza. Circa 350 metri in salita e 350 metri in discesa. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("padru-conca-dei-banditi", 5),
    { en: "About 4.5 hours", it: "4,5 ore circa" },
    padru,
    facts(padru, { en: "About 4.5 hours", it: "4,5 ore circa" }, [guide, from("70"), {
      en: "Ascent about 350 metres and descent about 350 metres.",
      it: "Circa 350 metri in salita e 350 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "san-pantaleo-scala-mpedrada",
    { en: "Trekking Scala ‘Mpedrada, San Pantaleo", it: "Trekking Scala ‘Mpedrada, San Pantaleo" },
    trekking,
    {
      en: "Scala ‘Mpedrada is at San Pantaleo, in the hills behind the Costa Smeralda, in the area of Olbia and San Pantaleo. The approach, hard in the last part, reaches the top of the Torri di San Pantaleo, with a view of the coast and, on clear days, the outline of Corsica. The descent has several rope passages, including the one called La Bocca dello Squalo, then rejoins the outward path. The page describes the route through dense maquis. About 6 hours. Ascent about 400 metres and descent about 400 metres. The page gives a starting price of 70 euro.",
      it: "Scala ‘Mpedrada si trova a San Pantaleo, sulle colline alle spalle della Costa Smeralda, nel territorio di Olbia e San Pantaleo. L’avvicinamento, impegnativo nella parte finale, porta alla sommità delle Torri di San Pantaleo, con vista sulla costa e, nelle giornate limpide, sul profilo della Corsica. La discesa prevede vari passaggi in corda, tra cui quello chiamato La Bocca dello Squalo, poi si riprende il sentiero dell’andata. La pagina descrive il percorso nella macchia mediterranea. Circa 6 ore. Circa 400 metri in salita e 400 metri in discesa. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("san-pantaleo-scala-mpedrada", 5),
    { en: "About 6 hours", it: "6 ore circa" },
    { en: "Olbia, San Pantaleo", it: "Olbia, San Pantaleo" },
    facts({ en: "Olbia, San Pantaleo", it: "Olbia, San Pantaleo" }, { en: "About 6 hours", it: "6 ore circa" }, [guide, from("70"), {
      en: "Ascent about 400 metres and descent about 400 metres.",
      it: "Circa 400 metri in salita e 400 metri in discesa.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "selvaggio-blu",
    { en: "Selvaggio Blu", it: "Selvaggio Blu" },
    trekking,
    {
      en: "The page calls the Selvaggio Blu the hardest trek in Italy, and says that line still understates it. It is five days of hard trekking in the Ogliastra, with a harder four-day variant, along the wildest stretch of the Sardinian coast: limestone cliffs, cobbles and sharp Supramonte rock rather than a marked path, abseils with harness and helmet, junipers, pinnacles, hidden coves and beaches. The page says it is led by an experienced certified guide and suited to a group. It does not give a price.",
      it: "La pagina definisce il Selvaggio Blu il trekking più impegnativo d’Italia, e dice che anche questa frase non gli rende giustizia. Sono cinque giornate di trekking impegnativo nell’Ogliastra, con una variante più impegnativa di quattro giorni, lungo il tratto più selvaggio della costa sarda: falesie calcaree, pietraie e rocce appuntite del Supramonte, non un sentiero segnato, calate con imbrago e casco, ginepri, guglie, fiordi nascosti e spiagge. La pagina dice che è condotto da una guida esperta e certificata ed è pensato per un gruppo. Non indica un prezzo.",
    },
    shots("selvaggio-blu", 12),
    { en: "5 days, or a 4-day variant", it: "5 giornate, o una variante di 4 giorni" },
    { en: "Ogliastra", it: "Ogliastra" },
    facts({ en: "Ogliastra", it: "Ogliastra" }, { en: "5 days, or a 4-day variant", it: "5 giornate, o una variante di 4 giorni" }, [guide, {
      en: "The page describes abseils with harness and helmet, and walking on scree and sharp limestone.",
      it: "La pagina descrive calate con imbrago e casco, e camminate su pietraie e calcare appuntito.",
    }]),
  ),
  excursion(
    "supramonte-di-oliena-dorgali-monte-tiscali",
    { en: "Trekking Monte Tiscali, Supramonte di Oliena and Dorgali", it: "Trekking Monte Tiscali, Supramonte di Oliena e Dorgali" },
    trekking,
    {
      en: "A trek to Tiscali, the karst doline with the nuragic village, on the border between the Supramonte di Oliena and the Supramonte di Dorgali, in the Lanaitho valley. Woods, juniper ladders, narrow passages and tracks lead to the doline. The climb to the village goes through the rock cleft Sa Curtigia. The page also mentions a guided visit to the archaeological site Sos Carros, and a stop at the Su Gologone spring after the trek. It names the Mediterranean marten and the mouflon. The page says no specific skills are required. About 3 and a half hours, with about 220 metres of elevation. The page gives a starting price of 60 euro. The area is Oliena and Dorgali.",
      it: "Un’escursione a Tiscali, la dolina carsica con il villaggio nuragico, al confine tra il Supramonte di Oliena e il Supramonte di Dorgali, nella valle di Lanaitho. Boschi, scale in ginepro, strettoie e carrarecce portano alla dolina. La salita al villaggio passa dalla fessura Sa Curtigia. La pagina indica anche una visita guidata al sito archeologico Sos Carros e una puntata alla risorgiva di Su Gologone a fine trekking. Nomina la martora mediterranea e il muflone. La pagina dice che non sono richieste abilità specifiche. Circa 3 ore e mezza, con circa 220 metri di dislivello. La pagina indica un prezzo a partire da 60 euro. I comuni sono Oliena e Dorgali.",
    },
    shots("supramonte-di-oliena-dorgali-monte-tiscali", 5),
    { en: "About 3.5 hours", it: "3,5 ore circa" },
    { en: "Oliena, Dorgali", it: "Oliena, Dorgali" },
    facts({ en: "Oliena, Dorgali", it: "Oliena, Dorgali" }, { en: "About 3.5 hours", it: "3,5 ore circa" }, [forAll, guide, from("60"), {
      en: "About 220 metres of elevation.",
      it: "Dislivello di circa 220 metri.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "supramonte-gole-di-gorropu",
    { en: "Trekking Gola di Gorropu, Supramonte", it: "Trekking Gola di Gorropu, Supramonte" },
    trekking,
    {
      en: "A trek in the Gola di Gorropu, the deep canyon in the Supramonte that marks the border of Orgosolo, Dorgali and Urzulei. The page calls it one of the deepest canyons in Europe, cut by the Rio Flumineddu, and names the endemic Aquilegia di Gorropu, also called aquilegia nuragica. The walk starts at the Gorropu base camp, covers about 5 km to the Rio Flumineddu, then continues into the gorge through rocky ground, maquis and oleanders. The page says no specific skills are required. About 3 and a half hours, with about 650 metres of elevation. The page gives a starting price of 60 euro.",
      it: "Un trekking nella Gola di Gorropu, il canyon del Supramonte che segna il confine tra Orgosolo, Dorgali e Urzulei. La pagina la indica tra i canyon più profondi d’Europa, scavato dal Rio Flumineddu, e nomina l’aquilegia di Gorropu, chiamata anche aquilegia nuragica. Si parte dal campo base di Gorropu, si percorrono circa 5 km fino al Rio Flumineddu e si prosegue nella gola tra paesaggio roccioso, macchia e oleandri. La pagina dice che non sono richieste abilità specifiche. Circa 3 ore e mezza, con circa 650 metri di dislivello. La pagina indica un prezzo a partire da 60 euro.",
    },
    shots("supramonte-gole-di-gorropu", 6),
    { en: "About 3.5 hours", it: "3,5 ore circa" },
    { en: "Dorgali, Urzulei, Orgosolo", it: "Dorgali, Urzulei, Orgosolo" },
    facts({ en: "Dorgali, Urzulei, Orgosolo", it: "Dorgali, Urzulei, Orgosolo" }, { en: "About 3.5 hours", it: "3,5 ore circa" }, [forAll, guide, from("60"), {
      en: "About 650 metres of elevation. About 5 km from the base camp to the Rio Flumineddu.",
      it: "Dislivello di circa 650 metri. Circa 5 km dal campo base al Rio Flumineddu.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "trekking-tavolara-la-vetta",
    { en: "Trekking Tavolara, the summit", it: "Trekking Tavolara, la vetta" },
    trekking,
    {
      en: "A trek to the summit of Tavolara at Punta Cannone. Tavolara is a few kilometres south of Olbia, in Loiri Porto San Paolo, inside the Tavolara–Punta Coda Cavallo marine protected area. The page gives the carbonate rock as 565 metres above the sea. The start is by boat, in trekking boots, landing at Spalmatore. A young wood of oaks, junipers and wild olives leads in about forty minutes to the first iscala e fustes, then to the pratone Sa Conca Durriata and the equipped section to Punta Cannone. The view runs from Capo Figari to Capo Comino, including Molara and Molarotto, and on clear days to the mountains of Ospédale in Corsica. The return is the same way, with a swim when the season allows, and the boat back to Cala Finanza. About 6 hours. Ascent about 600 metres and descent about 600 metres. The page gives a starting price of 70 euro. Included: the dinghy transfer both ways, full equipment, and a certified guide.",
      it: "Un trekking fino alla vetta di Tavolara, a Punta Cannone. Tavolara è a pochi chilometri a sud di Olbia, nel comune di Loiri Porto San Paolo, nell’area marina protetta di Tavolara–Punta Coda Cavallo. La pagina indica la roccia carbonatica a 565 metri sul mare. Si parte in gommone, con gli scarponi, e si sbarca allo Spalmatore. Un giovane bosco di querce, ginepri e ulivastri porta in circa quaranta minuti alla prima iscala e fustes, poi al pratone Sa Conca Durriata e al tratto attrezzato fino a Punta Cannone. La vista va da Capo Figari a Capo Comino, con Molara e Molarotto, e nelle giornate limpide fino ai monti di Ospédale in Corsica. Il rientro è sullo stesso sentiero, con bagno quando la stagione lo permette, e il gommone fino a Cala Finanza. Circa 6 ore. Circa 600 metri in salita e 600 metri in discesa. La pagina indica un prezzo a partire da 70 euro. Incluso: transfer andata e ritorno in gommone, attrezzatura completa e guida certificata.",
    },
    shots("trekking-tavolara-la-vetta", 4),
    { en: "About 6 hours", it: "6 ore circa" },
    { en: "Loiri Porto San Paolo, Tavolara", it: "Loiri Porto San Paolo, Tavolara" },
    facts({ en: "Loiri Porto San Paolo, Tavolara", it: "Loiri Porto San Paolo, Tavolara" }, { en: "About 6 hours", it: "6 ore circa" }, [guide, from("70"), {
      en: "Ascent about 600 metres and descent about 600 metres. The summit is given as 565 metres above the sea.",
      it: "Circa 600 metri in salita e 600 metri in discesa. La vetta è indicata a 565 metri sul mare.",
    }, trekKit, packed, {
      en: "Included: the dinghy transfer both ways, full equipment, and a certified guide.",
      it: "Incluso: transfer andata e ritorno in gommone, attrezzatura completa e guida certificata.",
    }]),
  ),
  excursion(
    "alghero-capo-caccia-via-ferrata-cabirol",
    { en: "Via ferrata Cabirol, Capo Caccia, Alghero", it: "Via ferrata Cabirol, Capo Caccia, Alghero" },
    ferrata,
    {
      en: "Via ferrata Cabirol is at Capo Caccia, a few kilometres from Alghero, on a sea cliff the page describes as more than 200 metres high. The view takes in the headland, the sea and the island of Foradada, named for the cave that crosses it. Two ledges, a lower one walked on the way out and a higher, more exposed one with short slightly overhanging passages, are linked by an equipped vertical section. The last vertical is described as easy. About 3 hours, with about 150 metres of elevation. The page gives a starting price of 70 euro. Clothing for the season and trekking shoes; technical equipment is provided. Bring a packed lunch and water, with a 1.5-litre bottle recommended. Included: full equipment, a certified guide, and suitable clothing.",
      it: "La via ferrata Cabirol si trova a Capo Caccia, a pochi chilometri da Alghero, su una falesia a picco sul mare che la pagina descrive oltre i 200 metri. Il panorama comprende il promontorio, il mare e l’isola di Foradada, che prende il nome dalla grotta che la attraversa. Due cenge, una bassa percorsa all’andata e una alta più esposta con brevi passaggi lievemente strapiombanti, sono collegate da un tratto verticale attrezzato. L’ultima verticale è descritta come facile. Circa 3 ore, con circa 150 metri di dislivello. La pagina indica un prezzo a partire da 70 euro. Vestiario adatto alla stagione e scarpe da trekking; l’attrezzatura tecnica è fornita. Porta pranzo al sacco e acqua, con una bottiglia da 1,5 litri consigliata. Incluso: attrezzatura completa, guida certificata e vestiario adeguato.",
    },
    shots("alghero-capo-caccia-via-ferrata-cabirol", 9),
    { en: "3 hours", it: "3 ore" },
    { en: "Alghero, Capo Caccia", it: "Alghero, Capo Caccia" },
    facts({ en: "Alghero, Capo Caccia", it: "Alghero, Capo Caccia" }, { en: "3 hours", it: "3 ore" }, [guide, from("70"), {
      en: "About 150 metres of elevation. The cliff is described as more than 200 metres high.",
      it: "Dislivello di circa 150 metri. La falesia è descritta oltre i 200 metri.",
    }, trekKit, packedShort, includedGuideKit]),
  ),
  excursion(
    "cargeghe-via-ferrata-giorre",
    { en: "Via ferrata Giorrè, Cargeghe", it: "Via ferrata Giorrè, Cargeghe" },
    ferrata,
    {
      en: "The Giorrè via ferrata crosses white limestone cliffs above Cargeghe, a few kilometres from Sassari, with views of the village and the Campomela valley. The route is about 2.5 kilometres, of which 600 metres are equipped with rungs and cables. The page addresses it to expert hikers, graded EEA, and also to anyone who wants an experienced guide. It says the steel cables and metal steps make the narrow ledges passable without climbing experience, and that it is open all year. About 4 to 5 hours, with about 150 metres of elevation. The page gives a starting price of 70 euro.",
      it: "La ferrata di Giorrè attraversa le falesie bianche di calcare sopra Cargeghe, a pochi chilometri da Sassari, con vista sul paese e sulla vallata di Campomela. Il percorso è di circa 2,5 chilometri, di cui 600 metri attrezzati con pioli e cavi. La pagina la rivolge a escursionisti esperti, grado EEA, e a chi vuole essere accompagnato da una guida esperta. Dice che cavi d’acciaio e gradini metallici rendono le cenge strette percorribili anche senza esperienza di arrampicata, e che è aperta tutto l’anno. Circa 4 o 5 ore, con circa 150 metri di dislivello. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("cargeghe-via-ferrata-giorre", 5),
    { en: "4 to 5 hours", it: "4/5 ore" },
    { en: "Cargeghe", it: "Cargeghe" },
    facts({ en: "Cargeghe", it: "Cargeghe" }, { en: "4 to 5 hours", it: "4/5 ore" }, [eea, guide, from("70"), {
      en: "About 2.5 km, of which 600 metres are equipped. About 150 metres of elevation. Open all year.",
      it: "Circa 2,5 km, di cui 600 metri attrezzati. Dislivello di circa 150 metri. Aperta tutto l’anno.",
    }, trekKit, packedShort, includedGuideKit]),
  ),
  excursion(
    "monteleone-roccadoria-via-ferrata-della-regina",
    { en: "Via ferrata della Regina, Monteleone Roccadoria", it: "Via ferrata della Regina, Monteleone Roccadoria" },
    ferrata,
    {
      en: "Via ferrata della Regina is at Monteleone Roccadoria, not far from Alghero and Bosa, on the cliffs of Su Monte near the village. It was built in 2014. The path alternates trekking and equipped passages, with a view of Lago del Temo and a Tibetan bridge of about 15 metres between the cliffs. The page gives the equipped route as about 500 metres and about 150 metres of elevation, and the time as about 3 hours; the fact line also says 3 to 4 hours. It says the route can be a strong outing for experienced people and a challenge for beginners. The page gives a starting price of 70 euro.",
      it: "La via ferrata della Regina si trova a Monteleone Roccadoria, poco distante da Alghero e Bosa, sulle falesie di Su Monte vicino al borgo. È stata realizzata nel 2014. Il percorso alterna trekking e passaggi ferrati, con vista sul Lago del Temo e un ponte tibetano di circa 15 metri tra le falesie. La pagina indica circa 500 metri di sviluppo e circa 150 metri di dislivello, e un tempo di circa 3 ore; la scheda indica anche 3 o 4 ore. Dice che può essere un’emozione per chi è esperto e una sfida per i principianti. La pagina indica un prezzo a partire da 70 euro.",
    },
    shots("monteleone-roccadoria-via-ferrata-della-regina", 6),
    { en: "3 to 4 hours", it: "3/4 ore" },
    { en: "Monteleone Roccadoria", it: "Monteleone Roccadoria" },
    facts({ en: "Monteleone Roccadoria", it: "Monteleone Roccadoria" }, { en: "3 to 4 hours", it: "3/4 ore" }, [guide, from("70"), {
      en: "About 500 metres long and about 150 metres of elevation. A Tibetan bridge of about 15 metres. Built in 2014.",
      it: "Lunga circa 500 metri e circa 150 metri di dislivello. Un ponte tibetano di circa 15 metri. Realizzata nel 2014.",
    }, trekKit, packedShort, includedGuideKit]),
  ),
  excursion(
    "supramonte-oliena-via-ferrata-di-pentumas",
    { en: "Via ferrata di Pentumas, Supramonte di Oliena", it: "Via ferrata di Pentumas, Supramonte di Oliena" },
    ferrata,
    {
      en: "Via ferrata di Pentumas is in the Supramonte di Oliena, in the Lanaitho valley, in the Badde Pentumas canyon. The car is left at the Sa Oche refuge. The path reaches a large limestone amphitheatre, where the equipment goes on, and the equipped section runs between rock walls with views into the canyon. At the end the view opens on the Lanaitho valley. The return to Sa Oche is either an abseil or a trek on a hard path among charcoal clearings and old mule tracks. About 3 hours, with about 500 metres of elevation. The page gives a starting price of 70 euro. Bring a packed lunch and water, with a 2-litre bottle recommended.",
      it: "La via ferrata di Pentumas si trova nel Supramonte di Oliena, nella valle di Lanaitto, nel canyon di Badde Pentumas. Si lascia la macchina al rifugio Sa Oche. Il sentiero arriva a un grande anfiteatro calcareo, dove si indossa l’attrezzatura, e il tratto attrezzato corre tra pareti con vista sul canyon. Alla fine la vista si apre sulla valle di Lanaitto. Il rientro a Sa Oche è una discesa in corda doppia oppure un trekking su un sentiero impegnativo tra aie carbonili e vecchie mulattiere. Circa 3 ore, con circa 500 metri di dislivello. La pagina indica un prezzo a partire da 70 euro. Porta pranzo al sacco e acqua, con una bottiglia da 2 litri consigliata.",
    },
    shots("supramonte-oliena-via-ferrata-di-pentumas", 11),
    { en: "About 3 hours", it: "3 ore circa" },
    oliena,
    facts(oliena, { en: "About 3 hours", it: "3 ore circa" }, [guide, from("70"), {
      en: "About 500 metres of elevation. The return is an abseil or a trek back to the Sa Oche refuge.",
      it: "Dislivello di circa 500 metri. Il rientro è una corda doppia o un trekking fino al rifugio Sa Oche.",
    }, trekKit, packed, includedGuideKit]),
  ),
  excursion(
    "tavolara-via-degli-angeli",
    { en: "Via ferrata degli Angeli, Tavolara", it: "Via ferrata degli Angeli, Tavolara" },
    ferrata,
    {
      en: "Via ferrata degli Angeli is one of the via ferratas used to climb Tavolara, on the south-west side of the island, inside the Tavolara–Punta Coda Cavallo marine protected area, in Loiri Porto San Paolo. The start is by boat, in technical boots. After landing at Spalmatore, the path reaches Punta La Mandria, where the via ferrata begins with an iscala e fustes, the juniper ladder once used by shepherds. Vertical sections and ridge passages follow. The view takes in the Gulf of Olbia, the beaches of the area, Capo Comino, and the San Teodoro pond. About 5 hours, with about 600 metres of elevation. The page gives a starting price of 75 euro. Included: the dinghy transfer both ways, full equipment, and a certified guide.",
      it: "La via ferrata degli Angeli è una delle vie ferrate per salire a Tavolara, sul lato sud-ovest dell’isola, nell’area marina protetta di Tavolara–Punta Coda Cavallo, a Loiri Porto San Paolo. Si parte in barca, con scarponi tecnici. Dopo lo sbarco allo Spalmatore, il sentiero arriva a Punta La Mandria, dove la ferrata comincia con un’iscala e fustes, la scala di ginepro usata un tempo dai pastori. Seguono tratti verticali e passaggi in cresta. La vista abbraccia il Golfo di Olbia, le spiagge del comprensorio, Capo Comino e lo stagno di San Teodoro. Circa 5 ore, con circa 600 metri di dislivello. La pagina indica un prezzo a partire da 75 euro. Incluso: transfer andata e ritorno in gommone, attrezzatura completa e guida certificata.",
    },
    shots("tavolara-via-degli-angeli", 6),
    { en: "About 5 hours", it: "5 ore circa" },
    { en: "Loiri Porto San Paolo, Tavolara", it: "Loiri Porto San Paolo, Tavolara" },
    facts({ en: "Loiri Porto San Paolo, Tavolara", it: "Loiri Porto San Paolo, Tavolara" }, { en: "About 5 hours", it: "5 ore circa" }, [guide, from("75"), {
      en: "About 600 metres of elevation.",
      it: "Dislivello di circa 600 metri.",
    }, trekKit, packed, {
      en: "Included: the dinghy transfer both ways, full equipment, and a certified guide.",
      it: "Incluso: transfer andata e ritorno in gommone, attrezzatura completa e guida certificata.",
    }]),
  ),
];
