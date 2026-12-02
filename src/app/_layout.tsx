// Navigator tree of Rokly
//
// Root Stack (this file)
//   (tabs)            NativeTabs - src/app/(tabs)/_layout.tsx
//     (invoices)      Stack: index (list), invoice/[id] (details)
//     dashboard       Stack: index
//     profile         Stack: index
//   about             covers the tabs
//   new-invoice       modal, covers the tabs
//   +not-found
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useHeaderOptions } from '@/hooks/use-header-options';

// opened from a link (for example /new-invoice), the tabs are still underneath
export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        {/* the tabs have their own headers, so the root Stack hides its header here */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About Rokly' }} />
        <Stack.Screen name="new-invoice" options={{ presentation: 'modal', title: 'New invoice' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
      </Stack>
    </>
  );
}
