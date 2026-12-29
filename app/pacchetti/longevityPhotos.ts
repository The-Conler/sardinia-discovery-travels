export type LongevityPhoto = {
  filename: string;
  width: number;
  height: number;
  role: "hero" | "card_thumb" | "itinerary" | "gallery";
  alt_en: string;
  alt_it: string;
  description_en: string;
  description_it: string;
};

export const LONGEVITY_PHOTO_BASE = "/images/packages/longevity-in-sardinia";
export const LONGEVITY_LIVE_BASE = "https://the-conler.github.io/sardinia-discovery-travels/images/packages/longevity-in-sardinia";

export const LONGEVITY_PAGE_SEO = {
  "en": {
    "title": "Longevity in Sardinia: Blue Zone Experience in Ogliastra | Sardinia Discovery Travels",
    "meta_description": "Discover the Sardinian Blue Zone in Villagrande Strisaili and Ogliastra. Stay at a peaceful mountain retreat in the Santa Barbara forest with guided walks, herbal workshops, shepherd cheesemaking, handmade pasta, wood-fired bread, and canto a tenore.",
    "og_title": "Longevity in Sardinia: A Journey into the Heart of the Blue Zone",
    "og_description": "A 4, 5, or 7-day immersive Blue Zone retreat in Ogliastra combining nature walks, medicinal herbs, local artisans, shepherd traditions, and authentic Sardinian cuisine.",
    "og_image": "sardinia-blue-zone-ancient-olive-oak-grove-walk.webp"
  },
  "it": {
    "title": "Longevità in Sardegna: Esperienza nella Blue Zone in Ogliastra | Sardinia Discovery Travels",
    "meta_description": "Scopri la Blue Zone sarda a Villagrande Strisaili e in Ogliastra. Soggiorna in un tranquillo rifugio di montagna nella foresta di Santa Barbara tra camminate, erbe officinali, caseificazione pastorale, pasta fatta a mano, pane nel forno a legna e canto a tenore.",
    "og_title": "Longevità in Sardegna: Un Viaggio nel Cuore della Blue Zone",
    "og_description": "Un percorso immersivo di 4, 5 o 7 giorni nella Blue Zone in Ogliastra tra natura, erbe aromatiche, artigiani locali, tradizioni pastorali e cucina autentica sarda.",
    "og_image": "sardinia-blue-zone-ancient-olive-oak-grove-walk.webp"
  }
} as const;

