// SCKRL-921 spike: Austrian receipt-token normalizer and curated alias seed.
// Categorization only. Not wired into parseReceiptText; measured offline first.
import type { ItemCategoryId } from './items';

export const retailChainIds = ['billa', 'hofer', 'lidl', 'spar', 'penny'] as const;
export type RetailChainId = (typeof retailChainIds)[number];

export type NormalizedReceiptToken = {
  readonly chainHint: RetailChainId | null;
  readonly norm: string;
  readonly tokens: readonly string[];
};

// compound: a known alias is the head (last part) of a German compound ("Buttercroissant").
// brand: only a well-known brand identified the category ("Kristallquelle").
export type AliasMatchMethod =
  | 'exact_chain'
  | 'exact'
  | 'token'
  | 'compound'
  | 'fuzzy'
  | 'brand'
  | 'none';

export type AliasMatch = {
  readonly alias: string | null;
  readonly categoryId: ItemCategoryId | null;
  readonly method: AliasMatchMethod;
  readonly score: number;
};

// Longest first so multi-word brands win.
const houseBrandPrefixes: readonly { readonly chain: RetailChainId; readonly prefix: string }[] = [
  { chain: 'hofer', prefix: 'zurueck zum ursprung' },
  { chain: 'lidl', prefix: 'ein gutes stueck heimat' },
  { chain: 'billa', prefix: 'ja natuerlich' },
  { chain: 'billa', prefix: 'billa corso' },
  { chain: 'billa', prefix: 'billa bio' },
  { chain: 'spar', prefix: 'spar natur pur' },
  { chain: 'spar', prefix: 'spar premium' },
  { chain: 'lidl', prefix: 'chef select' },
  { chain: 'spar', prefix: 's budget' },
  { chain: 'billa', prefix: 'clever' },
  { chain: 'billa', prefix: 'billa' },
  { chain: 'spar', prefix: 'spar' },
  { chain: 'hofer', prefix: 'milsani' },
  { chain: 'hofer', prefix: 'choceur' },
  { chain: 'hofer', prefix: 'gut bio' },
  { chain: 'hofer', prefix: 'backbox' },
  { chain: 'lidl', prefix: 'milbona' },
  { chain: 'lidl', prefix: 'pilos' },
  { chain: 'lidl', prefix: 'cien' },
  { chain: 'lidl', prefix: 'solevita' },
  { chain: 'lidl', prefix: 'freeway' },
  { chain: 'lidl', prefix: 'crownfield' },
  { chain: 'penny', prefix: 'echt bio' },
];

// Receipt abbreviations seen on AT till rolls -> expanded token.
const abbreviations: Readonly<Record<string, string>> = {
  vollm: 'vollmilch',
  vm: 'vollmilch',
  hmilch: 'haltbarmilch',
  fettarmm: 'fettarmmilch',
  joghu: 'joghurt',
  jogh: 'joghurt',
  natjog: 'naturjoghurt',
  'schl.obers': 'schlagobers',
  schlobers: 'schlagobers',
  sauerr: 'sauerrahm',
  topf: 'topfen',
  kaes: 'kaese',
  bergk: 'bergkaese',
  emment: 'emmentaler',
  mozz: 'mozzarella',
  sem: 'semmel',
  semm: 'semmel',
  kaiserse: 'kaisersemmel',
  vollkb: 'vollkornbrot',
  toastbr: 'toastbrot',
  hendl: 'huhn',
  haehnbr: 'haehnchenbrust',
  putenbr: 'putenbrust',
  faschiert: 'faschiertes',
  schwkar: 'schweinskarree',
  extrawu: 'extrawurst',
  schink: 'schinken',
  erdaepf: 'erdaepfel',
  kart: 'kartoffel',
  paradeis: 'paradeiser',
  zwieb: 'zwiebel',
  champ: 'champignons',
  mineralw: 'mineralwasser',
  minw: 'mineralwasser',
  orangens: 'orangensaft',
  apfels: 'apfelsaft',
  tk: 'tiefkuehl',
  schoko: 'schokolade',
  schok: 'schokolade',
  spag: 'spaghetti',
  weizenm: 'weizenmehl',
  zuck: 'zucker',
  olivenoe: 'olivenoel',
  sonnenbl: 'sonnenblumenoel',
  // SCKRL-954: further till-roll truncations.
  schlago: 'schlagobers',
  frischk: 'frischkaese',
  teek: 'teekanne',
  voesl: 'voeslauer',
  maisw: 'maiswaffeln',
  reisw: 'reiswaffeln',
  erdb: 'erdbeere',
  himb: 'himbeere',
  vollk: 'vollkorn',
};

