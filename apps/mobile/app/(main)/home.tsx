import { Text, StyleSheet, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MainShell } from '../../src/components/MainShell';
import { colors } from '../../src/theme/colors';

const CARDS = [
  {
    title: '🌾 Go to Farm',
    sub: 'Plant, water & harvest',
    href: '/(main)/farm' as const,
  },
  {
    title: '🛒 Visit Shop',
    sub: 'Seeds & decorations',
    href: '/(main)/shop' as const,
  },
  {
    title: '👥 Friends Online',
    sub: 'Visit cozy barns',
    href: '/(main)/friends' as const,
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <MainShell>
      <Text style={styles.welcome}>Welcome back, Farmer Luna!</Text>
      <View style={styles.cardRow}>
        {CARDS.map((card) => (
          <Pressable
            key={card.href}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={() => router.push(card.href)}
          >
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardSub}>{card.sub}</Text>
          </Pressable>
        ))}
      </View>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  welcome: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
  },
  cardRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'stretch',
  },
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 16,
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: colors.border,
  },
  cardPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  cardTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  cardSub: { color: colors.textMuted, marginTop: 6, fontSize: 13 },
});
