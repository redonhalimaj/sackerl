import type { CSSProperties, JSX } from 'react';

import {
  brandName,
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

type LogoStyle = CSSProperties & Record<`--${string}`, string | number>;

// Fallbacks keep the logo correct where the token stylesheet is not loaded (e.g. Expo web).
const fallback = {
  amber: 'var(--amber, #E8B931)',
  amberLine: 'var(--amber-line, #C9961A)',
  ink: 'var(--ink, #1E2A1F)',
  sage: 'var(--sage, #2F7D32)',
} as const;

export function Mark({
  color = fallback.sage,
  goldColor = fallback.amber,
  size = 20,
}: MarkProps): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      style={{ display: 'inline-block', flexShrink: 0 }}
      viewBox={markViewBox}
      width={size}
    >
      <path
        d={markPaths.handle}
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={markStrokeWidth}
      />
      <path
        d={markPaths.house}
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={markStrokeWidth}
      />
      <path d={markPaths.leaf} fill={color} />
      <path d={markPaths.bowl} fill={goldColor} />
      {markWheels.map((wheel) => (
        <circle cx={wheel.cx} cy={wheel.cy} fill={goldColor} key={wheel.cx} r={wheel.r} />
      ))}
    </svg>
  );
}

export function Logo({
  accentColor = fallback.amberLine,
  color = fallback.ink,
  markColor,
  size = 22,
}: LogoProps): JSX.Element {
  const logoStyle: LogoStyle = {
    '--sk-logo-color': color,
    '--sk-logo-gap': `${size * 0.4}px`,
    '--sk-logo-size': `${size}px`,
    '--sk-logo-tracking': `${wordmarkTracking * size}px`,
    alignItems: 'center',
    color,
    display: 'inline-flex',
    gap: size * 0.4,
    lineHeight: 1,
  };

  return (
    <span aria-label={brandName} className="sk-logo" role="img" style={logoStyle}>
      <Mark color={markColor ?? fallback.sage} size={size * 1.7} />
      <span
        aria-hidden="true"
        className="sk-logo__wordmark"
        style={{
          fontFamily:
            "var(--font-display, 'Bricolage Grotesque', 'BricolageGrotesque_800ExtraBold', system-ui, sans-serif)",
          fontSize: size,
          fontWeight: 800,
          letterSpacing: wordmarkTracking * size,
          whiteSpace: 'nowrap',
        }}
      >
        Save <span style={{ color: accentColor }}>&amp;</span> Savour
      </span>
    </span>
  );
}
