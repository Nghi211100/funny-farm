import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, Text, StyleSheet } from 'react-native';
import { MainShell } from '../../src/components/MainShell';
import {
  MasterDetailLayout,
  CategoryChips,
  DetailCard,
  EmptyDetail,
} from '../../src/components/MasterDetailLayout';
import { useAuthStore } from '../../src/store/useAuthStore';
import { api } from '../../src/services/api';
import { colors } from '../../src/theme/colors';

const CATEGORIES = ['All', 'Seeds', 'Crops', 'Tools'] as const;
const CATEGORY_ICONS: Record<string, string> = {
  Seeds: '🌱',
  Crops: '🥕',
  Tools: '🔧',
  default: '📦',
};

type InvRow = { item: { name: string; category: string }; quantity: number };

const DEMO: InvRow[] = [
  { item: { name: 'Carrot Seed', category: 'Seeds' }, quantity: 24 },
  { item: { name: 'Sunflower Seed', category: 'Seeds' }, quantity: 8 },
  { item: { name: 'Fresh Carrot', category: 'Crops' }, quantity: 12 },
  { item: { name: 'Watering Can', category: 'Tools' }, quantity: 1 },
];

export default function InventoryScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { data } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => api<InvRow[]>('/inventory', { token: token! }),
    enabled: !!token,
  });

  const items = data?.length ? data : DEMO;

  const filtered = useMemo(() => {
    if (category === 'All') return items;
    return items.filter((r) => r.item.category === category);
  }, [items, category]);

  const selected = filtered[selectedIndex];

  return (
    <MainShell>
      <MasterDetailLayout
        title="My Bag"
        listHeader={
          <CategoryChips
            categories={CATEGORIES}
            active={category}
            onSelect={(c) => {
              setCategory(c as (typeof CATEGORIES)[number]);
              setSelectedIndex(0);
            }}
          />
        }
        list={
          filtered.length === 0 ? (
            <Text style={styles.emptyList}>No items in this category</Text>
          ) : (
            filtered.map((row, i) => {
              const active = i === selectedIndex;
              return (
                <Pressable
                  key={`${row.item.name}-${i}`}
                  style={[styles.slot, active && styles.slotActive]}
                  onPress={() => setSelectedIndex(i)}
                >
                  <Text style={styles.slotIcon}>
                    {CATEGORY_ICONS[row.item.category] ?? CATEGORY_ICONS.default}
                  </Text>
                  <Text style={styles.slotName} numberOfLines={1}>
                    {row.item.name}
                  </Text>
                  <Text style={styles.slotQty}>x{row.quantity}</Text>
                </Pressable>
              );
            })
          )
        }
        detail={
          selected ? (
            <DetailCard
              icon={CATEGORY_ICONS[selected.item.category] ?? CATEGORY_ICONS.default}
              name={selected.item.name}
              quantity={selected.quantity}
              description={`A cozy ${selected.item.category.toLowerCase()} item for Farmer Luna's barn.`}
              actionLabel={selected.item.category === 'Seeds' ? 'Plant' : 'Use'}
              onAction={() => {}}
            />
          ) : (
            <EmptyDetail icon="📦" message="Your bag is empty — visit the shop!" />
          )
        }
      />
    </MainShell>
  );
}

const styles = StyleSheet.create({
  slot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    marginBottom: 6,
    borderRadius: 12,
    backgroundColor: colors.canvas,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  slotActive: { borderColor: colors.primary, backgroundColor: '#FFF0EB' },
  slotIcon: { fontSize: 20 },
  slotName: { flex: 1, fontWeight: '700', fontSize: 13, color: colors.text },
  slotQty: { fontSize: 12, fontWeight: '700', color: colors.primary },
  emptyList: { textAlign: 'center', color: colors.textMuted, marginTop: 24, fontSize: 13 },
});
