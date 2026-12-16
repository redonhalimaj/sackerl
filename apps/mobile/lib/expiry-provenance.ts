import type { StockItem } from '@sackerl/api-client';
import type { ProvenanceKind } from '@sackerl/ui';

/**
 * Which provenance label an item's expiry date carries (SS-04B, Save & Savour display rule 1).
 * - estimate: the app estimated the date and nobody has confirmed it yet.
 * - confirmed: a printed date or a date the user entered or confirmed.
 * - null: no date, or a legacy row whose origin is unknown (no label is shown).
 * Learned suggestions do not apply to Stage 1 expiry dates.
 */
export function expiryProvenanceKind(
  item: Pick<StockItem, 'expiresOn' | 'expiryProvenance'>,
): Exclude<ProvenanceKind, 'learned'> | null {
  if (!item.expiresOn) {
    return null;
  }

  const { confirmedAt, source } = item.expiryProvenance;

  if ((source === 'estimated' || source === 'model') && !confirmedAt) {
    return 'estimate';
  }

  if (confirmedAt || source === 'printed' || source === 'user') {
    return 'confirmed';
  }

  return null;
}

export function isEstimatedExpiry(
  item: Pick<StockItem, 'expiresOn' | 'expiryProvenance'>,
): boolean {
  return expiryProvenanceKind(item) === 'estimate';
}

/** Spoken suffix for an expiry chip, so the estimate is announced and not shown by colour only. */
export function expiryProvenanceSpoken(
  item: Pick<StockItem, 'expiresOn' | 'expiryProvenance'>,
): string {
  return isEstimatedExpiry(item) ? ', estimated date, please check' : '';
}

/** The symbol shown before an estimated date. */
export const estimateSymbol = '≈';
