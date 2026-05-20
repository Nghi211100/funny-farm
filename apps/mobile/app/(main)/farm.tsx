import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable, StyleSheet, FlatList, Alert } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { CropState } from '@funny-farm/shared';
import { colors } from '../../src/theme/colors';

const STATE_EMOJI: Record<string, string> = {
  EMPTY: '⬜',
  PLANTED: '🌱',
  GROWING: '💧',
  READY: '🌻',
  HARVESTED: '✅',
};

const ACTIONS = [
  { key: 'plant', label: 'Plant', icon: '🌱' },
  { key: 'water', label: 'Water', icon: '💧' },
  { key: 'harvest', label: 'Harvest', icon: '🌾' },
] as const;

export default function FarmScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const { data, refetch } = useQuery({
    queryKey: ['farm'],
    queryFn: () =>
      api<{ plots: { id: string; index: number; unlocked: boolean; cropState: string }[] }>(
        '/farm',
        { token: token! },
      ),
    enabled: !!token,
  });

  const plots =
    data?.plots ??
    Array.from({ length: 10 }, (_, i) => ({
      id: `placeholder-${i}`,
      index: i,
      unlocked: i < 6,
      cropState: i === 2 ? CropState.READY : i === 1 ? CropState.GROWING : CropState.EMPTY,
    }));

  const harvest = async (plotId: string) => {
    try {
      await api('/farm/harvest', {
        method: 'POST',
        token: token!,
        body: JSON.stringify({ plotId }),
      });
      refetch();
    } catch (e) {
      Alert.alert('Harvest failed', (e as Error).message);
    }
  };

  return (
    <MainShell>
      <View style={styles.playRow}>
        <View style={styles.playfield}>
          <Text style={styles.playTitle}>My Farm</Text>
          <FlatList
            data={plots}
            numColumns={5}
            keyExtractor={(p) => p.id}
            scrollEnabled={false}
            columnWrapperStyle={styles.plotRow}
            contentContainerStyle={styles.grid}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.plot, !item.unlocked && styles.locked]}
                onPress={() => item.cropState === CropState.READY && harvest(item.id)}
              >
                <Text style={styles.emoji}>
                  {item.unlocked ? (STATE_EMOJI[item.cropState] ?? '❓') : '🔒'}
                </Text>
                <Text style={styles.index}>#{item.index + 1}</Text>
              </Pressable>
            )}
          />
        </View>

        <View style={styles.toolbar}>
          {ACTIONS.map((action) => (
            <Pressable
              key={action.key}
              style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  playRow: { flex: 1, flexDirection: 'row', gap: 10 },
  playfield: {
    flex: 1,
    backgroundColor: colors.meadow,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.secondary,
    padding: 10,
  },
  playTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
  },
  grid: { gap: 6 },
  plotRow: { gap: 6, marginBottom: 6 },
  plot: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 72,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locked: { backgroundColor: '#E0E0E0', borderColor: '#BDBDBD' },
  emoji: { fontSize: 22 },
  index: { fontSize: 9, color: colors.textMuted, marginTop: 2 },
  toolbar: {
    width: 72,
    justifyContent: 'center',
    gap: 8,
  },
  actionBtn: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: colors.primary,
  },
  actionPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  actionIcon: { fontSize: 20 },
  actionLabel: { fontSize: 10, fontWeight: '700', color: colors.text, marginTop: 2 },
});