export const LONGEVITY_PHOTOS: LongevityPhoto[] = [
  {
    "filename": "sardinia-blue-zone-folk-costume-wine-bread-welcome.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sardinian elders in traditional folk costume pouring local red wine and sharing bread with travelers outdoors",
    "alt_it": "Anziani sardi in abito tradizionale versano vino rosso locale e condividono pane con i viaggiatori all'aperto",
    "description_en": "A warm Blue Zone welcome in Ogliastra, where local hosts in embroidered Sardinian folk attire pour Cannonau wine and offer artisan bread to guests in a sunlit courtyard.",
    "description_it": "Un caloroso benvenuto nella Blue Zone in Ogliastra, dove gli abitanti in abito tradizionale sardo versano vino locale e offrono pane artigianale agli ospiti in un cortile soleggiato."
  },
  {
    "filename": "sardinian-traditional-panada-savory-pie-ogliastra.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Freshly baked traditional Sardinian panada savory pie with crimped crust, potatoes, and slow-cooked meat",
    "alt_it": "Tradizionale panada sarda appena sfornata con bordo intrecciato, patate e carne a cottura lenta",
    "description_en": "Hands serving a golden, hand-crimped Sardinian panada filled with tender potatoes and seasoned meat, a classic dish of rural island hospitality.",
    "description_it": "Mani che servono una panada sarda dorata e chiusa a mano, farcita con patate e carne speziata, simbolo della cucina rurale dell'isola."
  },
  {
    "filename": "sardinia-nuragic-village-forest-trail-sign-hiker.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Wooden trail sign pointing to a Nuragic village along a shaded Sardinian oak forest path with a hiker",
    "alt_it": "Segnale in legno verso un villaggio nuragico lungo un sentiero ombreggiato tra le querce con un escursionista",
    "description_en": "A traveler walking past dry-stone walls and an orange Villaggio Nuragico trail marker through dappled Mediterranean woodland in Sardinia.",
    "description_it": "Un viaggiatore cammina oltre i muretti a secco e il cartello del Villaggio Nuragico lungo un sentiero ombreggiato nella macchia mediterranea sarda."
  },
  {
    "filename": "sardinia-traditional-stone-shepherd-hut-pinnettu.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Traditional dry-stone Sardinian shepherd hut pinnettu with conical wooden roof framed by green trees",
    "alt_it": "Tradizionale pinnettu sardo in pietra a secco con tetto conico in legno incorniciato dagli alberi",
    "description_en": "An authentic Sardinian pinnettu shepherd shelter built with dry stone and weathered branches beneath a clear mountain sky.",
    "description_it": "Un autentico pinnettu pastorale sardo costruito in pietra a secco e rami intrecciati sotto il cielo limpido di montagna."
  },
  {
    "filename": "sardinia-blue-zone-ancient-olive-oak-grove-walk.webp",
    "width": 1920,
    "height": 1281,
    "role": "hero",
    "alt_en": "Small group of travelers walking beneath towering ancient trees in a sunlit Sardinian Blue Zone grove",
    "alt_it": "Piccolo gruppo di viaggiatori in cammino sotto alberi secolari in un bosco soleggiato della Blue Zone sarda",
    "description_en": "Guided natural movement through a centuries-old Sardinian grove, where sunlight filters through gnarled branches and quiet mountain paths embody the Blue Zone rhythm of life.",
    "description_it": "Camminata guidata tra alberi secolari in Sardegna, dove la luce filtra tra i rami nodosi lungo sentieri tranquilli che raccontano il ritmo della Blue Zone."
  },
  {
    "filename": "sardinia-artisan-baking-flatbread-white-wood-oven.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian baker sliding thin round flatbread into a glowing traditional whitewashed wood-fired oven",
    "alt_it": "Panificatrice sarda inforna sottili sfoglie di pane tradizionale in un forno a legna bianco acceso",
    "description_en": "Using a wooden peel beside stacks of crisp flatbread, a local baker tends the roaring flames of a sculpted traditional Sardinian hearth.",
    "description_it": "Con la pala di legno accanto alle sfoglie di pane appena preparate, una panificatrice locale cura la cottura nel tradizionale forno a legna sardo."
  },
  {
    "filename": "sardinia-rural-kitchen-women-cooking-workshop.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Local Sardinian cook and a guest in aprons preparing traditional dishes together in a rustic kitchen",
    "alt_it": "Cuoca sarda e un'ospite con il grembiule preparano insieme piatti tradizionali in una cucina rustica",
    "description_en": "Two women sharing stories and culinary techniques over pans and fresh ingredients during an intimate Sardinian cooking session.",
    "description_it": "Due donne condividono racconti e gesti culinari tra pentole e ingredienti locali durante un laboratorio di cucina sarda."
  },
  {
    "filename": "sardinian-rustic-bread-soup-copper-pot-wood-board.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Traditional Sardinian rustic baked dish on a wooden carving board beside a hammered copper pot",
    "alt_it": "Piatto rustico tradizionale sardo su tagliere di legno accanto a una pentola di rame battuto",
    "description_en": "Hearty shepherd-style Sardinian fare served straight from a vintage copper pot onto a wooden board for communal tasting.",
    "description_it": "Cucina pastorale sarda servita da una pentola di rame battuto su un tagliere di legno per una degustazione conviviale."
  },
  {
    "filename": "sardinian-fresh-curd-soup-bowl-traditional-cuisine.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Close-up of a ceramic bowl filled with warm Sardinian broth and fresh sheep ricotta curds",
    "alt_it": "Primo piano di una ciotola in ceramica con brodo caldo sardo e cagliata fresca di pecora",
    "description_en": "Simple, nourishing Blue Zone ingredients: a comforting bowl of rustic Sardinian soup topped with fresh artisanal sheep cheese.",
    "description_it": "Ingredienti semplici e genuini della Blue Zone: una ciotola di zuppa rustica sarda arricchita con formaggio fresco di pecora."
  },
  {
    "filename": "sardinia-shepherd-cheesemaking-demonstration-stone-hut.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Sardinian shepherd demonstrating traditional sheep cheesemaking in a stone room watched by travelers",
    "alt_it": "Pastore sardo mostra la lavorazione tradizionale del formaggio di pecora in una stanza in pietra davanti ai viaggiatori",
    "description_en": "Inside a sunlit whitewashed stone room, travelers gather around a local shepherd as he works warm sheep milk in metal vats.",
    "description_it": "In un ambiente rustico in pietra imbiancata, i viaggiatori osservano un pastore locale mentre lavora il latte di pecora nelle caldaie."
  },
  {
    "filename": "sardinia-mountain-stone-retreat-oaks-blue-sky.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Rustic stone mountain refuge and dry-stone wall surrounded by ancient Sardinian oaks under a blue sky",
    "alt_it": "Rifugio rustico in pietra e muretto a secco circondati da querce secolari sarde sotto il cielo azzurro",
    "description_en": "A peaceful stone pastoral retreat tucked beneath mature oak foliage in the Sardinian highlands, surrounded by crisp mountain air.",
    "description_it": "Un rifugio pastorale in pietra immerso tra le querce secolari delle montagne sarde, avvolto nella quiete della natura."
  },
  {
    "filename": "sardinia-artisan-cheesemaking-metal-vats-tools.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Traditional metal milk cauldron and wooden curd press resting on stone floors in a Sardinian dairy",
    "alt_it": "Tradizionale caldaia in metallo per il latte e attrezzi in legno su pavimento in pietra in un caseificio pastorale sardo",
    "description_en": "Time-honored pastoral cheesemaking equipment set over a rustic burner, ready for small-batch pecorino production.",
    "description_it": "Strumenti tradizionali della caseificazione pastorale pronti per la lavorazione artigianale del pecorino sardo."
  },
  {
    "filename": "sardinian-handmade-culurgiones-tomato-sauce-plate.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Platter of handmade Sardinian culurgiones pasta dressed in rich tomato sauce being served with a spoon",
    "alt_it": "Piatto di culurgiones sardi fatti a mano conditi con sugo di pomodoro serviti a tavola",
    "description_en": "Plump, hand-sealed Ogliastra culurgiones coated in slow-simmered tomato sauce, served family-style during a longevity feast.",
    "description_it": "Culurgiones dell'Ogliastra chiusi a mano e conditi con sugo di pomodoro a cottura lenta, serviti in modo conviviale."
  },
  {
    "filename": "sardinian-bread-baker-woman-portrait-hearth.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Smiling Sardinian woman in traditional black headscarf seated beside wooden baking peels and brick oven",
    "alt_it": "Donna sarda sorridente con fazzoletto nero tradizionale seduta accanto alle pale di legno e al forno a mattoni",
    "description_en": "A warm portrait of a Sardinian master baker resting beside her hearth and wooden peels, custodian of generations of bread-making knowledge.",
    "description_it": "Ritratto caloroso di una maestra panificatrice sarda accanto al forno e alle pale in legno, custode di saperi tramandati da generazioni."
  },
  {
    "filename": "sardinia-canto-a-tenore-singers-folk-costume-night.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sardinian canto a tenore vocal quartet in red and black traditional costumes singing in a circle at night",
    "alt_it": "Quartetto sardo di canto a tenore in abiti tradizionali rossi e neri che canta in cerchio di notte",
    "description_en": "Under the evening canopy of trees, four singers in embroidered Sardinian attire stand shoulder to shoulder performing UNESCO-recognized canto a tenore.",
    "description_it": "Sotto gli alberi di sera, quattro cantori in abito tradizionale sardo ricamato si riuniscono in cerchio per eseguire il canto a tenore."
  },
  {
    "filename": "sardinian-woman-tending-wood-fired-brick-bread-oven.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sardinian woman in traditional dark attire using a wooden peel to tend a glowing wood-fired brick oven",
    "alt_it": "Donna sarda in abito tradizionale scuro usa una pala di legno davanti al forno a legna in mattoni acceso",
    "description_en": "Baking traditional pane pistoccu and carasau in an ancient brick wood-fired oven, guided by the steady glow of embers.",
    "description_it": "Cottura del pane tradizionale nel forno a legna in mattoni, guidata dal calore vivo delle braci."
  },
  {
    "filename": "sardinia-shepherd-pressing-fresh-pecorino-cheese-mold.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sardinian shepherd pressing fresh sheep milk curd into a round cheese mold as travelers watch closely",
    "alt_it": "Pastore sardo pressa la cagliata fresca di pecora nella forma per il formaggio sotto lo sguardo dei viaggiatori",
    "description_en": "Hands-on pastoral heritage: a local shepherd shapes a fresh wheel of pecorino while guests learn how highland grazing shapes Blue Zone nutrition.",
    "description_it": "Tradizione pastorale dal vivo: un pastore locale modella una forma di pecorino fresco mentre gli ospiti scoprono il legame tra pascolo e longevità."
  },
  {
    "filename": "sardinia-shepherd-stirring-milk-cauldron-cheesemaking.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian shepherd leaning over a steaming metal cauldron to gather warm curds by hand",
    "alt_it": "Pastore sardo chino sulla caldaia fumante raccoglie a mano la cagliata calda di pecora",
    "description_en": "Immersed in the craft of artisanal cheesemaking, a shepherd works the warm milk by hand inside an open-air mountain pavilion.",
    "description_it": "Immerso nell'arte casearia artigianale, un pastore lavora il latte caldo a mano in un padiglione aperto di montagna."
  },
  {
    "filename": "sardinia-traditional-circle-dance-ballu-tundu-garden.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Travelers and locals in traditional Sardinian folk dress holding hands for a circle dance on a sunlit lawn",
    "alt_it": "Viaggiatori e abitanti in abito tradizionale sardo si tengono per mano nel ballo tondo su un prato soleggiato",
    "description_en": "Joyful Blue Zone conviviality as Sardinian folk dancers invite visitors into a traditional ballu tundu circle dance in the garden.",
    "description_it": "Gioiosa convivialità della Blue Zone mentre i ballerini in costume sardo coinvolgono gli ospiti in un ballu tundu nel giardino."
  },
  {
    "filename": "sardinian-artisan-stretching-fine-su-filindeu-pasta.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian pasta maker wearing an apron stretching gossamer threads of traditional pasta onto a round woven tray",
    "alt_it": "Pastaia sarda con grembiule stende fili sottilissimi di pasta tradizionale su un vassoio rotondo intrecciato",
    "description_en": "Precision and patience in every gesture as a local artisan lays delicate hand-pulled pasta strands across a circular reed frame.",
    "description_it": "Precisione e pazienza in ogni gesto mentre un'artigiana locale distende sottili fili di pasta lavorata a mano su un telaio rotondo intrecciato."
  },
  {
    "filename": "sardinia-travelers-tasting-aged-pecorino-cheese-table.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Travelers gathered around a rustic table slicing and tasting a whole wheel of aged Sardinian pecorino cheese",
    "alt_it": "Viaggiatori riuniti attorno a un tavolo rustico assaggiano una forma intera di formaggio pecorino sardo stagionato",
    "description_en": "Curious travelers lean in to taste creamy local sheep cheese cut straight from the wheel during a village food encounter.",
    "description_it": "Viaggiatori riuniti attorno al tavolo per degustare il formaggio di pecora locale tagliato direttamente dalla forma durante un incontro in paese."
  },
  {
    "filename": "sardinia-artisan-courtyard-ceramics-colorful-terrace.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sunlit whitewashed Sardinian courtyard with handcrafted ceramic masks, blue wooden doors, and cushioned seating",
    "alt_it": "Cortile sardo imbiancato a calce con ceramiche artigianali, porte blu e sedute con cuscini colorati",
    "description_en": "A vibrant open-air lounge decorated with Sardinian ceramic artworks and warm textiles, ideal for afternoon tea and conversation.",
    "description_it": "Un salotto all'aperto vivace decorato con opere in ceramica sarda e tessuti caldi, perfetto per il relax e la conversazione."
  },
  {
    "filename": "sardinia-rolling-bread-dough-wooden-board-workshop.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Close-up of hands rolling out round Sardinian flatbread dough with a wooden pin on a floured table",
    "alt_it": "Primo piano di mani che stendono con il mattarello un disco di pasta per il pane sardo su una tavola infarinata",
    "description_en": "Participants learn the tactile rhythm of rolling semolina dough by hand during an authentic Sardinian bread-making workshop.",
    "description_it": "I partecipanti imparano il gesto lento di stendere l'impasto di semola a mano durante un laboratorio di panificazione sarda."
  },
  {
    "filename": "sardinia-village-courtyard-folk-group-storytelling.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Local storyteller speaking to travelers in a leafy courtyard alongside members of a Sardinian folk group",
    "alt_it": "Narratore locale parla ai viaggiatori in un cortile alberato accanto ai membri di un gruppo folk sardo",
    "description_en": "An engaging cultural introduction in a shaded village garden, connecting visitors with Sardinian elders and community traditions.",
    "description_it": "Un racconto culturale coinvolgente in un giardino ombreggiato del paese, per avvicinare i visitatori agli anziani e alle tradizioni della comunità."
  },
  {
    "filename": "sardinian-pasta-maker-pulling-handmade-dough-strands.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian artisan pulling long silky strands of handmade semolina pasta dough in natural daylight",
    "alt_it": "Artigiana sarda tira lunghi fili elastici di pasta di semola fatta a mano alla luce naturale",
    "description_en": "Mastery of ancient Sardinian pasta craft, gently stretching hydrated semolina dough between both hands into uniform threads.",
    "description_it": "Maestria dell'antica arte della pasta sarda, con l'impasto di semola tirato delicatamente a mano in fili sottili e regolari."
  },
  {
    "filename": "sardinia-folk-group-traditional-dress-village-garden.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Line of Sardinian folk dancers in traditional village costumes gathered under trees beside outdoor dining tables",
    "alt_it": "Gruppo folk sardo in abiti tradizionali schierato sotto gli alberi accanto ai tavoli apparecchiati nel giardino",
    "description_en": "Community celebration in a historic Sardinian courtyard, where generations gather in ceremonial dress to share music and hospitality.",
    "description_it": "Festa di comunità in un cortile storico sardo, dove diverse generazioni in abito cerimoniale condividono musica e ospitalità."
  },
  {
    "filename": "sardinia-aerial-view-courtyard-folk-dance-celebration.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Overhead view of a sunlit Sardinian garden courtyard with locals in traditional dress dancing around a table",
    "alt_it": "Vista dall'alto di un cortile giardino sardo soleggiato con abitanti in abito tradizionale riuniti in festa",
    "description_en": "Seen from above through blooming greenery, a lively courtyard gathering captures the warmth and social bonds of Sardinia's Blue Zone.",
    "description_it": "Ripresa dall'alto tra il verde fiorito, una riunione di paese nel cortile racconta il calore e i legami sociali della Blue Zone sarda."
  },
  {
    "filename": "sardinia-artisan-hands-traditional-wooden-loom-weaving.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Close-up of a Sardinian weaver's hands trimming warp threads on a traditional wooden handloom",
    "alt_it": "Primo piano delle mani di una tessitrice sarda al lavoro sui fili di un telaio tradizionale in legno",
    "description_en": "Detailed craftwork on an antique wooden loom, preserving centuries-old Sardinian textile motifs through mindful handwork.",
    "description_it": "Lavorazione minuziosa su un antico telaio in legno, che custodisce i motivi tessili sardi attraverso gesti lenti e precisi."
  },
  {
    "filename": "sardinia-evening-dinner-traditional-pastries-wine-host.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Host presenting a wooden tray of traditional Sardinian pastries to guests at a candlelit dinner table with wine",
    "alt_it": "Ospite presenta un vassoio in legno di dolci tradizionali sardi a tavola durante una cena serale con vino",
    "description_en": "An intimate evening tasting at the mountain retreat, pairing handcrafted Sardinian sweets with local wine and stories of the region.",
    "description_it": "Una degustazione serale intima al rifugio di montagna, dove i dolci artigianali sardi incontrano il vino locale e i racconti del territorio."
  },
  {
    "filename": "sardinia-mountain-retreat-stone-garden-convivial-dining.webp",
    "width": 1920,
    "height": 1281,
    "role": "card_thumb",
    "alt_en": "Travelers dining outdoors at wooden tables in a lush garden beside a vine-covered stone Sardinian retreat and well",
    "alt_it": "Viaggiatori pranzano all'aperto tra tavoli in legno nel giardino verde accanto a una dimora sarda in pietra con pozzo",
    "description_en": "Convivial al fresco dining in the tranquil garden of a stone Sardinian mountain retreat, surrounded by climbing vines, flowers, and ancient trees.",
    "description_it": "Pranzo conviviale all'aperto nel giardino tranquillo di una dimora sarda in pietra, circondato da piante rampicanti, fiori e alberi secolari."
  },
  {
    "filename": "sardinia-roast-meat-platter-carasau-bread-family-table.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Wooden platter of traditional Sardinian roasted meat passed across a table set with crisp carasau bread",
    "alt_it": "Vassoio in legno con arrosto tradizionale sardo passato a tavola tra pane carasau e piatti conviviali",
    "description_en": "Sharing slow-roasted Sardinian specialties and crisp flatbread around a lively communal table with local hosts.",
    "description_it": "Condivisione di specialità sarde arrostite lentamente e pane croccante attorno a una tavola conviviale con gli ospiti locali."
  },
  {
    "filename": "sardinia-musician-playing-traditional-launeddas-pipes.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Close-up of a Sardinian musician in traditional white shirt and vest playing ancient triple-reed launeddas pipes",
    "alt_it": "Primo piano di un musicista sardo in camicia bianca e gilet tradizionale mentre suona le antiche launeddas",
    "description_en": "The hypnotic circular-breathing melodies of the launeddas, Sardinia's three-thousand-year-old wind instrument, performed live in a sunlit garden.",
    "description_it": "Le melodie ipnotiche a respirazione circolare delle launeddas, antico strumento a fiato sardo, eseguite dal vivo in un giardino soleggiato."
  },
  {
    "filename": "sardinia-hand-dusting-flour-artisan-bread-dough-sunlight.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Baker's hand dusting fine semolina flour onto a round loaf of handmade Sardinian bread dough in warm sunlight",
    "alt_it": "Mano di un panificatore spolvera farina di semola su una pagnotta di impasto artigianale sardo illuminata dal sole",
    "description_en": "Golden daylight catches falling grains of flour over freshly kneaded bread dough during a traditional Ogliastra baking session.",
    "description_it": "La luce dorata illumina la farina che cade sull'impasto appena lavorato durante un laboratorio tradizionale di panificazione in Ogliastra."
  },
  {
    "filename": "sardinia-close-up-hands-stretching-handmade-pasta-threads.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Close-up of experienced hands stretching long thin strands of traditional Sardinian pasta dough",
    "alt_it": "Primo piano di mani esperte che tirano lunghi fili sottili di pasta tradizionale sarda",
    "description_en": "A poetic close-up of generational skill, transforming simple semolina and water into delicate handmade Sardinian pasta.",
    "description_it": "Un primo piano poetico sulla maestria tramandata di generazione in generazione, che trasforma semola e acqua in pasta artigianale."
  },
  {
    "filename": "sardinian-woman-weaving-antique-wooden-handloom-workshop.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Sardinian craftswoman weaving white woven fabric on an antique wooden handloom in a sunlit studio",
    "alt_it": "Artigiana sarda tesse un tessuto bianco su un antico telaio manuale in legno in una bottega luminosa",
    "description_en": "Inside a quiet artisan workshop, a weaver works a traditional wooden loom, keeping Sardinia's tactile textile heritage alive.",
    "description_it": "In una bottega silenziosa, una tessitrice lavora a un antico telaio in legno mantenendo viva la tradizione tessile della Sardegna."
  },
  {
    "filename": "sardinia-outdoor-pasta-making-workshop-travelers-watching.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Two women kneading pasta dough at a rustic wooden table on a covered terrace while travelers watch",
    "alt_it": "Due donne impastano la pasta su un tavolo rustico sotto una veranda mentre i viaggiatori osservano",
    "description_en": "An open-air culinary demonstration under a shaded porch, where guests learn traditional Sardinian dough-making techniques up close.",
    "description_it": "Una dimostrazione culinaria sotto una veranda ombreggiata, dove gli ospiti scoprono da vicino le tecniche di impasto sarde."
  },
  {
    "filename": "sardinia-travelers-seated-stone-enclosure-olive-grove-talk.webp",
    "width": 1920,
    "height": 1281,
    "role": "itinerary",
    "alt_en": "Group of travelers seated along a circular dry-stone wall under olive trees listening to a local Sardinian guide",
    "alt_it": "Gruppo di viaggiatori seduti lungo un recinto circolare in pietra a secco sotto gli ulivi ascolta una guida sarda",
    "description_en": "An open-air talk on Sardinian history, archaeology, and longevity inside an ancient dry-stone circle surrounded by sun-drenched olive trees.",
    "description_it": "Un incontro all'aperto su storia, archeologia e longevità dentro un antico recinto in pietra a secco circondato dagli ulivi."
  },
  {
    "filename": "sardinia-aromatic-herbs-garden-sign-sortu-trail.webp",
    "width": 934,
    "height": 1400,
    "role": "itinerary",
    "alt_en": "Hand-painted wooden garden sign reading S'Ortu aromatic herbs trail surrounded by lush Mediterranean greenery",
    "alt_it": "Cartello in legno dipinto a mano S'Ortu percorso delle erbe aromatiche immerso nel verde mediterraneo",
    "description_en": "The entrance to the aromatic and medicinal herbs garden path, where travelers discover wild Sardinian plants used in teas and longevity traditions.",
    "description_it": "L'ingresso del percorso delle erbe aromatiche e officinali, dove i viaggiatori scoprono le piante sarde usate per tisane e rimedi tradizionali."
  },
  {
    "filename": "sardinia-traditional-hearth-fire-skewered-roast-cooking.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Traditional Sardinian skewered meat roasting slowly beside bright open wood flames in a rustic fireplace",
    "alt_it": "Spiedi tradizionali sardi arrostiti lentamente accanto alle fiamme vive del camino a legna",
    "description_en": "Slow wood-fire roasting in a stone hearth, infusing traditional Sardinian festive dishes with aromatic Mediterranean woodsmoke.",
    "description_it": "Cottura lenta sul fuoco di legna in un camino rustico, che dona ai piatti della festa sarda il profumo della macchia mediterranea."
  },
  {
    "filename": "sardinia-serving-traditional-pasta-painted-ceramic-plates.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Hands ladling tomato sauce onto handmade Sardinian pasta on brightly painted ceramic plates",
    "alt_it": "Mani che versano il sugo di pomodoro sulla pasta artigianale sarda servita in piatti di ceramica dipinta",
    "description_en": "Plating warm handmade pasta and grated pecorino onto colorful Sardinian ceramics during a home-cooked Blue Zone lunch.",
    "description_it": "Impiattamento di pasta fatta a mano con sugo e pecorino grattugiato su ceramiche colorate durante un pranzo casalingo nella Blue Zone."
  },
  {
    "filename": "sardinia-host-guest-holding-traditional-spit-roast-archway.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Smiling Sardinian host and guest holding a traditional skewered roast together beneath a rustic stone archway",
    "alt_it": "Ospite sardo e viaggiatrice sorridenti mostrano insieme uno spiedo tradizionale sotto un arco in pietra",
    "description_en": "Genuine camaraderie between locals and travelers as they prepare a traditional Sardinian feast together.",
    "description_it": "Autentica complicità tra abitanti del luogo e viaggiatori durante la preparazione di un pranzo tradizionale sardo."
  },
  {
    "filename": "sardinian-elder-woman-pasta-making-smile-terrace.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Smiling Sardinian elder woman in a striped sweater and apron working handmade pasta on a woven tray outdoors",
    "alt_it": "Anziana artigiana sarda sorridente in maglione a righe e grembiule lavora la pasta fatta a mano all'aperto",
    "description_en": "Warmth and pride shine in the smile of a Sardinian elder sharing her lifelong pasta-making craft on a sunny village terrace.",
    "description_it": "Calore e orgoglio nel sorriso di un'anziana sarda che condivide la sua arte della pasta su una terrazza soleggiata del paese."
  },
  {
    "filename": "sardinia-two-generations-baking-bread-wood-oven.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Two Sardinian women shaping dough and baking puffed round bread inside a traditional wood-fired brick oven",
    "alt_it": "Due donne sarde modellano la sfoglia e cuociono il pane gonfio nel tradizionale forno a legna in mattoni",
    "description_en": "Generations working in harmony at the bakery hearth, pulling freshly puffed Sardinian bread straight from the wood-fired oven.",
    "description_it": "Due generazioni lavorano in armonia davanti al forno a legna, sfornando il pane sardo appena gonfiato dal calore."
  },
  {
    "filename": "sardinia-rustic-wood-stone-dining-room-fireplace.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Cozy Sardinian rustic dining room with exposed timber rafters, stone fireplace, and traditional woven baskets",
    "alt_it": "Accogliente sala da pranzo rustica sarda con travi in legno, camino in pietra e cesti intrecciati tradizionali",
    "description_en": "An atmospheric timber-and-stone mountain lodge interior adorned with Sardinian folk crafts and set for a traditional meal.",
    "description_it": "Un interno di montagna in legno e pietra decorato con oggetti dell'artigianato sardo e apparecchiato per un pranzo tradizionale."
  },
  {
    "filename": "sardinia-artisan-holding-hanging-cured-sardinian-delicacy.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Local Sardinian cook holding up a pair of traditional tied artisanal cured specialties in a rustic kitchen",
    "alt_it": "Cuoco sardo mostra due specialità artigianali stagionate legate a mano in una cucina rustica",
    "description_en": "Behind the scenes in a Sardinian country kitchen, showcasing time-honored cured pastoral ingredients.",
    "description_it": "Dietro le quinte di una cucina rurale sarda, alla scoperta degli ingredienti pastorali lavorati secondo antiche usanze."
  },
  {
    "filename": "sardinian-golden-baked-pardulas-ricotta-pastries-close-up.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Close-up of freshly baked golden Sardinian pardulas ricotta and saffron pastries arranged on a tray",
    "alt_it": "Primo piano di pardulas sarde dorate alla ricotta e zafferano appena sfornate disposte su un vassoio",
    "description_en": "Delicate crimped pastry cups filled with fragrant sheep ricotta and saffron, a beloved sweet of Sardinian hospitality.",
    "description_it": "Dolci tradizionali sardi dalla sfoglia dorata e ripieno profumato di ricotta di pecora e zafferano, simbolo di festa."
  },
  {
    "filename": "sardinia-hands-on-cooking-lesson-country-kitchen.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Local Sardinian chef guiding a traveler through traditional dish preparation in a cozy country kitchen",
    "alt_it": "Cuoca sarda guida una viaggiatrice nella preparazione di piatti tipici in un'accogliente cucina di campagna",
    "description_en": "Intimate hands-on cooking where travelers learn family recipes and seasonal Blue Zone culinary secrets.",
    "description_it": "Lezione di cucina intima e pratica per scoprire ricette di famiglia e segreti gastronomici della Blue Zone."
  },
  {
    "filename": "sardinia-warm-sheep-milk-cauldron-wooden-whisk-dairy.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Close-up of warm sheep milk in a metal cauldron with a traditional split-wood stirring whisk resting on top",
    "alt_it": "Primo piano del latte caldo di pecora nella caldaia con il tradizionale frullino in legno appoggiato sul bordo",
    "description_en": "Fresh highland sheep milk gently heated before curdling, paired with a hand-carved wooden pastoral whisk.",
    "description_it": "Latte fresco di pecora scaldato dolcemente prima della cagliatura, accompagnato dal tradizionale strumento pastorale in legno."
  },
  {
    "filename": "sardinia-rustic-stone-well-wooden-table-forest-retreat.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Rustic dry-stone well with a thatched wooden roof and weathered garden table beneath green Sardinian trees",
    "alt_it": "Pozzo rustico in pietra a secco con copertura in legno e tavolo da giardino immerso tra gli alberi sardi",
    "description_en": "A quiet corner of nature in the Sardinian countryside, where handcrafted stone and timber blend seamlessly into the woodland.",
    "description_it": "Un angolo di pace nella campagna sarda, dove pietra e legno lavorati a mano si fondono con il bosco circostante."
  },
  {
    "filename": "sardinia-bougainvillea-terrace-blue-chairs-mountain-view.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Shaded Sardinian terrace framed by pink bougainvillea and turquoise wooden chairs overlooking sunlit green hills",
    "alt_it": "Terrazza sarda ombreggiata incorniciata da bouganville rosa e sedie in legno turchese con vista sulle colline verdi",
    "description_en": "A serene open-air veranda framed by blooming bougainvillea, inviting travelers to pause and take in the peaceful Sardinian hills.",
    "description_it": "Una veranda tranquilla incorniciata dalla bouganville in fiore, ideale per fermarsi ad ammirare le colline sarde."
  },
  {
    "filename": "sardinia-shepherd-shaping-pecorino-cheese-travelers-pavilion.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian shepherd seated at a metal cauldron pressing fresh cheese into a mold while travelers observe",
    "alt_it": "Pastore sardo seduto accanto alla caldaia pressa il formaggio fresco nella forma mentre i viaggiatori osservano",
    "description_en": "Travelers watch attentively as a local shepherd completes the final pressing of warm pecorino curd during a pastoral encounter.",
    "description_it": "I viaggiatori seguono con attenzione un pastore locale mentre completa la pressatura del pecorino fresco."
  },
  {
    "filename": "sardinian-fregula-tomato-broth-fresh-herbs-close-up.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Close-up of traditional Sardinian toasted fregula pasta simmered in rich tomato broth with fresh chopped parsley",
    "alt_it": "Primo piano di fregula sarda tostata cotta in brodo di pomodoro con prezzemolo fresco tritato",
    "description_en": "Hand-rolled and toasted Sardinian fregula glistening in a fragrant tomato reduction, a staple of Mediterranean longevity cuisine.",
    "description_it": "Fregula sarda lavorata a mano e tostata, avvolta in un sugo profumato di pomodoro ed erbe fresche della cucina mediterranea."
  },
  {
    "filename": "sardinia-traveler-chopping-ingredients-local-kitchen-workshop.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Smiling traveler wearing an apron slicing ingredients on a counter beside local hosts in a Sardinian kitchen",
    "alt_it": "Viaggiatrice sorridente con grembiule taglia ingredienti sul bancone accanto agli ospiti locali in una cucina sarda",
    "description_en": "Joyful collaboration in the kitchen as guests actively join local cooks to prepare a seasonal Sardinian dinner.",
    "description_it": "Collaborazione gioiosa in cucina mentre gli ospiti preparano insieme ai cuochi locali una cena sarda di stagione."
  },
  {
    "filename": "sardinia-travelers-sampling-artisan-sheep-cheese-courtyard.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Group of travelers tasting creamy artisanal Sardinian sheep cheese and rustic bread at an outdoor village table",
    "alt_it": "Gruppo di viaggiatori degusta cremoso formaggio artigianale di pecora sardo e pane rustico a un tavolo all'aperto",
    "description_en": "Sharing authentic rural flavors outdoors, with guests photographing and sampling a freshly opened wheel of local cheese.",
    "description_it": "Degustazione all'aperto di sapori rurali autentici, con gli ospiti intenti ad assaggiare una forma appena aperta di formaggio locale."
  },
  {
    "filename": "sardinia-ancient-nuraghe-stone-tower-olive-tree.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Ancient Bronze Age Sardinian Nuraghe dry-stone tower framed by a gnarled olive tree against a blue sky",
    "alt_it": "Antico nuraghe sardo in pietra a secco dell'età del bronzo incorniciato da un ulivo secolare sotto il cielo blu",
    "description_en": "Sardinia's megalithic heritage stands timelessly among wild olive groves, linking today's Blue Zone villages to thousands of years of island history.",
    "description_it": "Il patrimonio megalitico della Sardegna si erge senza tempo tra gli ulivi, collegando i borghi della Blue Zone a millenni di storia."
  },
  {
    "filename": "sardinia-travelers-exploring-inside-nuragic-stone-chamber.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Small group of travelers smiling and listening to a guide inside an ancient corbelled Nuragic stone chamber",
    "alt_it": "Piccolo gruppo di viaggiatori sorridenti ascolta una guida all'interno di una camera in pietra nuragica",
    "description_en": "Stepping inside the cool, monumental dry-stone vault of a Sardinian Nuraghe for an intimate archaeological discovery.",
    "description_it": "Alla scoperta dell'interno fresco e monumentale di un nuraghe sardo in pietra a secco durante una visita guidata."
  },
  {
    "filename": "sardinia-chef-carving-slow-roasted-pork-rustic-kitchen.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Sardinian cook in a checkered shirt and apron carefully carving traditional slow-roasted pork in a rustic kitchen",
    "alt_it": "Cuoco sardo in camicia a quadri e grembiule taglia con cura il tradizionale arrosto sardo in una cucina rustica",
    "description_en": "Preparing traditional Sardinian roast for a celebratory village dinner, honoring time-honored culinary rituals.",
    "description_it": "Preparazione del tradizionale arrosto sardo per una cena conviviale di festa, nel rispetto dei rituali culinari dell'isola."
  },
  {
    "filename": "sardinia-canto-a-tenore-quartet-singing-under-trees-night.webp",
    "width": 1600,
    "height": 1067,
    "role": "gallery",
    "alt_en": "Four Sardinian canto a tenore singers in traditional embroidered folk vests singing together under ancient trees at night",
    "alt_it": "Quattro cantori sardi di canto a tenore in gilet tradizionali ricamati cantano insieme sotto gli alberi di notte",
    "description_en": "An unforgettable evening beneath the stars as polyphonic Sardinian voices resonate through the quiet mountain night.",
    "description_it": "Una serata indimenticabile sotto le stelle, mentre le voci polifoniche sarde risuonano nella quiete della notte in montagna."
  },
  {
    "filename": "sardinia-artisan-hands-rolling-semolina-pasta-wooden-table.webp",
    "width": 934,
    "height": 1400,
    "role": "gallery",
    "alt_en": "Close-up of weathered artisan hands rolling a rope of fresh semolina pasta dough on a rustic wooden table",
    "alt_it": "Primo piano di mani esperte che arrotolano un cordoncino di pasta fresca di semola su un tavolo rustico in legno",
    "description_en": "Simple, mindful craftsmanship at the heart of Sardinian longevity: experienced hands shaping fresh semolina dough on aged wood.",
    "description_it": "Semplicità e gesti lenti al cuore della longevità sarda: mani esperte modellano l'impasto fresco di semola sul legno antico."
  }
];

