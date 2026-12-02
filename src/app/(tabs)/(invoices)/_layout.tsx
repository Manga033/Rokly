import { Link, Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

import { FontSize } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

// opened from a link (for example /invoice/4), the list is still underneath
export const unstable_settings = {
  initialRouteName: 'index',
};

export default function InvoicesLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Invoices',
          headerRight: () => (
            <Link href="/new-invoice" style={[styles.headerLink, { color: theme.text }]}>
              Add
            </Link>
          ),
        }}
      />
      {/* the details screen sets its own title, so [id] is never shown */}
      <Stack.Screen name="invoice/[id]" options={{ title: '' }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
