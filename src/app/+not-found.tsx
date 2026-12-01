import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import EmptyState from '@/components/EmptyState';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <EmptyState title="This screen does not exist" message="The link may be old or mistyped.">
      {/* replace, so this screen is not left under the list */}
      <Link href="/" replace style={[styles.link, { color: theme.text }]}>
        Go to my invoices
      </Link>
    </EmptyState>
  );
}

const styles = StyleSheet.create({
  link: {
    fontSize: FontSize.body,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