// SCKRL-954: chain-internal line codes printed before the product (BILLA "IC", "SRD", "WQ";
// HOFER "ESL" for extended-shelf-life dairy). They carry no product meaning.
const leadingChainCodes = /^(?:(?:ic|srd|wq|esl)\s+)+/;

// SCKRL-954 R3: fruit aliases of the produce seed. Every fruit is also a flavour word, so
// "Birnen Joghurt" is yoghurt and "XYZ Birnen" goes to review, while exact "Birnen" stays produce.
const fruitSeed =
  'aepfel|apfel|bananen|banane|birnen|orangen|mandarinen|zitronen|limetten|trauben|weintrauben|' +
  'erdbeeren|heidelbeeren|himbeeren|kiwi|ananas|mango|melone|wassermelone|nektarinen|pfirsiche|' +
  'marillen|zwetschken|kirschen';

// SCKRL-954: flavour and seasoning words. On receipts they usually follow the product
// ("Joghurt Erdbeer", "Chips Paprika"), so they only decide the category when nothing else does.
const flavourTokens = new Set([
  'erdbeer',
  'erdbeere',
  'himbeer',
  'himbeere',
  'heidelbeer',
  'heidelbeere',
  'kirsch',
  'kirsche',
  'mango',
  'maracuja',
  'vanille',
  'zitrone',
  'zitronen',
  'orange',
  'apfel',
  'banane',
  'pfirsich',
  'marille',
  'kokos',
  'haselnuss',
  'nuss',
  'karamell',
  'honig',
  'natur',
  'chili',
  'paprika',
  'curry',
  'knoblauch',
  'kraeuter',
  'salz',
  'zimt',
  // Herbs and roots that name a tea or seasoning variety ("Teekanne Rosmarin Ingwer").
  'rosmarin',
  'thymian',
  'salbei',
  'ingwer',
  'minze',
  'pfefferminz',
  'kamille',
  'melisse',
  'holunder',
  'hibiskus',
  'zitronengras',
  'kurkuma',
  'fenchel',
  'lavendel',
  // Irregular plurals that suffix stripping cannot reach.
  'nuesse',
  ...fruitSeed.split('|'),
]);

// SCKRL-954 R2/R3: flavour words also appear inflected, both as plurals of a listed stem
// ("Orangen", "Pfirsiche") and as singulars or stems of a listed plural ("Birne", "Erdbeer").
export function isFlavourToken(token: string): boolean {
  if (flavourTokens.has(token)) {
    return true;
  }
  const stripped = ['en', 'n', 'e', 's'].some(
    (suffix) =>
      token.length > suffix.length + 3 &&
      token.endsWith(suffix) &&
      flavourTokens.has(token.slice(0, -suffix.length)),
  );
  return (
    stripped ||
    (token.length >= 4 && ['n', 'en'].some((suffix) => flavourTokens.has(token + suffix)))
  );
}

// SCKRL-954: processing words that move fresh produce to canned/jarred goods. "Passiert" always
// means preserved. "Gehackt"/"geschaelt" only do so for tomatoes, which are sold that way in tins
// and jars; chopped herbs or peeled vegetables are usually fresh. A "frisch" marker always vetoes.
const preservedMarkers = new Set(['passiert', 'passierte']);
const processedMarkers = new Set(['gehackt', 'gehackte', 'geschaelt', 'geschaelte']);
const tomatoAliases = new Set(['paradeiser', 'tomaten', 'cherrytomaten', 'rispenparadeiser']);
const freshMarkers = new Set(['frisch', 'frische', 'frischer', 'fresh']);

// SCKRL-954 R3: products that also name a flavour. Alone they are the product ("Schokolade");
// next to another product word they lose to it ("Schoko Pudding", "Kakao Kekse").
const flavourLikeProducts = new Set(['schokolade', 'kakao']);

// SCKRL-954 R2: brands sold only frozen in Austria act like a "TK" marker.
const frozenBrands = new Set(['iglo']);

