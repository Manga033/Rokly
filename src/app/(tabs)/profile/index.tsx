import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ProfileScreen() {
  const theme = useTheme();
  const router = useRouter();
  const cardColors = { backgroundColor: theme.card, borderColor: theme.border };

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={[styles.sectionTitle, { color: theme.muted }]}>
        Settings
      </Text>
      <View style={[styles.row, cardColors]}>
        <Text style={[styles.rowText, { color: theme.text }]}>Appearance</Text>
        <Text style={[styles.rowValue, { color: theme.muted }]}>Same as phone</Text>
      </View>

      <Text accessibilityRole="header" style={[styles.sectionTitle, { color: theme.muted }]}>
        App
      </Text>
      <Pressable
        onPress={() => router.push('/about')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.row, cardColors, pressed && styles.pressed]}
      >
        <Text style={[styles.rowText, { color: theme.text }]}>About Rokly</Text>
        <Text style={[styles.rowValue, { color: theme.muted }]}>›</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  sectionTitle: {
    marginTop: Spacing.md,
    fontSize: FontSize.small,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  rowText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  rowValue: {
    flexShrink: 1,
    fontSize: FontSize.body,
  },
  pressed: {
    opacity: 0.6,
  },
});
