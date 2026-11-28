// Web version
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

import { auth } from "../../lib/firebaseAuth";

export async function signInWithGoogle(): Promise<void> {
  const provider = new GoogleAuthProvider();
  // Always show the account picker
  provider.setCustomParameters({ prompt: "select_account" });
  await signInWithPopup(auth, provider);
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}
