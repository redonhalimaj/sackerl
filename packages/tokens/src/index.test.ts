import { describe, expect, it } from 'vitest';

import { colorTokens, cssVariables, fontFace, nativeTypography, typography } from './index';

describe('design tokens', () => {
  it('maps every color token to a CSS variable export', () => {
    for (const token of Object.values(colorTokens)) {
      expect(cssVariables[token.cssVariable]).toBe(token.value);
      expect(token.oklch).toMatch(/^oklch\(/);
    }
  });

  it('defines the SCKRL-003 app text scale with stable tracking', () => {
    expect(typography.display).toMatchObject({ fontSize: 56, fontWeight: '700' });
    expect(typography.headline).toMatchObject({ fontSize: 32, fontWeight: '600' });
    expect(typography.title).toMatchObject({ fontSize: 22, fontWeight: '600' });
    expect(typography.body).toMatchObject({ fontSize: 16, fontWeight: '500' });
    expect(typography.caption).toMatchObject({ fontSize: 13, fontWeight: '500' });

    for (const style of Object.values(typography)) {
      expect(style.letterSpacing).toBe(0);
    }
  });

  it('provides native typography variants for iOS and Android', () => {
    expect(nativeTypography.ios.body.fontFamily).toBe(fontFace.sans500);
    expect(nativeTypography.android.body.fontFamily).toBe(fontFace.sans500);
    expect(nativeTypography.ios.headline.fontFamily).toBe(fontFace.display600);
    expect(nativeTypography.android.display.fontFamily).toBe(fontFace.display700);
  });

  it('matches each native face to the style weight (Save & Savour fonts)', () => {
    expect(nativeTypography.ios.caption.fontFamily).toBe('DMSans_500Medium');
    expect(nativeTypography.ios.meta.fontFamily).toBe('DMSans_400Regular');
    expect(fontFace.display800).toBe('BricolageGrotesque_800ExtraBold');
  });

  it('keeps readable text colours at WCAG AA contrast on the warm-white background', () => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => {
        const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
      return (hi + 0.05) / (lo + 0.05);
    };
    for (const text of ['ink', 'inkSoft', 'mute', 'sage', 'sageDeep', 'amberDeep'] as const) {
      expect(contrast(colorTokens[text].value, colorTokens.bg.value)).toBeGreaterThanOrEqual(4.5);
    }
    expect(
      contrast(colorTokens.amberDeep.value, colorTokens.amberSoft.value),
    ).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colorTokens.sageDeep.value, colorTokens.sageSoft.value)).toBeGreaterThanOrEqual(
      4.5,
    );
  });
});
