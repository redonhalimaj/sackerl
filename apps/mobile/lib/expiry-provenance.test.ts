import type { StockItem } from '@sackerl/api-client';
import { describe, expect, it } from 'vitest';

import {
  expiryProvenanceKind,
  expiryProvenanceSpoken,
  isEstimatedExpiry,
} from './expiry-provenance';

type ProvenanceInput = Pick<StockItem, 'expiresOn' | 'expiryProvenance'>;

function item(
  expiresOn: string | null,
  source: StockItem['expiryProvenance']['source'],
  confirmedAt: string | null = null,
): ProvenanceInput {
  return {
    expiresOn,
    expiryProvenance: { confirmedAt, factId: null, origin: null, printedMarking: null, source },
  };
}

describe('expiry provenance labels', () => {
  it('marks unconfirmed estimated and model dates as estimates', () => {
    expect(expiryProvenanceKind(item('2026-12-18', 'estimated'))).toBe('estimate');
    expect(expiryProvenanceKind(item('2026-12-18', 'model'))).toBe('estimate');
    expect(isEstimatedExpiry(item('2026-12-18', 'estimated'))).toBe(true);
    expect(expiryProvenanceSpoken(item('2026-12-18', 'estimated'))).toBe(
      ', estimated date, please check',
    );
  });

  it('treats a confirmed estimate, a printed date and a user date as confirmed', () => {
    expect(expiryProvenanceKind(item('2026-12-18', 'estimated', '2026-12-15T08:00:00Z'))).toBe(
      'confirmed',
    );
    expect(expiryProvenanceKind(item('2026-12-18', 'printed'))).toBe('confirmed');
    expect(expiryProvenanceKind(item('2026-12-18', 'user'))).toBe('confirmed');
    expect(expiryProvenanceSpoken(item('2026-12-18', 'user'))).toBe('');
  });

  it('shows no label without a date or for legacy rows of unknown origin', () => {
    expect(expiryProvenanceKind(item(null, 'estimated'))).toBeNull();
    expect(expiryProvenanceKind(item('2026-12-18', null))).toBeNull();
  });
});
