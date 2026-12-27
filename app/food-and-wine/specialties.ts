export type Specialty = {
  image: string;
  type: { en: string; it: string };
  title: string;
  origin: { en: string; it: string };
  text: { en: string; it: string };
};

/** Photo credits stay in source: Wikimedia Commons, CC BY / CC BY-SA / public domain. */
export const SPECIALTIES: Specialty[] = [
  {
    image: "/food-and-wine/specialties/cannonau-di-sardegna.webp",
    type: { en: "Wine", it: "Vino" },
    title: "Cannonau di Sardegna",
    origin: { en: "Barbagia and the island", it: "Barbagia e l’isola" },
    text: {
      en: "Sardinia’s iconic red wine, linked to the island’s Blue Zone longevity. It is shaped by sun-drenched mountain vineyards and rich with dark berries and wild Mediterranean herbs.",
      it: "Il rosso simbolo della Sardegna, legato alla longevità della Blue Zone. Nasce in vigneti di montagna baciati dal sole ed è ricco di frutti scuri ed erbe selvatiche mediterranee.",
    },
  },
  {
    image: "/food-and-wine/specialties/vermentino-di-gallura.webp",
    type: { en: "Wine", it: "Vino" },
    title: "Vermentino di Gallura",
    origin: { en: "Gallura", it: "Gallura" },
    text: {
      en: "Sardinia’s only DOCG white wine, grown on granite hills swept by sea winds in the northeast. It is crisp, with citrus, white blossoms, and coastal minerality.",
      it: "L’unico bianco DOCG della Sardegna, coltivato sulle colline di granito spazzate dal vento di mare nel nord-est. È fresco, con agrumi, fiori bianchi e mineralità costiera.",
    },
  },
  {
    image: "/food-and-wine/specialties/pecorino-sardo.webp",
    type: { en: "Cheese", it: "Formaggio" },
    title: "Pecorino Sardo",
    origin: { en: "Pastoral Sardinia", it: "Sardegna pastorale" },
    text: {
      en: "Ancient sheep’s milk cheese crafted by pastoral families. It ranges from sweet, milky dolce to bold, nutty maturo, aged in mountain cellars.",
      it: "Antico formaggio di latte di pecora, lavorato dalle famiglie pastorali. Va dal dolce, morbido e latteo, al maturo, deciso e nocciolato, affinato in cantine di montagna.",
    },
  },
  {
    image: "/food-and-wine/specialties/culurgiones-dogliastra.webp",
    type: { en: "Pasta", it: "Pasta" },
    title: "Culurgiones d’Ogliastra",
    origin: { en: "Ogliastra", it: "Ogliastra" },
    text: {
      en: "Hand-pleated pasta parcels braided like ears of wheat, filled with potato, aged pecorino, and fresh mint. They are traditionally served with simple tomato sauce or melted butter.",
      it: "Ravioli chiusi a mano, intrecciati come spighe di grano, ripieni di patate, pecorino stagionato e menta fresca. Si servono con un semplice sugo di pomodoro o con burro fuso.",
    },
  },
  {
    image: "/food-and-wine/specialties/malloreddus-alla-campidanese.webp",
    type: { en: "Pasta", it: "Pasta" },
    title: "Malloreddus alla Campidanese",
    origin: { en: "Campidano", it: "Campidano" },
    text: {
      en: "Saffron-scented durum wheat gnocchetti, ridged by hand. They are paired with slow-simmered Sardinian sausage and tomato ragù.",
      it: "Gnocchetti di semola profumati allo zafferano, rigati a mano. Si accompagnano a un ragù di salsiccia sarda e pomodoro cotto a lungo.",
    },
  },
  {
    image: "/food-and-wine/specialties/pane-carasau.webp",
    type: { en: "Bread", it: "Pane" },
    title: "Pane Carasau",
    origin: { en: "Barbagia", it: "Barbagia" },
    text: {
      en: "Paper-thin, twice-baked shepherd’s flatbread, known as music paper bread, made to last months in the mountains. It is served crisp with olive oil and sea salt, or layered as pane frattau.",
      it: "Il pane fino dei pastori, detto carta da musica, cotto due volte e fatto per durare mesi in montagna. Si serve croccante con olio e sale, oppure a strati come pane frattau.",
    },
  },
  {
    image: "/food-and-wine/specialties/porceddu.webp",
    type: { en: "Roast", it: "Arrosto" },
    title: "Porceddu",
    origin: { en: "Island roast", it: "Arrosto dell’isola" },
    text: {
      en: "Slow-roasted suckling pig cooked over oak and olive embers. Wild myrtle branches perfume the meat until the skin turns golden and crackling.",
      it: "Maialino da latte cotto lentamente sulla brace di quercia e olivo. I rami di mirto selvatico profumano la carne finché la pelle diventa dorata e croccante.",
    },
  },
  {
    image: "/food-and-wine/specialties/seadas.webp",
    type: { en: "Dessert", it: "Dolce" },
    title: "Seadas",
    origin: { en: "Honey and pecorino", it: "Miele e pecorino" },
    text: {
      en: "Golden fried semolina pastry filled with warm melted pecorino and lemon zest. It is served piping hot and drizzled with bitter strawberry-tree honey, the corbezzolo.",
      it: "Pasta fritta di semola, dorata, ripiena di pecorino fuso e scorza di limone. Si serve bollente, irrorata di miele amaro di corbezzolo.",
    },
  },
];