export function longevitySrc(filename: string) {
  return `${LONGEVITY_PHOTO_BASE}/${filename}`;
}

export function longevityAltForSrc(src: string | null | undefined, it: boolean) {
  if (!src) return "";
  const file = src.split("?")[0].split("/").pop() ?? "";
  const photo = longevityPhoto(file);
  if (!photo) return "";
  return it ? photo.alt_it : photo.alt_en;
}

export function longevityPhoto(filename: string) {
  return LONGEVITY_PHOTOS.find((photo) => photo.filename === filename);
}

export const LONGEVITY_HERO = LONGEVITY_PHOTOS.find((photo) => photo.role === "hero")!;
export const LONGEVITY_CARD = LONGEVITY_PHOTOS.find((photo) => photo.role === "card_thumb")!;
export const LONGEVITY_ITINERARY = LONGEVITY_PHOTOS.filter((photo) => photo.role === "itinerary");

const DAY_HINTS: { keys: string[]; file: string }[] = [
  { keys: ["welcome", "benvenut", "arriv", "piacere di arrivare"], file: "sardinia-blue-zone-folk-costume-wine-bread-welcome.webp" },
  { keys: ["retreat", "santa barbara", "struttura", "bosco di santa"], file: "sardinia-mountain-stone-retreat-oaks-blue-sky.webp" },
  { keys: ["forest", "bosco", "walk", "cammin", "slow down", "rallent"], file: "sardinia-nuragic-village-forest-trail-sign-hiker.webp" },
  { keys: ["herb", "erbe", "tisane", "wellness ritual", "riti"], file: "sardinia-aromatic-herbs-garden-sign-sortu-trail.webp" },
  { keys: ["shepherd", "pastor", "pecorino", "cheese", "formagg"], file: "sardinia-shepherd-pressing-fresh-pecorino-cheese-mold.webp" },
  { keys: ["culurgion", "pasta", "flavour", "sapor", "hands, earth", "mani, terra"], file: "sardinian-traditional-panada-savory-pie-ogliastra.webp" },
  { keys: ["bread", "pane", "oven", "forn", "pistoccu"], file: "sardinian-woman-tending-wood-fired-brick-bread-oven.webp" },
  { keys: ["canto", "music", "musica", "tenore", "convivial"], file: "sardinia-canto-a-tenore-singers-folk-costume-night.webp" },
  { keys: ["art", "artist", "weav", "tess", "loom"], file: "sardinian-woman-weaving-antique-wooden-handloom-workshop.webp" },
  { keys: ["gennargentu", "trail", "vie dei pastori"], file: "sardinia-travelers-seated-stone-enclosure-olive-grove-talk.webp" },
  { keys: ["dinner", "cena", "farewell", "arrivederci", "saluto", "partenza", "taking time"], file: "sardinia-evening-dinner-traditional-pastries-wine-host.webp" },
  { keys: ["flour", "dough", "impast"], file: "sardinia-hand-dusting-flour-artisan-bread-dough-sunlight.webp" },
  { keys: ["launeddas", "pipes"], file: "sardinia-musician-playing-traditional-launeddas-pipes.webp" },
  { keys: ["ceramic", "courtyard", "cortile"], file: "sardinia-artisan-courtyard-ceramics-colorful-terrace.webp" },
];

export function longevityDayPhoto(title: string, text: string, index: number) {
  const hay = `${title} ${text}`.toLowerCase();
  const hit = DAY_HINTS.find((hint) => hint.keys.some((key) => hay.includes(key)));
  const photo = longevityPhoto(hit?.file ?? "") ?? LONGEVITY_ITINERARY[index % LONGEVITY_ITINERARY.length];
  return photo;
}
