import type { Copy, StyledCard } from "./data";

const trek: Copy = { en: "Excursion", it: "Escursione" };
const food: Copy = { en: "Food and wine", it: "Cibo e vino" };
const cooking: Copy = { en: "Cooking class", it: "Corso di cucina" };

function shots(slug: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => `/escursioni/slow/${slug}-${i + 1}.webp`);
}

function card(
  group: StyledCard["group"],
  slug: string,
  title: Copy,
  badge: Copy,
  text: Copy,
  gallery: string[],
  duration: Copy,
  place: Copy,
  extra: Copy[],
): StyledCard {
  return {
    group,
    slug,
    title,
    badge,
    text,
    image: gallery[0],
    gallery,
    duration,
    place,
    blocks: [
      { title: { en: "Departure", it: "Partenza" }, lines: [place] },
      { title: { en: "Duration", it: "Durata" }, lines: [duration] },
      { title: { en: "Good to know", it: "Da sapere" }, lines: extra },
    ],
  };
}

const shoes: Copy = {
  en: "Walking shoes, not open shoes, sandals or flip-flops, comfortable clothes, sun protection, and 1.5 litres of water per person.",
  it: "Scarpe da cammino, non scarpe aperte, sandali o infradito, vestiti comodi, protezione solare e 1,5 litri d’acqua a persona.",
};

const van8: Copy = {
  en: "A licensed guide. The van holds up to 8 people, with hotel pickup and return.",
  it: "Guida abilitata. Il van è fino a 8 persone, con prelievo e rientro in hotel.",
};

function family(adult: string, young: string, older: string, group: string): Copy {
  return {
    en: `The page gives ${adult} per participant. Children up to 5 years: ${young}. Children from 5 to 12: ${older}. Two adults and one child: the child is free. Two adults and two children: one child is free. ${group} Previous clients have 10% off.`,
    it: `La pagina indica ${adult} a partecipante. Bambini fino a 5 anni: ${young}. Bambini da 5 a 12 anni: ${older}. Due adulti e un bambino: il bambino è gratis. Due adulti e due bambini: un bambino è gratis. ${group} I clienti già venuti hanno il 10% di sconto.`,
  };
}

