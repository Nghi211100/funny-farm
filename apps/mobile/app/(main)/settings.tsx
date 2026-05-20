import { Text, StyleSheet, Switch, View, Pressable, ScrollView } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { colors } from '../../src/theme/colors';
import { useState } from 'react';

const TOGGLES = [
  { key: 'sound', label: 'Sound effects' },
  { key: 'music', label: 'Music' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'haptics', label: 'Haptics' },
] as const;

export default function SettingsScreen() {
  const [flags, setFlags] = useState({
    sound: true,
    music: true,
    notifications: true,
    haptics: false,
  });

  const toggle = (key: keyof typeof flags) =>
    setFlags((f) => ({ ...f, [key]: !f[key] }));

  return (
    <MainShell>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Settings</Text>
        {TOGGLES.map((row) => (
          <View key={row.key} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Switch value={flags[row.key]} onValueChange={() => toggle(row.key)} />
          </View>
        ))}
        <View style={styles.row}>
          <Text style={styles.label}>Language</Text>
          <Text style={styles.lang}>English</Text>
        </View>
        <Pressable style={styles.linkRow}>
          <Text style={styles.link}>Privacy Policy</Text>
        </Pressable>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Pressable style={({ pressed }) => [styles.save, pressed && styles.savePressed]}>
          <Text style={styles.saveText}>Save Changes</Text>
        </Pressable>
      </ScrollView>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: colors.card,
    borderRadius: 16,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: colors.border,
  },
  label: { color: colors.text, fontSize: 15, fontWeight: '600' },
  lang: { color: colors.primary, fontWeight: '800' },
  linkRow: { paddingVertical: 12 },
  link: { color: colors.textMuted, fontWeight: '700', textDecorationLine: 'underline' },
  version: { textAlign: 'center', color: colors.textMuted, marginVertical: 12, fontSize: 12 },
  save: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
    marginTop: 4,
  },
  savePressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  saveText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
