/** Labels copied from the partner form dictionary (public/partner-form/index.html). Codes stay stable. */

export type Lng = "en" | "it";

type Pair = { en: string; it: string };

export const label = (pair: Pair, lang: Lng) => pair[lang];

export const KINDS = [
  { id: "holiday", en: "Full holiday", it: "Vacanza completa" },
  { id: "break", en: "Short break – 2 or 3 days", it: "Weekend / 2-3 giorni" },
  { id: "experience", en: "Single experience", it: "Una singola esperienza" },
] as const;

export type KindId = (typeof KINDS)[number]["id"];

export const FLEX = [
  { id: "fixed", en: "Fixed dates", it: "Date fisse" },
  { id: "flex", en: "Flexible dates", it: "Date flessibili" },
  { id: "idea", en: "Just an idea", it: "Solo un'idea" },
] as const;

export const FLEX_SPAN = [
  { id: "d12", en: "± 1–2 days", it: "± 1–2 giorni" },
  { id: "d35", en: "± 3–5 days", it: "± 3–5 giorni" },
  { id: "w1", en: "± 1 week", it: "± 1 settimana" },
] as const;

export const GROUPS = [
  { id: "solo", en: "Solo", it: "Solo" },
  { id: "couple", en: "Couple", it: "Coppia" },
  { id: "family", en: "Family", it: "Famiglia" },
  { id: "friends", en: "Friends", it: "Amici" },
  { id: "company", en: "Group or company", it: "Gruppo o azienda" },
] as const;

/** Partner access options. */
export const ACCESS = [
  { id: "acc_mobility", en: "Accessible for reduced mobility", it: "Accessibile a persone con mobilità ridotta" },
  { id: "acc_families", en: "Suitable for families with children", it: "Adatta a famiglie con bambini" },
  { id: "acc_seniors", en: "Suitable for older guests", it: "Adatta a ospiti anziani" },
  { id: "acc_pets", en: "Pets welcome", it: "Animali ammessi" },
] as const;

/** Partner areas served, plus already being on the island. */
export const ARRIVALS = [
  { id: "sv_olb", en: "Olbia airport", it: "Aeroporto di Olbia" },
  { id: "sv_aho", en: "Alghero airport", it: "Aeroporto di Alghero" },
  { id: "sv_cag", en: "Cagliari airport", it: "Aeroporto di Cagliari" },
  { id: "sv_ports", en: "Ferry ports", it: "Porti traghetti" },
  { id: "here", en: "Already on the island", it: "Già sull'isola" },
] as const;

export const TRANSFERS = [
  { id: "trasferimento_singolo", en: "One-way transfer", it: "Trasferimento singolo" },
  { id: "andata_ritorno", en: "Return trip", it: "Andata e ritorno" },
  { id: "noleggio_conducente", en: "Chauffeur hire", it: "Noleggio con conducente" },
  { id: "rent_a_car", en: "Rent a car", it: "Noleggio auto" },
] as const;

export const STAYS = [
  { id: "st_hotel", en: "Hotel", it: "Hotel" },
  { id: "st_resort", en: "Resort", it: "Resort" },
  { id: "st_guesthouse", en: "Guesthouse", it: "Guesthouse" },
  { id: "st_bb", en: "B&B", it: "B&B" },
  { id: "st_agriturismo", en: "Agriturismo", it: "Agriturismo" },
  { id: "st_casavacanze", en: "Holiday homes or apartments", it: "Case vacanza o appartamenti" },
  { id: "none", en: "I don't need accommodation", it: "Non mi serve un alloggio" },
] as const;

export const WISHES = [
  { id: "hs_breakfast", en: "Breakfast", it: "Colazione" },
  { id: "hs_restaurant", en: "Restaurant", it: "Ristorante" },
  { id: "hs_pool", en: "Pool", it: "Piscina" },
  { id: "hs_parking", en: "Parking", it: "Parcheggio" },
  { id: "hs_spa", en: "Spa", it: "Spa" },
  { id: "hs_access", en: "Accessible rooms", it: "Camere accessibili" },
  { id: "hs_pets", en: "Pets welcome", it: "Animali ammessi" },
  { id: "hs_wifi", en: "Wi-Fi", it: "Wi-Fi" },
] as const;

