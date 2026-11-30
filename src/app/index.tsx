import { ScrollView, StyleSheet, Text } from 'react-native';

import InvoiceCard from '@/components/InvoiceCard';
import { invoices } from '@/data/invoices';
import { getStatus } from '@/utils/invoice';

export default function InvoicesScreen() {
  const overdueCount = invoices.filter((invoice) => getStatus(invoice) === 'overdue').length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      // on iOS 26 the header is see-through, so this moves the list below it
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.summary}>
        {invoices.length} invoices · {overdueCount} overdue
      </Text>

      {invoices.map((invoice) => (
        <InvoiceCard key={invoice.id} invoice={invoice} />
      ))}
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
    gap: 12,
  },
  summary: {
    fontSize: 14,
    color: '#5A6275',
  },
});
