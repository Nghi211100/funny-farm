import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MainShell } from '../../src/components/MainShell';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

const BADGES = ['🌱', '🌾', '👥', '🏆', '💎'];

export default function ProfileScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();
  const { data } = useQuery({
    queryKey: ['profile'],
    queryFn: () =>
      api<{ displayName: string; coins: number; gems: number; farm?: { level: number } }>('/player/me', {
        token: token!,
      }),
    enabled: !!token,
  });

  const name = data?.displayName ?? 'Farmer Luna';

  return (
    <MainShell>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.row}>
          <Text style={styles.avatar}>👩‍🌾</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{name}</Text>
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statVal}>{data?.coins?.toLocaleString() ?? '12,500'}</Text>
                <Text style={styles.statLbl}>Coins</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statVal}>{data?.gems ?? 450}</Text>
                <Text style={styles.statLbl}>Gems</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statVal}>Lv.{data?.farm?.level ?? 24}</Text>
                <Text style={styles.statLbl}>Farm</Text>
              </View>
            </View>
          </View>
        </View>
        <Text style={styles.section}>Achievements</Text>
        <View style={styles.badgeRow}>
          {BADGES.map((b, i) => (
            <View key={i} style={styles.badge}>
              <Text style={styles.badgeIcon}>{b}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.settingsLink} onPress={() => router.push('/(main)/settings')}>
          <Text style={styles.settingsText}>⚙️ Settings</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}
          onPress={async () => {
            await logout();
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 12 },
  row: { flexDirection: 'row', gap: 16, alignItems: 'center', marginBottom: 12 },
  avatar: { fontSize: 72 },
  info: { flex: 1 },
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  statsRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 10,
    alignItems: 'center',
  },
  statVal: { fontSize: 16, fontWeight: '800', color: colors.primary },
  statLbl: { fontSize: 10, color: colors.textMuted, marginTop: 2 },
  section: { fontSize: 14, fontWeight: '800', color: colors.text, marginBottom: 8 },
  badgeRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.meadow,
    borderWidth: 2,
    borderColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIcon: { fontSize: 24 },
  settingsLink: { paddingVertical: 10, marginBottom: 8 },
  settingsText: { fontSize: 16, fontWeight: '700', color: colors.text },
  logout: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
  },
  logoutPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  logoutText: { color: '#fff', fontWeight: '800' },
});
