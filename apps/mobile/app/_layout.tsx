import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PlacementToastHost } from '../components/PlacementToast';
import { AuthRouteGate, AuthSessionProvider } from '../lib/auth-session';
import { brandFontAssets } from '../lib/brand-fonts';

export default function RootLayout() {
  // The fonts ship inside the app bundle, so this resolves almost at once. If loading fails,
  // the app still renders with system fonts rather than staying blank.
  const [fontsLoaded, fontError] = useFonts(brandFontAssets);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AuthSessionProvider>
      <AuthRouteGate />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="storage-zones" />
        <Stack.Screen name="add-item" />
        <Stack.Screen name="receipt-review/[id]" />
        <Stack.Screen name="receipt-placement/[id]" />
        <Stack.Screen name="recipe/[id]" />
        <Stack.Screen name="suggestions" />
        <Stack.Screen name="shopping-list" />
        <Stack.Screen name="use-soon" />
        <Stack.Screen name="(tabs)" />
      </Stack>
      <PlacementToastHost />
      <StatusBar style="auto" />
    </AuthSessionProvider>
  );
}
