import type { StyledCard } from "./data";

const notes = [
  { en: "The guide may cancel or change the excursion according to the weather.", it: "La guida si riserva di annullare e/o modificare l’escursione in base alle condizioni meteorologiche." },
  { en: "The environmental hiking guide can adapt the route to your ability: individuals, couples, families, children, older people, people with reduced mobility and disabled people. On request the excursion can be customised or made exclusive.", it: "La Guida Ambientale Escursionistica può adattarsi alle vostre esigenze e scegliere il percorso in base alle vostre capacità: singoli, coppie, famiglie, bambini, anziani, persone con mobilità ridotta e disabili. Su richiesta è possibile personalizzare l’escursione o richiedere l’esclusiva." },
  { en: "The excursions are eco-sustainable experiences for individuals and small groups.", it: "Le escursioni sono esperienze eco-sostenibili per individuali e piccoli gruppi." },
  { en: "The excursions are led by professionals registered in the relevant regional register. Ask to see the professional card, and be wary of unauthorised guides.", it: "Le escursioni sono guidate da professionisti iscritti al rispettivo Registro Regionale. Si consiglia di diffidare dalle guide non autorizzate e di richiedere visione del tesserino professionale." },
];

const onRequest = [
  { en: "Tasting of local zero-kilometre products", it: "Degustazione a base di prodotti locali a km zero" },
  { en: "Pet friendly: dogs are admitted, for cleaning and sanitising the car", it: "Pet friendly: i cani sono ammessi, per la pulizia e la sanificazione dell’auto" },
  { en: "Off-road pickup, guaranteed with 4 people", it: "Pick-up in fuoristrada, servizio garantito con 4 persone" },
  { en: "Shoe rental", it: "Noleggio scarpe" },
];