// SCKRL-954 R2/R3: a compound head only counts at mid confidence when its modifier is a known word.
// A confection material in front of a fruit or vegetable ("Schokobananen", "Marzipankartoffel")
// describes a sweet shaped like the head, so the line becomes a snack suggestion for review. In
// front of any other product ("Schokojoghurt", "Karamellkaffee") it is only a flavour.
const confectionModifiers = new Set([
  'schoko',
  'schokoladen',
  'marzipan',
  'nougat',
  'karamell',
  'gummi',
  'fondant',
  'praline',
  'lakritz',
  'krokant',
]);

// General German food-compound modifiers (grain, shape, preparation, size); not derived from any
// receipt corpus. Seed aliases, abbreviations and flavour words are accepted as modifiers too.
const compoundModifiers = new Set([
  'vollkorn',
  'mehrkorn',
  'dinkel',
  'roggen',
  'weizen',
  'hafer',
  'kaiser',
  'laugen',
  'bauern',
  'land',
  'haus',
  'hausmacher',
  'rispen',
  'speise',
  'baby',
  'mini',
  'jung',
  'brat',
  'back',
  'grill',
  'rauch',
  'raeucher',
  'frucht',
  'obst',
  'gemuese',
  'mager',
  'voll',
  'halb',
  'sauer',
  'suess',
  'schlag',
  'natur',
  'frisch',
  'tafel',
  'suppen',
]);

// SCKRL-954: widely sold brands whose products sit mostly in one category. Brands never beat an
// explicit product word ("Ricola Instant Tee" is tea). A "strong" brand beats only weak evidence
// such as a flavour-only, compound or fuzzy match ("Teekanne Salbei Thymian" is tea, not a spice);
// the rest are used only when nothing else matched. Curated by hand; no catalogue data.
const brandCategories: Readonly<Record<string, { categoryId: ItemCategoryId; strong: boolean }>> = {
  teekanne: { categoryId: 'drinks', strong: true },
  kristallquelle: { categoryId: 'drinks', strong: true },
  voeslauer: { categoryId: 'drinks', strong: true },
  roemerquelle: { categoryId: 'drinks', strong: true },
  gasteiner: { categoryId: 'drinks', strong: true },
  alpro: { categoryId: 'dairy', strong: true },
  rama: { categoryId: 'dairy', strong: true },
  mowi: { categoryId: 'meat', strong: true },
  knorr: { categoryId: 'pantry', strong: false },
  maggi: { categoryId: 'pantry', strong: false },
  barilla: { categoryId: 'pantry', strong: false },
  kinder: { categoryId: 'snacks', strong: false },
  manner: { categoryId: 'snacks', strong: false },
  haribo: { categoryId: 'snacks', strong: false },
  milka: { categoryId: 'snacks', strong: false },
  "fisherman's friend": { categoryId: 'snacks', strong: true },
  // Ricola also sells instant herbal tea, so it only fills a gap (SCKRL-954 R2, Q1).
  ricola: { categoryId: 'snacks', strong: false },
  iglo: { categoryId: 'frozen', strong: true },
};

// Short abbreviations that collide with real words or prefixes; only expanded when the
// receipt marks them as abbreviations with a trailing dot ("KAR." / "SCHLAG.").
const dottedOnlyAbbreviations: Readonly<Record<string, string>> = {
  kar: 'karotten',
  schlag: 'schlagobers',
};

// Non-item receipt lines (deposit, discounts, totals, payment); never matched.
const nonItemPattern =
  /\b(pfand|leergut|rueckgabe|rabatt|nachlass|aktionsrabatt|gutschein|summe|zwischensumme|gesamt|total|bar|karte|bankomat|rueckgeld|mwst|ust|steuer)\b/;

export function isNonItemLine(raw: string): boolean {
  return nonItemPattern.test(foldGerman(raw));
}

// Tokens that are pure noise on receipts.
const noiseTokens = new Set([
  'stk',
  'st',
  'x',
  'pkg',
  'pkt',
  'aktion',
  'ak',
  'kl',
  'gr',
  'gew',
  'kg',
  'bio',
  'ic',
  'srd',
  'wq',
  'esl',
  'a',
  'b',
  'c',
]);

