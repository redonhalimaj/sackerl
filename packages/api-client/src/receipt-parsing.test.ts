import { describe, expect, it } from 'vitest';

import {
  aliasSeedSize,
  isFlavourToken,
  isNonItemLine,
  matchReceiptAlias,
  normalizeReceiptToken,
} from './receipt-aliases';
import { confidenceLevelForScore, parseReceiptText } from './receipt-parsing';

describe('receipt parsing', () => {
  it('classifies confidence thresholds for review flows', () => {
    expect(confidenceLevelForScore(0.85)).toBe('high');
    expect(confidenceLevelForScore(0.65)).toBe('mid');
    expect(confidenceLevelForScore(0.64)).toBe('needs_review');
  });

  it('parses English receipt metadata and line items', () => {
    const result = parseReceiptText(`Sackerl Mart
Date 2026-06-21
Milk 1L 1.49
Bananas 1 kg 2.20
TOTAL EUR 3.69`);

    expect(result).toMatchObject({
      currency: 'EUR',
      purchasedOn: '2026-06-21',
      storeName: 'Sackerl Mart',
      totalCents: 369,
    });
    expect(result.items).toMatchObject([
      {
        categoryId: 'dairy',
        confidenceLevel: 'high',
        inferredName: 'Milk',
        qtyUnit: 'l',
        qtyValue: 1,
      },
      {
        categoryId: 'produce',
        confidenceLevel: 'high',
        inferredName: 'Bananas',
        qtyUnit: 'kg',
        qtyValue: 1,
      },
    ]);
  });

  it('parses German receipt labels and grocery terms', () => {
    const result = parseReceiptText(`Billa Plus
Datum 21.06.2026
Milch 1L 1,49
Bananen 1 kg 2,20
Summe EUR 3,69`);

    expect(result.purchasedOn).toBe('2026-06-21');
    expect(result.totalCents).toBe(369);
    expect(result.items).toMatchObject([
      { categoryId: 'dairy', inferredName: 'Milk' },
      { categoryId: 'produce', inferredName: 'Bananas' },
    ]);
  });

  it('parses French receipt labels and grocery terms', () => {
    const result = parseReceiptText(`Carrefour City
Date 21/06/2026
Lait 1L 1,49
Pommes 1 kg 2,20
SOMME EUR 3,69`);

    expect(result.purchasedOn).toBe('2026-06-21');
    expect(result.totalCents).toBe(369);
    expect(result.items).toMatchObject([
      { categoryId: 'dairy', inferredName: 'Milk' },
      { categoryId: 'produce', inferredName: 'Apples' },
    ]);
  });

  it('parses Italian receipt labels and grocery terms', () => {
    const result = parseReceiptText(`Coop Italia
Data 21-06-2026
Latte 1L 1,49
Pomodori 1 kg 2,20
TOTALE EUR 3,69`);

    expect(result.purchasedOn).toBe('2026-06-21');
    expect(result.totalCents).toBe(369);
    expect(result.items).toMatchObject([
      { categoryId: 'dairy', inferredName: 'Milk' },
      { categoryId: 'produce', inferredName: 'Tomatoes' },
    ]);
  });
});

