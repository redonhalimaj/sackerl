import { describe, expect, it } from 'vitest';

import { provenanceKinds, provenanceSpecs, resolveProvenanceLabel } from './provenance-data';

describe('provenance labels (SS-04B)', () => {
  it('defines confirmed, estimate and learned', () => {
    expect(provenanceKinds).toEqual(['confirmed', 'estimate', 'learned']);
  });

  it('never relies on colour alone: every kind has its own symbol and word', () => {
    const symbols = provenanceKinds.map((kind) => provenanceSpecs[kind].symbol);
    const words = provenanceKinds.map((kind) => provenanceSpecs[kind].label);
    expect(new Set(symbols).size).toBe(3);
    expect(new Set(words).size).toBe(3);
    expect(symbols).toEqual(['✓', '≈', '✦']);
  });

  it('draws estimates with a dashed gold outline and learned with a solid sprout outline', () => {
    expect(provenanceSpecs.estimate).toMatchObject({
      borderColor: '#C9961A',
      borderStyle: 'dashed',
    });
    expect(provenanceSpecs.learned).toMatchObject({ borderColor: '#7DB85A', borderStyle: 'solid' });
    expect(provenanceSpecs.confirmed.borderStyle).toBeNull();
  });

  it('builds visible and spoken labels', () => {
    expect(resolveProvenanceLabel('estimate', '3 days')).toEqual({
      spoken: 'Estimate: 3 days',
      visible: '≈ 3 days',
    });
    expect(resolveProvenanceLabel('confirmed')).toEqual({
      spoken: 'Confirmed',
      visible: '✓ Confirmed',
    });
    expect(resolveProvenanceLabel('learned', '  ')).toEqual({
      spoken: 'Learned',
      visible: '✦ Learned',
    });
  });
});
