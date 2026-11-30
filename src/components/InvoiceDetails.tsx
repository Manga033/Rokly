import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import StatusPill from '@/components/StatusPill';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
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
  const theme = useTheme();

  return (
    <View style={[styles.row, { borderColor: theme.border }]}>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

export default function InvoiceDetails({ invoice }: InvoiceDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom: Spacing.md + insets.bottom }]}
    >
      {/* at most 600 wide, so it does not stretch on tablets */}
      <View style={styles.inner}>
        <Text style={[styles.number, { color: theme.muted }]}>
          Invoice {formatInvoiceNumber(invoice.number)}
        </Text>
        <Text style={[styles.client, { color: theme.text }]}>{invoice.client}</Text>
        <Text style={[styles.amount, { color: theme.text }]}>
          {formatAmount(invoice.amount, invoice.currency)}
        </Text>
        <View style={styles.pillRow}>
          <StatusPill status={getStatus(invoice)} label={getStatusLabel(invoice)} />
        </View>

        <View style={[styles.rows, { borderColor: theme.border }]}>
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
            <Text style={[styles.attachment, { color: theme.text }]}>Attachment</Text>
            <Image source={{ uri: invoice.photoUri }} style={styles.photo} />
          </>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.md,
  },
  inner: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.sm,
  },
  number: {
    fontSize: FontSize.small,
  },
  client: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  amount: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  pillRow: {
    alignItems: 'flex-start',
  },
  rows: {
    marginTop: Spacing.md,
    borderTopWidth: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingVertical: Spacing.sm + Spacing.xs,
    borderBottomWidth: 1,
  },
  label: {
    flexShrink: 1,
    fontSize: FontSize.body,
  },
  value: {
    flexShrink: 1,
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'right',
  },
  attachment: {
    marginTop: Spacing.md,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  photo: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
});