export const slowEscursioni: StyledCard[] = [
  card("escursioni", "authentic-barbagia-tour",
    { en: "Experience Authentic Barbagia Tour", it: "Tour dell’autentica Barbagia" },
    trek,
    {
      en: "A Tuesday tour of Barbagia, with hotel pickup. It starts at the Museum of Mediterranean Masks in Mamoiada, home of the Mamuthones and the Issohadores, then a Mamuthone mask workshop and a meeting with the historic president of one of the groups. There is a tasting at the Badu Orgolesu cheese shop, then Cannonau and lunch on the terrace of a small vineyard with its own nuraghe, with the owner Luca. The afternoon is Orgosolo, its murals and artists’ studios, and a meeting with Nicolò Giuseppe Rubanu of the Rubanu tenor group. The page gives 9 hours, from 8:30 to 17:30, and also says the return to the hotels is at 18:30. Easy. A licensed guide and a wine sommelier.",
      it: "Un tour del martedì in Barbagia, con prelievo in hotel. Si parte dal Museo delle maschere mediterranee a Mamoiada, casa dei Mamuthones e degli Issohadores, poi un laboratorio di maschere e un incontro con il presidente storico di uno dei gruppi. C’è una degustazione al caseificio Badu Orgolesu, poi Cannonau e pranzo sulla terrazza di una piccola vigna con il suo nuraghe, con il proprietario Luca. Il pomeriggio è Orgosolo, i murales e gli studi degli artisti, e un incontro con Nicolò Giuseppe Rubanu del gruppo di tenores Rubanu. La pagina indica 9 ore, dalle 8:30 alle 17:30, e dice anche che il rientro in hotel è alle 18:30. Facile. Guida abilitata e sommelier.",
    },
    shots("authentic-barbagia-tour", 5),
    { en: "9 hours, 8:30 to 17:30", it: "9 ore, 8:30–17:30" },
    { en: "Mamoiada and Orgosolo", it: "Mamoiada e Orgosolo" },
    [shoes, {
      en: "Every Tuesday. Hotel pickup. A licensed guide and a wine sommelier.",
      it: "Ogni martedì. Prelievo in hotel. Guida abilitata e sommelier.",
    }, family("95 euro, with a minimum of 5 people", "20 euro", "55 euro", "Groups of at least 4 participants have 10% off.")],
  ),
  card("escursioni", "gallura-vermentino-costa-smeralda-tour",
    { en: "Gallura, Vermentino and Costa Smeralda Tour", it: "Gallura, Vermentino e Costa Smeralda" },
    trek,
    {
      en: "The ruins of the medieval castle of Pedres, one of three fortresses still standing on the east coast, with the coast of Gallura and the Costa Smeralda below, and the nuragic grave Su Monte ‘e s’Ape. Then Tenute Olbios, near Olbia, where Marco tells the story of the winery and pours Vermentino with cheese, Sardinian ham, bread, sausages and a jam made from Vermentino. After lunch, a scenic road across the Costa Smeralda to Baia Sardinia, with time for the beach or a café, then Porto Cervo: the church of Stella Maris, Piazza Rossa, Porto Vecchio and corners of the village. The page gives 9 hours, 8:30 to 17:30, including the van. Easy.",
      it: "Le rovine del castello medievale di Pedres, una delle tre fortezze ancora in piedi sulla costa est, con la costa della Gallura e della Costa Smeralda, e la tomba nuragica Su Monte ‘e s’Ape. Poi Tenute Olbios, vicino a Olbia, dove Marco racconta la cantina e versa il Vermentino con formaggio, prosciutto sardo, pane, salsicce e una marmellata di Vermentino. Dopo pranzo, una strada panoramica attraverso la Costa Smeralda fino a Baia Sardinia, con tempo per la spiaggia o un caffè, poi Porto Cervo: la chiesa di Stella Maris, Piazza Rossa, Porto Vecchio e angoli del paese. La pagina indica 9 ore, dalle 8:30 alle 17:30, van incluso. Facile.",
    },
    shots("gallura-vermentino-costa-smeralda-tour", 5),
    { en: "9 hours, 8:30 to 17:30", it: "9 ore, 8:30–17:30" },
    { en: "Olbia and the Costa Smeralda", it: "Olbia e Costa Smeralda" },
    [{
      en: "Hiking shoes, comfortable clothes, beachwear and a towel if you want the beach, sun protection, and 1.5 litres of water per person.",
      it: "Scarpe da trekking, vestiti comodi, costume e telo se vuoi la spiaggia, protezione solare e 1,5 litri d’acqua a persona.",
    }, van8, {
      en: "The page gives 95 euro per participant. Children up to 5 years: 30 euro. Children from 5 to 12: 55 euro. Two adults and one child up to 5 years: the child is free. Two adults and two children: one child is free. Groups of at least 5 participants have 10% off. Previous clients have 10% off.",
      it: "La pagina indica 95 euro a partecipante. Bambini fino a 5 anni: 30 euro. Bambini da 5 a 12 anni: 55 euro. Due adulti e un bambino fino a 5 anni: il bambino è gratis. Due adulti e due bambini: un bambino è gratis. I gruppi di almeno 5 partecipanti hanno il 10% di sconto. I clienti già venuti hanno il 10% di sconto.",
    }],
  ),
  card("escursioni", "capo-comino-hike-snorkel-tour",
    { en: "Capo Comino Hike and Snorkel Tour", it: "Escursione a Capo Comino con snorkeling" },
    trek,
    {
      en: "From the meeting point in La Caletta to Capo Comino, the eastern point of Sardinia. About half an hour through Mediterranean herbs to the old lighthouse, then a little higher, where the page describes the snow-white dunes of Capo Comino. A light lunch of local food back at the lighthouse, then snorkelling from the pier: about 5 minutes’ swim to the red island, a long narrow island with gulls and cormorants, and seagrass meadows. Snorkel gear is included. The page gives 6 hours, 8:30 to 14:30, including the van. Easy to medium. Suitable for children.",
      it: "Dal punto di incontro a La Caletta fino a Capo Comino, il punto più a est della Sardegna. Circa mezz’ora tra le erbe della macchia fino al vecchio faro, poi un poco più in alto, dove la pagina descrive le dune bianche come la neve di Capo Comino. Un pranzo leggero di prodotti locali al faro, poi lo snorkeling dal molo: circa 5 minuti di nuoto fino all’isola rossa, un’isola lunga e stretta con gabbiani e cormorani, e praterie di posidonia. L’attrezzatura da snorkeling è inclusa. La pagina indica 6 ore, dalle 8:30 alle 14:30, van incluso. Facile-medio. Adatto ai bambini.",
    },
    shots("capo-comino-hike-snorkel-tour", 5),
    { en: "6 hours, 8:30 to 14:30", it: "6 ore, 8:30–14:30" },
    { en: "La Caletta, Capo Comino", it: "La Caletta, Capo Comino" },
    [{
      en: "Hiking shoes for the walk, beachwear, a towel and water shoes for the sea, sun protection, and 1.5 litres of water per person. Snorkel gear is included.",
      it: "Scarpe da trekking per la camminata, costume, telo e scarpette da scoglio per il mare, protezione solare e 1,5 litri d’acqua a persona. L’attrezzatura da snorkeling è inclusa.",
    }, {
      en: "A licensed hiking guide. The van is included.",
      it: "Guida escursionistica abilitata. Il van è incluso.",
    }, family("65 euro", "40 euro", "45 euro", "Groups of at least 4 participants have 15% off.")],
  ),
  card("escursioni", "siniscola-sunset-hike-food-wine-tasting-tour",
    { en: "Siniscola Sunset Hike and Food and Wine Tasting", it: "Tramonto a Siniscola con degustazione" },
    trek,
    {
      en: "A walk above Siniscola, run once a month on the full moon, from 18:30 to about 23:00, and also on request for groups of 4 to 8. Hotel pickup by van. The page calls it suitable for everybody: 45 minutes of mountain path, 1 hour 30 minutes including the return, with panoramic steps on the last part. It passes shepherd remains and the Pinnatu, the old shepherd’s hat, at Sas Vininzolas, then Punta Cupeti at 1,029 metres. The tasting there is pane carasau, Sardinian cheese and sausages, sa pompìa, and local wine. On the way down there is a stop at a spring. The page gives 4 hours 30 minutes, including the van. Easy to medium. Children and dogs are welcome. Children up to 5 are free.",
      it: "Una camminata sopra Siniscola, una volta al mese con la luna piena, dalle 18:30 alle 23:00 circa, e anche su richiesta per gruppi da 4 a 8 persone. Prelievo in hotel con il van. La pagina la indica adatta a tutti: 45 minuti di sentiero, 1 ora e 30 minuti con il rientro, con scale panoramiche nell’ultimo tratto. Passa dai resti dell’attività dei pastori e dal Pinnatu, il vecchio cappello del pastore, a Sas Vininzolas, poi da Punta Cupeti a 1.029 metri. La degustazione è pane carasau, formaggio e salsicce sarde, sa pompìa e vino locale. Al ritorno c’è una sosta a una sorgente. La pagina indica 4 ore e 30 minuti, van incluso. Facile-medio. Bambini e cani sono benvenuti. I bambini fino a 5 anni sono gratis.",
    },
    shots("siniscola-sunset-hike-food-wine-tasting-tour", 4),
    { en: "4 hours 30 minutes, 18:30 to 23:00", it: "4 ore e 30 minuti, 18:30–23:00" },
    { en: "Siniscola", it: "Siniscola" },
    [{
      en: "Hiking shoes, comfortable clothes, and 1.5 litres of water per person.",
      it: "Scarpe da trekking, vestiti comodi e 1,5 litri d’acqua a persona.",
    }, {
      en: "Once a month at the full moon, and on request for 4 to 8 people. Children and dogs are welcome.",
      it: "Una volta al mese con la luna piena, e su richiesta per 4-8 persone. Bambini e cani sono benvenuti.",
    }, family("from 65 euro", "free", "40 euro", "Groups of at least 4 participants have 5% off.")],
  ),
  card("escursioni", "hidden-baronia-tour",
    { en: "Experience Hidden Baronia Tour", it: "Tour della Baronia nascosta" },
    trek,
    {
      en: "A morning in the Baronia, between the hills and the limestone of Montalbo and Tuttavista. Pickup and return by an 8-seat van. The page names the nuraghe San Pietro and craft workshops around Siniscola, Posada and Torpè, a tasting of carasau at a bakery in Siniscola, a pompìa dessert from the citrus that grows only around Siniscola, and wine at a family winery in the countryside. The page gives 5 hours, 8:30 to 13:30. Easy. Suitable for children.",
      it: "Una mattina in Baronia, tra le colline e il calcare del Montalbo e di Tuttavista. Prelievo e rientro con un van da 8 posti. La pagina indica il nuraghe San Pietro e laboratori artigiani tra Siniscola, Posada e Torpè, una degustazione di carasau in un panificio di Siniscola, un dolce di pompìa, l’agrume che cresce solo intorno a Siniscola, e il vino in una cantina di famiglia in campagna. La pagina indica 5 ore, dalle 8:30 alle 13:30. Facile. Adatto ai bambini.",
    },
    shots("hidden-baronia-tour", 5),
    { en: "5 hours, 8:30 to 13:30", it: "5 ore, 8:30–13:30" },
    { en: "Siniscola, Posada, Torpè", it: "Siniscola, Posada, Torpè" },
    [shoes, van8, family("60 euro", "15 euro", "40 euro", "Groups of at least 4 participants have 15% off.")],
  ),
  card("escursioni", "gorropu-canyon-hiking-tour",
    { en: "Gorropu Canyon Hiking Tour", it: "Trekking nel canyon di Gorropu" },
    trek,
    {
      en: "A hike into Gorropu from the Sa Barva bridge at Dorgali. About 6 km beside the Rio Flumineddu to the entrance, then about 1.5 km inside the canyon, with walls the page gives as up to 500 metres. The path is marked in three colours: green for the simple route, yellow for medium, red for more experienced hikers. There is a picnic in the canyon, then natural pools in the Flumineddu for a swim on the way back, on the same path. The page gives 8 hours, 8:30 to 16:30. Moderate to medium. Lunch, the van for up to 8 people, and hotel pickup and return are included. Children and dogs are welcome.",
      it: "Un trekking a Gorropu dal ponte Sa Barva di Dorgali. Circa 6 km lungo il Rio Flumineddu fino all’ingresso, poi circa 1,5 km nel canyon, con pareti che la pagina indica fino a 500 metri. Il sentiero ha tre colori: verde per il percorso semplice, giallo per il medio, rosso per chi ha più esperienza. C’è un picnic nel canyon, poi piscine naturali nel Flumineddu per un bagno al ritorno, sullo stesso sentiero. La pagina indica 8 ore, dalle 8:30 alle 16:30. Moderato-medio. Pranzo, van fino a 8 persone e prelievo e rientro in hotel sono inclusi. Bambini e cani sono benvenuti.",
    },
    shots("gorropu-canyon-hiking-tour", 4),
    { en: "8 hours, 8:30 to 16:30", it: "8 ore, 8:30–16:30" },
    { en: "Dorgali", it: "Dorgali" },
    [{
      en: "Walking shoes, comfortable clothes, sun protection, beachwear and a towel if you want to swim, and at least 1.5 litres of water per person.",
      it: "Scarpe da cammino, vestiti comodi, protezione solare, costume e telo se vuoi nuotare, e almeno 1,5 litri d’acqua a persona.",
    }, {
      en: "Lunch, the van for up to 8 people, and hotel pickup and return are included. Children and dogs are welcome.",
      it: "Pranzo, van fino a 8 persone e prelievo e rientro in hotel sono inclusi. Bambini e cani sono benvenuti.",
    }, family("50 euro", "20 euro", "40 euro", "Groups of at least 4 participants have 15% off.")],
  ),
  card("escursioni", "tiscali-lainattu-valley-hiking-tour",
    { en: "Tiscali and Lanaittu Valley Hiking Tour", it: "Trekking a Tiscali e nella valle di Lanaittu" },
    trek,
    {
      en: "On request. Tiscali is a karst hill in the Supramonte of Dorgali, with a dolina formed when a cave vault collapsed, and a nuragic village inside it, used on and off until the first Roman presence in the 3rd or 4th century BC. The van goes to Su Gologone in Oliena, then through the Lanaittu valley to the foot of Monte Tiscali. The walk is about 1 hour 30 minutes, slightly uphill, to the archaeological site, with time there and lunch, then the same trail back to the car park. The page gives 8 hours, 8:30 to 16:30. Moderate to medium. The 5 euro entrance to the site is not included. Lunch, the van for up to 8 people, and hotel pickup and return are included.",
      it: "Su richiesta. Tiscali è un rilievo carsico nel Supramonte di Dorgali, con una dolina nata dal crollo della volta di una grotta e un villaggio nuragico al suo interno, abitato a tratti fino alle prime frequentazioni romane nel III o IV secolo a.C. Il van arriva a Su Gologone, a Oliena, poi attraversa la valle di Lanaittu fino ai piedi del Monte Tiscali. La camminata è di circa 1 ora e 30 minuti, in lieve salita, fino al sito, con tempo per la visita e il pranzo, poi lo stesso sentiero fino al parcheggio. La pagina indica 8 ore, dalle 8:30 alle 16:30. Moderato-medio. L’ingresso al sito, 5 euro, non è incluso. Pranzo, van fino a 8 persone e prelievo e rientro in hotel sono inclusi.",
    },
    shots("tiscali-lainattu-valley-hiking-tour", 4),
    { en: "8 hours, 8:30 to 16:30", it: "8 ore, 8:30–16:30" },
    { en: "Oliena, Dorgali", it: "Oliena, Dorgali" },
    [{
      en: "Trekking shoes, comfortable clothes, sun protection, and at least 2 litres of water per person. The site entrance is 5 euro and is not included.",
      it: "Scarpe da trekking, vestiti comodi, protezione solare e almeno 2 litri d’acqua a persona. L’ingresso al sito è 5 euro e non è incluso.",
    }, {
      en: "On request. Lunch, the van for up to 8 people, and hotel pickup and return are included.",
      it: "Su richiesta. Pranzo, van fino a 8 persone e prelievo e rientro in hotel sono inclusi.",
    }, family("45 euro", "20 euro", "35 euro", "Groups of at least 6 participants have 15% off.")],
  ),
  card("escursioni", "best-beaches-baronia-tour",
    { en: "The Best Beaches of Baronia Tour", it: "Le spiagge della Baronia" },
    trek,
    {
      en: "Capo Comino and its white dunes, Berchida, and the Bidderosa oasis. Hotel pickup in an 8-seat van, then a walk to the old Capo Comino lighthouse, 30 minutes up and 20 minutes down. Beach time is 1 hour 30 minutes at Capo Comino and 2 hours at Berchida. A further short walk can reach Bidderosa while others stay at Berchida. The van carries a frisbee, racquetball, bowls and snorkelling kits. The return stops at the fishing village of Santa Lucia. The page gives 10 hours, 8:30 to 18:30. Easy.",
      it: "Capo Comino e le dune bianche, Berchida e l’oasi di Bidderosa. Prelievo in hotel con un van da 8 posti, poi una camminata fino al vecchio faro di Capo Comino, 30 minuti all’andata e 20 al ritorno. Il tempo in spiaggia è 1 ora e 30 minuti a Capo Comino e 2 ore a Berchida. Una camminata in più può arrivare a Bidderosa, mentre gli altri restano a Berchida. Nel van ci sono frisbee, racchette, bocce e kit da snorkeling. Il rientro si ferma al borgo di pescatori di Santa Lucia. La pagina indica 10 ore, dalle 8:30 alle 18:30. Facile.",
    },
    shots("best-beaches-baronia-tour", 5),
    { en: "10 hours, 8:30 to 18:30", it: "10 ore, 8:30–18:30" },
    { en: "Baronia", it: "Baronia" },
    [{
      en: "Walking shoes for the lighthouse path, beachwear and towels, sun protection, and 1.5 litres of water per person. Beach games and snorkelling kits are carried in the van.",
      it: "Scarpe da cammino per il sentiero del faro, costume e teli, protezione solare e 1,5 litri d’acqua a persona. Giochi da spiaggia e kit da snorkeling sono nel van.",
    }, van8, family("50 euro", "20 euro", "35 euro", "Groups of at least 4 participants have 15% off.")],
  ),
  card("escursioni", "baronia-off-beaten-track-tour",
    { en: "Baronia Off the Beaten Track", it: "Baronia fuori dai percorsi abituali" },
    trek,
    {
      en: "From Siniscola, a panoramic road to the nuragic sanctuary Jana ‘e Pruna and the sacred well Su Notante, behind Monti Senes. Then a climb to the Culumbos river, with Montalbo, the east coast and the Gennargentu, a short loop, a craft brewery with its beers including one made with Siniscola pompìa, and a Tomb of the Giants. The page gives 10 hours, 8:30 to 18:30. Easy to medium. The van holds up to 8 people, with hotel pickup and return. Children and dogs are welcome. The page also gives 10% off for subscribing to the mailing list.",
      it: "Da Siniscola, una strada panoramica fino al santuario nuragico Jana ‘e Pruna e al pozzo sacro Su Notante, dietro Monti Senes. Poi una salita al rio Culumbos, con il Montalbo, la costa est e il Gennargentu, un breve anello, un birrificio artigianale con le sue birre, tra cui una alla pompìa di Siniscola, e una tomba dei giganti. La pagina indica 10 ore, dalle 8:30 alle 18:30. Facile-medio. Il van è fino a 8 persone, con prelievo e rientro in hotel. Bambini e cani sono benvenuti. La pagina indica anche il 10% di sconto per chi si iscrive alla mailing list.",
    },
    shots("baronia-off-beaten-track-tour", 4),
    { en: "10 hours, 8:30 to 18:30", it: "10 ore, 8:30–18:30" },
    { en: "Siniscola", it: "Siniscola" },
    [shoes, {
      en: "A licensed guide. The van holds up to 8 people, with hotel pickup and return. Children and dogs are welcome. Subscribing to the mailing list is 10% off.",
      it: "Guida abilitata. Il van è fino a 8 persone, con prelievo e rientro in hotel. Bambini e cani sono benvenuti. L’iscrizione alla mailing list vale il 10% di sconto.",
    }, family("50 euro", "20 euro", "40 euro", "Groups of at least 4 participants have 15% off.")],
  ),
  card("escursioni", "posada-free-walking-tour",
    { en: "Posada Free Walking Tour and Aperitif", it: "Passeggiata gratuita a Posada con aperitivo" },
    trek,
    {
      en: "A free walk in Posada, usually on Monday. Tip the guide. From the foot of the hill to the top, about 1 hour among houses, palaces and views, with a hidden terrace toward Monte Tepilora and the park along the Rio Posada, which the page says is a UNESCO reserve. The stops include the historic centre, Castello della Fava and the churches. Afterwards there is an optional aperitif and tasting of local products, including pompìa of Siniscola. The page gives 2 hours, 18:30 to 20:30. Moderate to medium. The castle ticket is 3 euro per person and is not included, and the aperitif is optional and not included. Children and dogs are welcome.",
      it: "Una passeggiata gratuita a Posada, di solito il lunedì. Si lascia la mancia alla guida. Dalla base della collina fino in cima, circa 1 ora tra case, palazzi e viste, con una terrazza nascosta verso il Monte Tepilora e il parco lungo il Rio Posada, che la pagina indica come riserva UNESCO. Le soste comprendono il centro storico, il Castello della Fava e le chiese. Dopo c’è un aperitivo facoltativo e una degustazione di prodotti locali, tra cui la pompìa di Siniscola. La pagina indica 2 ore, dalle 18:30 alle 20:30. Moderato-medio. Il biglietto del castello è 3 euro a persona e non è incluso, e l’aperitivo è facoltativo e non incluso. Bambini e cani sono benvenuti.",
    },
    shots("posada-free-walking-tour", 5),
    { en: "2 hours, 18:30 to 20:30", it: "2 ore, 18:30–20:30" },
    { en: "Posada", it: "Posada" },
    [{
      en: "Trekking shoes, comfortable clothes, sun protection, and a bottle of drinking water per person.",
      it: "Scarpe da trekking, vestiti comodi, protezione solare e una bottiglia d’acqua a persona.",
    }, {
      en: "Usually on Monday. Free: tip the guide. The castle ticket is 3 euro per person and the aperitif is optional. Neither is included. Children and dogs are welcome.",
      it: "Di solito il lunedì. Gratis: si lascia la mancia alla guida. Il biglietto del castello è 3 euro a persona e l’aperitivo è facoltativo. Nessuno dei due è incluso. Bambini e cani sono benvenuti.",
    }],
  ),
  card("escursioni", "cammino-100-torri-la-via-degli-angeli",
    { en: "Cammino 100 Torri, La Via degli Angeli", it: "Cammino 100 Torri, La Via degli Angeli" },
    trek,
    {
      en: "From 30 May to 1 June, the first Weekend in Cammino, an official event of the Region of Sardinia. The route is the Via degli Angeli, the first of the Cammino 100 Torri: 62 km from Cagliari to Villasimius, with volunteers of the Cammino 100 Torri association and environmental hiking guides from Janas Escursioni. Luggage transport and the logistics are included. The page names coastal towers, hidden beaches and wild country. It gives 420 euro per participant, 3 days and 2 nights, easy to medium, about 62 km, and a group of at most 20. It asks for a booking by 20 May for the reduced rate, and says places are limited.",
      it: "Dal 30 maggio al 1 giugno, il primo Weekend in Cammino, evento ufficiale della Regione Sardegna. Il percorso è la Via degli Angeli, la prima del Cammino 100 Torri: 62 km da Cagliari a Villasimius, con i volontari dell’associazione Cammino 100 Torri e le guide ambientali di Janas Escursioni. Il trasporto dei bagagli e la logistica sono inclusi. La pagina indica torri costiere, spiagge nascoste e natura selvaggia. Indica 420 euro a partecipante, 3 giorni e 2 notti, facile-media, circa 62 km, e un gruppo di massimo 20 persone. Chiede di prenotare entro il 20 maggio per la tariffa agevolata, e dice che i posti sono limitati.",
    },
    shots("cammino-100-torri-la-via-degli-angeli", 4),
    { en: "3 days, 2 nights", it: "3 giorni, 2 notti" },
    { en: "Cagliari to Villasimius", it: "Da Cagliari a Villasimius" },
    [{
      en: "About 62 km. Easy to medium. A group of at most 20. Luggage transport and the logistics are included.",
      it: "Circa 62 km. Facile-media. Gruppo di massimo 20 persone. Trasporto bagagli e logistica inclusi.",
    }, {
      en: "The page gives 420 euro per participant, and a reduced rate for booking by 20 May.",
      it: "La pagina indica 420 euro a partecipante, e una tariffa agevolata per chi prenota entro il 20 maggio.",
    }],
  ),
];

