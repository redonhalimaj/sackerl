import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_600SemiBold } from '@expo-google-fonts/dm-sans/600SemiBold';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { DMSans_800ExtraBold } from '@expo-google-fonts/dm-sans/800ExtraBold';
import { fontFace, type FontFaceName } from '@sackerl/tokens';

/**
 * Save & Savour brand fonts, bundled with the app (no network fetch). Each weight is registered
 * under its own family name from `fontFace`, so styles pick the face that matches their weight.
 * Only the weights the app uses are bundled.
 */
export const brandFontAssets: Readonly<Record<(typeof fontFace)[FontFaceName], number>> = {
  [fontFace.display600]: BricolageGrotesque_600SemiBold,
  [fontFace.display700]: BricolageGrotesque_700Bold,
  [fontFace.display800]: BricolageGrotesque_800ExtraBold,
  [fontFace.sans400]: DMSans_400Regular,
  [fontFace.sans500]: DMSans_500Medium,
  [fontFace.sans600]: DMSans_600SemiBold,
  [fontFace.sans700]: DMSans_700Bold,
  [fontFace.sans800]: DMSans_800ExtraBold,
};
