import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { colors } from '../theme/colors';

const RAIL_ITEMS = [
  { key: 'home', label: 'Home', icon: '🏠', href: '/(main)/home' },
  { key: 'farm', label: 'Farm', icon: '🌾', href: '/(main)/farm' },
  { key: 'shop', label: 'Shop', icon: '🛒', href: '/(main)/shop' },
  { key: 'friends', label: 'Social', icon: '👥', href: '/(main)/friends' },
  { key: 'more', label: 'More', icon: '⚙️', href: '/(main)/settings' },
] as const;

export type SideRailKey = (typeof RAIL_ITEMS)[number]['key'];

function activeKeyFromPath(pathname: string): SideRailKey {
  if (pathname.includes('/farm')) return 'farm';
  if (pathname.includes('/shop')) return 'shop';
  if (pathname.includes('/friends') || pathname.includes('/guild') || pathname.includes('/chat'))
    return 'friends';
  if (
    pathname.includes('/settings') ||
    pathname.includes('/profile') ||
    pathname.includes('/leaderboard') ||
    pathname.includes('/inventory') ||
    pathname.includes('/trade')
  )
    return 'more';
  return 'home';
}

export function SideRail() {
  const router = useRouter();
  const pathname = usePathname();
  const active = activeKeyFromPath(pathname);

  return (
    <View style={styles.rail}>
      {RAIL_ITEMS.map((item) => {
        const isActive = active === item.key;
        return (
          <Pressable
            key={item.key}
            style={[styles.item, isActive && styles.itemActive]}
            onPress={() => router.push(item.href as never)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            <Text style={styles.icon}>{item.icon}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rail: {
    width: 56,
    backgroundColor: colors.card,
    borderRightWidth: 2,
    borderRightColor: colors.border,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  item: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#E67550',
  },
  icon: { fontSize: 22 },
});
