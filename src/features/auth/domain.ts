export function isAllowedEmail(
  email: string | null | undefined,
  allowedDomain: string | undefined
): boolean {
  // Reject if either value is missing
  if (!email || !allowedDomain) return false;

  // Ignore extra spaces and letter case
  const cleanEmail = email.trim().toLowerCase();
  const cleanDomain = allowedDomain.trim().toLowerCase();

  // Reject if there is no "@", or nothing before it
  const at = cleanEmail.lastIndexOf("@");
  if (at < 1) return false;

  // The domain must match exactly, so lookalikes are rejected
  return cleanEmail.slice(at + 1) === cleanDomain;
}