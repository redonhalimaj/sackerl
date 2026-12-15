/**
 * Provenance labels (SS-04B). Every date, quantity or suggestion the app shows is one of:
 * - Confirmed: the user (or a printed date they accepted) confirmed it.
 * - Estimate: the app guessed it; the user should check it.
 * - Learned: a household-only pattern suggested it.
 * Each label carries a symbol and a word, so meaning never relies on colour alone.
 */
export const provenanceKinds = ['confirmed', 'estimate', 'learned'] as const;

export type ProvenanceKind = (typeof provenanceKinds)[number];

export type ProvenanceSpec = {
  readonly background: string;
  readonly borderColor: string | null;
  readonly borderStyle: 'dashed' | 'solid' | null;
  readonly color: string;
  readonly label: string;
  readonly symbol: string;
};

export const provenanceSpecs: Readonly<Record<ProvenanceKind, ProvenanceSpec>> = {
  confirmed: {
    background: '#EAF4E3',
    borderColor: null,
    borderStyle: null,
    color: '#1F5A22',
    label: 'Confirmed',
    symbol: '✓',
  },
  estimate: {
    background: '#FFFFFF',
    borderColor: '#C9961A',
    borderStyle: 'dashed',
    color: '#6B4E00',
    label: 'Estimate',
    symbol: '≈',
  },
  learned: {
    background: '#F6F2E7',
    borderColor: '#7DB85A',
    borderStyle: 'solid',
    color: '#1F5A22',
    label: 'Learned',
    symbol: '✦',
  },
};

export const provenanceBorderWidth = 1.5;

export type ProvenanceBadgeProps = {
  /** Overrides the spoken label. Defaults to "<Kind>: <text>" or "<Kind>". */
  readonly accessibilityLabel?: string | undefined;
  readonly kind: ProvenanceKind;
  readonly size?: 'md' | 'sm' | undefined;
  /** Text after the symbol, such as "3 days". Defaults to the kind's word. */
  readonly text?: string | undefined;
};

export function resolveProvenanceLabel(
  kind: ProvenanceKind,
  text?: string,
): { readonly spoken: string; readonly visible: string } {
  const spec = provenanceSpecs[kind];
  const value = text?.trim();

  return value
    ? { spoken: `${spec.label}: ${value}`, visible: `${spec.symbol} ${value}` }
    : { spoken: spec.label, visible: `${spec.symbol} ${spec.label}` };
}

export const provenanceSizes = {
  md: { fontSize: 13, paddingX: 10, paddingY: 5 },
  sm: { fontSize: 12, paddingX: 8, paddingY: 3 },
} as const;
