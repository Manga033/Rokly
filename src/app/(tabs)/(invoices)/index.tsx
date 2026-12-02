import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';

import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import InvoiceCard from '@/components/InvoiceCard';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { fetchInvoices } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Invoice, InvoiceFilter } from '@/types';
import { formatInvoiceNumber } from '@/utils/format';
import { groupByStatus } from '@/utils/invoice';

const FILTERS: { value: InvoiceFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'paid', label: 'Paid' },
];

// a different message for every filter, so an empty list never looks broken
const EMPTY_TEXT = {
  all: { title: 'No invoices yet', message: 'Tap Add to create your first invoice.' },
  unpaid: { title: 'No unpaid invoices', message: 'Choose another filter.' },
  overdue: { title: 'No overdue invoices', message: 'Nobody is late with a payment.' },
  paid: { title: 'No paid invoices yet', message: 'Paid invoices will appear here.' },
};

export default function InvoicesScreen() {
  const theme = useTheme();
  const router = useRouter();

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<InvoiceFilter>('all');

  // load the invoices when the screen opens, and again after "Try again"
  useEffect(() => {
    let ignore = false;
    fetchInvoices()
      .then((data) => {
        if (!ignore) {
          setInvoices(data);
          setLoadStatus('ready');
        }
      })
      .catch(() => {
        if (!ignore) {
          setLoadStatus('error');
        }
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setLoadStatus('loading');
    setAttempt((a) => a + 1);
  }

  async function refresh() {
    setRefreshing(true);
    try {
      setInvoices(await fetchInvoices());
    } catch {
      // keep the old list if refreshing fails
    } finally {
      setRefreshing(false);
    }
  }

  function confirmDelete(invoice: Invoice) {
    Alert.alert(
      'Delete invoice?',
      `Invoice ${formatInvoiceNumber(invoice.number)} for ${invoice.client} will be removed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setInvoices((list) => list.filter((item) => item.id !== invoice.id)),
        },
      ],
    );
  }

  if (loadStatus === 'loading') {
    return <ActivityIndicator style={styles.loading} color={theme.text} />;
  }

  if (loadStatus === 'error') {
    return (
      <EmptyState title="Could not load invoices" message="Check your connection and try again.">
        <Pressable
          onPress={retry}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.retryText, { color: theme.onPrimary }]}>Try again</Text>
        </Pressable>
      </EmptyState>
    );
  }

  // calculated from the list and the filter during render, not stored in state
  const sections = groupByStatus(invoices, filter);
  const emptyText = EMPTY_TEXT[filter];

  return (
    <SectionList
      sections={sections}
      keyExtractor={(invoice) => invoice.id}
      renderItem={({ item }) => (
        <InvoiceCard
          invoice={item}
          onPress={() => router.push(`/invoice/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      renderSectionHeader={({ section }) => (
        <Text accessibilityRole="header" style={[styles.sectionTitle, { color: theme.muted }]}>
          {section.title} · {section.data.length}
        </Text>
      )}
      ItemSeparatorComponent={Separator}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={
        <View style={styles.chips}>
          {FILTERS.map((item) => (
            <FilterChip
              key={item.value}
              label={item.label}
              selected={filter === item.value}
              onPress={() => setFilter(item.value)}
            />
          ))}
        </View>
      }
      ListEmptyComponent={<EmptyState title={emptyText.title} message={emptyText.message} />}
      refreshing={refreshing}
      onRefresh={refresh}
      // iOS moves the list above the tab bar by itself; Android adds that space for us
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
  },
  content: {
    // flexGrow lets the empty message fill the screen and sit in the middle
    flexGrow: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: Spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  sectionTitle: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    fontSize: FontSize.small,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  separator: {
    height: Spacing.sm,
  },
  retryButton: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
  },
  retryText: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.6,
  },
});
