import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface Props {
  coins?: number;
  gems?: number;
  energy?: number;
  energyMax?: number;
}

export function GameHud({ coins = 1200, gems = 50, energy = 45, energyMax = 50 }: Props) {
  const energyPct = Math.min(100, Math.round((energy / energyMax) * 100));

  return (
    <View style={styles.hud}>
      <View style={styles.chip}>
        <Text style={styles.chipIcon}>🪙</Text>
        <Text style={styles.chipText}>{coins.toLocaleString()}</Text>
      </View>
      <View style={styles.chip}>
        <Text style={styles.chipIcon}>💎</Text>
        <Text style={styles.chipText}>{gems}</Text>
      </View>
      <View style={[styles.chip, styles.energyChip]}>
        <Text style={styles.chipIcon}>⚡</Text>
        <View style={styles.energyTrack}>
          <View style={[styles.energyFill, { width: `${energyPct}%` }]} />
        </View>
        <Text style={styles.energyLabel}>
          {energy}/{energyMax}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    alignSelf: 'flex-start',
  },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  chipIcon: { fontSize: 16 },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.text },
  energyChip: { flex: 1, minWidth: 120 },
  energyTrack: {
    flex: 1,
    height: 10,
    backgroundColor: colors.canvas,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  energyFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 8 },
  energyLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, minWidth: 36 },
});
