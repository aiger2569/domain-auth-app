// Android and iOS version
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  // @ts-expect-error Exists in the React Native build but is missing from the types
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";

import { app } from "./firebase";

// Keeps the user signed in after the app restarts
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
