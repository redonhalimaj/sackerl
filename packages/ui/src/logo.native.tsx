import type { JSX } from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  brandName,
  logoDefaults,
  markPaths,
  markStrokeWidth,
  markViewBox,
  markWheels,
  wordmarkTracking,
  type LogoProps,
  type MarkProps,
} from './logo-data';

export {
  brandName,
  markPaths,
  markViewBox,
  wordmarkTracking,
  type LogoProps,
  type MarkProps,
} from './logo-data';

export function Mark({
  color = logoDefaults.markColor,
  goldColor = logoDefaults.goldColor,
  size = 20,
}: MarkProps): JSX.Element {
  return (
    <Svg
      accessibilityElementsHidden
      height={size}
      importantForAccessibility="no-hide-descendants"
      viewBox={markViewBox}
      width={size}
    >
      <Path
        d={markPaths.handle}
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={markStrokeWidth}
      />
      <Path
        d={markPaths.house}
        fill="none"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={markStrokeWidth}
      />
      <Path d={markPaths.leaf} fill={color} />
      <Path d={markPaths.bowl} fill={goldColor} />
      {markWheels.map((wheel) => (
        <Circle cx={wheel.cx} cy={wheel.cy} fill={goldColor} key={wheel.cx} r={wheel.r} />
      ))}
    </Svg>
  );
}

export function Logo({
  accentColor = logoDefaults.accentColor,
  color = logoDefaults.color,
  markColor = logoDefaults.markColor,
  size = 22,
}: LogoProps): JSX.Element {
  return (
    <View
      accessibilityLabel={brandName}
      accessibilityRole="image"
      style={{
        alignItems: 'center',
        flexDirection: 'row',
        gap: size * 0.4,
      }}
    >
      <Mark color={markColor} size={size * 1.7} />
      <Text
        style={{
          color,
          fontFamily: 'BricolageGrotesque_800ExtraBold',
          fontSize: size,
          fontWeight: '800',
          letterSpacing: wordmarkTracking * size,
          lineHeight: Math.round(size * 1.2),
        }}
      >
        Save <Text style={{ color: accentColor }}>&amp;</Text> Savour
      </Text>
    </View>
  );
}
