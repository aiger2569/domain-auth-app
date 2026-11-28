export const ACCESS_RESTRICTED_MESSAGE =
  "Access restricted. Please login using your official domain email.";

// Returns null when there is nothing to show (the user closed the window)
export function getAuthErrorMessage(error: unknown): string | null {
  const code = (error as { code?: string } | null)?.code;

  switch (code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return null;
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in window. Allow pop-ups and try again.";
    case "auth/unauthorized-domain":
      return "Sign-in is not enabled for this web address.";
    case "auth/network-request-failed":
      return "Network problem. Check your connection and try again.";
    case "PLAY_SERVICES_NOT_AVAILABLE":
      return "Google Play services is missing or out of date on this device.";
    default:
      return "Sign-in failed. Please try again.";
  }
}
