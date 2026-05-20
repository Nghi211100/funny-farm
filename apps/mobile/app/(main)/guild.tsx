import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

const MEMBERS = ['👩‍🌾', '🧑‍🌾', '🐔', '🐮', '🐷'];

const PERKS = [
  { icon: '🪙', title: 'Coin Bonus', sub: '+10% harvest coins' },
  { icon: '🌱', title: 'Faster Growth', sub: '5 min reduction' },
];

export default function GuildScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const { data } = useQuery({
    queryKey: ['guilds'],
    queryFn: () => api<{ name: string; level: number }[]>('/guild', { token: token! }),
    enabled: !!token,
  });

  const guild = data?.[0] ?? { name: 'Meadow Guild', level: 15 };

  return (
    <MainShell>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>{guild.name}</Text>
        <Text style={styles.levelBadge}>Lv.{guild.level}</Text>
      </View>

      <Text style={styles.sectionLabel}>Members</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.memberRow}>
        {MEMBERS.map((avatar, i) => (
          <View key={i} style={styles.member}>
            <Text style={styles.memberAvatar}>{avatar}</Text>
            <Text style={styles.memberName}>Farmer {i + 1}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.perkRow}>
        {PERKS.map((perk) => (
          <View key={perk.title} style={styles.perkCard}>
            <Text style={styles.perkIcon}>{perk.icon}</Text>
            <Text style={styles.perkTitle}>{perk.title}</Text>
            <Text style={styles.perkSub}>{perk.sub}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable style={({ pressed }) => [styles.joinBtn, pressed && styles.btnPressed]}>
          <Text style={styles.joinText}>Join Guild</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.createBtn, pressed && styles.btnPressed]}>
          <Text style={styles.createText}>Create Guild</Text>
        </Pressable>
      </View>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.meadow,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.secondary,
    padding: 14,
    marginBottom: 10,
  },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  levelBadge: {
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    fontWeight: '800',
    color: colors.primary,
    overflow: 'hidden',
  },
  sectionLabel: { fontSize: 14, fontWeight: '800', color: colors.text, marginBottom: 6 },
  memberRow: { gap: 10, marginBottom: 10 },
  member: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 10,
    width: 72,
  },
  memberAvatar: { fontSize: 28 },
  memberName: { fontSize: 10, fontWeight: '700', color: colors.textMuted, marginTop: 4 },
  perkRow: { flexDirection: 'row', gap: 10, flex: 1 },
  perkCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  perkIcon: { fontSize: 28 },
  perkTitle: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: 6 },
  perkSub: { fontSize: 11, color: colors.textMuted, textAlign: 'center', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 10, justifyContent: 'flex-end', marginTop: 8 },
  joinBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderBottomWidth: 3,
    borderBottomColor: '#5FAF63',
  },
  createBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderBottomWidth: 3,
    borderBottomColor: '#E67550',
  },
  btnPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 1 },
  joinText: { fontWeight: '800', color: colors.text },
  createText: { fontWeight: '800', color: '#fff' },
});
