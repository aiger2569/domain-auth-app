import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import { colors, spacing } from "../theme";

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
};

export function Button({ label, onPress, loading = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: loading, busy: loading }}
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || loading) && styles.dimmed]}
    >
      {loading ? (
        <ActivityIndicator color={colors.onPrimary} accessibilityLabel="Please wait" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  dimmed: { opacity: 0.7 },
  label: { color: colors.onPrimary, fontSize: 16, fontWeight: "600" },
});
