import { StyleSheet, Text, View } from 'react-native';

import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Invoice } from '@/types';
import { getStatus } from '@/utils/invoice';

type SummaryRowProps = {
  invoices: Invoice[];
};

export default function SummaryRow({ invoices }: SummaryRowProps) {
  const theme = useTheme();

  const overdue = invoices.filter((invoice) => getStatus(invoice) === 'overdue').length;
  const unpaid = invoices.filter((invoice) => getStatus(invoice) === 'unpaid').length;
  const paid = invoices.length - overdue - unpaid;

  const boxes = [
    { label: 'overdue', value: overdue, highlight: overdue > 0 },
    { label: 'unpaid', value: unpaid, highlight: false },
    { label: 'paid', value: paid, highlight: false },
  ];

  return (
    <View style={styles.row}>
      {boxes.map((box) => (
        <View
          key={box.label}
          style={[
            styles.box,
            box.highlight
              ? { backgroundColor: theme.overdue, borderColor: theme.overdue }
              : { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.value, { color: box.highlight ? theme.onOverdue : theme.text }]}>
            {box.value}
          </Text>
          <Text style={[styles.label, { color: box.highlight ? theme.onOverdue : theme.muted }]}>
            {box.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  box: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  value: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  label: {
    fontSize: FontSize.small,
  },
});