describe('SCKRL-921 Austrian receipt alias spike (synthetic fixtures)', () => {
  it.each([
    ['Milsani Vollm. 3,5% 1L 1,19 A', 'vollmilch', 'hofer'],
    ['CLEVER H-MILCH 1L 0,99', 'haltbarmilch', 'billa'],
    ['Ja! Natürlich Bergkäse 200g 3,49', 'bergkaese', 'billa'],
    ['S-BUDGET SEMMEL 6 STK 1,29', 'semmel', 'spar'],
    ['Milbona Joghu Natur 500g 0,89', 'joghurt natur', 'lidl'],
    ['Paradeiser Rispen 0,512 kg 2,04', 'paradeiser rispen', null],
    ['Süßkartoffel 1,99', 'suesskartoffel', null],
  ] as const)('normalizes %s', (raw, norm, chain) => {
    expect(normalizeReceiptToken(raw)).toMatchObject({ chainHint: chain, norm });
  });

  it.each([
    // brand-only / exact
    ['ALMDUDLER 1,5L 1,79', 'drinks', 'exact'],
    ['MANNER SCHNITTEN 2,49', 'snacks', 'exact'],
    // abbreviation
    ['CLEVER VOLLM 1L 1,09', 'dairy', 'exact'],
    ['KAISERSE 0,25', 'bakery', 'exact'],
    // weight line
    ['Faschiertes gem. 0,486 kg 4,37', 'meat', 'token'],
    // alias hit inside longer line
    ['Bergkaese gerieben 150g 2,99', 'dairy', 'token'],
    // fuzzy OCR noise
    ['Erdaepfl festk. 2kg 2,49', 'produce', 'fuzzy'],
  ] as const)('matches %s', (raw, categoryId, method) => {
    expect(matchReceiptAlias(raw)).toMatchObject({ categoryId, method });
  });

  it.each([['PFAND 0,25'], ['RABATT -0,50'], ['XQZ 4711 9,99']] as const)(
    'misses non-product or unknown line %s',
    (raw) => {
      expect(matchReceiptAlias(raw).method).toBe('none');
    },
  );

  it('folds decomposed (NFD) umlauts the same as composed ones', () => {
    expect(normalizeReceiptToken('Ka\u0308se 1,99').norm).toBe('kaese');
  });

  it('expands collision-prone abbreviations only when dotted', () => {
    expect(normalizeReceiptToken('KAR. 1KG 0,99').norm).toBe('karotten');
    expect(normalizeReceiptToken('KAR 0,99').norm).toBe('kar');
    expect(normalizeReceiptToken('SCHLAG. 250ML 1,59').norm).toBe('schlagobers');
  });

  it.each([['LEERGUT RUECKGABE -1,25'], ['AKTIONSRABATT -0,30'], ['ZWISCHENSUMME 12,40']] as const)(
    'filters non-item line %s before matching',
    (raw) => {
      expect(isNonItemLine(raw)).toBe(true);
      expect(matchReceiptAlias(raw).method).toBe('none');
    },
  );

  it('splits dotted run-on abbreviations but keeps known dotted forms', () => {
    expect(normalizeReceiptToken('PUTENBR.FILET 400g 5,99').norm).toBe('putenbrust filet');
    expect(normalizeReceiptToken('SCHL.OBERS 250ml 1,59').norm).toBe('schlagobers');
    expect(matchReceiptAlias('PUTENBR.FILET 400g 5,99').categoryId).toBe('meat');
  });

  it.each([['TK SPINAT 450g 1,99'], ['TK Putenbr. 500g 4,99'], ['Pommes TK 750g 2,29']] as const)(
    'tk marker overrides the base category to frozen: %s',
    (raw) => {
      expect(matchReceiptAlias(raw).categoryId).toBe('frozen');
    },
  );

  it.each([['Vollmilchschokolade 100g 1,29'], ['Milsani Milch Schoko. 100g 0,99']] as const)(
    'chocolate compounds categorize as snacks ahead of milk: %s',
    (raw) => {
      expect(matchReceiptAlias(raw).categoryId).toBe('snacks');
    },
  );

  // SCKRL-954: generic rules, synthetic lines only (no private receipt text).
  it.each([
    ['Dinkelbrötchen 4 Stk 1,99', 'bakery', 'compound'],
    ['Bauernkrapfen 0,89', 'bakery', 'compound'],
    ['Kirschsaft 1L 2,49', 'drinks', 'compound'],
    ['Joghurt Erdbeer 500g 1,29', 'dairy', 'token'],
    ['Chips Paprika 150g 1,99', 'snacks', 'token'],
    ['Muesli Riegel 6 Stk 2,19', 'snacks', 'token'],
    ['Gehackte Paradeiser 400g 0,99', 'canned', 'token'],
    ['Obst- und Gemuesesaft 1L 1,79', 'drinks', 'compound'],
    ['IC Clever Vollm. 1L 1,09', 'dairy', 'exact'],
    ['ESL Schlago. 250ml 1,59', 'dairy', 'exact'],
    ['Teekanne Rosmarin Ingwer 20 Btl 2,49', 'drinks', 'brand'],
    ['Knorr Fix Bolognese 0,99', 'pantry', 'brand'],
    ["Fisherman's Friend Mint 1,49", 'snacks', 'brand'],
  ] as const)('SCKRL-954 matches %s', (raw, categoryId, method) => {
    expect(matchReceiptAlias(raw)).toMatchObject({ categoryId, method });
  });

  it('drops chain line codes before house-brand detection', () => {
    expect(normalizeReceiptToken('IC Clever Vollm. 1L 1,09')).toMatchObject({
      chainHint: 'billa',
      norm: 'vollmilch',
    });
  });

  it('routes a flavour-only match to review', () => {
    expect(matchReceiptAlias('Apfel Gala 1kg 2,49')).toMatchObject({
      categoryId: 'produce',
      score: 0.55,
    });
  });

  it('routes a fuzzy flavour-word match to review', () => {
    expect(matchReceiptAlias('XYZ Erdbeer 1,99')).toMatchObject({ method: 'fuzzy', score: 0.55 });
  });

  it('keeps a direct product word over a weak brand', () => {
    expect(matchReceiptAlias('Knorr Suppenwuerfel 6 Stk 1,49')).toMatchObject({
      categoryId: 'spices',
      method: 'token',
    });
  });

  // SCKRL-954 R2: Codex R1 findings Q1–Q4, synthetic probes only.
  it.each([
    // Q1: an explicit product word beats any brand; brands still fill gaps.
    ['Ricola Instant Tee 200g 4,99', 'drinks', 'token', 0.75],
    ['Ricola 1,99', 'snacks', 'brand', 0.6],
    ['Iglo Fischstaebchen 450g 4,99', 'frozen', 'token', 0.75],
    // Q2: chopping or peeling alone does not mean preserved; "frisch" vetoes.
    ['Gehackte Petersilie frisch 25g 1,99', 'produce', 'token', 0.75],
    ['Gehackte Petersilie 25g 1,99', 'produce', 'token', 0.75],
    ['Geschaelte Tomaten 400g 0,99', 'canned', 'token', 0.75],
    ['Passierte Tomaten frisch 1,99', 'produce', 'token', 0.75],
    // Q3: confection modifiers make a sweet, unknown modifiers go to review.
    ['Schokobananen 150g 1,99', 'snacks', 'compound', 0.6],
    ['Marzipankartoffel 100g 2,99', 'snacks', 'compound', 0.6],
    ['Sonnenmilch 200ml 9,99', 'dairy', 'compound', 0.6],
    ['Gesichtswasser 200ml 3,99', 'drinks', 'compound', 0.6],
    // Q4: inflected flavour words alone go to review; an explicit product noun wins.
    ['XYZ Erdbeeren 1,99', 'produce', 'token', 0.55],
    ['XYZ Himbeeren 1,99', 'produce', 'token', 0.55],
    ['XYZ Orangen 1,99', 'produce', 'token', 0.55],
    ['Erdbeeren Joghurt 1,99', 'dairy', 'token', 0.75],
    ['Erdbeeren 1,99', 'produce', 'exact', 0.9],
  ] as const)('SCKRL-954 R2 matches %s', (raw, categoryId, method, score) => {
    expect(matchReceiptAlias(raw)).toMatchObject({ categoryId, method, score });
  });

  // SCKRL-954 R3: Codex R2 findings Q2a, Q3a, Q4a, synthetic probes only.
  it.each([
    // Q2a: an explicit fresh marker beats a preserved seed phrase.
    ['Gehackte Tomaten frisch 1,99', 'produce', 'token', 0.75],
    ['Frische gehackte Tomaten 1,99', 'produce', 'token', 0.75],
    ['Paradeiser passiert frisch 1,99', 'produce', 'token', 0.75],
    ['Gehackte Tomaten 400g 0,99', 'canned', 'exact', 0.9],
    ['Mais frisch 1,99', 'canned', 'token', 0.6],
    // Q3a: a confection modifier is only a flavour in front of a non-produce head.
    ['Schokopudding 1,99', 'dairy', 'compound', 0.7],
    ['Schokojoghurt 1,99', 'dairy', 'compound', 0.7],
    ['Karamelljoghurt 1,99', 'dairy', 'compound', 0.7],
    ['Schokohaferdrink 1,99', 'dairy', 'compound', 0.7],
    ['Schokocroissant 1,99', 'bakery', 'compound', 0.7],
    ['Karamellkaffee 1,99', 'drinks', 'compound', 0.7],
    ['Schoko Pudding 1,99', 'dairy', 'token', 0.75],
    ['Schoko Banane 1,99', 'snacks', 'token', 0.75],
    ['Schokolade 1,99', 'snacks', 'exact', 0.9],
    // Q4a: every seed fruit is a flavour word; exact fruit lines stay produce.
    ['Birnen Joghurt 1,99', 'dairy', 'token', 0.75],
    ['Birne Joghurt 1,99', 'dairy', 'token', 0.75],
    ['XYZ Birnen 1,99', 'produce', 'token', 0.55],
    ['XYZ Trauben 1,99', 'produce', 'token', 0.55],
    ['Birnen 1,99', 'produce', 'exact', 0.9],
    // Three-letter heads count only after a known modifier.
    ['Ricola Kraeutertee 1,99', 'drinks', 'compound', 0.7],
  ] as const)('SCKRL-954 R3 matches %s', (raw, categoryId, method, score) => {
    expect(matchReceiptAlias(raw)).toMatchObject({ categoryId, method, score });
  });

  it.each([
    ['erdbeeren', true],
    ['orangen', true],
    ['pfirsiche', true],
    ['aepfel', true],
    ['joghurt', false],
    ['salat', false],
  ] as const)('recognises inflected flavour word %s: %s', (token, expected) => {
    expect(isFlavourToken(token)).toBe(expected);
  });

  it('never treats a short prefix as a compound ("Preis" is not "Reis")', () => {
    expect(matchReceiptAlias('Preis 1,99').method).toBe('none');
  });

  it('ships a seed of roughly 300 normalized aliases', () => {
    expect(aliasSeedSize()).toBeGreaterThanOrEqual(280);
  });
});
