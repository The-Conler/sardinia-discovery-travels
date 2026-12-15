import type { StyledCard } from "./data";

export const WORKSHOP: StyledCard[] = [
  {
    group: "workshop",
    slug: "seulo-weaving",
    title: { en: "Seulo: traditional Sardinian weaving workshop", it: "Seulo: laboratorio di tessitura tradizionale sarda" },
    badge: { en: "Workshop", it: "Laboratorio" },
    text: {
      en: "Discover traditional Sardinian weaving in Seulo, in a workshop that has been active for more than 40 years. Learn the history of Sardinian weaving and the pibiones technique, a raised process that gives the cloth its unmistakable three-dimensional quality. After a visit to the workshop, practise on the hand looms with the artisan. The visit ends with a tasting of traditional Sardinian sweets and coffee.",
      it: "Scopri la tessitura tradizionale sarda a Seulo, in un laboratorio artigianale attivo da oltre quarant’anni. Scopri la storia della tessitura sarda e la tecnica dei pibiones, un processo in rilievo che conferisce ai tessuti la tridimensionalità. Dopo la visita al laboratorio si passa alla pratica, sui telai a mano, sotto la guida dell’artigiana. Al termine c’è una degustazione di dolci tipici sardi e caffè.",
    },
    image: "/workshop/loom.jpg",
    gallery: ["/workshop/loom.jpg", "/workshop/hands.jpg", "/workshop/textiles.jpg", "/workshop/baskets.jpg", "/workshop/yarn.jpg", "/workshop/atelier.jpg"],
    duration: { en: "1 or 2 hours", it: "1 o 2 ore" },
    people: { en: "Up to 4", it: "Fino a 4" },
    place: { en: "Seulo, Via Libertà 62", it: "Seulo, Via Libertà 62" },
    blocks: [
      {
        title: { en: "The workshop", it: "Il laboratorio" },
        lines: [
          { en: "A small group, limited to 4 participants.", it: "Gruppo ristretto, limitato a 4 partecipanti." },
          { en: "The history of Sardinian weaving, and the pibiones technique, with its raised, three-dimensional cloth.", it: "La storia della tessitura sarda e la tecnica dei pibiones, con la sua tridimensionalità in rilievo." },
          { en: "A visit to the workshop, then hands-on weaving on hand looms with the artisan.", it: "Visita del laboratorio, poi pratica sui telai a mano sotto la guida dell’artigiana." },
          { en: "A tasting of traditional Sardinian sweets and coffee.", it: "Degustazione di dolci tradizionali sardi e caffè." },
          { en: "The workshop is held in Italian. For international visitors, videos explain the stages in English, French and German.", it: "Il laboratorio si svolge in italiano. Per i visitatori internazionali ci sono video delle fasi in inglese, francese e tedesco." },
          { en: "It takes place in a traditional three-level Sardinian home. The ground floor is accessible. The upper levels are reached by stairs.", it: "Si svolge in una casa tradizionale sarda su tre livelli. Il piano terra è accessibile. I piani superiori si raggiungono con le scale." },
          { en: "Handwoven textiles, baskets, and everyday rural objects.", it: "Tessuti fatti a mano, cesti e oggetti quotidiani della vita rurale." },
        ],
      },
      {
        title: { en: "1 hour", it: "1 ora" },
        lines: [
          { en: "Introduction to Sardinian textile heritage.", it: "Introduzione al patrimonio tessile sardo." },
          { en: "A guided demonstration at the loom.", it: "Dimostrazione guidata al telaio." },
          { en: "Hands-on weaving practice.", it: "Pratica di tessitura." },
        ],
      },
      {
        title: { en: "2 hours", it: "2 ore" },
        lines: [
          { en: "A cultural introduction to weaving traditions.", it: "Introduzione culturale alle tradizioni della tessitura." },
          { en: "Direct work at the loom.", it: "Lavoro diretto al telaio." },
          { en: "A deeper look at ancient symbols and the language of the designs.", it: "Un approfondimento sui simboli antichi e sul linguaggio dei disegni." },
        ],
      },
      {
        title: { en: "What's included", it: "Cosa è incluso" },
        lines: [
          { en: "Tasting", it: "Degustazione" },
          { en: "Materials and equipment", it: "Materiali e attrezzature" },
          { en: "Tour of the workshop", it: "Tour del laboratorio" },
          { en: "The workshop itself", it: "Laboratorio" },
        ],
      },
      {
        title: { en: "Not suitable for", it: "Non adatta a" },
        lines: [
          { en: "People with motor difficulties", it: "Persone con difficoltà motorie" },
          { en: "Children under 5", it: "Minori di 5 anni" },
        ],
      },
      {
        title: { en: "What to bring", it: "Porta con te" },
        lines: [
          { en: "Clothing suited to the weather", it: "Abbigliamento adeguato al clima" },
        ],
      },
      {
        title: { en: "On request", it: "Su richiesta" },
        lines: [
          { en: "Private groups and curated experiences.", it: "Gruppi privati ed esperienze su misura." },
        ],
      },
    ],
  },
];
