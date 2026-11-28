// Android and iOS version
import {
  GoogleSignin,
  isSuccessResponse,
} from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential, signOut } from "firebase/auth";

import { auth } from "../../lib/firebaseAuth";

// This must be the WEB client ID, even on Android
GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
});

export async function signInWithGoogle(): Promise<void> {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) return; // The user cancelled

  const { idToken } = response.data;
  if (!idToken) throw new Error("Google did not return an ID token");

  // Exchange the Google token for a Firebase session
  await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
}

export async function signOutUser(): Promise<void> {
  try {
    // Lets the user pick a different account next time
    await GoogleSignin.signOut();
  } finally {
    await signOut(auth);
  }
}