export const tiscaliVillage: StyledCard = {
  group: "escursioni",
  slug: "tiscali-villaggio-nuragico",
  title: { en: "Tiscali, villaggio nuragico", it: "Tiscali, villaggio nuragico" },
  badge: { en: "Trekking", it: "Trekking" },
  text: {
    en: "The excursion first reaches the Lanaitho Valley, set between the mountains of the Supramonte of Oliena and Dorgali and the gateway to the innermost areas. It is wild, covered in Mediterranean scrub, holm-oak woods and grazing land. The approach offers views of Lago del Cedrino and the columnar basalts of the Gullei plateau. An hour and a half of walking leads to the doline, and the remains of the archaeological settlement. The return is by an alternative panoramic path, then by off-road vehicle for the optional visit to the karst spring of Su Gologone.",
    it: "L’escursione raggiunge inizialmente la vallata di Lanaitho, incastonata tra le montagne del Supramonte di Oliena e Dorgali e porta di accesso alle aree più interne. Si presenta selvaggia e ricoperta dalla macchia mediterranea, da boschi di leccio e da zone di pascolo. La strada di avvicinamento offre panoramiche sul Lago del Cedrino e sui basalti colonnari dell’altopiano di Gullei. Un’ora e mezza di marcia porta all’ingresso della dolina e ai resti dell’insediamento archeologico. Il rientro segue un percorso alternativo e panoramico, poi si prosegue in fuoristrada per la visita facoltativa alla sorgente carsica di Su Gologone.",
  },
  image: "/escursioni/tiscali-villaggio.webp",
  gallery: ["/escursioni/tiscali-villaggio.webp"],
  duration: { en: "5 hours", it: "5 ore" },
  place: { en: "Oliena - Dorgali", it: "Oliena - Dorgali" },
  blocks: [
    {
      title: { en: "The trip", it: "L’escursione" },
      lines: [
        { en: "Trekking. Difficulty: E - Hiking.", it: "Trekking. Difficoltà: E - Escursionistica." },
        { en: "Lanaitho Valley, between the Supramonte of Oliena and Dorgali: Mediterranean scrub, holm-oak woods and grazing land.", it: "Vallata di Lanaitho, tra il Supramonte di Oliena e Dorgali: macchia mediterranea, boschi di leccio e zone di pascolo." },
        { en: "The approach road looks over Lago del Cedrino and the columnar basalts of the Gullei plateau.", it: "La strada di avvicinamento offre panoramiche sul Lago del Cedrino e sui basalti colonnari dell’altopiano di Gullei." },
        { en: "At the foot of the Tiscali ridge, an hour and a half of walking leads to the entrance of the doline.", it: "Alla base del rilievo di Tiscali, un’ora e mezza di marcia porta all’ingresso della dolina." },
        { en: "Inside, among lush vegetation, a path beside what remains of the ancient cave leads to the remains of the archaeological settlement.", it: "All’interno, tra la vegetazione lussureggiante, un percorso a ridosso di ciò che rimane dell’antica grotta porta a conoscere i resti dell’insediamento archeologico." },
        { en: "The return follows an alternative, very panoramic path down to the valley, then continues by off-road vehicle for the optional visit to the karst spring of Su Gologone.", it: "Il rientro segue un percorso alternativo e molto panoramico fino a valle, poi si prosegue in fuoristrada per la visita facoltativa alla sorgente carsica di Su Gologone." },
      ],
    },
    {
      title: { en: "What's included", it: "Cosa è incluso" },
      lines: [
        { en: "An environmental hiking guide", it: "Accompagnamento di una Guida Ambientale Escursionistica" },
        { en: "4x4 off-road vehicle", it: "Fuoristrada 4x4" },
        { en: "Fuel", it: "Carburante" },
        { en: "Entrance ticket to the archaeological site", it: "Ticket di ingresso al sito archeologico" },
      ],
    },
    {
      title: { en: "Not included", it: "Cosa non è incluso" },
      lines: [
        { en: "Accident insurance, optional, with a supplement to request when booking", it: "Assicurazione infortuni, facoltativa e con supplemento da richiedere all’atto della prenotazione" },
        { en: "Food and drinks", it: "Cibi e bevande" },
      ],
    },
    {
      title: { en: "What to bring", it: "Attrezzatura e abbigliamento" },
      lines: [
        { en: "Trekking shoes", it: "Scarpe trekking" },
        { en: "Backpack", it: "Zainetto" },
        { en: "2 litres of water", it: "Acqua 2L" },
      ],
    },
    {
      title: { en: "Not suitable for", it: "Attività non adatta a" },
      lines: [
        { en: "Children under 6", it: "Bambini minori di 6 anni" },
        { en: "Pregnant women", it: "Donne in stato di gravidanza" },
        { en: "People with disabilities", it: "Persone con disabilità" },
      ],
    },
    { title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" }, lines: onRequest },
    { title: { en: "Good to know", it: "Da sapere" }, lines: notes },
  ],
};

export const grottaSuHoda: StyledCard = {
  group: "escursioni",
  slug: "grotta-su-hoda",
  title: { en: "Grotta Su Hoda", it: "Grotta Su Hoda" },
  badge: { en: "Trekking + caving", it: "Trekking + speleologia" },
  text: {
    en: "Departure by off-road vehicle to the Lanaitho Valley, set among the Supramonte mountains. From there, a trek of about an hour through the woods, the Horoios Canyon and its pearl-white limestone, to the cave Sa Nurre de Su Hoda, also known as the Voragine di Tiscali. Around the summer solstice a ray of sunlight lights the main chamber. With helmet and caving lights, a passage of about 30 metres leads to a chamber more than 100 metres high.",
    it: "Partenza in fuoristrada alla volta della Valle di Lanaitho, incastonata tra le montagne del Supramonte. Da lì un trekking di circa un’ora nel bosco, attraverso il Canyon Horoios e il suo calcare bianco perla, fino alla grotta Sa Nurre de Su Hoda, conosciuta anche come Voragine di Tiscali. A ridosso del solstizio d’estate un raggio di sole illumina la sala principale. Con casco e luci speleologiche, una condotta di circa 30 metri porta a una sala alta oltre 100 metri.",
  },
  image: "/escursioni/su-hoda-5.webp",
  gallery: ["/escursioni/su-hoda-5.webp", "/escursioni/su-hoda-1.webp", "/escursioni/su-hoda-2.webp", "/escursioni/su-hoda-3.webp", "/escursioni/su-hoda-4.webp", "/escursioni/su-hoda-6.webp"],
  duration: { en: "4 hours", it: "4 ore" },
  people: { en: "Minimum 6", it: "Minimo 6" },
  place: { en: "Oliena, Su Gologone car park", it: "Oliena, parcheggio Su Gologone" },
  when: { en: "All year; the beam of light from late May to July", it: "Tutto l’anno; il fascio di luce da fine maggio a luglio" },
  blocks: [
    {
      title: { en: "The trip", it: "L’escursione" },
      lines: [
        { en: "Trekking and caving. Difficulty: E - Hiker.", it: "Trekking e speleologia. Difficoltà: E - Escursionista." },
        { en: "Off-road departure to the Lanaitho Valley, then about an hour of trekking through the woods.", it: "Partenza in fuoristrada verso la Valle di Lanaitho, poi circa un’ora di trekking nel bosco." },
        { en: "The Horoios Canyon and its pearl-white limestone, to the entrance of Sa Nurre de Su Hoda, also called the Voragine di Tiscali.", it: "Il Canyon Horoios e il suo calcare bianco perla, fino all’ingresso di Sa Nurre de Su Hoda, chiamata anche Voragine di Tiscali." },
        { en: "Around the summer solstice, a ray of sunlight filters from an opening above and lights the main chamber.", it: "A ridosso del solstizio d’estate un raggio di sole filtra da una cavità superiore e illumina la sala principale." },
        { en: "With helmet and caving lights, follow a passage of about 30 metres, made by the first explorers, to a chamber more than 100 metres high.", it: "Con casco e luci speleologiche si segue una condotta di circa 30 metri, creata dai primi esploratori, fino a una sala alta oltre 100 metri." },
        { en: "All year. To see the beam of light, from late May to July.", it: "Tutto l’anno. Per vedere il fascio di luce, da fine maggio a luglio." },
      ],
    },
    {
      title: { en: "What's included", it: "Cosa include" },
      lines: [
        { en: "An environmental hiking guide", it: "Accompagnamento di una Guida Ambientale Escursionistica" },
        { en: "4x4 off-road transfer from the Su Gologone car park", it: "Transfer in fuoristrada 4x4 dal parcheggio di Su Gologone" },
        { en: "Fuel", it: "Carburante" },
        { en: "Helmet and caving lights", it: "Casco e luci speleo" },
      ],
    },
    {
      title: { en: "Not included", it: "Cosa non include" },
      lines: [
        { en: "Accident insurance, optional, with a supplement to request when booking", it: "Assicurazione infortunio, facoltativa e con supplemento da richiedere all’atto della prenotazione" },
        { en: "Entrance ticket to the cave", it: "Ticket di ingresso alla grotta" },
      ],
    },
    {
      title: { en: "What to bring", it: "Attrezzatura e abbigliamento" },
      lines: [
        { en: "Trekking boots", it: "Scarponcini trekking" },
        { en: "Backpack", it: "Zainetto" },
        { en: "2 litres of water", it: "Acqua 2L" },
        { en: "Snack", it: "Snack" },
      ],
    },
    { title: { en: "On request, with a supplement", it: "Su richiesta, con supplemento" }, lines: onRequest },
    { title: { en: "Good to know", it: "Da sapere" }, lines: notes },
  ],
};
