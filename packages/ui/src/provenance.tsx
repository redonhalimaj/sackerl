import type { JSX } from 'react';

import {
  provenanceBorderWidth,
  provenanceSizes,
  provenanceSpecs,
  resolveProvenanceLabel,
  type ProvenanceBadgeProps,
} from './provenance-data';

export function ProvenanceBadge({
  accessibilityLabel,
  kind,
  size = 'md',
  text,
}: ProvenanceBadgeProps): JSX.Element {
  const spec = provenanceSpecs[kind];
  const metrics = provenanceSizes[size];
  const label = resolveProvenanceLabel(kind, text);
  const border = spec.borderColor ? provenanceBorderWidth : 0;

  return (
    <span
      aria-label={accessibilityLabel ?? label.spoken}
      className={`sk-provenance sk-provenance--${kind}`}
      role="note"
      style={{
        background: spec.background,
        border: spec.borderColor ? `${border}px ${spec.borderStyle} ${spec.borderColor}` : 'none',
        borderRadius: 999,
        color: spec.color,
        display: 'inline-block',
        fontFamily: "var(--font-sans, 'DMSans_700Bold', 'DM Sans', system-ui, sans-serif)",
        fontSize: metrics.fontSize,
        fontWeight: 700,
        lineHeight: 1.35,
        padding: `${metrics.paddingY - border / 2}px ${metrics.paddingX - border}px`,
        whiteSpace: 'nowrap',
      }}
    >
      <span aria-hidden="true">{label.visible}</span>
    </span>
  );
}