export const slowFood: StyledCard[] = [
  card("food-and-wine", "sardinian-cheese-experience",
    { en: "Sardinian Cheese Experience", it: "Esperienza del formaggio sardo" },
    food,
    {
      en: "A half day on a farm, meeting the shepherds and the sheep, their bells and what they eat, then the dairy where milk becomes pecorino and ricotta with fresh raw milk. In the cheese-making season, from March to mid-July, you can try some of the steps. Out of season the visit and the tasting still run. The tasting on the porch is pecorino and ricotta, Sardinian wine, and other local products, and cheese can be bought from the producers. The page gives 3.5 hours, 11:30 to 15:00, and says the time depends on the season. From 75 euro per participant in a shared small group. Easy. The van holds up to 8 people, with hotel pickup and return. The tasting is included.",
      it: "Una mezza giornata in un’azienda, con i pastori e le pecore, i campanacci e il loro cibo, poi il caseificio dove il latte diventa pecorino e ricotta con latte crudo fresco. Nella stagione del formaggio, da marzo a metà luglio, si possono provare alcuni passaggi. Fuori stagione restano la visita e la degustazione. In veranda si assaggiano pecorino e ricotta, vino sardo e altri prodotti locali, e il formaggio si può comprare dai produttori. La pagina indica 3,5 ore, dalle 11:30 alle 15:00, e dice che l’orario dipende dalla stagione. Da 75 euro a partecipante in un piccolo gruppo condiviso. Facile. Il van è fino a 8 persone, con prelievo e rientro in hotel. La degustazione è inclusa.",
    },
    shots("sardinian-cheese-experience", 5),
    { en: "3.5 hours, 11:30 to 15:00", it: "3,5 ore, 11:30–15:00" },
    { en: "A local farm", it: "Un’azienda locale" },
    [{
      en: "Comfortable shoes and clothes, sun protection, and 1.5 litres of water per person. The hands-on steps are from March to mid-July.",
      it: "Scarpe e vestiti comodi, protezione solare e 1,5 litri d’acqua a persona. I passaggi pratici sono da marzo a metà luglio.",
    }, van8, {
      en: "From 75 euro per participant in a shared small group. Children up to 5 years: 10 euro. Children from 5 to 12: 50 euro. Two adults and one child: the child is free. Two adults and two children: one child is free. Previous clients have 10% off.",
      it: "Da 75 euro a partecipante in un piccolo gruppo condiviso. Bambini fino a 5 anni: 10 euro. Bambini da 5 a 12 anni: 50 euro. Due adulti e un bambino: il bambino è gratis. Due adulti e due bambini: un bambino è gratis. I clienti già venuti hanno il 10% di sconto.",
    }],
  ),
  card("food-and-wine", "typical-sardinian-aperitif-food-wine-tasting",
    { en: "Typical Sardinian Aperitif Experience", it: "Aperitivo sardo" },
    food,
    {
      en: "A tasting built by buying from the producers: sa pompìa, carasau, and a cheese factory, then an agriturismo with a vineyard in the Siniscola countryside for the wine, where the aperitif is prepared and eaten. Before the end there is a family workshop of traditional Sardinian ceramics. The page gives 4 hours, 8:30 to 12:30 or 16:00 to 20:00. Easy. 45 euro per participant. The aperitif and the tasting are included. The van holds up to 8 people, with hotel pickup and return. Suitable for children.",
      it: "Una degustazione costruita comprando dai produttori: sa pompìa, il carasau e un caseificio, poi un agriturismo con vigna nella campagna di Siniscola per il vino, dove si prepara e si mangia l’aperitivo. Prima della fine c’è un laboratorio di famiglia di ceramica sarda. La pagina indica 4 ore, dalle 8:30 alle 12:30 oppure dalle 16:00 alle 20:00. Facile. 45 euro a partecipante. Aperitivo e degustazione sono inclusi. Il van è fino a 8 persone, con prelievo e rientro in hotel. Adatto ai bambini.",
    },
    shots("typical-sardinian-aperitif-food-wine-tasting", 5),
    { en: "4 hours, 8:30 to 12:30 or 16:00 to 20:00", it: "4 ore, 8:30–12:30 o 16:00–20:00" },
    { en: "Siniscola", it: "Siniscola" },
    [{
      en: "Comfortable shoes and clothes, and sun protection. The aperitif and the tasting are included.",
      it: "Scarpe e vestiti comodi, e protezione solare. Aperitivo e degustazione sono inclusi.",
    }, van8, family("45 euro", "10 euro", "25 euro", "Groups of at least 4 participants have 15% off.")],
  ),
];

