import { StyleSheet, Text } from 'react-native';

import type { InvoiceStatus } from '@/types';

type StatusPillProps = {
  status: InvoiceStatus;
  label: string;
};

export default function StatusPill({ status, label }: StatusPillProps) {
  // the status name is also the name of its style below
  return <Text style={[styles.pill, styles[status]]}>{label}</Text>;
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: 999,
    overflow: 'hidden',
    fontSize: 12,
    fontWeight: '600',
  },
  overdue: {
    backgroundColor: '#FF6B5B',
    borderColor: '#FF6B5B',
    color: '#14213D',
  },
  unpaid: {
    borderColor: '#14213D',
    color: '#14213D',
  },
  paid: {
    backgroundColor: '#E8E2D7',
    borderColor: '#E8E2D7',
    color: '#5A6275',
  },
});