export const DIETS = [
  { id: "diet_veg", en: "Vegetarian", it: "Vegetariana" },
  { id: "diet_vegan", en: "Vegan", it: "Vegana" },
  { id: "diet_gf", en: "Gluten free", it: "Senza glutine" },
  { id: "diet_lf", en: "Lactose free", it: "Senza lattosio" },
] as const;

export const CUISINE = [
  { id: "cu_sarda", en: "Sardinian tradition", it: "Tradizione sarda" },
  { id: "cu_mare", en: "Seafood", it: "Pesce" },
  { id: "cu_terra", en: "Meat and land", it: "Carne e terra" },
  { id: "cu_pizzeria", en: "Pizzeria", it: "Pizzeria" },
  { id: "cu_gourmet", en: "Fine dining", it: "Alta cucina" },
  { id: "cu_veg", en: "Vegetarian", it: "Vegetariana" },
] as const;

export const MODES = [
  { id: "privata", en: "Private", it: "Privata" },
  { id: "condivisa", en: "Shared", it: "Condivisa" },
  { id: "entrambe", en: "Both", it: "Entrambe" },
] as const;

export const BANDS = [
  { id: "band_morning", en: "Morning", it: "Mattina" },
  { id: "band_afternoon", en: "Afternoon", it: "Pomeriggio" },
  { id: "band_evening", en: "Evening", it: "Sera" },
  { id: "band_full", en: "Full day", it: "Giornata intera" },
] as const;

export const LEVELS = [
  { id: "diff_easy", en: "Easy", it: "Facile" },
  { id: "diff_medium", en: "Moderate", it: "Moderato" },
  { id: "diff_hard", en: "Challenging", it: "Impegnativo" },
] as const;

export const LANGS = [
  { id: "it", en: "Italiano", it: "Italiano" },
  { id: "en", en: "English", it: "English" },
  { id: "nl", en: "Nederlands", it: "Nederlands" },
  { id: "de", en: "Deutsch", it: "Deutsch" },
  { id: "fr", en: "Français", it: "Français" },
  { id: "es", en: "Español", it: "Español" },
] as const;

export const PACE = [
  { id: "relaxed", en: "Relaxed", it: "Rilassato" },
  { id: "balanced", en: "Balanced", it: "Equilibrato" },
  { id: "full", en: "Intense", it: "Intenso" },
] as const;

export const AREAS = [
  { id: "north", en: "North", it: "Nord" },
  { id: "south", en: "South", it: "Sud" },
  { id: "east", en: "East", it: "Est" },
  { id: "west", en: "West", it: "Ovest" },
  { id: "central", en: "Central / Barbagia", it: "Centro / Barbagia" },
  { id: "none", en: "No preference", it: "Nessuna preferenza" },
] as const;

export const OCCASIONS = [
  { id: "none", en: "None", it: "Nessuna" },
  { id: "honeymoon", en: "Honeymoon", it: "Viaggio di nozze" },
  { id: "birthday", en: "Birthday", it: "Compleanno" },
  { id: "anniversary", en: "Anniversary", it: "Anniversario" },
  { id: "business", en: "Business", it: "Lavoro" },
] as const;

export const INCLUDES = [
  { id: "stay", en: "Stay", it: "Soggiorno" },
  { id: "experiences", en: "Experiences", it: "Esperienze" },
  { id: "transport", en: "Transport", it: "Trasporti" },
] as const;

export const BUDGET_BASIS = [
  { id: "person", en: "Per person", it: "A persona" },
  { id: "total", en: "Total", it: "Totale" },
  { id: "per_experience", en: "Per experience", it: "A esperienza" },
] as const;

export const CHANNELS = [
  { id: "email", en: "Email", it: "Email" },
  { id: "phone", en: "Phone", it: "Telefono" },
  { id: "whatsapp", en: "WhatsApp", it: "WhatsApp" },
] as const;

type Chip = { id: string; en: string; it: string };

