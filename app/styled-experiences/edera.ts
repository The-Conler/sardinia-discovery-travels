import type { StyledCard } from "./data";

const belvi = { en: "Belvì", it: "Belvì" };
const nelca = { en: "Nelca, Belvì", it: "Nelca, Belvì" };
const year = { en: "All year, weather permitting", it: "Tutto l’anno, meteo permettendo" };

export const ederaEscursioni: StyledCard[] = [
  {
    group: "escursioni",
    slug: "ebike-belvi",
    title: { en: "E-bike excursion", it: "Escursione in e-bike" },
    badge: { en: "Excursion", it: "Escursione" },
    text: {
      en: "Ride among the peaks and woods of Belvì on a pedal-assist e-bike, suitable even if you are not trained. The route and the duration are adapted to the level of the participants. You can go on your own, or with an expert guide. In summer, a start in the morning or at sunset is recommended. Available all year, depending on the weather.",
      it: "Pedala tra le cime e i boschi di Belvì con una e-bike a pedalata assistita, perfetta anche per chi non è allenato. Il percorso e la durata vengono adattati al livello dei partecipanti, con possibilità di scegliere tra uscita autonoma o accompagnati da una guida esperta. Consigliata la partenza al mattino o al tramonto durante l’estate. Disponibile tutto l’anno, in base alle condizioni meteo.",
    },
    image: "/escursioni/ebike-belvi.webp",
    gallery: ["/escursioni/ebike-belvi.webp"],
    duration: { en: "2 hours", it: "2 ore" },
    place: belvi,
    when: { en: "All year, depending on the weather", it: "Tutto l’anno, in base al meteo" },
    blocks: [
      {
        title: { en: "The ride", it: "L’uscita" },
        lines: [
          { en: "A pedal-assist e-bike, among the peaks and woods of Belvì.", it: "E-bike a pedalata assistita, tra le cime e i boschi di Belvì." },
          { en: "Suitable even if you are not trained.", it: "Adatta anche a chi non è allenato." },
          { en: "The route and the duration are adapted to the level of the participants.", it: "Il percorso e la durata vengono adattati al livello dei partecipanti." },
          { en: "On your own, or with an expert guide.", it: "Uscita autonoma, oppure accompagnati da una guida esperta." },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "In summer, a start in the morning or at sunset is recommended.", it: "In estate è consigliata la partenza al mattino o al tramonto." },
          { en: "Available all year, depending on the weather.", it: "Disponibile tutto l’anno, in base alle condizioni meteo." },
        ],
      },
    ],
  },
  {
    group: "escursioni",
    slug: "horse-gennargentu",
    title: { en: "Horse excursion on the Gennargentu", it: "Escursione a cavallo sul Gennargentu" },
    badge: { en: "Excursion", it: "Escursione" },
    text: {
      en: "Discover the landscapes around Belvì on a relaxing horseback ride, suitable even for a first experience. The route runs through woods, clearings and panoramic views that change with the seasons. The duration and the route can be adapted to the group and to the level of the participants. Available all year, weather permitting.",
      it: "Scopri i paesaggi attorno a Belvì con una rilassante passeggiata a cavallo, adatta anche a chi è alle prime esperienze. L’itinerario si snoda tra boschi, radure e scorci panoramici che cambiano con le stagioni. Durata e percorso sono personalizzabili in base al gruppo e al livello dei partecipanti. Disponibile tutto l’anno, meteo permettendo.",
    },
    image: "/escursioni/horse-belvi.webp",
    gallery: ["/escursioni/horse-belvi.webp"],
    duration: { en: "2:30 hours", it: "2:30 ore" },
    place: belvi,
    when: year,
    blocks: [
      {
        title: { en: "The ride", it: "La passeggiata" },
        lines: [
          { en: "A relaxing horseback ride around Belvì, on the Gennargentu.", it: "Una rilassante passeggiata a cavallo attorno a Belvì, sul Gennargentu." },
          { en: "Suitable even for a first experience.", it: "Adatta anche a chi è alle prime esperienze." },
          { en: "Woods, clearings and panoramic views that change with the seasons.", it: "Boschi, radure e scorci panoramici che cambiano con le stagioni." },
          { en: "The duration and the route can be adapted to the group and to the level of the participants.", it: "Durata e percorso sono personalizzabili in base al gruppo e al livello dei partecipanti." },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "Available all year, weather permitting.", it: "Disponibile tutto l’anno, meteo permettendo." },
        ],
      },
    ],
  },
  {
    group: "escursioni",
    slug: "railway-trekking",
    title: { en: "Light railway trekking", it: "Trekking leggero in ferrovia" },
    badge: { en: "Excursion", it: "Escursione" },
    text: {
      en: "A light trek along the evocative route of the old Mandas–Arbatax railway, with an aperitif in the historic station. Walk among bridges, tunnels and wild landscapes. The route suits less experienced walkers and offers unique views of the mountains and the Flumendosa valley. Outings can be arranged with a local guide, or on your own. Available all year.",
      it: "Trekking leggero lungo il suggestivo tracciato dell’antica ferrovia Mandas–Arbatax, con aperitivo nella storica stazione. Si cammina tra ponti, gallerie e paesaggi selvaggi. Il percorso, adatto anche a camminatori poco esperti, offre viste uniche sulle montagne e sulla valle del Flumendosa. Possibilità di organizzare uscite con guida locale o in autonomia. Disponibile tutto l’anno.",
    },
    image: "/escursioni/railway-trekking.webp",
    gallery: ["/escursioni/railway-trekking.webp"],
    duration: { en: "2 hours", it: "2 ore" },
    place: belvi,
    when: { en: "All year", it: "Tutto l’anno" },
    blocks: [
      {
        title: { en: "The walk", it: "La camminata" },
        lines: [
          { en: "Along the old Mandas–Arbatax railway.", it: "Lungo l’antica ferrovia Mandas–Arbatax." },
          { en: "Bridges, tunnels and wild landscapes.", it: "Ponti, gallerie e paesaggi selvaggi." },
          { en: "Unique views of the mountains and the Flumendosa valley.", it: "Viste uniche sulle montagne e sulla valle del Flumendosa." },
          { en: "Suitable for less experienced walkers.", it: "Adatto anche a camminatori poco esperti." },
        ],
      },
      {
        title: { en: "The stop", it: "La sosta" },
        lines: [
          { en: "An aperitif in the historic station.", it: "Aperitivo nella storica stazione." },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "With a local guide, or on your own.", it: "Con guida locale, oppure in autonomia." },
          { en: "Available all year.", it: "Disponibile tutto l’anno." },
        ],
      },
    ],
  },
];

