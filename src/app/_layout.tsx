import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Invoices',
            headerRight: () => (
              <Link href="/about" style={[styles.headerLink, { color: theme.text }]}>
                About
              </Link>
            ),
          }}
        />
        {/* the details screen sets its own title, so [id] is never shown */}
        <Stack.Screen name="invoice/[id]" options={{ title: '' }} />
        <Stack.Screen name="about" options={{ title: 'About Rokly' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  headerLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
