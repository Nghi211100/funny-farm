import { ReactNode } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors } from '../theme/colors';

interface Props {
  title: string;
  listHeader?: ReactNode;
  list: ReactNode;
  detail: ReactNode;
  listFlex?: number;
}

/** Landscape master-detail — list left, detail right */
export function MasterDetailLayout({
  title,
  listHeader,
  list,
  detail,
  listFlex = 0.35,
}: Props) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.row}>
        <View style={[styles.listPane, { flex: listFlex }]}>
          {listHeader}
          <ScrollView style={styles.listScroll} showsVerticalScrollIndicator={false}>
            {list}
          </ScrollView>
        </View>
        <View style={[styles.detailPane, { flex: 1 - listFlex }]}>{detail}</View>
      </View>
    </View>
  );
}

export function CategoryChips({
  categories,
  active,
  onSelect,
}: {
  categories: readonly string[];
  active: string;
  onSelect: (c: string) => void;
}) {
  return (
    <View style={chipStyles.row}>
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <Pressable key={cat} onPress={() => onSelect(cat)}>
            <Text style={[chipStyles.chip, isActive && chipStyles.chipActive]}>{cat}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function DetailCard({
  icon,
  name,
  quantity,
  description,
  actionLabel,
  onAction,
}: {
  icon: string;
  name: string;
  quantity: number;
  description: string;
  actionLabel: string;
  onAction?: () => void;
}) {
  return (
    <View style={detailStyles.card}>
      <Text style={detailStyles.icon}>{icon}</Text>
      <Text style={detailStyles.name}>{name}</Text>
      <Text style={detailStyles.qty}>x{quantity}</Text>
      <Text style={detailStyles.desc}>{description}</Text>
      {onAction ? (
        <Pressable style={({ pressed }) => [detailStyles.cta, pressed && detailStyles.ctaPressed]} onPress={onAction}>
          <Text style={detailStyles.ctaText}>{actionLabel}</Text>
        </Pressable>
      ) : (
        <View style={detailStyles.ctaDisabled}>
          <Text style={detailStyles.ctaText}>{actionLabel}</Text>
        </View>
      )}
    </View>
  );
}

export function EmptyDetail({ icon, message }: { icon: string; message: string }) {
  return (
    <View style={detailStyles.empty}>
      <Text style={detailStyles.emptyIcon}>{icon}</Text>
      <Text style={detailStyles.emptyText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 8 },
  row: { flex: 1, flexDirection: 'row', gap: 10 },
  listPane: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 8,
  },
  listScroll: { flex: 1 },
  detailPane: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 12,
    justifyContent: 'center',
  },
});

const chipStyles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  chip: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.text,
    backgroundColor: colors.meadow,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: 'hidden',
  },
  chipActive: { backgroundColor: colors.primary, color: '#fff' },
});

const detailStyles = StyleSheet.create({
  card: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  icon: { fontSize: 48, marginBottom: 8 },
  name: { fontSize: 20, fontWeight: '800', color: colors.text },
  qty: { fontSize: 14, fontWeight: '700', color: colors.primary, marginTop: 4 },
  desc: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 12,
    lineHeight: 20,
  },
  cta: {
    marginTop: 16,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
  },
  ctaPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  ctaDisabled: {
    marginTop: 16,
    backgroundColor: '#E0E0E0',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 15, textAlign: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 56, marginBottom: 8 },
  emptyText: { color: colors.textMuted, fontSize: 14, textAlign: 'center' },
});
