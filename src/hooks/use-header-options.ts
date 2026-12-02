import { useTheme } from '@/hooks/use-theme';

// the same header look for every Stack in the app (root, Invoices, Dashboard, Profile)
export function useHeaderOptions() {
  const theme = useTheme();

  return {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
    headerBackButtonDisplayMode: 'minimal',
    contentStyle: { backgroundColor: theme.background },
  } as const;
}
