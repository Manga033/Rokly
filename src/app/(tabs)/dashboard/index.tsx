import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import FilterChip from '@/components/FilterChip';
import InvoiceCard from '@/components/InvoiceCard';
import TotalCard from '@/components/TotalCard';
import { FontSize, Spacing } from '@/constants/theme';
import { invoices } from '@/data/invoices';
import { useTheme } from '@/hooks/use-theme';
import type { Currency } from '@/types';
import { formatAmount } from '@/utils/format';
import { getNeedsAttention, getTotals } from '@/utils/invoice';

const CURRENCIES: Currency[] = ['BAM', 'EUR', 'USD'];

export default function DashboardScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [currency, setCurrency] = useState<Currency>('BAM');

  // calculated during render from the invoices, not stored in state
  const totals = getTotals(invoices, currency);
  const needsAttention = getNeedsAttention(invoices);

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <View style={styles.chips}>
        {CURRENCIES.map((item) => (
          <FilterChip
            key={item}
            label={item}
            selected={currency === item}
            onPress={() => setCurrency(item)}
          />
        ))}
      </View>

      <TotalCard
        label="Outstanding"
        amount={formatAmount(totals.outstanding.amount, currency)}
        count={totals.outstanding.count}
      />
      <View style={styles.row}>
        <TotalCard
          label="Overdue"
          amount={formatAmount(totals.overdue.amount, currency)}
          count={totals.overdue.count}
          highlight={totals.overdue.count > 0}
        />
        <TotalCard
          label="Paid"
          amount={formatAmount(totals.paid.amount, currency)}
          count={totals.paid.count}
        />
      </View>

      <Text accessibilityRole="header" style={[styles.sectionTitle, { color: theme.text }]}>
        Needs attention
      </Text>
      {needsAttention.length === 0 ? (
        <Text style={[styles.empty, { color: theme.muted }]}>Nothing is late or due this week.</Text>
      ) : (
        needsAttention.map((invoice) => (
          <InvoiceCard
            key={invoice.id}
            invoice={invoice}
            onPress={() => router.push(`/invoice/${invoice.id}`)}
          />
        ))
      )}

      <Link href="/" style={[styles.link, { color: theme.text }]}>
        See all invoices
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
  },
  chips: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  sectionTitle: {
    marginTop: Spacing.sm,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  empty: {
    fontSize: FontSize.body,
  },
  link: {
    alignSelf: 'center',
    // 12 + 20 + 12 = 44, big enough to tap (Week 5)
    paddingVertical: Spacing.sm + Spacing.xs,
    lineHeight: 20,
    fontSize: FontSize.body,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
