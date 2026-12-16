import type { JSX } from 'react';
import { Text, View } from 'react-native';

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
    <View
      accessibilityLabel={accessibilityLabel ?? label.spoken}
      accessibilityRole="text"
      accessible
      style={{
        alignSelf: 'flex-start',
        backgroundColor: spec.background,
        borderColor: spec.borderColor ?? 'transparent',
        borderRadius: 999,
        borderStyle: spec.borderStyle ?? 'solid',
        borderWidth: border,
        paddingHorizontal: metrics.paddingX - border,
        paddingVertical: metrics.paddingY - border / 2,
      }}
    >
      <Text
        style={{
          color: spec.color,
          fontFamily: 'DMSans_700Bold',
          fontSize: metrics.fontSize,
          fontWeight: '700',
          lineHeight: Math.round(metrics.fontSize * 1.35),
        }}
      >
        {label.visible}
      </Text>
    </View>
  );
}