export const ederaShepherd: StyledCard[] = [
  {
    group: "shepherd-experiences",
    slug: "nelca-picnic",
    title: { en: "Picnic at Nelca", it: "Pic-nic a Nelca" },
    badge: { en: "Experience", it: "Esperienza" },
    text: {
      en: "A relaxing experience of nature and original flavours. A basket is prepared for you, with dishes chosen when you book: cured meats and cheeses, fritters, aubergine parmigiana, lasagne, meat and small desserts, with a glass of wine. The picnic is on your own, in the ancient chestnut wood of Nelca, close to the Domus de Janas. The menu is chosen when booking. Individual dishes cannot be ordered.",
      it: "Un’esperienza rilassante tra natura e sapori originali. Viene preparato un cesto personalizzato con piatti scelti al momento della prenotazione: salumi e formaggi, fritelline, melanzane alla parmigiana, lasagne, carne e dolcetti, accompagnati da un bicchiere di vino. Il picnic si svolge in autonomia nel castagneto secolare di Nelca, a due passi dalle Domus de Janas. Il menù si sceglie al momento della prenotazione. Non si possono ordinare singole pietanze.",
    },
    image: "/shepherd-experiences/nelca-picnic.webp",
    gallery: ["/shepherd-experiences/nelca-picnic.webp", "/shepherd-experiences/nelca-picnic-2.webp"],
    duration: { en: "Full day", it: "Intera giornata" },
    place: nelca,
    blocks: [
      {
        title: { en: "The basket", it: "Il cesto" },
        lines: [
          { en: "Cured meats and cheeses.", it: "Salumi e formaggi." },
          { en: "Fritters.", it: "Fritelline." },
          { en: "Aubergine parmigiana.", it: "Melanzane alla parmigiana." },
          { en: "Lasagne.", it: "Lasagne." },
          { en: "Meat and small desserts, with a glass of wine.", it: "Carne e dolcetti, con un bicchiere di vino." },
        ],
      },
      {
        title: { en: "Where", it: "Dove" },
        lines: [
          { en: "On your own, in the ancient chestnut wood of Nelca.", it: "In autonomia, nel castagneto secolare di Nelca." },
          { en: "Close to the Domus de Janas.", it: "A due passi dalle Domus de Janas." },
        ],
      },
      {
        title: { en: "Booking", it: "Prenotazione" },
        lines: [
          { en: "The dishes are chosen when you book.", it: "I piatti si scelgono al momento della prenotazione." },
          { en: "Individual dishes cannot be ordered.", it: "Non si possono ordinare singole pietanze." },
        ],
      },
    ],
  },
  {
    group: "shepherd-experiences",
    slug: "nelca-lunch",
    title: { en: "Lunch at Nelca", it: "Pranzo a Nelca" },
    badge: { en: "Experience", it: "Esperienza" },
    text: {
      en: "A traditional lunch in nature, in the heart of the Nelca chestnut wood. The menu includes starters of cured meats, cheeses, vegetables and fried food, then roast suckling pig cooked in view, stewed meats and side dishes. It closes with dessert, and wine, water and liqueur are included. A genuine, convivial experience, for groups of 10 or more.",
      it: "Un pranzo tradizionale immerso nella natura, nel cuore del castagneto di Nelca. Il menù include antipasti di salumi, formaggi, verdure e fritti, seguito da maialetto arrosto cucinato a vista, carni in umido e contorni. Il tutto si chiude in dolcezza con dessert, vino, acqua e liquore inclusi. Esperienza genuina e conviviale, per gruppi da 10 persone in su.",
    },
    image: "/shepherd-experiences/nelca-lunch.webp",
    gallery: ["/shepherd-experiences/nelca-lunch.webp"],
    duration: { en: "2 hours", it: "2 ore" },
    people: { en: "10 or more", it: "Da 10 in su" },
    place: nelca,
    blocks: [
      {
        title: { en: "The menu", it: "Il menù" },
        lines: [
          { en: "Starters of cured meats, cheeses, vegetables and fried food.", it: "Antipasti di salumi, formaggi, verdure e fritti." },
          { en: "Roast suckling pig, cooked in view.", it: "Maialetto arrosto, cucinato a vista." },
          { en: "Stewed meats and side dishes.", it: "Carni in umido e contorni." },
          { en: "Dessert, with wine, water and liqueur included.", it: "Dessert, con vino, acqua e liquore inclusi." },
        ],
      },
      {
        title: { en: "Good to know", it: "Da sapere" },
        lines: [
          { en: "In the heart of the Nelca chestnut wood.", it: "Nel cuore del castagneto di Nelca." },
          { en: "For groups of 10 or more.", it: "Per gruppi da 10 persone in su." },
        ],
      },
    ],
  },
];
