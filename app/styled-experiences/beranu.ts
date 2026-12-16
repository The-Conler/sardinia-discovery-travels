import type { Copy, StyledCard } from "./data";

const badge: Copy = { en: "Excursion", it: "Escursione" };
const place: Copy = { en: "Dorgali or Cala Gonone", it: "Dorgali o Cala Gonone" };

const includedGuide: Copy = { en: "Expert guide", it: "Guida" };
const includedTransport: Copy = {
  en: "Off-road transport to and from the starting point",
  it: "Trasporto in fuoristrada al luogo di partenza e rientro dall’escursione",
};
const includedTicket: Copy = { en: "Entrance ticket to the site", it: "Biglietto di ingresso al sito" };
const shoes: Copy = { en: "Trekking shoes", it: "Scarpe da trekking" };
const water: Copy = { en: "Water", it: "Acqua" };
const clothes: Copy = { en: "Appropriate clothing", it: "Abbigliamento adeguato" };
const packed: Copy = {
  en: "Packed lunch (if not included in your package)",
  it: "Pranzo al sacco se non incluso nel pacchetto",
};
const rental: Copy = {
  en: "Trekking shoes rental available on-site",
  it: "È possibile noleggiare in struttura le scarpe da trekking",
};
const allergies: Copy = {
  en: "Please inform us of any allergies or intolerances",
  it: "È necessario segnalare possibili allergie e/o intolleranze",
};

function trip(slug: string, title: Copy, text: Copy, gallery: string[], when: Copy, blocks: StyledCard["blocks"], duration?: Copy, bring: Copy[] = [shoes, water, clothes, packed], notes: Copy[] = [rental, allergies], included: Copy[] = [includedGuide, includedTransport, includedTicket]): StyledCard {
  return {
    group: "escursioni",
    slug,
    title,
    badge,
    text,
    image: gallery[0],
    gallery,
    duration,
    when,
    place,
    blocks: [
      ...blocks,
      { title: { en: "Departure and return", it: "Partenza e rientro" }, lines: [when] },
      { title: { en: "What's included", it: "Incluso" }, lines: included },
      { title: { en: "What to bring", it: "Cosa portare" }, lines: [...bring, ...notes] },
    ],
  };
}

export const gorropu: StyledCard = trip(
  "gorropu",
  { en: "Gorropu Gorge", it: "Gola di Gorropu" },
  {
    en: "One of the deepest canyons in Europe. Carved by the erosive force of the Rio Flumineddu, Gorropu Gorge is Italy’s deepest canyon and one of the most spectacular in Europe. Its towering walls exceed 400 meters in height, enclosing a rugged and breathtaking trail. A must-visit for hikers from all over the world, it is also accessible to less experienced trekkers.",
    it: "Uno dei canyon più profondi d’Europa. L’azione erosiva del Rio Flumineddu ha dato vita al canyon più profondo d’Italia e tra i più importanti d’Europa. Le pareti della gola superano i 400 m di altezza e racchiudono un percorso selvaggio e affascinante. Meta irrinunciabile per gli escursionisti di tutto il mondo, raggiungibile anche dai meno esperti.",
  },
  ["/escursioni/gorropu-1.webp", "/escursioni/gorropu-2.webp", "/escursioni/gorropu-3.webp"],
  { en: "8:30–9:00, return 15:00–15:30", it: "8.30–9.00, rientro 15.00–15.30" },
  [{
    title: { en: "Route", it: "Percorso" },
    lines: [
      { en: "Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.", it: "Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada." },
      { en: "Drive through the Oddoene Valley to the Rio Flumineddu ford, then continue for 6 km on a dirt road to reach the trailhead.", it: "Si percorre la valle di Oddoene fino al guado sul Rio Frummeneddu, più 6 km di sterrato per raggiungere l’attacco del sentiero." },
      { en: "Trekking descent of about 900 meters to the entrance of the canyon.", it: "Trekking di circa 900 mt di discesa fino all’ingresso del canyon." },
      { en: "Along the riverbed, Gorropu Gorge unfolds across three difficulty levels. In the first section you see the narrowest and highest walls, and endemic plants.", it: "Lungo il letto del fiume, la Gola di Gorropu si snoda in 3 diversi livelli di difficoltà. Nella prima parte si ammirano le pareti più alte e più vicine tra loro e la presenza di endemismi." },
      { en: "A 45-minute ascent leads back to the off-road vehicles, where (if included in your package) a lunch of traditional cold local products is served.", it: "Al termine della visita, con 45 minuti di risalita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona." },
    ],
  }],
);

