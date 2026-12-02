import { Stack } from 'expo-router';

import { useHeaderOptions } from '@/hooks/use-header-options';

// native tabs have no header, so each tab gets its own Stack
export default function DashboardLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: 'Dashboard' }} />
    </Stack>
  );
}
