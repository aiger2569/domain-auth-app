import { onAuthStateChanged } from "firebase/auth";
import { createContext, use, useEffect, useState, type ReactNode } from "react";

import { auth } from "../../lib/firebaseAuth";
import { loadOrCreateProfile, type UserProfile } from "../users/userRepo";
import { isAllowedEmail } from "./domain";
import { ACCESS_RESTRICTED_MESSAGE, getAuthErrorMessage } from "./errors";
import { signInWithGoogle, signOutUser } from "./googleSignIn";

type Session =
  | { status: "loading" }
  | { status: "signedOut" }
  | { status: "signedIn"; profile: UserProfile };

type AuthContextValue = {
  session: Session;
  error: string | null;
  isSigningIn: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({ status: "loading" });
  const [error, setError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    // Runs on sign-in, sign-out, and when a saved session is restored
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setSession({ status: "signedOut" });
        return;
      }

      // Check the domain before anything protected can be shown
      if (!isAllowedEmail(user.email, process.env.EXPO_PUBLIC_ALLOWED_DOMAIN)) {
        setError(ACCESS_RESTRICTED_MESSAGE);
        await signOutUser();
        return;
      }

      setSession({ status: "loading" });
      try {
        const profile = await loadOrCreateProfile(user);
        // Ignore the result if the user changed while we were waiting
        if (auth.currentUser?.uid !== user.uid) return;
        setSession({ status: "signedIn", profile });
      } catch {
        setError("Could not load your profile. Please try again.");
        await signOutUser();
      }
    });
  }, []);

  async function signIn() {
    setError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(getAuthErrorMessage(e));
    } finally {
      setIsSigningIn(false);
    }
  }

  async function signOut() {
    setError(null);
    try {
      await signOutUser();
    } catch (e) {
      setError(getAuthErrorMessage(e));
    }
  }

  return (
    <AuthContext value={{ session, error, isSigningIn, signIn, signOut }}>
      {children}
    </AuthContext>
  );
}

export function useAuth(): AuthContextValue {
  const value = use(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
