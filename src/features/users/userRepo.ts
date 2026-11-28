import type { User } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

import { db } from "../../lib/firebase";

export type Role = "admin" | "user";

export type UserProfile = {
  uid: string;
  email: string;
  name: string;
  photoURL: string | null;
  role: Role;
};

export async function loadOrCreateProfile(user: User): Promise<UserProfile> {
  const ref = doc(db, "users", user.uid);
  const snapshot = await getDoc(ref);

  const email = user.email ?? "";
  const details = { name: user.displayName ?? "", photoURL: user.photoURL };

  if (snapshot.exists()) {
    await updateDoc(ref, { ...details, lastLoginAt: serverTimestamp() });
    const role: Role = snapshot.data().role === "admin" ? "admin" : "user";
    return { uid: user.uid, email, ...details, role };
  }

  await setDoc(ref, {
    email,
    ...details,
    role: "user",
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
  return { uid: user.uid, email, ...details, role: "user" };
}
