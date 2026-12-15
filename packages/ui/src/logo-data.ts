/** Save & Savour house-cart mark: a house outline on cart wheels, holding a leaf and a bowl. */
export const markViewBox = '0 0 120 120';
export const wordmarkTracking = -0.01;
export const brandName = 'Save & Savour';

export const markPaths = {
  /** Cart handle (stroke, brand green). */
  handle: 'M26 58 L14 44 H6',
  /** House body (stroke, brand green). */
  house: 'M24 54 L60 24 L96 54 V86 a8 8 0 0 1 -8 8 H32 a8 8 0 0 1 -8 -8 Z',
  /** Leaf (fill, brand green). */
  leaf: 'M60 66 C60 54 66 47 77 45 C77 56 70 62 60 66 Z',
  /** Bowl (fill, gold). */
  bowl: 'M38 68 H82 C82 80 72 86 60 86 C48 86 38 80 38 68 Z',
} as const;

export const markWheels = [
  { cx: 40, cy: 105, r: 8 },
  { cx: 80, cy: 105, r: 8 },
] as const;

export const markStrokeWidth = 8;

export const logoDefaults = {
  accentColor: '#C9961A',
  color: '#1E2A1F',
  goldColor: '#E8B931',
  markColor: '#2F7D32',
} as const;

export type MarkProps = {
  readonly color?: string | undefined;
  readonly goldColor?: string | undefined;
  readonly size?: number | undefined;
};

export type LogoProps = {
  /** Colour of the "&" in the wordmark. */
  readonly accentColor?: string | undefined;
  readonly color?: string | undefined;
  readonly markColor?: string | undefined;
  readonly size?: number | undefined;
};