export const slowCooking: StyledCard[] = [
  card("cooking-class", "traditional-sardinian-pasta-making",
    { en: "Traditional Sardinian Pasta Making", it: "Laboratorio di pasta sarda" },
    cooking,
    {
      en: "A hands-on class in making, cooking and serving Sardinian pasta, with chefs from local restaurants and grandmothers who cook. It covers how to choose ingredients, a tomato sauce, the fresh pasta shapes of Sardinia, and durum wheat and semolina. Dinner, or lunch, is the pasta just made, at an agriturismo. The page gives 4.5 to 5 hours, 10:00 to 14:30 or 16:30 to 21:30. Easy. From 120 euro per participant. A private workshop is quoted on request. Lunch or dinner, the van for up to 8 people, and hotel pickup and return are included. A licensed guide and a certified sommelier.",
      it: "Un laboratorio pratico per fare, cuocere e servire la pasta sarda, con chef di ristoranti locali e nonne che cucinano. Si parla di come scegliere gli ingredienti, di un sugo di pomodoro, dei formati di pasta fresca della Sardegna, e del grano duro e della semola. Si cena, o si pranza, con la pasta appena fatta, in un agriturismo. La pagina indica da 4,5 a 5 ore, dalle 10:00 alle 14:30 oppure dalle 16:30 alle 21:30. Facile. Da 120 euro a partecipante. Un laboratorio privato si quota su richiesta. Pranzo o cena, van fino a 8 persone e prelievo e rientro in hotel sono inclusi. Guida abilitata e sommelier certificato.",
    },
    shots("traditional-sardinian-pasta-making", 5),
    { en: "4.5 to 5 hours", it: "Da 4,5 a 5 ore" },
    { en: "An agriturismo", it: "Un agriturismo" },
    [{
      en: "Comfortable shoes and clothes, and sun protection. Lunch or dinner is included.",
      it: "Scarpe e vestiti comodi, e protezione solare. Pranzo o cena è incluso.",
    }, {
      en: "A licensed guide and a certified sommelier. The van holds up to 8 people, with hotel pickup and return. A private workshop is quoted on request.",
      it: "Guida abilitata e sommelier certificato. Il van è fino a 8 persone, con prelievo e rientro in hotel. Un laboratorio privato si quota su richiesta.",
    }, {
      en: "From 120 euro per participant. Children up to 5 years: 45 euro. Children from 5 to 12: 90 euro. Previous clients have 10% off.",
      it: "Da 120 euro a partecipante. Bambini fino a 5 anni: 45 euro. Bambini da 5 a 12 anni: 90 euro. I clienti già venuti hanno il 10% di sconto.",
    }],
  ),
];
