import { Pressable, StyleSheet, Text, View } from 'react-native';

import StatusPill from '@/components/StatusPill';
import type { Invoice } from '@/types';
import { formatAmount, formatDate, formatInvoiceNumber } from '@/utils/format';
import { getDueDate, getStatus, getStatusLabel, parseDate } from '@/utils/invoice';

type InvoiceCardProps = {
  invoice: Invoice;
};

export default function InvoiceCard({ invoice }: InvoiceCardProps) {
  const status = getStatus(invoice);
  const isPaid = status === 'paid';
  const dateText = invoice.paidDate
    ? `paid ${formatDate(parseDate(invoice.paidDate))}`
    : `due ${formatDate(getDueDate(invoice))}`;

  return (
    <Pressable
      onPress={() => console.log('Open', invoice.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.texts}>
        <Text style={[styles.client, isPaid && styles.muted]} numberOfLines={1}>
          {invoice.client}
        </Text>
        <Text style={styles.details}>
          {formatInvoiceNumber(invoice.number)} · {dateText}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.amount, isPaid && styles.muted]}>
          {formatAmount(invoice.amount, invoice.currency)}
        </Text>
        <StatusPill status={status} label={getStatusLabel(invoice)} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E2D7',
    backgroundColor: '#FBF8F3',
  },
  pressed: {
    opacity: 0.6,
  },
  texts: {
    flex: 1,
    gap: 4,
  },
  client: {
    fontSize: 16,
    fontWeight: '700',
    color: '#14213D',
  },
  details: {
    fontSize: 13,
    color: '#5A6275',
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#14213D',
  },
  muted: {
    color: '#5A6275',
  },
});