export const calaLuna: StyledCard = trip(
  "cala-luna",
  { en: "Cala Luna", it: "Cala Luna" },
  {
    en: "Discover the beach that symbolises eastern Sardinia. Cala Luna is a natural monument of extraordinary charm, with a wild and unspoiled beauty. The cove lies at the mouth of the Rio Illune, a stream that for millennia has carved a long canyon, the Codula Ilune.",
    it: "Scopri la spiaggia simbolo della Sardegna orientale. Cala Luna è un monumento naturale di straordinario fascino dalla bellezza selvaggia e incontaminata. La cala sorge nella foce del rio Illune, torrente che per millenni ha scavato un lungo canyon, la Codula Ilune.",
  },
  ["/escursioni/cala-luna-1.webp", "/escursioni/cala-luna-2.webp"],
  { en: "8:30–9:00, return 15:00–15:30", it: "8.30–9.00, rientro 15.00–15.30" },
  [{
    title: { en: "Route", it: "Percorso" },
    lines: [
      { en: "Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.", it: "Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada." },
      { en: "Drive along the panoramic road to Buchi Arta (with the possibility of visiting the old pinnettos used by the shepherds) to reach the trailhead.", it: "Si percorre la strada panoramica per Buchi Arta (con la possibilità di visitare i vecchi pinnettos dei caprai) raggiungendo l’attacco del sentiero." },
      { en: "The trekking begins with a descent along the old charcoal burners’ path, “S’Iscala ‘e s’Arga”, leading to the Codula Ilune, which takes you to the beach. Duration: 1h 30m.", it: "Il trekking parte in discesa percorrendo il vecchio sentiero dei carbonai “S’Iscala ‘e s’Arga”, poi arriva nella Codula Ilune che porta alla spiaggia. Tempo di percorrenza 1h 30m." },
      { en: "A 45-minute ascent returns to the off-road vehicles, where (if included in your package) a lunch of traditional cold local products is served, or alternatively a lunch with the shepherd.", it: "Al termine della visita, con 45 minuti di risalita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona o, in alternativa, il pranzo con il pastore." },
      { en: "Possibility of returning by boat, as an extra service.", it: "Possibilità di rientrare in barca, servizio extra." },
    ],
  }],
  { en: "1h 30m", it: "1h 30m" },
  [shoes, water, clothes, packed],
  [rental, allergies],
  [includedGuide, includedTransport],
);

export const saNurre: StyledCard = trip(
  "sa-nurre-de-su-hoda",
  { en: "Sa Nurre de Su Hoda", it: "Sa Nurre de Su Hoda" },
  {
    en: "A cave, a beam of light in the darkness. Sa Nurre de Su Hoda is located in the territory of Oliena, at the border with Dorgali, at the foot of Monte Tiscali. For a few weeks each year, a natural phenomenon illuminates the inside of the cave, creating an extraordinary spectacle.",
    it: "Una grotta, un fascio di luce nel buio. La grotta Sa Nurre de su Hoda si trova nel territorio di Oliena, al confine con il territorio di Dorgali, alle pendici del Monte Tiscali. Per poche settimane all’anno è possibile ammirare un fenomeno naturale che illumina la grotta al suo interno.",
  },
  ["/escursioni/sa-nurre-1.webp", "/escursioni/sa-nurre-2.webp", "/escursioni/sa-nurre-3.webp"],
  { en: "9:00, return 15:00–15:30", it: "9.00, rientro 15.00–15.30" },
  [{
    title: { en: "Route", it: "Percorso" },
    lines: [
      { en: "Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.", it: "Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada." },
      { en: "Drive through the Lanaitho Valley with the off-road vehicles.", it: "Si attraversa con i fuoristrada la valle di Lanaitho." },
      { en: "Trek 900 meters through the Horojos Canyon to the cave entrance.", it: "Raggiunto l’imbocco del sentiero, si percorrono 900 mt del Canyon di Horojos fino all’accesso della grotta." },
      { en: "With caving helmets, enter the cave tunnel and explore the chambers while waiting for the beam of light from the opening above.", it: "Dotati di casco speleologico si accede in sicurezza all’interno di un tunnel. Terminata la visita nei vari rami si attende l’emergere del fascio di luce dal foro soprastante." },
      { en: "Because of the sun’s tilt, the phenomenon begins in mid-May and ends in early September. In about 30 minutes the cave goes from complete darkness to being fully lit.", it: "Grazie all’inclinazione del sole, il fenomeno inizia a metà maggio e termina ai primi di settembre. In circa 30 minuti la grotta passa dal buio assoluto a illuminarsi completamente." },
    ],
  }],
  undefined,
  [shoes, water, { en: "Appropriate clothing (jacket for the cave visit)", it: "Abbigliamento adeguato (giacca per la visita in grotta)" }, packed],
  [rental, allergies],
  [includedGuide, includedTransport, includedTicket, { en: "Helmet and headlamp", it: "Casco e luce frontale" }],
);

