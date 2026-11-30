import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import InvoiceCard from '@/components/InvoiceCard';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { invoices } from '@/data/invoices';
import { useTheme } from '@/hooks/use-theme';

const ADD_BUTTON_SIZE = 56;

export default function InvoicesScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  // one column on phones, two from 600 and three from 900
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          // room for the + button, so the last card can scroll above it
          { paddingBottom: ADD_BUTTON_SIZE + 2 * Spacing.md + insets.bottom },
        ]}
      >
        <SummaryRow invoices={invoices} />

        <View style={styles.grid}>
          {invoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} style={{ width: cardWidth }} />
          ))}
        </View>
      </ScrollView>

      <Pressable
        onPress={() => console.log('Add invoice')}
        accessibilityRole="button"
        accessibilityLabel="Add invoice"
        style={({ pressed }) => [
          styles.addButton,
          { bottom: Spacing.md + insets.bottom, backgroundColor: theme.primary },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.addText, { color: theme.onPrimary }]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  addButton: {
    position: 'absolute',
    right: Spacing.md,
    width: ADD_BUTTON_SIZE,
    height: ADD_BUTTON_SIZE,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
  },
  addText: {
    fontSize: FontSize.hero,
  },
  pressed: {
    opacity: 0.6,
  },
});
