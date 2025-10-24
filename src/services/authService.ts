const TOKEN_KEY = "token";

/**
 * Save token in localStorage (persistent) or sessionStorage (temporary).
 */
export function saveAuthToken(token: string, remember: boolean) {
  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
    if (import.meta.env.DEV) console.log("🔐 Token saved in localStorage");
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
    if (import.meta.env.DEV) console.log("🔐 Token saved in sessionStorage");
  }
}

/**
 * Get token from localStorage or sessionStorage.
 * Warn if not found during development.
 */
export function getAuthToken(): string | null {
  const token =
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

  if (import.meta.env.DEV && !token) {
    console.warn("⚠️ No auth token found in storage");
  }

  return token;
}

/**
 * Remove token from both storages.
 */
export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);

  if (import.meta.env.DEV) {
    console.log("🚪 Auth token cleared from storage");
  }
}

/**
 * Returns true if a token exists.
 */
export function isLoggedIn(): boolean {
  return Boolean(getAuthToken());
}
