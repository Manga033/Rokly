import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewInvoiceScreen() {
  const theme = useTheme();
  const router = useRouter();

  // a modal has no back arrow, so Cancel and Done close it; initialRouteName keeps the tabs
  // underneath even after a link, and canGoBack() is a safety net (Week 8)
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View style={styles.content}>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={[styles.cancel, { color: theme.text }]}>Cancel</Text>
            </Pressable>
          ),
        }}
      />

      <Text style={[styles.text, { color: theme.text }]}>
        Here you will add a new invoice: the client, the amount, the payment terms and a photo of
        the contract.
      </Text>

      <Pressable
        onPress={close}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.lg,
    padding: Spacing.md,
  },
  cancel: {
    fontSize: FontSize.body,
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.6,
  },
});
