import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorBanner } from "../components/ErrorBanner";
import { useAuth } from "../features/auth/AuthProvider";
import { colors, spacing } from "../theme";

export default function Dashboard() {
  const { session, error, signOut } = useAuth();

  // The route guard already blocks this; the check also narrows the type
  if (session.status !== "signedIn") return null;
  const { name, email, photoURL, role } = session.profile;

  return (
    <Card>
      <Text accessibilityRole="header" style={styles.title}>
        Dashboard
      </Text>

      <View style={styles.profile}>
        {photoURL && (
          <Image
            source={{ uri: photoURL }}
            style={styles.photo}
            accessibilityLabel={`Profile photo of ${name}`}
          />
        )}
        <Text style={styles.name}>Welcome, {name || email}</Text>
        <Text style={styles.text}>{email}</Text>
        <Text style={styles.badge}>Role: {role === "admin" ? "Admin" : "User"}</Text>
      </View>

      <ErrorBanner message={error} />
      <Button label="Log out" onPress={signOut} />

      <Link href="/privacy" style={styles.link}>
        Privacy notice
      </Link>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 26, fontWeight: "700", textAlign: "center" },
  profile: { alignItems: "center", gap: spacing.sm },
  photo: { width: 80, height: 80, borderRadius: 40 },
  name: { color: colors.text, fontSize: 18, fontWeight: "600", textAlign: "center" },
  text: { color: colors.muted, fontSize: 15 },
  badge: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  link: {
    color: colors.primary,
    fontSize: 13,
    textAlign: "center",
    textDecorationLine: "underline",
  },
});
