import { NativeTabs } from 'expo-router/native-tabs';

import { invoices } from '@/data/invoices';
import { useTheme } from '@/hooks/use-theme';
import { getStatus } from '@/utils/invoice';

export default function TabsLayout() {
  const theme = useTheme();
  const overdueCount = invoices.filter((invoice) => getStatus(invoice) === 'overdue').length;

  return (
    <NativeTabs
      backgroundColor={theme.card}
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{ default: { color: theme.muted }, selected: { color: theme.primary } }}
      indicatorColor={theme.border}
    >
      <NativeTabs.Trigger name="(invoices)">
        <NativeTabs.Trigger.Label>Invoices</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="doc.text" md="description" />
        {/* a small number on the icon when invoices are overdue, and no badge at all for 0 */}
        {overdueCount > 0 && <NativeTabs.Trigger.Badge>{String(overdueCount)}</NativeTabs.Trigger.Badge>}
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="dashboard">
        <NativeTabs.Trigger.Label>Dashboard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.crop.circle" md="account_circle" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
