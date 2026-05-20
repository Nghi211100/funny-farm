import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable, StyleSheet, ScrollView, Alert } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import { CategoryChips } from '../../src/components/MasterDetailLayout';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

const TABS = ['Seeds', 'Decor', 'Boosts'] as const;

type Listing = { id: string; price: number; item: { id: string; name: string } };

const DEMO: Listing[] = [
  { id: '1', price: 50, item: { id: 'corn', name: 'Golden Corn Seeds' } },
  { id: '2', price: 80, item: { id: 'sun', name: 'Sunflower Seeds' } },
  { id: '3', price: 120, item: { id: 'scare', name: 'Barn Buddy Scarecrow' } },
  { id: '4', price: 200, item: { id: 'boost', name: '2× Growth Boost' } },
];

const ICONS = ['🌽', '🌻', '🎃', '⚡', '🚜', '🌱'];

export default function ShopScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Seeds');

  const { data, refetch } = useQuery({
    queryKey: ['shop'],
    queryFn: () => api<Listing[]>('/shop', { token: token! }),
    enabled: !!token,
  });

  const listings = data?.length ? data : DEMO;

  const buy = async (itemId: string) => {
    try {
      await api('/shop/buy', {
        method: 'POST',
        token: token!,
        body: JSON.stringify({ itemId, quantity: 1 }),
      });
      refetch();
    } catch (e) {
      Alert.alert('Purchase failed', (e as Error).message);
    }
  };

  return (
    <MainShell>
      <Text style={styles.title}>Shop</Text>
      <View style={styles.dealBanner}>
        <Text style={styles.dealTag}>Daily Deal</Text>
        <Text style={styles.dealText}>50% off Sunflower Seeds — today only!</Text>
      </View>
      <CategoryChips categories={TABS} active={tab} onSelect={(c) => setTab(c as (typeof TABS)[number])} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
        {listings.map((item, i) => (
          <View key={item.id} style={styles.productCard}>
            <Text style={styles.productIcon}>{ICONS[i % ICONS.length]}</Text>
            <Text style={styles.productName} numberOfLines={2}>
              {item.item.name}
            </Text>
            <Text style={styles.price}>{item.price} coins</Text>
            <Pressable
              style={({ pressed }) => [styles.buyBtn, pressed && styles.buyPressed]}
              onPress={() => buy(item.item.id)}
            >
              <Text style={styles.buyText}>Buy</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </MainShell>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 6 },
  dealBanner: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F9A825',
    padding: 10,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dealTag: {
    backgroundColor: colors.card,
    fontWeight: '800',
    fontSize: 11,
    color: colors.text,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  dealText: { flex: 1, fontSize: 13, fontWeight: '700', color: colors.text },
  carousel: { gap: 10, paddingVertical: 4 },
  productCard: {
    width: 140,
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: colors.border,
  },
  productIcon: { fontSize: 36, marginBottom: 6 },
  productName: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    minHeight: 34,
  },
  price: { fontSize: 12, fontWeight: '700', color: colors.primary, marginTop: 4 },
  buyBtn: {
    marginTop: 10,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#E67550',
  },
  buyPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 1 },
  buyText: { color: '#fff', fontWeight: '800', fontSize: 13 },
});
