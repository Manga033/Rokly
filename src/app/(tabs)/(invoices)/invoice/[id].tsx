import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import EmptyState from '@/components/EmptyState';
import InvoiceDetails from '@/components/InvoiceDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getInvoice } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { formatInvoiceNumber } from '@/utils/format';

export default function InvoiceScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const invoice = getInvoice(id);

  // initialRouteName in the (invoices) layout keeps the list underneath even after a link;
  // canGoBack() is a safety net, as in Lab 7
  function backToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  const backButton = (
    <Pressable
      onPress={backToList}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.backButton,
        { borderColor: theme.text },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.backText, { color: theme.text }]}>Back to the list</Text>
    </Pressable>
  );

  if (!invoice) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState title="Invoice not found" message="It may have been deleted, or the link is wrong.">
          {backButton}
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `Invoice ${formatInvoiceNumber(invoice.number)}` }} />
      <InvoiceDetails invoice={invoice}>{backButton}</InvoiceDetails>
    </>
  );
}

const styles = StyleSheet.create({
  backButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderWidth: 1,
    borderRadius: Radius.pill,
  },
  backText: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.6,
  },
});
