import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom: Spacing.md + insets.bottom }]}
    >
      <Text style={[styles.title, { color: theme.text }]}>Rokly</Text>
      <Text style={[styles.text, { color: theme.text }]}>
        Rokly is a payment tracker for freelancers and one-person businesses. It shows at a
        glance which invoices are paid, due soon or overdue, so you always know who still owes
        you money.
      </Text>
      <Text style={[styles.small, { color: theme.muted }]}>
        Semester project for Cross-Platform Development, International Burch University,
        2026/2027.
      </Text>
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
  title: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  small: {
    fontSize: FontSize.small,
  },
});