export const CATEGORIES: { id: string; en: string; it: string; items: Chip[] }[] = [
  {
    id: "artigianato", en: "Crafts and traditions", it: "Artigianato e tradizioni",
    items: [
      { id: "tessitura", en: "Weaving", it: "Tessitura" },
      { id: "ceramica", en: "Ceramics", it: "Ceramica" },
      { id: "coltelleria", en: "Knife making", it: "Coltelleria" },
      { id: "legno", en: "Woodwork", it: "Lavorazione del legno" },
      { id: "sughero", en: "Cork", it: "Sughero" },
      { id: "metalli", en: "Metalwork", it: "Lavorazione dei metalli" },
      { id: "maschere", en: "Traditional masks", it: "Maschere tradizionali" },
      { id: "pelletteria", en: "Leatherwork", it: "Pelletteria" },
      { id: "gioielli", en: "Jewellery", it: "Gioielli" },
      { id: "tessile", en: "Textile art", it: "Arte tessile" },
      { id: "laboratorio_pratico", en: "Hands-on workshop", it: "Laboratorio pratico" },
      { id: "dimostrazione", en: "Demonstration", it: "Dimostrazione" },
      { id: "visita_bottega", en: "Workshop visit", it: "Visita in bottega" },
      { id: "altre_artigianali", en: "Other crafts", it: "Altre attività artigianali" },
    ],
  },
  {
    id: "enogastronomia", en: "Food and wine", it: "Enogastronomia",
    items: [
      { id: "degustazione", en: "Tasting", it: "Degustazione" },
      { id: "cooking_class", en: "Cooking class", it: "Corso di cucina" },
      { id: "visita_produttore", en: "Producer visit", it: "Visita al produttore" },
      { id: "pranzo_cena", en: "Experiential lunch or dinner", it: "Pranzo o cena esperienziale" },
      { id: "esperienza_culinaria", en: "Culinary experience", it: "Esperienza culinaria" },
      { id: "vino", en: "Wine", it: "Vino" },
      { id: "formaggi", en: "Cheese", it: "Formaggi" },
      { id: "olio", en: "Olive oil", it: "Olio" },
      { id: "mirto", en: "Myrtle liqueur (mirto)", it: "Mirto" },
      { id: "salumi_carni", en: "Cured meats and meats", it: "Salumi e carni" },
      { id: "panificazione", en: "Bread making", it: "Panificazione" },
      { id: "miele", en: "Honey", it: "Miele" },
      { id: "prodotti_tipici", en: "Typical products", it: "Prodotti tipici" },
      { id: "altri_alimentari", en: "Other food products", it: "Altri prodotti alimentari" },
    ],
  },
  {
    id: "cultura", en: "Culture and territory", it: "Cultura e territorio",
    items: [
      { id: "archeologia", en: "Archaeological site", it: "Sito archeologico" },
      { id: "musei", en: "Museums", it: "Musei" },
      { id: "tradizioni_popolari", en: "Folk traditions", it: "Tradizioni popolari" },
      { id: "architettura", en: "Architecture", it: "Architettura" },
      { id: "patrimonio", en: "Cultural heritage", it: "Patrimonio culturale" },
      { id: "visita_guidata", en: "Guided visit", it: "Visita guidata" },
      { id: "laboratorio", en: "Workshop", it: "Laboratorio" },
    ],
  },
  {
    id: "natura", en: "Nature and adventure", it: "Natura e avventura",
    items: [
      { id: "trekking", en: "Trekking", it: "Trekking" },
      { id: "escursionismo", en: "Hiking", it: "Escursionismo" },
      { id: "acquatrek", en: "Aquatrekking", it: "Acquatrek" },
      { id: "vie_ferrate", en: "Via ferrata", it: "Vie ferrate" },
      { id: "arrampicata", en: "Climbing", it: "Arrampicata" },
      { id: "ciaspolate", en: "Snowshoeing", it: "Ciaspolate" },
      { id: "kayak", en: "Kayak", it: "Kayak" },
      { id: "sup", en: "SUP", it: "SUP" },
      { id: "jeep", en: "Jeep", it: "Jeep" },
      { id: "quad", en: "Quad", it: "Quad" },
      { id: "buggy", en: "Buggy", it: "Buggy" },
      { id: "cavallo_exp", en: "Horse riding experience", it: "Esperienza a cavallo" },
      { id: "snorkeling", en: "Snorkelling", it: "Snorkeling" },
      { id: "scuba", en: "Scuba diving", it: "Scuba diving" },
      { id: "rafting", en: "Rafting", it: "Rafting" },
    ],
  },
  {
    id: "mare", en: "Sea and sailing", it: "Mare e nautica",
    items: [
      { id: "bt_motore", en: "Motor boat", it: "Barca a motore" },
      { id: "bt_vela", en: "Sailing boat", it: "Barca a vela" },
      { id: "bt_catamarano", en: "Catamaran", it: "Catamarano" },
      { id: "bt_gommone", en: "RIB", it: "Gommone" },
      { id: "snorkeling", en: "Snorkelling", it: "Snorkeling" },
      { id: "mezza_giornata", en: "Half day", it: "Mezza giornata" },
      { id: "giornata_intera", en: "Full day", it: "Giornata intera" },
      { id: "sunset", en: "Sunset aperitif", it: "Aperitivo al tramonto" },
    ],
  },
  {
    id: "guide", en: "Guides and escorts", it: "Guide e accompagnatori",
    items: [
      { id: "guida_turistica", en: "Tourist guide", it: "Guida turistica" },
      { id: "guida_gae", en: "Environmental hiking guide", it: "Guida ambientale escursionistica" },
      { id: "accompagnatore", en: "Tour escort", it: "Accompagnatore turistico" },
      { id: "traduttore", en: "Translator", it: "Traduttore" },
      { id: "guida_specializzata", en: "Specialised guide", it: "Guida specializzata" },
    ],
  },
  {
    id: "trasporti", en: "Transport and mobility", it: "Trasporti e mobilità",
    items: [
      { id: "ncc", en: "NCC (hire with driver)", it: "NCC" },
      { id: "transfer", en: "Transfer", it: "Transfer" },
      { id: "trasporto_gruppi", en: "Group transport", it: "Trasporto gruppi" },
      { id: "minibus", en: "Minibus", it: "Minibus" },
      { id: "noleggio_conducente", en: "Chauffeur hire", it: "Noleggio con conducente" },
    ],
  },
  {
    id: "sport", en: "Sport", it: "Sport",
    items: [
      { id: "citybike", en: "CityBike", it: "CityBike" },
      { id: "ebike", en: "E-bike", it: "E-bike" },
      { id: "mtb", en: "Mountain bike", it: "Mountain bike" },
      { id: "noleggio", en: "Rental", it: "Noleggio" },
      { id: "escursione_guidata", en: "Guided excursion", it: "Escursione guidata" },
    ],
  },
  {
    id: "benessere", en: "Wellness and mindfulness", it: "Benessere e Mindfulness",
    items: [
      { id: "yoga", en: "Yoga", it: "Yoga" },
      { id: "meditazione", en: "Meditation", it: "Meditazione" },
      { id: "massaggi", en: "Massages", it: "Massaggi" },
      { id: "ben_spa", en: "SPA", it: "SPA" },
      { id: "percorsi_termali", en: "Thermal circuits", it: "Percorsi termali" },
      { id: "pilates", en: "Pilates", it: "Pilates" },
      { id: "mindfulness", en: "Mindfulness", it: "Mindfulness" },
      { id: "respirazione", en: "Breathing techniques", it: "Tecniche di respirazione" },
      { id: "aromaterapia", en: "Aromatherapy", it: "Aromaterapia" },
      { id: "fangoterapia", en: "Mud therapy", it: "Fangoterapia" },
      { id: "retreat", en: "Retreat / Wellness retreats", it: "Retreat / Ritiri benessere" },
    ],
  },
];

const ALL = [
  ...KINDS, ...FLEX, ...FLEX_SPAN, ...GROUPS, ...ACCESS, ...ARRIVALS, ...TRANSFERS, ...STAYS, ...WISHES,
  ...DIETS, ...CUISINE, ...MODES, ...BANDS, ...LEVELS, ...LANGS, ...PACE, ...AREAS,
  ...OCCASIONS, ...INCLUDES, ...BUDGET_BASIS, ...CHANNELS, ...CATEGORIES, ...CATEGORIES.flatMap((c) => c.items),
];

const BY_ID = new Map(ALL.map((item) => [item.id, item]));

export function textOf(id: string, lang: Lng): string {
  const item = BY_ID.get(id);
  return item ? item[lang] : id;
}
