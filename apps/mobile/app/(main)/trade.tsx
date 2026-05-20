import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { colors } from '../../src/theme/colors';

const YOUR_ITEMS = ['🌽', '🥕', null, null, null, null];
const THEIR_ITEMS = ['🌻', null, '🪙', null, null, null];

function SlotGrid({ items, title }: { items: (string | null)[]; title: string }) {
  return (
    <View style={styles.column}>
      <Text style={styles.colTitle}>{title}</Text>
      <View style={styles.grid}>
        {items.map((item, i) => (
          <View key={i} style={styles.slot}>
            <Text style={styles.slotEmoji}>{item ?? '⬜'}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function TradeScreen() {
  return (
    <MainShell>
      <Text style={styles.partner}>Trading with Barnaby Bob</Text>
      <View style={styles.tradeRow}>
        <SlotGrid items={YOUR_ITEMS} title="Your Offer" />
        <Text style={styles.arrow}>⇄</Text>
        <SlotGrid items={THEIR_ITEMS} title="Their Offer" />
      </View>
      <View style={styles.actions}>
        <Pressable style={({ pressed }) => [styles.accept, pressed && styles.btnPressed]}>
          <Text style={styles.acceptText}>Accept Trade</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.decline, pressed && styles.btnPressed]}>
          <Text style={styles.declineText}>Decline</Text>
        </Pressable>
      </View>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  partner: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 8 },
  tradeRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  column: { flex: 1 },
  colTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, marginBottom: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  slot: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotEmoji: { fontSize: 22 },
  arrow: { fontSize: 28, color: colors.primary, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: 10, justifyContent: 'center', marginTop: 8 },
  accept: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#5FAF63',
  },
  decline: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
  },
  btnPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  acceptText: { fontWeight: '800', color: colors.text },
  declineText: { fontWeight: '800', color: '#fff' },
});
