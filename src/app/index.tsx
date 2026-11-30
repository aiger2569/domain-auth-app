import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorBanner } from "../components/ErrorBanner";
import { useAuth } from "../features/auth/AuthProvider";
import { colors } from "../theme";

export default function Login() {
  const { error, isSigningIn, signIn } = useAuth();

  return (
    <Card>
      <Text accessibilityRole="header" style={styles.title}>
        Domain Auth Demo
      </Text>
      <Text style={styles.text}>
        Sign in with your @{process.env.EXPO_PUBLIC_ALLOWED_DOMAIN} Google account.
      </Text>

      <ErrorBanner message={error} />
      <Button label="Login with Google" onPress={signIn} loading={isSigningIn} />

      <Text style={styles.small}>
        Before signing in, read how your data is used in the{" "}
        <Link href="/privacy" style={styles.link}>
          privacy notice
        </Link>
        .
      </Text>
      <Text style={styles.small}>Assignment demo. Not an official HB Plus product.</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 26, fontWeight: "700", textAlign: "center" },
  text: { color: colors.muted, fontSize: 16, textAlign: "center" },
  small: { color: colors.muted, fontSize: 13, textAlign: "center" },
  link: { color: colors.primary, textDecorationLine: "underline" },
});
