import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { Loader } from "../components/Loader";
import { AuthProvider, useAuth } from "../features/auth/AuthProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}

function RootNavigator() {
  const { session } = useAuth();

  // Wait until we know who the user is before showing any page
  if (session.status === "loading") return <Loader label="Signing you in..." />;

  const isSignedIn = session.status === "signedIn";

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isSignedIn} redirectTo="/dashboard">
        <Stack.Screen name="index" options={{ title: "Login" }} />
      </Stack.Protected>

      <Stack.Protected guard={isSignedIn} redirectTo="/">
        <Stack.Screen name="dashboard" options={{ title: "Dashboard" }} />
      </Stack.Protected>

      {/* Public page */}
      <Stack.Screen name="privacy" options={{ title: "Privacy notice" }} />
    </Stack>
  );
}
