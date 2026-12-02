import { Pressable, StyleSheet, Text, View } from 'react-native';

import StatusPill from '@/components/StatusPill';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Invoice } from '@/types';
import { formatAmount, formatDate, formatInvoiceNumber } from '@/utils/format';
import { getDueDate, getStatus, getStatusLabel, parseDate } from '@/utils/invoice';

type InvoiceCardProps = {
  invoice: Invoice;
  onPress: () => void;
  onLongPress?: () => void; // only the list can delete, so this is optional
};

export default function InvoiceCard({ invoice, onPress, onLongPress }: InvoiceCardProps) {
  const theme = useTheme();
  const status = getStatus(invoice);
  const statusLabel = getStatusLabel(invoice);
  const amount = formatAmount(invoice.amount, invoice.currency);
  const textColor = status === 'paid' ? theme.muted : theme.text;
  const dateText = invoice.paidDate
    ? `paid ${formatDate(parseDate(invoice.paidDate))}`
    : `due ${formatDate(getDueDate(invoice))}`;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      android_ripple={{ color: theme.border }}
      // one sentence for screen readers instead of four separate texts
      accessibilityRole="button"
      accessibilityLabel={`${invoice.client}, ${amount}, ${dateText}, ${statusLabel}`}
      accessibilityHint={onLongPress ? 'Opens the invoice. Long press to delete.' : 'Opens the invoice.'}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.texts}>
        <Text style={[styles.client, { color: textColor }]}>{invoice.client}</Text>
        <Text style={[styles.details, { color: theme.muted }]}>
          {formatInvoiceNumber(invoice.number)} · {dateText}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.amount, { color: textColor }]}>{amount}</Text>
        <StatusPill status={status} label={statusLabel} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.6,
  },
  texts: {
    flex: 1,
    gap: Spacing.xs,
  },
  client: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  details: {
    fontSize: FontSize.small,
  },
  right: {
    // with very large system text, the client name still gets half of the card
    maxWidth: '50%',
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  amount: {
    fontSize: FontSize.body,
    fontWeight: '700',
    textAlign: 'right',
  },
});
