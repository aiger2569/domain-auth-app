import { StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "../theme";

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;

  // The alert role makes screen readers announce the message
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.banner}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    padding: spacing.md,
    backgroundColor: colors.errorBackground,
    borderWidth: 1,
    borderColor: colors.errorText,
    borderRadius: 8,
  },
  text: { color: colors.errorText, fontSize: 14 },
});
