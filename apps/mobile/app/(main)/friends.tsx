import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable, StyleSheet, TextInput } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { MasterDetailLayout, EmptyDetail } from '../../src/components/MasterDetailLayout';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

type Friend = { id: string; name: string; online: boolean; level: number; avatar: string };

const DEMO: Friend[] = [
  { id: '1', name: 'Farmer Jen', online: true, level: 15, avatar: '👩‍🌾' },
  { id: '2', name: 'Barnaby Bob', online: false, level: 8, avatar: '🧑‍🌾' },
  { id: '3', name: 'Chicken Charlie', online: true, level: 22, avatar: '🐔' },
];

export default function FriendsScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('1');

  const { data } = useQuery({
    queryKey: ['friends'],
    queryFn: () => api<unknown[]>('/player/friends', { token: token! }),
    enabled: !!token,
  });

  const friends: Friend[] = useMemo(() => {
    const raw = data as { initiator?: { displayName: string }; receiver?: { displayName: string } }[] | undefined;
    if (!raw?.length) return DEMO;
    return raw.map((f, i) => ({
      id: String(i),
      name: f.initiator?.displayName ?? f.receiver?.displayName ?? 'Friend',
      online: i % 2 === 0,
      level: 5 + i * 3,
      avatar: ['👩‍🌾', '🧑‍🌾', '🐔', '🐮'][i % 4],
    }));
  }, [data]);

  const filtered = friends.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));
  const selected = filtered.find((f) => f.id === selectedId) ?? filtered[0];

  return (
    <MainShell>
      <MasterDetailLayout
        title="Friends"
        listFlex={0.4}
        listHeader={
          <TextInput
            style={styles.search}
            value={search}
            onChangeText={setSearch}
            placeholder="Add friend…"
            placeholderTextColor={colors.textMuted}
          />
        }
        list={
          filtered.length === 0 ? (
            <Text style={styles.emptyList}>No friends found</Text>
          ) : (
            filtered.map((friend) => {
              const active = friend.id === selected?.id;
              return (
                <Pressable
                  key={friend.id}
                  style={[styles.friendRow, active && styles.friendActive]}
                  onPress={() => setSelectedId(friend.id)}
                >
                  <Text style={styles.avatar}>{friend.avatar}</Text>
                  <View style={styles.friendMeta}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <View style={styles.statusRow}>
                      <View style={[styles.dot, friend.online ? styles.dotOn : styles.dotOff]} />
                      <Text style={styles.status}>{friend.online ? 'Online' : 'Offline'}</Text>
                    </View>
                  </View>
                </Pressable>
              );
            })
          )
        }
        detail={
          selected ? (
            <View style={styles.profile}>
              <Text style={styles.profileAvatar}>{selected.avatar}</Text>
              <Text style={styles.profileName}>{selected.name}</Text>
              <Text style={styles.levelBadge}>Level {selected.level}</Text>
              <Pressable style={({ pressed }) => [styles.visitBtn, pressed && styles.btnPressed]}>
                <Text style={styles.visitText}>Visit Farm</Text>
              </Pressable>
              <Pressable style={({ pressed }) => [styles.giftBtn, pressed && styles.btnPressed]}>
                <Text style={styles.giftText}>Send Gift</Text>
              </Pressable>
            </View>
          ) : (
            <EmptyDetail icon="👥" message="Add friends to visit their farms!" />
          )
        }
      />
    </MainShell>
  );
}

const styles = StyleSheet.create({
  search: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    backgroundColor: colors.canvas,
    color: colors.text,
    fontSize: 13,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    marginBottom: 6,
    backgroundColor: colors.canvas,
  },
  friendActive: { backgroundColor: '#FFF0EB', borderWidth: 2, borderColor: colors.primary },
  avatar: { fontSize: 28 },
  friendMeta: { flex: 1 },
  friendName: { fontWeight: '800', fontSize: 14, color: colors.text },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotOn: { backgroundColor: colors.success },
  dotOff: { backgroundColor: '#BDBDBD' },
  status: { fontSize: 11, color: colors.textMuted },
  emptyList: { textAlign: 'center', color: colors.textMuted, marginTop: 20 },
  profile: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  profileAvatar: { fontSize: 56 },
  profileName: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 8 },
  levelBadge: {
    marginTop: 6,
    backgroundColor: colors.meadow,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    fontWeight: '700',
    fontSize: 12,
    color: colors.text,
    overflow: 'hidden',
  },
  visitBtn: {
    marginTop: 16,
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#5FAF63',
  },
  giftBtn: {
    marginTop: 10,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
  },
  btnPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  visitText: { fontWeight: '800', color: colors.text },
  giftText: { fontWeight: '800', color: '#fff' },
});