export const tiscali: StyledCard = trip(
  "tiscali",
  { en: "Tiscali", it: "Tiscali" },
  {
    en: "Adventure and history intertwined in the heart of the Supramonte. The Tiscali village is a unique Nuragic settlement in terms of topography and architecture, nestled in a vast sinkhole. According to scholars, it was likely the last stronghold of the Late Nuragic people against the advancing Romans. Monte Tiscali, approximately 500 meters high, separates the Supramonte of Oliena and Dorgali. At the summit of the mountain lies the sinkhole, originally a karst cave. After the collapse of its ceiling, the interior became home to a variety of plants typical of the Mediterranean scrubland.",
    it: "Avventura e storia si intrecciano nel cuore del Supramonte. Il villaggio di Tiscali è un insediamento nuragico unico per topografia e architettura, incastonato in un’enorme dolina. Secondo gli studiosi fu probabilmente l’ultimo baluardo delle genti tardo-nuragiche contro l’avanzata romana. Il monte Tiscali, alto circa 500 metri, separa il Supramonte di Oliena e di Dorgali. Sulla cresta del monte si trova la dolina, in origine una grotta carsica. Dopo il crollo della volta, il suo interno fu colonizzato da piante della macchia mediterranea.",
  },
  ["/escursioni/tiscali-1.webp", "/escursioni/tiscali-2.webp", "/escursioni/tiscali-3.webp", "/escursioni/tiscali-4.webp"],
  { en: "8:30–9:00, return 15:00–16:00", it: "8.30–9.00, rientro 15.00–16.00" },
  [{
    title: { en: "Route", it: "Percorso" },
    lines: [
      { en: "Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.", it: "Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada." },
      { en: "Drive along the road that crosses the Lanaitho Valley to reach the trailhead.", it: "Si percorre la strada che attraversa la Valle di Lanaitho fino all’attacco del sentiero." },
      { en: "The trek follows the steep limestone cliffs of Monte Tiscali and continues along paths once used by the charcoal burners.", it: "Il trekking segue le ripide falesie calcaree del Monte Tiscali e continua sui sentieri tracciati dai carbonai." },
      { en: "After the visit, return to the off-road vehicles, where (if included in your package) a lunch of typical cold local products is served.", it: "Al termine della visita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona." },
    ],
  }],
);

export const supramonte: StyledCard = trip(
  "supramonte",
  { en: "Supramonte, with lunch with the shepherd", it: "Supramonte, e pranzo con pastore" },
  {
    en: "The Supramonte is a vast limestone and dolomitic mountain complex formed by carbonate plateaus in central-eastern Sardinia. Its expanse, covering 35,000 hectares, spans Dorgali, Oliena, Orgosolo, Urzulei and Baunei. In both itineraries the landscapes are breathtaking, with sites of historical and natural interest. Lunch with traditional roasts and local products is preceded by a visit to the ancient shepherds’ huts.",
    it: "Il Supramonte è un vasto complesso montuoso calcareo-dolomitico formato da altopiani carbonatici che occupa la parte centro-orientale della Sardegna. La sua estensione, 35 mila ettari, racchiude i territori di Dorgali, Oliena, Orgosolo, Urzulei e Baunei. In entrambi gli itinerari i paesaggi sono mozzafiato, con svariati siti di interesse storico e naturalistico. Il pranzo, a base di arrosti tipici e prodotti tradizionali del Supramonte, è preceduto dalla visita agli antichi ovili dei caprai.",
  },
  ["/escursioni/supramonte-1.webp", "/escursioni/supramonte-2.webp", "/escursioni/supramonte-3.webp"],
  { en: "8:30–9:00, return 15:00–16:00", it: "8.30–9.00, rientro 15.00–16.00" },
  [{
    title: { en: "Route", it: "Percorso" },
    lines: [
      { en: "Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.", it: "Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada." },
      { en: "Journey through the landscapes of the Supramonte before stopping to visit the ancient shepherd huts.", it: "Si attraversano i paesaggi del Supramonte prima della visita agli antichi ovili dei caprai." },
      { en: "Lunch with roasts and traditional local products from the Supramonte.", it: "Pranzo a base di arrosti tipici e prodotti tradizionali del Supramonte." },
      { en: "After the meal, continue exploring the surrounding area, learning about the region’s cultural and natural heritage.", it: "Dopo il pranzo si prosegue alla scoperta del territorio circostante, tra siti di interesse storico e naturalistico." },
    ],
  }],
  undefined,
  [{ en: "Comfortable shoes", it: "Scarpe comode" }, water, clothes, packed],
  [allergies],
);
