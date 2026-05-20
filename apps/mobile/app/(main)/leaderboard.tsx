import { useQuery } from '@tanstack/react-query';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

type Entry = { rank: number; displayName: string; score: number };

const DEMO: Entry[] = [
  { rank: 1, displayName: 'Farmer Luna', score: 15240 },
  { rank: 2, displayName: 'SproutKing', score: 14800 },
  { rank: 3, displayName: 'Barnaby Bob', score: 12100 },
  { rank: 4, displayName: 'Chicken Charlie', score: 9800 },
  { rank: 5, displayName: 'Farmer Jen', score: 8500 },
];

const PODIUM_STYLE = [
  { bg: colors.accent, label: '🥇', height: 72 },
  { bg: '#E0E0E0', label: '🥈', height: 56 },
  { bg: '#FFCC80', label: '🥉', height: 48 },
];

export default function LeaderboardScreen() {
  const { data } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => api<Entry[]>('/leaderboard'),
  });

  const entries = data?.length ? data : DEMO;
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <MainShell>
      <Text style={styles.title}>Top Farmers</Text>
      <View style={styles.podium}>
        {[1, 0, 2].map((idx) => {
          const e = top3[idx];
          if (!e) return null;
          const style = PODIUM_STYLE[idx];
          return (
            <View key={e.rank} style={[styles.podiumSlot, { height: style.height }]}>
              <Text style={styles.podiumMedal}>{style.label}</Text>
              <Text style={styles.podiumName} numberOfLines={1}>
                {e.displayName}
              </Text>
              <Text style={styles.podiumScore}>{e.score.toLocaleString()} pts</Text>
            </View>
          );
        })}
      </View>
      <FlatList
        data={rest}
        keyExtractor={(e) => String(e.rank)}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.rank}>#{item.rank}</Text>
            <Text style={styles.rowAvatar}>🌾</Text>
            <Text style={styles.rowName}>{item.displayName}</Text>
            <Text style={styles.rowScore}>{item.score.toLocaleString()} pts</Text>
          </View>
        )}
      />
    </MainShell>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 8 },
  podium: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 10, marginBottom: 10 },
  podiumSlot: {
    flex: 1,
    maxWidth: 120,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  podiumMedal: { fontSize: 24 },
  podiumName: { fontSize: 11, fontWeight: '800', color: colors.text, marginTop: 4 },
  podiumScore: { fontSize: 10, color: colors.primary, fontWeight: '700' },
  list: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    backgroundColor: colors.card,
    borderRadius: 14,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: colors.border,
  },
  rank: { width: 28, fontWeight: '800', color: colors.textMuted },
  rowAvatar: { fontSize: 20 },
  rowName: { flex: 1, fontWeight: '700', color: colors.text },
  rowScore: { fontWeight: '800', color: colors.primary, fontSize: 12 },
});
