export type Specialty = {
  image: string;
  type: { en: string; it: string };
  title: string;
  origin: { en: string; it: string };
  text: { en: string; it: string };
  story: { en: string; it: string };
  variants: { name: { en: string; it: string }; text: { en: string; it: string } }[];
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
    story: {
      en: "Cannonau is Sardinia’s great red, made from the grape the rest of Italy calls Cannonau and much of the Mediterranean knows as Grenache. In the glass it shows dark cherry, plum, and the dry scent of myrtle and Mediterranean scrub. Families open it with roast meat, aged pecorino, and pane carasau, and it sits close to the island’s long tradition of shared meals.",
      it: "Il Cannonau è il grande rosso della Sardegna, fatto con l’uva che nel resto d’Italia si chiama Cannonau e che nel Mediterraneo molti conoscono come Grenache. Nel calice porta ciliegia scura, prugna e il profumo asciutto di mirto e macchia mediterranea. In famiglia si apre con la carne arrosto, il pecorino stagionato e il pane carasau, e resta vicino alla lunga tradizione dei pasti condivisi.",
    },
    variants: [
      {
        name: { en: "Barbagia and Nuoro", it: "Barbagia e Nuoro" },
        text: {
          en: "Mountain vineyards and old bush vines give fuller, spicier wines. Around Oliena the same grape is still spoken of as Nepente, a historic local name for a structured Cannonau.",
          it: "I vigneti di montagna e le vecchie viti ad alberello danno vini più pieni e speziati. Intorno a Oliena la stessa uva si chiama ancora Nepente, nome storico locale di un Cannonau strutturato.",
        },
      },
      {
        name: { en: "Ogliastra", it: "Ogliastra" },
        text: {
          en: "Where mountain and coast meet, the wines stay structured but show brighter fruit and a fresher lift from the sea air.",
          it: "Dove montagna e costa si incontrano, i vini restano strutturati ma mostrano un frutto più vivo e una freschezza portata dall’aria di mare.",
        },
      },
      {
        name: { en: "Campidano", it: "Campidano" },
        text: {
          en: "On the warmer southern plain the style turns rounder and riper, with softer tannins and generous dark fruit.",
          it: "Nella pianura più calda del sud lo stile diventa più rotondo e maturo, con tannini più morbidi e un frutto scuro generoso.",
        },
      },
      {
        name: { en: "Riserva and younger bottles", it: "Riserva e bottiglie più giovani" },
        text: {
          en: "Cannonau di Sardegna DOC can be a youthful everyday red or a Riserva aged longer in wood, deeper in colour and slower on the palate.",
          it: "Il Cannonau di Sardegna DOC può essere un rosso giovane di tutti i giorni oppure una Riserva affinata più a lungo in legno, più profonda nel colore e più lenta al palato.",
        },
      },
    ],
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
    story: {
      en: "Vermentino di Gallura is the island’s only DOCG white. The vines grow on granite hills in the northeast, cooled by sea wind. The wine is crisp, with lemon peel, white blossom, and a saline finish that belongs to the coast. It is the glass for seafood, bottarga, and a long lunch by the water.",
      it: "Il Vermentino di Gallura è l’unico bianco DOCG dell’isola. Le viti crescono sulle colline di granito del nord-est, rinfrescate dal vento di mare. Il vino è fresco, con scorza di limone, fiori bianchi e un finale salino che appartiene alla costa. È il calice per il pesce, la bottarga e un pranzo lungo vicino all’acqua.",
    },
    variants: [
      {
        name: { en: "Gallura DOCG", it: "Gallura DOCG" },
        text: {
          en: "The strictest rules sit in Gallura. Granite soils and coastal wind give the classic dry, mineral Vermentino, including a Superiore with a little more body.",
          it: "Le regole più severe stanno in Gallura. Suoli di granito e vento costiero danno il Vermentino classico, secco e minerale, compreso un Superiore con un po’ più di corpo.",
        },
      },
      {
        name: { en: "Vermentino di Sardegna DOC", it: "Vermentino di Sardegna DOC" },
        text: {
          en: "Outside Gallura the grape is bottled as Vermentino di Sardegna DOC. These wines are often softer and rounder, grown on warmer plains and inland hills.",
          it: "Fuori dalla Gallura l’uva si imbottiglia come Vermentino di Sardegna DOC. Questi vini sono spesso più morbidi e rotondi, coltivati su pianure più calde e colline interne.",
        },
      },
      {
        name: { en: "Coast and inland", it: "Costa ed entroterra" },
        text: {
          en: "Closer to the sea the wine tastes more saline and citrusy. Further inland it leans floral, with white flowers and a gentler mineral edge.",
          it: "Più vicino al mare il vino sa di sale e di agrumi. Più all’interno diventa floreale, con fiori bianchi e un taglio minerale più gentile.",
        },
      },
    ],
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
    story: {
      en: "Pecorino Sardo is the sheep’s milk cheese of pastoral families, made while the flocks move between winter plains and summer pastures. Young wheels are pale and milky. Longer aging turns the paste firm, golden, and nutty. It is eaten at the table, grated over pasta, or served with honey and bread.",
      it: "Il Pecorino Sardo è il formaggio di latte di pecora delle famiglie pastorali, fatto mentre le greggi passano dalle pianure d’inverno ai pascoli d’estate. Le forme giovani sono chiare e lattee. Una stagionatura più lunga rende la pasta soda, dorata e nocciolata. Si mangia a tavola, si grattugia sulla pasta, oppure si serve con miele e pane.",
    },
    variants: [
      {
        name: { en: "Pecorino Sardo Dolce", it: "Pecorino Sardo Dolce" },
        text: {
          en: "Aged only a short time, dolce is sweet, soft, and milky. It is a table cheese, often cut in thick slices with carasau and a glass of Cannonau.",
          it: "Stagionato poco, il dolce è dolce, morbido e latteo. È un formaggio da tavola, spesso tagliato a fette spesse con il carasau e un bicchiere di Cannonau.",
        },
      },
      {
        name: { en: "Pecorino Sardo Maturo", it: "Pecorino Sardo Maturo" },
        text: {
          en: "After several months the cheese firms up and turns nutty and savoury. Maturo is grated over malloreddus, or eaten with honey at the end of a meal.",
          it: "Dopo alcuni mesi il formaggio si rassoda e diventa nocciolato e sapido. Il maturo si grattugia sui malloreddus, oppure si mangia con il miele a fine pasto.",
        },
      },
      {
        name: { en: "Fiore Sardo DOP", it: "Fiore Sardo DOP" },
        text: {
          en: "Fiore Sardo is a separate traditional cheese, made from raw sheep’s milk and often shaped and aged in mountain rooms. It is firmer, sharper, and sometimes lightly smoked, especially in Barbagia.",
          it: "Il Fiore Sardo è un formaggio tradizionale a sé, fatto con latte crudo di pecora e spesso formato e affinato in stanze di montagna. È più sodo, più deciso e a volte leggermente affumicato, soprattutto in Barbagia.",
        },
      },
    ],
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
    story: {
      en: "Culurgiones are hand-closed pasta parcels, pleated so the seam looks like an ear of wheat. The classic filling is potato, aged pecorino, fresh mint, and a little garlic. They are boiled and served with simple tomato sauce or melted butter and more pecorino. The braid is slow work, usually done at the family table.",
      it: "I culurgiones sono ravioli chiusi a mano, piegati così che la cucitura sembri una spiga di grano. Il ripieno classico è di patate, pecorino stagionato, menta fresca e un poco di aglio. Si lessano e si servono con un sugo semplice di pomodoro oppure con burro fuso e altro pecorino. L’intreccio è un lavoro lento, di solito fatto al tavolo di famiglia.",
    },
    variants: [
      {
        name: { en: "Ogliastra", it: "Ogliastra" },
        text: {
          en: "The Ogliastra culurgione is the reference: potato, pecorino, and mint, closed with the tight wheat-ear braid. Sauce stays simple so the filling stays clear.",
          it: "Il culurgione ogliastrino è il riferimento: patate, pecorino e menta, chiuso con la treccia stretta a spiga. Il sugo resta semplice perché il ripieno si senta bene.",
        },
      },
      {
        name: { en: "Gallura", it: "Gallura" },
        text: {
          en: "In Gallura the parcels are often a little larger, and the filling leans harder on cheese. Some homes finish them with tomato and grated pecorino rather than butter.",
          it: "In Gallura i ravioli sono spesso un po’ più grandi e il ripieno punta di più sul formaggio. In alcune case si condiscono con pomodoro e pecorino grattugiato invece del burro.",
        },
      },
      {
        name: { en: "Barbagia", it: "Barbagia" },
        text: {
          en: "Barbagia versions are heartier. The potato filling may carry more aged pecorino, and the plate is sometimes finished with tomato and local sausage.",
          it: "Le versioni della Barbagia sono più sostanziose. Il ripieno di patate può portare più pecorino stagionato, e il piatto a volte si chiude con pomodoro e salsiccia locale.",
        },
      },
      {
        name: { en: "Campidano", it: "Campidano" },
        text: {
          en: "On the Campidano plain the same idea appears with different herbs and a softer hand on the mint, closer in spirit to other filled pastas of the south.",
          it: "Nella pianura del Campidano la stessa idea compare con erbe diverse e una mano più leggera sulla menta, più vicina nello spirito alle altre paste ripiene del sud.",
        },
      },
    ],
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
    story: {
      en: "Malloreddus are small ridged gnocchetti of durum wheat. The ridges catch sauce. In the Campidano the dough is often scented with saffron, then dressed with a slow ragù of Sardinian sausage and tomato, finished with grated pecorino. They are a Sunday plate, rolled by hand on a ridged board or a cheese grater.",
      it: "I malloreddus sono piccoli gnocchetti rigati di semola. Le righe trattengono il sugo. Nel Campidano l’impasto è spesso profumato allo zafferano, poi condito con un ragù lento di salsiccia sarda e pomodoro, chiuso con pecorino grattugiato. Sono un piatto della domenica, rigati a mano su una tavoletta o su una grattugia.",
    },
    variants: [
      {
        name: { en: "Campidano", it: "Campidano" },
        text: {
          en: "Alla Campidanese means saffron dough and a sausage and tomato ragù. This is the version most visitors meet first, rich and gently spiced.",
          it: "Alla Campidanese vuol dire impasto allo zafferano e ragù di salsiccia e pomodoro. È la versione che molti ospiti incontrano per prima, ricca e appena speziata.",
        },
      },
      {
        name: { en: "Barbagia and Nuoro", it: "Barbagia e Nuoro" },
        text: {
          en: "Inland, the dough is often plain semolina without saffron. The sauce may be tomato and pecorino, or sausage scented with wild fennel.",
          it: "Nell’interno l’impasto è spesso di sola semola, senza zafferano. Il sugo può essere di pomodoro e pecorino, oppure di salsiccia profumata al finocchietto selvatico.",
        },
      },
      {
        name: { en: "Home tables", it: "Tavole di casa" },
        text: {
          en: "Some families serve malloreddus with a simple tomato sauce and a heavy hand of pecorino, especially when sausage is saved for another day.",
          it: "Alcune famiglie servono i malloreddus con un sugo semplice di pomodoro e una mano generosa di pecorino, soprattutto quando la salsiccia si tiene per un altro giorno.",
        },
      },
    ],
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
    story: {
      en: "Pane carasau is the paper-thin bread of Barbagia shepherds, baked twice so it keeps for months in a saddlebag. The sheets shatter like music paper, which is why people call it carta da musica. At the table it is warmed with olive oil and salt, or built into a layered dish.",
      it: "Il pane carasau è il pane sottilissimo dei pastori della Barbagia, cotto due volte così da durare mesi nella bisaccia. Le sfoglie si spezzano come carta da musica, e per questo lo chiamano così. A tavola si scalda con olio e sale, oppure diventa un piatto a strati.",
    },
    variants: [
      {
        name: { en: "Pane carasau", it: "Pane carasau" },
        text: {
          en: "The plain sheet is twice baked, dry, and crisp. Shepherds carried it because it stayed light and lasted through long weeks in the mountains.",
          it: "La sfoglia semplice è cotta due volte, asciutta e croccante. I pastori la portavano perché restava leggera e durava per lunghe settimane in montagna.",
        },
      },
      {
        name: { en: "Pane guttiau", it: "Pane guttiau" },
        text: {
          en: "Guttiau is carasau brushed with olive oil and salt, then toasted again until the sheet is fragrant and blistered.",
          it: "Il guttiau è carasau spennellato con olio e sale, poi di nuovo tostato finché la sfoglia diventa profumata e vescicata.",
        },
      },
      {
        name: { en: "Pane frattau", it: "Pane frattau" },
        text: {
          en: "Frattau softens the sheets in broth or water, then layers them with tomato sauce, grated pecorino, and a poached egg. It is a full plate, not a side.",
          it: "Il frattau ammorbidisce le sfoglie nel brodo o nell’acqua, poi le dispone a strati con sugo di pomodoro, pecorino grattugiato e un uovo in camicia. È un piatto completo, non un contorno.",
        },
      },
    ],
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
    story: {
      en: "Porceddu is a young suckling pig, roasted slowly until the meat stays tender and the skin turns crisp. Oak and olive wood give the fire, and wild myrtle perfumes the roast. It is carved at the table with pane carasau and a glass of Cannonau, often for a feast rather than an ordinary supper.",
      it: "Il porceddu è un maialino da latte, cotto lentamente finché la carne resta tenera e la pelle diventa croccante. Quercia e olivo danno il fuoco, e il mirto selvatico profuma l’arrosto. Si taglia a tavola con pane carasau e un bicchiere di Cannonau, spesso per una festa più che per una cena di tutti i giorni.",
    },
    variants: [
      {
        name: { en: "Open fire", it: "Fuoco aperto" },
        text: {
          en: "The classic roast turns on a spit or rests beside oak and olive embers. The cook bastes the skin and lays myrtle branches over the meat as it finishes.",
          it: "L’arrosto classico gira allo spiedo oppure riposa accanto alla brace di quercia e olivo. Chi cucina unge la pelle e posa rami di mirto sulla carne mentre finisce di cuocere.",
        },
      },
      {
        name: { en: "Barbagia and the interior", it: "Barbagia e interno" },
        text: {
          en: "Inland, wild herbs from the macchia matter as much as the wood. Myrtle, and sometimes other local leaves, mark the scent of the roast.",
          it: "Nell’interno le erbe selvatiche della macchia contano quanto la legna. Il mirto, e a volte altre foglie locali, segnano il profumo dell’arrosto.",
        },
      },
      {
        name: { en: "Wood oven", it: "Forno a legna" },
        text: {
          en: "Some village kitchens finish porceddu in a wood oven when a spit is not set. The skin still needs high heat at the end so it crackles.",
          it: "Alcune cucine di paese finiscono il porceddu nel forno a legna quando lo spiedo non è acceso. La pelle ha comunque bisogno di calore alto alla fine, così diventa croccante.",
        },
      },
    ],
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
    story: {
      en: "Seadas are large fried pastries of semolina dough, filled with warm cheese and lemon zest. They come to the table hot, with honey poured over the top. The classic contrast is salty melted pecorino against bitter strawberry-tree honey, the corbezzolo. They close a meal, or arrive as the sweet after a feast.",
      it: "Le seadas sono grandi dolci fritti di pasta di semola, ripieni di formaggio caldo e scorza di limone. Arrivano in tavola bollenti, con il miele versato sopra. Il contrasto classico è il pecorino fuso e sapido contro il miele amaro di corbezzolo. Chiudono un pasto, oppure arrivano come dolce dopo una festa.",
    },
    variants: [
      {
        name: { en: "Pecorino and corbezzolo", it: "Pecorino e corbezzolo" },
        text: {
          en: "The best known seada is filled with fresh or young pecorino and lemon, then dressed with bitter corbezzolo honey. This is the Barbagia and Ogliastra plate.",
          it: "La seada più conosciuta è ripiena di pecorino fresco o giovane e limone, poi condita con miele amaro di corbezzolo. È il piatto della Barbagia e dell’Ogliastra.",
        },
      },
      {
        name: { en: "Fresh cow’s cheese", it: "Formaggio fresco vaccino" },
        text: {
          en: "In some homes the filling is a milder fresh cow’s cheese instead of pecorino. The pastry stays the same, but the centre is softer and less salty.",
          it: "In alcune case il ripieno è un formaggio fresco vaccino più mite, al posto del pecorino. La pasta resta la stessa, ma il cuore è più morbido e meno sapido.",
        },
      },
      {
        name: { en: "Wildflower honey", it: "Miele millefiori" },
        text: {
          en: "Where corbezzolo honey is scarce, cooks use wildflower or citrus honey. The sweet is rounder, and the bitter edge of the classic plate is softer.",
          it: "Dove il miele di corbezzolo scarseggia, si usa miele millefiori o di agrumi. Il dolce diventa più rotondo, e il taglio amaro del piatto classico si fa più morbido.",
        },
      },
    ],
  },
];
