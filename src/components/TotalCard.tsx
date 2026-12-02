import { StyleSheet, Text, View } from 'react-native';

import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TotalCardProps = {
  label: string;
  amount: string;
  count: number;
  highlight?: boolean; // coral background, for overdue money
};

export default function TotalCard({ label, amount, count, highlight = false }: TotalCardProps) {
  const theme = useTheme();
  const textColor = highlight ? theme.onOverdue : theme.text;
  const mutedColor = highlight ? theme.onOverdue : theme.muted;

  return (
    <View
      style={[
        styles.card,
        highlight
          ? { backgroundColor: theme.overdue, borderColor: theme.overdue }
          : { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Text style={[styles.label, { color: mutedColor }]}>{label}</Text>
      <Text style={[styles.amount, { color: textColor }]}>{amount}</Text>
      <Text style={[styles.count, { color: mutedColor }]}>
        {count} {count === 1 ? 'invoice' : 'invoices'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: Spacing.xs,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  amount: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  count: {
    fontSize: FontSize.small,
  },
});