export function foldGerman(value: string): string {
  return value
    .normalize('NFC')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

export function normalizeReceiptToken(raw: string): NormalizedReceiptToken {
  let value = foldGerman(raw)
    // trailing price and tax class (e.g. "1,99 A", "2.49 €")
    .replace(/\s*(?:eur|€)?\s*-?\d{1,5}[,.]\d{2}\s*(?:eur|€)?\s*[a-d]?\s*$/i, '')
    // multipliers like "2 x" / "2x"
    .replace(/\b\d+\s*x\b/g, ' ')
    // pack sizes, fat %, weight lines
    .replace(/\b\d+(?:[,.]\d+)?\s*(?:kg|g|gr|mg|ml|cl|l|lt|ltr|stk|st|%)(?=\s|$|[^a-z])/g, ' ')
    .replace(/\b\d+(?:[,.]\d+)?\s*(?:kg|g)?\s*\/\s*kg\b/g, ' ')
    // German elision: "Reis-/Maisw." and "Obst- und Gemuesesaft" share the last word's head,
    // which decides the category, so the elided first part is dropped (SCKRL-954).
    .replace(/\b[a-z]+-\s*(?:\/|und\b|&|,)\s*/g, '')
    .replace(/[!*/_()"'+:;,]/g, ' ')
    .replace(/\bh-milch\b/g, 'haltbarmilch')
    .replace(/-/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(leadingChainCodes, '');

  let chainHint: RetailChainId | null = null;

  for (const brand of houseBrandPrefixes) {
    if (value === brand.prefix || value.startsWith(`${brand.prefix} `)) {
      chainHint = brand.chain;
      value = value.slice(brand.prefix.length).trim();
      break;
    }
  }

  const tokens = value
    .split(' ')
    // Split dotted run-ons ("putenbr.filet" -> "putenbr." "filet") unless the whole
    // dotted form is itself a known abbreviation ("schl.obers").
    .flatMap((token) =>
      abbreviations[token.replace(/\.+$/, '')] ? [token] : token.split(/(?<=\.)(?=[a-z])/),
    )
    .map((token) => {
      const bare = token.replace(/\.+$/, '');
      if (bare !== token && dottedOnlyAbbreviations[bare]) {
        return dottedOnlyAbbreviations[bare];
      }
      return abbreviations[bare] ?? bare;
    })
    .filter((token) => token.length > 1 && !noiseTokens.has(token));

  return { chainHint, norm: tokens.join(' '), tokens };
}

type SeedEntry = readonly [alias: string, categoryId: ItemCategoryId, chain?: RetailChainId];

const c = (categoryId: ItemCategoryId, aliases: string): SeedEntry[] =>
  aliases
    .split('|')
    .map((alias) => alias.trim())
    .filter(Boolean)
    .map((alias) => [alias, categoryId] as const);

// Curated Austrian receipt vocabulary (folded). Origin: seed. Synthetic-authored, no catalog data.
export const austrianAliasSeed: readonly SeedEntry[] = [
  ...c(
    'dairy',
    'milch|vollmilch|haltbarmilch|fettarmmilch|leichtmilch|heumilch|bergbauernmilch|frischmilch|laktosefrei milch|' +
      'joghurt|naturjoghurt|fruchtjoghurt|griechisch joghurt|skyr|kefir|buttermilch|sauermilch|topfen|magertopfen|' +
      'schlagobers|obers|kaffeeobers|sauerrahm|creme fraiche|butter|teebutter|kaese|bergkaese|emmentaler|gouda|' +
      'edamer|mozzarella|feta|parmesan|frischkaese|camembert|brie|gorgonzola|raclette|schmelzkaese|hartkaese|' +
      'eier|freilandeier|bodenhaltung eier|pudding|milchreis|mascarpone|ricotta|halloumi|cottage cheese|' +
      'trinkjoghurt|hafer drink|haferdrink|sojadrink|mandeldrink|almdudler joghurt|kefirdrink|joghurtdrink|' +
      'milchdrink|margarine|sojajoghurt',
  ),
  ...c(
    'produce',
    `${fruitSeed}|avocado|` +
      'paradeiser|tomaten|cherrytomaten|rispenparadeiser|gurke|gurken|salat|eisbergsalat|' +
      'vogerlsalat|rucola|blattsalat|kopfsalat|zwiebel|zwiebeln|rote zwiebel|knoblauch|karotten|karotte|' +
      'erdaepfel|kartoffel|speiseerdaepfel|paprika|zucchini|melanzani|brokkoli|karfiol|kohlrabi|lauch|porree|' +
      'jungzwiebel|sellerie|spinat|kohl|weisskraut|rotkraut|champignons|pilze|ingwer|kraeuter|petersilie|' +
      'schnittlauch|basilikum|kuerbis|fenchel|radieschen|rote rueben|suesskartoffel|mais kolben',
  ),
  ...c(
    'meat',
    'huhn|haehnchen|haehnchenbrust|huehnerbrust|huehnerkeule|hendlfilet|putenbrust|pute|putenschnitzel|' +
      'faschiertes|rindfaschiertes|gemischtes faschiertes|rind|rindfleisch|beiried|tafelspitz|gulaschfleisch|' +
      'schwein|schweinefleisch|schweinskarree|schweinsschnitzel|schnitzel|kotelett|speck|bauchspeck|schinken|' +
      'beinschinken|extrawurst|wurst|leberkaese|frankfurter|wiener wuerstel|wuerstel|debreziner|salami|' +
      'kantwurst|polnische|krakauer|bratwurst|kabanossi|lachs|lachsfilet|forelle|thunfisch|fisch|fischstaebchen|' +
      'garnelen|shrimps|kalb|lamm|aufschnitt|prosciutto|chorizo',
  ),
  ...c(
    'bakery',
    'brot|semmel|kaisersemmel|kornspitz|weckerl|baguette|ciabatta|toastbrot|toast|vollkornbrot|roggenbrot|' +
      'bauernbrot|schwarzbrot|mischbrot|croissant|kipferl|plunder|krapfen|brioche|striezel|laugenstange|' +
      'brezel|salzstangerl|knaeckebrot|tortilla|wraps|fladenbrot|zwieback|topfengolatsche|nussschnecke|' +
      'mohnflesserl|bauernbrot laib|dinkelbrot|burger buns|broetchen|vollkornbroetchen|toastbroetchen',
  ),
  ...c(
    'drinks',
    'wasser|mineralwasser|mineral|vöslauer|voeslauer|roemerquelle|gasteiner|juice|saft|orangensaft|apfelsaft|' +
      'multivitaminsaft|eistee|limonade|almdudler|cola|coca cola|pepsi|fanta|sprite|red bull|energy drink|' +
      'bier|ottakringer|goesser|stiegl|zipfer|puntigamer|radler|wein|rotwein|weisswein|gruener veltliner|' +
      'sekt|prosecco|kaffee|kaffeebohnen|espresso|tee|kamillentee|pfefferminztee|kakao|sirup|holundersirup|' +
      'spezi|tonic|soda|skiwasser|frucade|pago|rauch|hohes c|smoothie|schnaps|vodka|rum',
  ),
  ...c(
    'frozen',
    'tiefkuehl|tk pizza|pizza|tiefkuehlgemuese|tk gemuese|tk spinat|tk erbsen|pommes|pommes frites|' +
      'kroketten|eis|speiseeis|eiscreme|magnum|cornetto|fischstaebchen tk|germknoedel|marillenknoedel|' +
      'tk beeren|eiswuerfel|tk lachs|tk garnelen|tk kraeuter|frozen yogurt|tk strudel',
  ),
  ...c(
    'canned',
    'dose|konserve|thunfisch dose|mais|maiskoerner|bohnen|kidneybohnen|kichererbsen|linsen dose|' +
      'paradeiser passiert|passata|tomatenmark|gehackte tomaten|sauerkraut|essiggurken|gurkerl|oliven|' +
      'kokosmilch|pfirsiche dose|ananas dose|ravioli dose|gulaschsuppe dose|sardinen|apfelmus|rote rueben glas|' +
      'champignons dose|erbsen dose|eintopf',
  ),
  ...c(
    'snacks',
    'chips|kartoffelchips|soletti|erdnussflips|popcorn|nachos|cracker|kekse|keks|biskotten|manner|' +
      'manner schnitten|waffeln|schnitten|schokolade|milka|ritter sport|lindt|mozartkugel|bensdorp|' +
      'gummibaerchen|haribo|bonbons|zuckerl|muesliriegel|nuesse|erdnuesse|cashews|studentenfutter|mandeln|' +
      'pralinen|lebkuchen|kuchen|muffin|donut|riegel|knabbergebaeck|salzstangen|reiswaffeln|' +
      'mannerschnitten|kinder riegel|pick up|twix|snickers|mars|cookies|maiswaffeln|hustenbonbons',
  ),
  ...c(
    'spices',
    'salz|meersalz|jodsalz|pfeffer|paprikapulver|edelsuess|kuemmel|curry|zimt|oregano|majoran|' +
      'muskat|chili|chiliflocken|knoblauchpulver|gewuerz|gewuerzmischung|suppenwuerze|kraeutersalz|' +
      'vanillezucker|backpulver|germ|trockengerm|lorbeer|thymian|rosmarin|kurkuma|gemuesesuppenwuerfel|' +
      'suppenwuerfel|bruehe|senf|ketchup|mayonnaise|essig|balsamico|sojasauce',
  ),
  ...c(
    'pantry',
    'mehl|weizenmehl|dinkelmehl|griess|zucker|staubzucker|kristallzucker|honig|marmelade|konfituere|' +
      'nutella|nougatcreme|erdnussbutter|reis|basmatireis|risottoreis|nudeln|spaghetti|penne|fusilli|' +
      'eiernudeln|spaetzle|gnocchi|lasagne|couscous|bulgur|quinoa|haferflocken|muesli|cornflakes|' +
      'oel|olivenoel|sonnenblumenoel|rapsoel|kernoel|kuerbiskernoel|linsen|semmelbroesel|paniermehl|' +
      'pesto|tomatensauce|nudelsauce|fertigsuppe|instantnudeln|kaffeepads|kapseln|puddingpulver|' +
      'schokostreusel|backmischung|kakao pulver|maisstaerke|haferkleie|chiasamen|sonnenblumenkerne|kuerbiskerne|' +
      'noodles|datteln|rosinen|trockenobst|mohn|zitronensaeure|natron|gelatine',
  ),
];

const seedIndex = new Map<string, ItemCategoryId>();
for (const [alias, categoryId] of austrianAliasSeed) {
  const key = normalizeReceiptToken(alias).norm;
  if (key && !seedIndex.has(key)) {
    seedIndex.set(key, categoryId);
  }
}

export function aliasSeedSize(): number {
  return seedIndex.size;
}

function trigrams(value: string): Set<string> {
  // pg_trgm style: per word, padded with two leading and one trailing space.
  const set = new Set<string>();
  for (const word of value.split(' ').filter(Boolean)) {
    const padded = `  ${word} `;
    for (let i = 0; i < padded.length - 2; i += 1) {
      set.add(padded.slice(i, i + 3));
    }
  }
  return set;
}

export function trigramSimilarity(a: string, b: string): number {
  const ta = trigrams(a);
  const tb = trigrams(b);
  if (ta.size === 0 || tb.size === 0) {
    return 0;
  }
  let shared = 0;
  for (const gram of ta) {
    if (tb.has(gram)) {
      shared += 1;
    }
  }
  return shared / (ta.size + tb.size - shared);
}

export const fuzzyThreshold = 0.55;

// Single-word aliases, longest first, for compound-head lookup ("mehrkornbroetchen" -> "broetchen").
// Three-letter heads ("tee", "eis") count only after a known modifier ("Kraeutertee").
const compoundHeads = [...seedIndex.keys()]
  .filter((alias) => !alias.includes(' ') && alias.length >= 3)
  .sort((a, b) => b.length - a.length);

type CompoundHead = {
  readonly head: string;
  readonly modifier: 'confection' | 'known' | 'unknown';
};

function compoundHead(token: string): CompoundHead | null {
  // The remaining prefix must be a real word part (>= 3 letters), so "preis" never yields "reis".
  for (const head of compoundHeads) {
    if (token.length < head.length + 3 || !token.endsWith(head)) {
      continue;
    }
    const modifier = compoundModifier(token.slice(0, -head.length), head);
    if (head.length >= 4 || modifier === 'known') {
      return { head, modifier };
    }
  }
  return null;
}

function compoundModifier(prefix: string, head: string): CompoundHead['modifier'] {
  // Allow a German linking "s"/"n"/"en" between modifier and head ("Schokoladenbananen").
  const stems = [prefix, prefix.replace(/(?:en|n|s)$/, '')];
  const confection = stems.some((stem) => confectionModifiers.has(stem));
  if (confection && seedIndex.get(head) === 'produce') {
    return 'confection';
  }
  const known = (stem: string) =>
    compoundModifiers.has(stem) ||
    seedIndex.has(stem) ||
    abbreviations[stem] !== undefined ||
    isFlavourToken(stem);
  return confection || stems.some(known) ? 'known' : 'unknown';
}

const brandIndex = new Map(
  Object.entries(brandCategories).map(([brand, value]) => [
    normalizeReceiptToken(brand).norm,
    value,
  ]),
);

function findBrand(
  norm: string,
): { brand: string; categoryId: ItemCategoryId; strong: boolean } | null {
  const padded = ` ${norm} `;
  for (const [brand, value] of brandIndex) {
    if (brand && padded.includes(` ${brand} `)) {
      return { brand, ...value };
    }
  }
  return null;
}

// Generic category overrides applied after a base match:
// - a "tk"/"tiefkuehl" marker makes the item frozen ("TK Spinat", "Putenbr. TK");
// - chocolate compounds are snacks even when they contain milk tokens ("Vollmilchschokolade");
// - processed produce ("Passierte Tomaten", "Gehackte Paradeiser") is canned.
function applyCategoryOverrides(match: AliasMatch, tokens: readonly string[]): AliasMatch {
  const chocolate = tokens.find((token) => token.includes('schokolade'));
  if (!match.categoryId) {
    // Compound like "vollmilchschokolade" has no seed hit of its own.
    return chocolate
      ? { alias: 'schokolade', categoryId: 'snacks', method: 'token', score: 0.75 }
      : match;
  }
  if (tokens.some((token) => token === 'tiefkuehl' || frozenBrands.has(token))) {
    return { ...match, categoryId: 'frozen' };
  }
  // Chocolate wins over milk words ("Milch Schoko" is milk chocolate) and over weak evidence, but a
  // chocolate-flavoured product keeps its own category ("Schoko Pudding", "Schoko Croissant").
  if (chocolate && (match.alias?.endsWith('milch') || !isExplicit(match))) {
    return { ...match, categoryId: 'snacks' };
  }
  const fresh = tokens.some((token) => freshMarkers.has(token));
  if (fresh && match.categoryId === 'canned') {
    // An explicit fresh marker beats a preserved phrase ("Gehackte Tomaten frisch"): suggest the
    // produce word if there is one, otherwise keep canned but route it to review.
    const produce = tokens.find((token) => seedIndex.get(token) === 'produce');
    return produce
      ? { alias: produce, categoryId: 'produce', method: 'token', score: 0.75 }
      : { ...match, score: Math.min(match.score, 0.6) };
  }
  if (match.categoryId === 'produce' && isPreserved(match.alias, tokens)) {
    return { ...match, categoryId: 'canned' };
  }
  return match;
}

// Exact matches, direct non-flavour product words and compounds with a known modifier.
function isExplicit(match: AliasMatch): boolean {
  return (
    match.method === 'exact' ||
    (match.method === 'token' && match.score >= 0.65) ||
    (match.method === 'compound' && match.score >= 0.65)
  );
}

function isPreserved(alias: string | null, tokens: readonly string[]): boolean {
  if (tokens.some((token) => freshMarkers.has(token))) {
    return false;
  }
  if (tokens.some((token) => preservedMarkers.has(token))) {
    return true;
  }
  return (
    alias !== null &&
    tomatoAliases.has(alias) &&
    tokens.some((token) => processedMarkers.has(token))
  );
}

// Scores map onto the existing confidence tiers: >=0.85 high, >=0.65 mid, else needs_review.
export function matchReceiptAlias(raw: string): AliasMatch {
  const { norm, tokens } = normalizeReceiptToken(raw);
  if (!norm || isNonItemLine(raw)) {
    return { alias: null, categoryId: null, method: 'none', score: 0 };
  }
  return applyCategoryOverrides(applyBrand(matchBaseAlias(norm, tokens), norm), tokens);
}

// An explicit product word (exact, or a direct token that is not only a flavour) always wins.
// A strong brand beats weaker evidence; any brand fills in when nothing else matched.
function applyBrand(match: AliasMatch, norm: string): AliasMatch {
  const brand = findBrand(norm);
  const explicit = match.method === 'exact' || (match.method === 'token' && match.score >= 0.65);
  if (!brand || explicit || match.categoryId === brand.categoryId) {
    return match;
  }
  if (match.categoryId && !brand.strong) {
    return match;
  }
  return {
    alias: brand.brand,
    categoryId: brand.categoryId,
    method: 'brand',
    score: brand.strong ? 0.7 : 0.6,
  };
}

type Candidate = {
  readonly alias: string;
  readonly categoryId: ItemCategoryId;
  readonly method: 'token' | 'compound';
  readonly start: number;
  readonly size: number;
  readonly flavourOnly: boolean;
  readonly modifier: CompoundHead['modifier'] | null;
};

function collectCandidates(tokens: readonly string[]): Candidate[] {
  const candidates: Candidate[] = [];
  const isFlavourSpan = (start: number, size: number) =>
    tokens.slice(start, start + size).every(isFlavourToken);
  const push = (
    alias: string,
    method: Candidate['method'],
    start: number,
    size: number,
    modifier: CompoundHead['modifier'] | null = null,
  ) => {
    const categoryId = seedIndex.get(alias);
    if (categoryId && alias.length >= 3) {
      candidates.push({
        alias,
        // A confection modifier makes the head a shape, not the product ("Schokobananen").
        categoryId: modifier === 'confection' ? 'snacks' : categoryId,
        method,
        start,
        size,
        flavourOnly: isFlavourSpan(start, size),
        modifier,
      });
    }
  };

  // Contiguous runs shorter than the whole line (the whole line is the exact check).
  for (let size = tokens.length - 1; size >= 1; size -= 1) {
    for (let start = 0; start + size <= tokens.length; start += 1) {
      push(tokens.slice(start, start + size).join(' '), 'token', start, size);
    }
  }
  // Compounds written as two words ("Muesli Riegel" -> "muesliriegel").
  for (let start = 0; start + 1 < tokens.length; start += 1) {
    push(`${tokens[start]}${tokens[start + 1]}`, 'token', start, 2);
  }
  // Unknown compounds whose head is a known alias ("Buttercroissant" -> "croissant").
  tokens.forEach((token, start) => {
    if (!seedIndex.has(token)) {
      const compound = compoundHead(token);
      if (compound) {
        push(compound.head, 'compound', start, 1, compound.modifier);
      }
    }
  });
  return candidates;
}

function candidateScore(candidate: Candidate): number {
  // A flavour word alone ('Apfel Gala', 'XYZ Erdbeeren') is a weak signal: route it to review.
  if (candidate.flavourOnly) {
    return 0.55;
  }
  if (candidate.method === 'compound') {
    // Only a recognised modifier earns mid confidence; unknown or confection modifiers go to review.
    return candidate.modifier === 'known' ? 0.7 : 0.6;
  }
  return 0.75;
}

function matchBaseAlias(norm: string, tokens: readonly string[]): AliasMatch {
  const exact = seedIndex.get(norm);
  if (exact) {
    return { alias: norm, categoryId: exact, method: 'exact', score: 0.9 };
  }

  // Prefer real product words over flavours, then the longest span, then any product word over a
  // flavour-like product ("Schoko Pudding" is pudding), then a direct alias over a compound head,
  // then the earliest position (receipts print the product before its variety).
  const candidates = collectCandidates(tokens);
  const product = candidates.filter((candidate) => !candidate.flavourOnly);
  const [best] = (product.length > 0 ? product : candidates).sort(
    (a, b) =>
      b.size - a.size ||
      Number(flavourLikeProducts.has(a.alias)) - Number(flavourLikeProducts.has(b.alias)) ||
      Number(a.method === 'compound') - Number(b.method === 'compound') ||
      a.start - b.start,
  );
  if (best) {
    return {
      alias: best.alias,
      categoryId: best.categoryId,
      method: best.method,
      score: candidateScore(best),
    };
  }

  let fuzzy: { alias: string; categoryId: ItemCategoryId; sim: number; flavour: boolean } | null =
    null;
  for (const token of tokens.length > 1 ? [norm, ...tokens] : [norm]) {
    if (token.length < 4) {
      continue;
    }
    for (const [alias, categoryId] of seedIndex) {
      const sim = trigramSimilarity(token, alias);
      if (sim >= fuzzyThreshold && (!fuzzy || sim > fuzzy.sim)) {
        fuzzy = { alias, categoryId, sim, flavour: isFlavourToken(token) };
      }
    }
  }

  if (fuzzy) {
    return {
      alias: fuzzy.alias,
      categoryId: fuzzy.categoryId,
      method: 'fuzzy',
      // A near-match on a flavour word ("XYZ Erdbeer") is as weak as a flavour-only match.
      score: fuzzy.flavour ? 0.55 : Math.round((0.4 + fuzzy.sim * 0.4) * 1000) / 1000,
    };
  }

  return { alias: null, categoryId: null, method: 'none', score: 0 };
}
