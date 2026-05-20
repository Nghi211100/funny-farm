import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { CategoryChips } from '../../src/components/MasterDetailLayout';
import { colors } from '../../src/theme/colors';

const CHANNELS = ['Global', 'Guild', 'Trade'] as const;

const DEMO_MSGS = [
  { id: '1', user: 'Farmer Jen', avatar: '👩‍🌾', text: 'Anyone want to trade Golden Corn?', time: '2m' },
  { id: '2', user: 'SproutKing', avatar: '🌱', text: 'Just harvested 50 carrots!', time: '5m' },
  { id: '3', user: 'Barnaby Bob', avatar: '🧑‍🌾', text: 'Guild raid tonight?', time: '8m' },
];

export default function ChatScreen() {
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>('Global');
  const [messages, setMessages] = useState(DEMO_MSGS);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      { id: Date.now().toString(), user: 'You', avatar: '🌾', text: input, time: 'now' },
      ...m,
    ]);
    setInput('');
  };

  return (
    <MainShell>
      <View style={styles.row}>
        <View style={styles.chatCol}>
          <CategoryChips
            categories={CHANNELS}
            active={channel}
            onSelect={(c) => setChannel(c as (typeof CHANNELS)[number])}
          />
          <FlatList
            data={messages}
            keyExtractor={(m) => m.id}
            style={styles.list}
            renderItem={({ item }) => (
              <View style={styles.msg}>
                <Text style={styles.msgAvatar}>{item.avatar}</Text>
                <View style={styles.msgBody}>
                  <View style={styles.msgHeader}>
                    <Text style={styles.msgUser}>{item.user}</Text>
                    <Text style={styles.msgTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.msgText}>{item.text}</Text>
                </View>
              </View>
            )}
          />
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Say something…"
              placeholderTextColor={colors.textMuted}
            />
            <Pressable style={styles.send} onPress={send}>
              <Text style={styles.sendText}>Send</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.peek}>
          <Text style={styles.peekEmoji}>🌾🐄🌻</Text>
          <Text style={styles.peekLabel}>Farm peek</Text>
        </View>
      </View>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row', gap: 10 },
  chatCol: { flex: 0.38, backgroundColor: colors.card, borderRadius: 16, borderWidth: 2, borderColor: colors.border, padding: 8 },
  list: { flex: 1 },
  msg: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  msgAvatar: { fontSize: 22 },
  msgBody: { flex: 1, backgroundColor: colors.canvas, borderRadius: 12, padding: 8 },
  msgHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  msgUser: { fontWeight: '800', fontSize: 12, color: colors.text },
  msgTime: { fontSize: 10, color: colors.textMuted },
  msgText: { fontSize: 12, color: colors.text, marginTop: 2 },
  inputRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: colors.text,
  },
  send: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#E67550',
  },
  sendText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  peek: {
    flex: 1,
    backgroundColor: colors.meadow,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  peekEmoji: { fontSize: 48 },
  peekLabel: { marginTop: 8, fontWeight: '700', color: colors.textMuted },
});
