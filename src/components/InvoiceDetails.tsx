import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import StatusPill from '@/components/StatusPill';
import type { Invoice } from '@/types';
import { formatAmount, formatDate, formatInvoiceNumber } from '@/utils/format';
import { getDueDate, getStatus, getStatusLabel, parseDate } from '@/utils/invoice';

type InvoiceDetailsProps = {
  invoice: Invoice;
};

type DetailRowProps = {
  label: string;
  value: string;
};

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function InvoiceDetails({ invoice }: InvoiceDetailsProps) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.number}>Invoice {formatInvoiceNumber(invoice.number)}</Text>
      <Text style={styles.client}>{invoice.client}</Text>
      <Text style={styles.amount}>{formatAmount(invoice.amount, invoice.currency)}</Text>
      <View style={styles.pillRow}>
        <StatusPill status={getStatus(invoice)} label={getStatusLabel(invoice)} />
      </View>

      <View style={styles.rows}>
        <DetailRow label="Issued" value={formatDate(parseDate(invoice.issueDate))} />
        <DetailRow label="Due date" value={formatDate(getDueDate(invoice))} />
        <DetailRow label="Payment terms" value={`${invoice.paymentTerms} days`} />
        {invoice.paidDate ? (
          <DetailRow label="Paid on" value={formatDate(parseDate(invoice.paidDate))} />
        ) : null}
        {invoice.notes ? <DetailRow label="Notes" value={invoice.notes} /> : null}
      </View>

      {invoice.photoUri ? (
        <>
          <Text style={styles.attachment}>Attachment</Text>
          <Image source={{ uri: invoice.photoUri }} style={styles.photo} />
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4EDE0',
  },
  content: {
    padding: 16,
    gap: 8,
  },
  number: {
    fontSize: 14,
    color: '#5A6275',
  },
  client: {
    fontSize: 22,
    fontWeight: '700',
    color: '#14213D',
  },
  amount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#14213D',
  },
  pillRow: {
    alignItems: 'flex-start',
  },
  rows: {
    marginTop: 16,
    borderTopWidth: 1,
    borderColor: '#E8E2D7',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#E8E2D7',
  },
  label: {
    fontSize: 15,
    color: '#5A6275',
  },
  value: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#14213D',
    textAlign: 'right',
  },
  attachment: {
    marginTop: 16,
    fontSize: 15,
    fontWeight: '700',
    color: '#14213D',
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
});
