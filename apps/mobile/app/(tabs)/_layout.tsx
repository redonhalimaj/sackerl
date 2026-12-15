import { colors, fontFace } from '@sackerl/tokens';
import { iconDefinitions, resolveIconName, type IconName } from '@sackerl/ui';
import { Tabs, type BottomTabBarProps } from 'expo-router/js-tabs';
import type { JSX } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type TabConfig = {
  readonly icon: IconName;
  readonly label: string;
  readonly name: string;
  readonly primary?: boolean | undefined;
  readonly testID: string;
};

const tabs: readonly TabConfig[] = [
  { icon: 'home', label: 'Home', name: 'index', testID: 'tabs.home' },
  { icon: 'grid', label: 'Stock', name: 'stock', testID: 'tabs.stock' },
  { icon: 'scan', label: 'Scan', name: 'scan', primary: true, testID: 'tabs.scan' },
  { icon: 'clock', label: 'Expiring', name: 'expiring', testID: 'tabs.expiring' },
  { icon: 'settings', label: 'Settings', name: 'settings', testID: 'tabs.settings' },
];

type TabIconProps = {
  readonly color: string;
  readonly name: IconName;
  readonly size?: number | undefined;
  readonly sw?: number | undefined;
};

function TabIcon({ color, name, size = 22, sw = 1.6 }: TabIconProps): JSX.Element {
  const resolvedName = resolveIconName(name);

  return (
    <Svg
      accessibilityElementsHidden
      fill="none"
      height={size}
      importantForAccessibility="no-hide-descendants"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={sw}
      viewBox="0 0 24 24"
      width={size}
    >
      {iconDefinitions[resolvedName].map((primitive, index) => {
        if (primitive.type === 'path') {
          return <Path d={primitive.d} key={index} />;
        }

        if (primitive.type === 'circle') {
          return <Circle cx={primitive.cx} cy={primitive.cy} key={index} r={primitive.r} />;
        }

        return (
          <Rect
            height={primitive.height}
            key={index}
            rx={primitive.rx}
            width={primitive.width}
            x={primitive.x}
            y={primitive.y}
          />
        );
      })}
    </Svg>
  );
}

function SackerlTabBar({
  descriptors,
  navigateToTab,
  state,
}: BottomTabBarProps): JSX.Element | null {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index];

  if (activeRoute?.name === 'scan') {
    return null;
  }

  return (
    <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {tabs.map((tab) => {
        const routeIndex = state.routes.findIndex((route) => route.name === tab.name);
        const route = state.routes[routeIndex];
        const isActive = state.index === routeIndex;
        // Save & Savour tab bar: grass-green active tab, readable muted ink for the rest.
        const color = isActive ? colors.sage : colors.mute;
        const options = route ? descriptors[route.key]?.options : undefined;

        return (
          <Pressable
            accessibilityLabel={options?.tabBarAccessibilityLabel ?? tab.label}
            accessibilityRole="button"
            accessibilityState={isActive ? { selected: true } : undefined}
            key={tab.name}
            onPress={() => {
              if (route && !isActive) {
                navigateToTab(route.key);
              }
            }}
            style={[styles.tab, tab.primary ? styles.primaryTab : null]}
            testID={tab.testID}
          >
            {tab.primary ? (
              <View style={styles.fab}>
                <TabIcon color={colors.ink} name={tab.icon} size={24} sw={2.2} />
              </View>
            ) : (
              <TabIcon color={color} name={tab.icon} size={24} sw={isActive ? 2.2 : 1.8} />
            )}
            <Text
              style={[
                styles.tabLabel,
                isActive || tab.primary ? styles.tabLabelActive : null,
                { color: tab.primary ? colors.ink : color },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <SackerlTabBar {...props} />}>
      {tabs.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.label }} />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  fab: {
    alignItems: 'center',
    backgroundColor: colors.amber,
    borderColor: colors.bg,
    borderRadius: 32,
    borderWidth: 4,
    height: 64,
    justifyContent: 'center',
    shadowColor: colors.amberLine,
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    width: 64,
  },
  primaryTab: {
    marginTop: -30,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    gap: 3,
    justifyContent: 'flex-end',
    minHeight: 52,
    paddingHorizontal: 4,
    paddingTop: 6,
  },
  tabBar: {
    alignItems: 'flex-end',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    minHeight: 80,
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  tabLabel: {
    fontFamily: fontFace.sans500,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 15,
  },
  tabLabelActive: {
    fontFamily: fontFace.sans700,
    fontWeight: '700',
  },
});
