/**
 * Shared-password protection for the closed test (HTTP Basic Auth).
 * The password lives only in the SITE_PASSWORD environment variable (Vercel settings),
 * never in the repository. Without SITE_PASSWORD the site is open (local development).
 */

/** Compares two strings in time that does not depend on where they differ. */
function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

/** True when the Authorization header carries the expected password (any user name). */
export function isAuthorized(authHeader: string | null, password: string | undefined): boolean {
  if (!password) return true;
  if (!authHeader?.startsWith("Basic ")) return false;
  let decoded: string;
  try {
    decoded = atob(authHeader.slice(6).trim());
  } catch {
    return false;
  }
  const sep = decoded.indexOf(":");
  if (sep < 0) return false;
  return safeEqual(decoded.slice(sep + 1), password);
}
