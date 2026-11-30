import { StyleSheet, Text } from 'react-native';

import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { InvoiceStatus } from '@/types';

type StatusPillProps = {
  status: InvoiceStatus;
  label: string;
};

export default function StatusPill({ status, label }: StatusPillProps) {
  const theme = useTheme();

  // one set of colours for each status
  const colors = {
    overdue: { backgroundColor: theme.overdue, borderColor: theme.overdue, color: theme.onOverdue },
    unpaid: { borderColor: theme.text, color: theme.text },
    paid: { backgroundColor: theme.subtle, borderColor: theme.subtle, color: theme.muted },
  };

  return <Text style={[styles.pill, colors[status]]}>{label}</Text>;
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: Radius.pill,
    overflow: 'hidden',
    fontSize: FontSize.small,
    fontWeight: '600',
  },
});
