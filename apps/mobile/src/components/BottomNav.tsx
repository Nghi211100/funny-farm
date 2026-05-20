import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const TABS = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'farm', label: 'Farm', icon: '🌾' },
  { key: 'shop', label: 'Shop', icon: '🛒' },
  { key: 'friends', label: 'Friends', icon: '👥' },
  { key: 'profile', label: 'Profile', icon: '👤' },
] as const;

type TabKey = (typeof TABS)[number]['key'];

interface Props {
  active: TabKey;
  onChange: (tab: TabKey) => void;
}

export function BottomNav({ active, onChange }: Props) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => (
        <Pressable key={tab.key} style={styles.tab} onPress={() => onChange(tab.key)}>
          <Text style={styles.icon}>{tab.icon}</Text>
          <Text style={[styles.label, active === tab.key && styles.labelActive]}>
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 2,
    borderTopColor: colors.border,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center' },
  icon: { fontSize: 22 },
  label: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  labelActive: { color: colors.primary, fontWeight: '700' },
});
